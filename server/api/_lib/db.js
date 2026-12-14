import { neon } from "@neondatabase/serverless";
import { env } from "./env.js";

let client;

/** Lazily create the Neon HTTP client (no sockets, works on serverless). */
export function db() {
  if (!client) client = neon(env.databaseUrl);
  return client;
}

/* -------------------------------------------------------------------------- */
/* Public reads                                                               */
/* -------------------------------------------------------------------------- */

/** Full published page payload for the public site, sections + visible items. */
export async function getPublicPage(route) {
  const sql = db();

  const [page] = await sql`
    select id, path, name, nav_label, seo_title, seo_description, is_published
    from pages
    where path = ${route} and is_published = true
  `;
  if (!page) return null;

  const [sections, items] = await Promise.all([
    sql`
      select s.id, s.type, s.anchor, s.eyebrow, s.heading, s.subheading, s.body,
             s.sort_order, s.settings, s.image_alt,
             m.url        as image_url,
             m.thumb_url  as image_thumb_url,
             m.alt        as image_alt_text,
             m.width      as image_width,
             m.height     as image_height,
             mm.url       as mobile_image_url
      from sections s
      left join media m  on m.id  = s.image_id
      left join media mm on mm.id = s.mobile_image_id
      where s.page_id = ${page.id} and s.is_visible = true
      order by s.sort_order, s.created_at
    `,
    sql`
      select si.id, si.section_id, si.data, si.sort_order,
             m.url        as image_url,
             m.thumb_url  as image_thumb_url,
             m.alt        as image_alt_text,
             m.width      as image_width,
             m.height     as image_height,
             mm.url       as mobile_image_url
      from section_items si
      join sections s    on s.id  = si.section_id
      left join media m  on m.id  = si.image_id
      left join media mm on mm.id = si.mobile_image_id
      where s.page_id = ${page.id} and s.is_visible = true and si.is_visible = true
      order by si.sort_order, si.created_at
    `,
  ]);

  return { page, sections: attachItems(sections, items) };
}

export async function listPublicPages() {
  return db()`
    select path, name, nav_label
    from pages
    where is_published = true
    order by sort_order, name
  `;
}

/**
 * Public settings only. Admin-only keys have is_public = false and are never
 * returned here.
 */
export async function getPublicSettings() {
  const rows = await db()`
    select key, value from app_settings where is_public = true order by key
  `;
  return Object.fromEntries(rows.map((row) => [row.key, row.value]));
}

/** Tiny content version used for cache-busting on the client. */
export async function getContentVersion() {
  const [row] = await db()`select value from content_meta where key = 'version'`;
  return row?.value?.value ?? 0;
}

/* -------------------------------------------------------------------------- */
/* Admin reads                                                                */
/* -------------------------------------------------------------------------- */

export async function listAdminPages() {
  return db()`
    select p.id, p.path, p.name, p.nav_label, p.is_published, p.sort_order,
           p.updated_at,
           (select count(*) from sections s where s.page_id = p.id)::int as section_count
    from pages p
    order by p.sort_order, p.name
  `;
}

export async function getAdminPage(where) {
  const sql = db();
  const [page] = where.id
    ? await sql`select * from pages where id = ${where.id}`
    : await sql`select * from pages where path = ${where.route}`;
  if (!page) return null;

  const [sections, items] = await Promise.all([
    sql`
      select s.*,
             m.url        as image_url,
             m.thumb_url  as image_thumb_url,
             m.alt        as image_alt_text,
             m.width      as image_width,
             m.height     as image_height,
             mm.url       as mobile_image_url
      from sections s
      left join media m  on m.id  = s.image_id
      left join media mm on mm.id = s.mobile_image_id
      where s.page_id = ${page.id}
      order by s.sort_order, s.created_at
    `,
    sql`
      select si.*,
             m.url        as image_url,
             m.thumb_url  as image_thumb_url,
             m.alt        as image_alt_text,
             m.width      as image_width,
             m.height     as image_height,
             mm.url       as mobile_image_url
      from section_items si
      join sections s    on s.id  = si.section_id
      left join media m  on m.id  = si.image_id
      left join media mm on mm.id = si.mobile_image_id
      where s.page_id = ${page.id}
      order by si.sort_order, si.created_at
    `,
  ]);

  return { page, sections: attachItems(sections, items) };
}

export async function getBootstrap() {
  const sql = db();
  const [counts] = await sql`
    select
      (select count(*) from pages)::int          as pages,
      (select count(*) from sections)::int       as sections,
      (select count(*) from section_items)::int  as items,
      (select count(*) from media)::int          as media,
      (select count(*) from form_submissions where status = 'new')::int as new_submissions
  `;
  return { counts, pages: await listAdminPages() };
}

export async function nextSectionOrder(pageId) {
  const [row] = await db()`
    select coalesce(max(sort_order), -1) + 1 as next
    from sections where page_id = ${pageId}
  `;
  return row?.next ?? 0;
}

export async function nextItemOrder(sectionId) {
  const [row] = await db()`
    select coalesce(max(sort_order), -1) + 1 as next
    from section_items where section_id = ${sectionId}
  `;
  return row?.next ?? 0;
}

/* -------------------------------------------------------------------------- */
/* Misc                                                                       */
/* -------------------------------------------------------------------------- */

function attachItems(sections, items) {
  const grouped = new Map();
  for (const item of items) {
    if (!grouped.has(item.section_id)) grouped.set(item.section_id, []);
    grouped.get(item.section_id).push(item);
  }
  return sections.map((section) => ({
    ...section,
    items: grouped.get(section.id) || [],
  }));
}

export async function writeAudit(sql, { adminId, action, entity, entityId, diff }) {
  await sql`
    insert into audit_log (admin_id, action, entity, entity_id, diff)
    values (${adminId || null}, ${action}, ${entity}, ${entityId || null},
            ${diff ? JSON.stringify(diff) : null}::jsonb)
  `;
}
