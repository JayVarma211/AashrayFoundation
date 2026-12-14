/**
 * SSR smoke test for the admin components (catches render-time crashes).
 * Requires the API server: npm run dev:api
 */
import { build } from "esbuild";
import { writeFile, rm } from "node:fs/promises";

const API = process.env.SMOKE_API || "http://127.0.0.1:8787";

await writeFile(
  "tmp-admin-entry.jsx",
  `
import React from "react";
import { renderToString } from "react-dom/server";
import { MemoryRouter } from "react-router-dom";
import AdminLogin from "./client/src/admin/AdminLogin";
import SectionEditor from "./client/src/admin/SectionEditor";
import ItemEditor from "./client/src/admin/ItemEditor";

export function renderLogin() {
  return renderToString(React.createElement(MemoryRouter, null,
    React.createElement(AdminLogin, { onLogin: () => {} })
  ));
}

export function renderSection(section) {
  return renderToString(React.createElement(MemoryRouter, null,
    React.createElement(SectionEditor, {
      section,
      onSaved: () => {},
      onPickImage: async () => null,
    })
  ));
}

export function renderItem(item) {
  return renderToString(React.createElement(MemoryRouter, null,
    React.createElement(ItemEditor, {
      item,
      onSaved: () => {},
      onCancel: () => {},
      onPickImage: async () => null,
    })
  ));
}
`,
);

await build({
  entryPoints: ["tmp-admin-entry.jsx"],
  bundle: true,
  platform: "node",
  format: "esm",
  jsx: "automatic",
  outfile: "tmp-admin.mjs",
  loader: { ".css": "empty" },
  define: { "import.meta.env": "{}" },
  external: ["react", "react-dom", "react-dom/server", "react-router-dom", "react/jsx-runtime"],
  logLevel: "silent",
});

const { renderLogin, renderSection, renderItem } = await import(
  new URL(`../tmp-admin.mjs?t=${Date.now()}`, import.meta.url).href
);

let failures = 0;

function check(label, html, expected) {
  const ok = html.length > 100 && (!expected || html.includes(expected));
  if (!ok) failures += 1;
  console.log(`  ${ok ? "ok  " : "FAIL"} ${label} (${html.length} bytes)`);
}

const login = renderLogin();
check("login form", login, "Sign in");

const page = await fetch(`${API}/api/content/page?route=/`).then((response) => response.json());
for (const section of page.sections) {
  try {
    const html = renderSection(section);
    check(`section:${section.type}`, html, "Items");
  } catch (error) {
    failures += 1;
    console.log(`  FAIL section:${section.type} — ${error.message}`);
  }
}

const withItems = page.sections.find((section) => section.items.length);
if (withItems) {
  try {
    const html = renderItem(withItems.items[0]);
    check(`item:${withItems.type}`, html, "Save item");
  } catch (error) {
    failures += 1;
    console.log(`  FAIL item:${withItems.type} — ${error.message}`);
  }
}

console.log(`\n${failures} failures`);

await rm("tmp-admin-entry.jsx", { force: true });
await rm("tmp-admin.mjs", { force: true });
process.exit(failures ? 1 : 0);
