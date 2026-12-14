/**
 * Applies the Cloudinary migration manifest to Postgres:
 * - rewrites every legacy media row to its Cloudinary public_id + URLs
 * - imports previously unused images into the media library
 * - replaces /images/... strings inside app_settings
 *
 *   npm run media:apply-db
 */
import { readFile } from "node:fs/promises";
import path from "node:path";
import { neon } from "@neondatabase/serverless";
import { deliveryUrls } from "../api/_lib/cloudinary.js";

const sql = neon(process.env.DATABASE_URL);
const manifest = JSON.parse(
  await readFile("server/db/cloudinary-manifest.json", "utf8"),
);

function mimeFor(format) {
  if (format === "png") return "image/png";
  if (format === "webp") return "image/webp";
  return "image/jpeg";
}

function titleFor(local) {
  const base = path.basename(local).replace(/\.[^.]+$/, "");
  return base.replace(/[-_]+/g, " ").replace(/\b\w/g, (char) => char.toUpperCase());
}

function replaceDeep(value, map) {
  if (typeof value === "string") return map[value] ?? value;
  if (Array.isArray(value)) return value.map((item) => replaceDeep(item, map));
  if (value && typeof value === "object") {
    return Object.fromEntries(
      Object.entries(value).map(([key, item]) => [key, replaceDeep(item, map)]),
    );
  }
  return value;
}

const urlMap = {};
let updated = 0;
let inserted = 0;
let failed = 0;

for (const entry of Object.values(manifest)) {
  const urls = deliveryUrls(entry.secureUrl);
  urlMap[entry.local] = urls.url;

  try {
    const rows = await sql`
      update media
      set storage_key = ${entry.publicId},
          url = ${urls.url},
          thumb_url = ${urls.thumbUrl},
          width = ${entry.width ?? null},
          height = ${entry.height ?? null},
          size_bytes = ${entry.bytes ?? null},
          mime = ${mimeFor(entry.format)},
          source = ${"cloudinary"},
          updated_at = now()
      where url = ${entry.local}
      returning id
    `;

    if (rows.length) {
      updated += 1;
      continue;
    }

    const [created] = await sql`
      insert into media (storage_key, url, thumb_url, kind, mime, size_bytes,
        width, height, title, source)
      values (${entry.publicId}, ${urls.url}, ${urls.thumbUrl}, ${"image"},
        ${mimeFor(entry.format)}, ${entry.bytes ?? null}, ${entry.width ?? null},
        ${entry.height ?? null}, ${titleFor(entry.local)}, ${"cloudinary"})
      on conflict (storage_key) do nothing
      returning id
    `;
    if (created) inserted += 1;
  } catch (error) {
    failed += 1;
    console.error(`FAILED ${entry.local}: ${error.message}`);
  }
}

console.log(`Media rows: ${updated} updated, ${inserted} inserted, ${failed} failed.`);

// Rewrite settings that hold image paths (logo, QR, SEO image, …)
const settings = await sql`select key, value from app_settings`;
let settingsChanged = 0;

for (const row of settings) {
  const next = replaceDeep(row.value, urlMap);
  if (JSON.stringify(next) !== JSON.stringify(row.value)) {
    await sql`
      update app_settings set value = ${JSON.stringify(next)}::jsonb, updated_at = now()
      where key = ${row.key}
    `;
    settingsChanged += 1;
  }
}

console.log(`Settings updated: ${settingsChanged}.`);

// Rewrite stale image paths stored inside section items and section settings
const items = await sql`
  select id, data from section_items where data::text like '%/images/%'
`;
let itemsChanged = 0;
for (const item of items) {
  const next = replaceDeep(item.data, urlMap);
  if (JSON.stringify(next) !== JSON.stringify(item.data)) {
    await sql`update section_items set data = ${JSON.stringify(next)}::jsonb where id = ${item.id}`;
    itemsChanged += 1;
  }
}

const sections = await sql`
  select id, settings from sections where settings::text like '%/images/%'
`;
let sectionsChanged = 0;
for (const section of sections) {
  const next = replaceDeep(section.settings, urlMap);
  if (JSON.stringify(next) !== JSON.stringify(section.settings)) {
    await sql`update sections set settings = ${JSON.stringify(next)}::jsonb where id = ${section.id}`;
    sectionsChanged += 1;
  }
}

console.log(`Content JSON updated: ${itemsChanged} items, ${sectionsChanged} sections.`);

const [left] = await sql`
  select count(*)::int as count from media where url like '/images/%'
`;
console.log(`Legacy /images/ media rows remaining: ${left.count}.`);
