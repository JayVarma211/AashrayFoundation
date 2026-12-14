/**
 * Seeds the current website content into Neon.
 *
 *   npm run db:seed                 first run only (skips pages that have sections)
 *   npm run db:seed -- --force      wipe and re-seed every page's sections
 *   npm run db:seed -- --reset-admin  reset the admin password from .env.local
 */
import { neon } from "@neondatabase/serverless";
import { hashPassword } from "../api/_lib/auth.js";
import { publicIdFromUrl, withTransform, TRANSFORMS } from "../api/_lib/cloudinary.js";
import { pages, settings } from "./seed-data.js";

if (!process.env.DATABASE_URL) {
  console.error("DATABASE_URL is missing. Run with an env file: node --env-file=.env.local db/seed.mjs");
  process.exit(1);
}

const sql = neon(process.env.DATABASE_URL);
const force = process.argv.includes("--force");
const resetAdmin = process.argv.includes("--reset-admin");

const mediaCache = new Map();

async function ensureMedia(url, alt) {
  if (!url) return null;
  if (mediaCache.has(url)) return mediaCache.get(url);

  const isCloudinary = url.startsWith("https://res.cloudinary.com/");
  const key = isCloudinary ? publicIdFromUrl(url) : `legacy:${url}`;
  const kind = /\.pdf($|\?)/i.test(url) ? "pdf" : "image";
  const thumb = isCloudinary ? withTransform(url, TRANSFORMS.thumb) : null;

  const [row] = await sql`
    insert into media (storage_key, url, thumb_url, kind, source, alt)
    values (${key}, ${url}, ${thumb}, ${kind}, ${isCloudinary ? "cloudinary" : "legacy"}, ${alt ?? null})
    on conflict (storage_key) do update set url = excluded.url, thumb_url = excluded.thumb_url
    returning id
  `;
  mediaCache.set(url, row.id);
  return row.id;
}

async function seedAdmin() {
  const email = process.env.ADMIN_EMAIL;
  const password = process.env.ADMIN_SEED_PASSWORD;

  if (!email || !password) {
    console.log("· admin: skipped (ADMIN_EMAIL / ADMIN_SEED_PASSWORD not set)");
    return;
  }

  const [existing] = await sql`
    select id from admin_users where lower(email) = lower(${email})
  `;

  if (existing && !resetAdmin) {
    console.log(`· admin: ${email} already exists (use --reset-admin to reset the password)`);
    return;
  }

  const hash = await hashPassword(password);

  if (existing) {
    await sql`
      update admin_users
      set password_hash = ${hash}, is_active = true, updated_at = now()
      where id = ${existing.id}
    `;
    console.log(`· admin: password reset for ${email}`);
  } else {
    await sql`
      insert into admin_users (email, name, password_hash, role)
      values (${email}, ${"Administrator"}, ${hash}, ${"admin"})
    `;
    console.log(`· admin: created ${email}`);
  }
}

async function seedSettings() {
  for (const item of settings) {
    await sql`
      insert into app_settings (key, value, is_public)
      values (${item.key}, ${JSON.stringify(item.value)}::jsonb, ${item.is_public ?? false})
      on conflict (key) do update
        set value = excluded.value,
            is_public = excluded.is_public,
            updated_at = now()
    `;
    console.log(`· settings: ${item.key}`);
  }
}

async function seedPage(def, index) {
  const [page] = await sql`
    insert into pages (path, name, nav_label, seo_title, seo_description, sort_order)
    values (${def.path}, ${def.name}, ${def.nav_label ?? null},
            ${def.seo_title ?? null}, ${def.seo_description ?? null}, ${index})
    on conflict (path) do update
      set name = excluded.name,
          nav_label = excluded.nav_label,
          seo_title = excluded.seo_title,
          seo_description = excluded.seo_description
    returning *
  `;

  const [{ count }] = await sql`
    select count(*)::int as count from sections where page_id = ${page.id}
  `;

  if (count > 0 && !force) {
    console.log(`· page: ${def.path} (${count} sections, skipped)`);
    return;
  }

  if (force) {
    await sql`delete from sections where page_id = ${page.id}`;
  }

  let sectionCount = 0;
  let itemCount = 0;

  for (const [sectionIndex, section] of (def.sections ?? []).entries()) {
    const imageId = await ensureMedia(section.image, section.image_alt);
    const mobileImageId = await ensureMedia(section.mobileImage, section.image_alt);

    const [row] = await sql`
      insert into sections (page_id, type, anchor, eyebrow, heading, subheading,
        body, image_id, mobile_image_id, image_alt, sort_order, settings)
      values (${page.id}, ${section.type}, ${section.anchor ?? null},
        ${section.eyebrow ?? null}, ${section.heading ?? null},
        ${section.subheading ?? null}, ${section.body ?? null},
        ${imageId}, ${mobileImageId}, ${section.image_alt ?? null},
        ${sectionIndex}, ${JSON.stringify(section.settings ?? {})}::jsonb)
      returning id
    `;
    sectionCount += 1;

    for (const [itemIndex, item] of (section.items ?? []).entries()) {
      const itemImageId = await ensureMedia(item.image, item.data?.title);
      await sql`
        insert into section_items (section_id, data, image_id, sort_order)
        values (${row.id}, ${JSON.stringify(item.data ?? {})}::jsonb, ${itemImageId}, ${itemIndex})
      `;
      itemCount += 1;
    }
  }

  console.log(`· page: ${def.path} (${sectionCount} sections, ${itemCount} items)`);
}

async function bumpVersion() {
  await sql`
    insert into content_meta (key, value)
    values ('version', '{"value":1}'::jsonb)
    on conflict (key) do update
      set value = jsonb_build_object(
            'value', coalesce((content_meta.value ->> 'value')::int, 0) + 1
          ),
          updated_at = now()
  `;
}

async function main() {
  console.log("\nSeeding Ashray Foundation content\n");

  await seedAdmin();
  await seedSettings();

  for (const [index, page] of pages.entries()) {
    await seedPage(page, index);
  }

  await bumpVersion();

  const [{ pages: pageCount, sections, items }] = await sql`
    select (select count(*) from pages)::int as pages,
           (select count(*) from sections)::int as sections,
           (select count(*) from section_items)::int as items
  `;

  console.log(`\nDone: ${pageCount} pages, ${sections} sections, ${items} items, ${mediaCache.size} media rows.\n`);
}

main().catch((error) => {
  console.error("\nSeed failed:", error);
  process.exit(1);
});
