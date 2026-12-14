/**
 * Renders every published page through the React section renderer using the
 * live API payload. Catches missing section types and runtime errors without
 * opening a browser.
 *
 *   npm run dev:api
 *   npm run smoke:render
 */
import { build } from "esbuild";
import { writeFile, rm } from "node:fs/promises";

const API = process.env.SMOKE_API || "http://127.0.0.1:8787";

const site = await fetch(`${API}/api/content/site`).then((response) => response.json());
const pages = await fetch(`${API}/api/content/pages`).then((response) => response.json());

await writeFile(
  "tmp-ssr-entry.jsx",
  `
import React from "react";
import { renderToString } from "react-dom/server";
import { MemoryRouter } from "react-router-dom";
import SectionRenderer from "./client/src/components/Sections/SectionRenderer";

export function render(sections, settings) {
  return renderToString(
    React.createElement(MemoryRouter, null,
      React.createElement(SectionRenderer, { sections, siteSettings: settings })
    )
  );
}
`,
);

await build({
  entryPoints: ["tmp-ssr-entry.jsx"],
  bundle: true,
  platform: "node",
  format: "esm",
  jsx: "automatic",
  outfile: "tmp-ssr.mjs",
  loader: { ".css": "empty" },
  define: { "import.meta.env": "{}" },
  external: ["react", "react-dom", "react-dom/server", "react-router-dom", "react/jsx-runtime"],
  logLevel: "silent",
});

const { render } = await import(new URL(`../tmp-ssr.mjs?t=${Date.now()}`, import.meta.url).href);

const missing = new Set();
const originalWarn = console.warn;
console.warn = (...args) => {
  const text = args.join(" ");
  const match = text.match(/no renderer for section type "([^"]+)"/);
  if (match) missing.add(match[1]);
  else originalWarn(...args);
};

let failures = 0;
const rows = [];

for (const entry of pages.pages) {
  try {
    const payload = await fetch(
      `${API}/api/content/page?route=${encodeURIComponent(entry.path)}`,
    ).then((response) => response.json());

    const html = render(payload.sections, site.settings);
    const bad = html.includes("undefined") || html.includes("NaN");
    const ok = html.length > 400 && !bad;
    if (!ok) failures += 1;
    rows.push([entry.path, payload.sections.length, html.length, ok ? "ok" : "FAIL"]);
  } catch (error) {
    failures += 1;
    rows.push([entry.path, 0, 0, `ERROR ${error.message}`]);
  }
}

console.warn = originalWarn;

const width = Math.max(...rows.map((row) => row[0].length)) + 2;
for (const [route, sections, bytes, status] of rows) {
  console.log(`${route.padEnd(width)} ${String(sections).padStart(2)} sections  ${String(bytes).padStart(6)} bytes  ${status}`);
}

if (missing.size) {
  console.log(`\nMissing renderers: ${[...missing].join(", ")}`);
  failures += missing.size;
}

console.log(`\n${rows.length} pages, ${failures} failures`);

await rm("tmp-ssr-entry.jsx", { force: true });
await rm("tmp-ssr.mjs", { force: true });
process.exit(failures ? 1 : 0);
