/**
 * Rewrites every hardcoded /images/... reference in the app to its Cloudinary
 * URL, using the migration manifest.
 *
 *   npm run media:apply-code
 */
import { readFile, writeFile, readdir } from "node:fs/promises";
import path from "node:path";
import { deliveryUrls } from "../api/_lib/cloudinary.js";

const manifest = JSON.parse(
  await readFile("server/db/cloudinary-manifest.json", "utf8"),
);

const map = {};
for (const entry of Object.values(manifest)) {
  map[entry.local] = deliveryUrls(entry.secureUrl).codeUrl;
}

const keys = Object.keys(map).sort((a, b) => b.length - a.length);

async function walk(dir, extensions) {
  const entries = await readdir(dir, { withFileTypes: true });
  const files = [];
  for (const entry of entries) {
    const full = path.join(dir, entry.name);
    if (entry.isDirectory()) files.push(...(await walk(full, extensions)));
    else if (extensions.some((ext) => full.endsWith(ext))) files.push(full);
  }
  return files;
}

const files = [
  ...(await walk("client/src", [".js", ".jsx", ".css"])),
  "client/index.html",
  "server/db/seed-data.js",
];

let touched = 0;
let replacements = 0;

for (const file of files) {
  let source = await readFile(file, "utf8");
  const original = source;
  let count = 0;

  for (const key of keys) {
    if (!source.includes(key)) continue;
    const parts = source.split(key);
    count += parts.length - 1;
    source = parts.join(map[key]);
  }

  if (source !== original) {
    await writeFile(file, source);
    touched += 1;
    replacements += count;
    console.log(`${file}  (${count})`);
  }
}

console.log(`\n${replacements} replacements in ${touched} files.`);

const leftovers = [];
for (const file of files) {
  const source = await readFile(file, "utf8");
  if (source.includes("/images/")) leftovers.push(file);
}

if (leftovers.length) {
  console.log(`\nStill contains /images/ (review manually):`);
  for (const file of leftovers) console.log(`  ${file}`);
} else {
  console.log("No /images/ references left in app code.");
}
