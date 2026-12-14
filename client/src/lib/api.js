/**
 * Frontend helpers for the content API.
 *
 * In development Vite proxies /api to the local API server (port 8787), so
 * relative URLs work the same locally and on Vercel.
 *
 * Set VITE_API_BASE only if the API is hosted on another origin.
 */

const BASE = import.meta.env.VITE_API_BASE ?? "";

export class ApiError extends Error {
  constructor(status, payload) {
    super(payload?.error || `Request failed with status ${status}`);
    this.name = "ApiError";
    this.status = status;
    this.details = payload?.details;
  }
}

async function request(path, { method = "GET", body, signal, headers = {} } = {}) {
  const response = await fetch(`${BASE}${path}`, {
    method,
    signal,
    credentials: "include",
    headers: {
      Accept: "application/json",
      ...(body !== undefined ? { "Content-Type": "application/json" } : {}),
      ...headers,
    },
    body: body !== undefined ? JSON.stringify(body) : undefined,
  });

  const payload = await response.json().catch(() => ({}));
  if (!response.ok) throw new ApiError(response.status, payload);
  return payload;
}

/* -------------------------------------------------------------------------- */
/* Public content                                                            */
/* -------------------------------------------------------------------------- */

export const getSiteContent = (signal) => request("/api/content/site", { signal });

export const getPageList = (signal) => request("/api/content/pages", { signal });

export const getPageContent = (route, signal) =>
  request(`/api/content/page?route=${encodeURIComponent(route)}`, { signal });

export const submitForm = (type, body) =>
  request(`/api/forms/${type}`, { method: "POST", body });

/* -------------------------------------------------------------------------- */
/* Admin                                                                     */
/* -------------------------------------------------------------------------- */

export const adminLogin = (email, password) =>
  request("/api/admin/login", { method: "POST", body: { email, password } });

export const adminLogout = () => request("/api/admin/logout", { method: "POST", body: {} });

export const adminMe = (signal) => request("/api/admin/me", { signal });

export const adminBootstrap = (signal) => request("/api/admin/bootstrap", { signal });

export const adminListPages = (signal) => request("/api/admin/pages", { signal });

export const adminCreatePage = (payload) =>
  request("/api/admin/pages", { method: "POST", body: payload });

export const adminUpdatePage = (patch) =>
  request("/api/admin/pages", { method: "PATCH", body: patch });

export const adminDeletePage = (id) =>
  request(`/api/admin/pages?id=${id}`, { method: "DELETE" });

export const adminGetPage = ({ id, route }, signal) =>
  request(`/api/admin/page?${id ? `id=${id}` : `route=${encodeURIComponent(route)}`}`, { signal });

export const adminDuplicateSection = (id) =>
  request("/api/admin/sections/duplicate", { method: "POST", body: { id } });

export const adminDuplicateItem = (id) =>
  request("/api/admin/items/duplicate", { method: "POST", body: { id } });

export const adminPatchSection = (patch) =>
  request("/api/admin/sections", { method: "PATCH", body: patch });

export const adminCreateSection = (section) =>
  request("/api/admin/sections", { method: "POST", body: section });

export const adminDeleteSection = (id) =>
  request(`/api/admin/sections?id=${id}`, { method: "DELETE" });

export const adminReorderSections = (ids) =>
  request("/api/admin/sections/reorder", { method: "POST", body: { ids } });

export const adminCreateItem = (item) =>
  request("/api/admin/items", { method: "POST", body: item });

export const adminPatchItem = (patch) =>
  request("/api/admin/items", { method: "PATCH", body: patch });

export const adminDeleteItem = (id) =>
  request(`/api/admin/items?id=${id}`, { method: "DELETE" });

export const adminReorderItems = (ids) =>
  request("/api/admin/items/reorder", { method: "POST", body: { ids } });

export const adminListMedia = (params = {}, signal) => {
  const query = new URLSearchParams(
    Object.entries(params).filter(([, value]) => value !== undefined && value !== ""),
  ).toString();
  return request(`/api/admin/media${query ? `?${query}` : ""}`, { signal });
};

/**
 * Full browser → storage → database upload. Returns the media row.
 * `file` is a File from an <input type="file">.
 */
export async function uploadMedia(file, { alt, title, width, height } = {}) {
  const sign = await request("/api/admin/media/sign", {
    method: "POST",
    body: { filename: file.name, contentType: file.type, size: file.size },
  });

  const put = await fetch(sign.uploadUrl, {
    method: "PUT",
    headers: sign.headers,
    body: file,
  });

  if (!put.ok) throw new ApiError(put.status, { error: "Upload to storage failed" });

  const { media } = await request("/api/admin/media/complete", {
    method: "POST",
    body: {
      key: sign.key,
      contentType: file.type,
      width,
      height,
      alt: alt ?? null,
      title: title ?? file.name,
    },
  });

  return media;
}

export const adminPatchMedia = (patch) =>
  request("/api/admin/media", { method: "PATCH", body: patch });

export const adminDeleteMedia = (id) =>
  request(`/api/admin/media?id=${id}`, { method: "DELETE" });

export const adminGetSettings = (signal) => request("/api/admin/settings", { signal });

export const adminSaveSettings = (items) =>
  request("/api/admin/settings", { method: "PUT", body: { items } });

export const adminListSubmissions = (params = {}, signal) => {
  const query = new URLSearchParams(
    Object.entries(params).filter(([, value]) => value !== undefined && value !== ""),
  ).toString();
  return request(`/api/admin/submissions${query ? `?${query}` : ""}`, { signal });
};

export const adminUpdateSubmission = (id, status) =>
  request("/api/admin/submissions", { method: "PATCH", body: { id, status } });
