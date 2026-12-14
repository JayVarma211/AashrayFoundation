import { createHash } from "node:crypto";

/**
 * Cloudinary integration.
 *
 * All uploads are signed server-side; the API secret never reaches the browser.
 * Files are delivered through the Cloudinary CDN with automatic format/quality
 * transforms.
 */

function read(name) {
  const value = process.env[name];
  if (!value) throw new Error(`[cloudinary] Missing environment variable: ${name}`);
  return value.replace(/^"(.*)"$/, "$1");
}

export function cloudinaryConfig() {
  return {
    cloudName: read("CLOUDINARY_CLOUD_NAME"),
    apiKey: read("CLOUDINARY_API_KEY"),
    apiSecret: read("CLOUDINARY_API_SECRET"),
    folder: (process.env.CLOUDINARY_FOLDER || "ashray").replace(/^\/+|\/+$/g, ""),
  };
}

/** Cloudinary signature: sha1(sorted `key=value&…` + api_secret). */
export function signParams(params, apiSecret) {
  const toSign = Object.keys(params)
    .sort()
    .map((key) => `${key}=${params[key]}`)
    .join("&");
  return createHash("sha1").update(`${toSign}${apiSecret}`).digest("hex");
}

/**
 * Params for a browser upload to `<folder>/uploads`.
 * The browser sends exactly `folder` and `timestamp` alongside the signature.
 */
export function createUploadSignature({ folder } = {}) {
  const config = cloudinaryConfig();
  const timestamp = Math.floor(Date.now() / 1000);
  const params = {
    folder: folder || `${config.folder}/uploads`,
    timestamp,
  };

  return {
    cloudName: config.cloudName,
    apiKey: config.apiKey,
    timestamp,
    folder: params.folder,
    signature: signParams(params, config.apiSecret),
    uploadUrl: `https://api.cloudinary.com/v1_1/${config.cloudName}/auto/upload`,
  };
}

/**
 * Server-side upload (used by the one-time migration script).
 * Returns the Cloudinary response: public_id, secure_url, width, height, …
 */
export async function uploadBuffer({
  buffer,
  filename,
  contentType,
  folder,
  publicId,
  tags,
}) {
  const config = cloudinaryConfig();
  const timestamp = Math.floor(Date.now() / 1000);
  const params = { folder, timestamp };
  if (publicId) params.public_id = publicId;
  if (tags) params.tags = tags;

  const form = new FormData();
  form.append("file", new Blob([buffer], { type: contentType }), filename);
  for (const [key, value] of Object.entries(params)) form.append(key, String(value));
  form.append("api_key", config.apiKey);
  form.append("signature", signParams(params, config.apiSecret));

  const response = await fetch(
    `https://api.cloudinary.com/v1_1/${config.cloudName}/auto/upload`,
    { method: "POST", body: form },
  );

  const payload = await response.json().catch(() => ({}));
  if (!response.ok) {
    throw new Error(payload?.error?.message || `Cloudinary upload failed (${response.status})`);
  }
  return payload;
}

/** Delete an asset through the Admin API. */
export async function destroyAsset({ publicId, resourceType = "image" }) {
  const config = cloudinaryConfig();
  const auth = Buffer.from(`${config.apiKey}:${config.apiSecret}`).toString("base64");
  const url =
    `https://api.cloudinary.com/v1_1/${config.cloudName}/resources/${resourceType}/upload` +
    `?public_ids[]=${encodeURIComponent(publicId)}`;

  const response = await fetch(url, {
    method: "DELETE",
    headers: { Authorization: `Basic ${auth}` },
  });

  if (!response.ok && response.status !== 404) {
    const payload = await response.json().catch(() => ({}));
    throw new Error(payload?.error?.message || `Cloudinary delete failed (${response.status})`);
  }
  return true;
}

/** Insert delivery transforms into a secure URL. */
export function withTransform(secureUrl, transform) {
  if (!secureUrl || !secureUrl.includes("/upload/")) return secureUrl;
  return secureUrl.replace("/upload/", `/upload/${transform}/`);
}

export const TRANSFORMS = {
  full: "f_auto,q_auto,w_1920,c_limit",
  thumb: "f_auto,q_auto,w_800,c_limit",
  code: "f_auto,q_auto,w_1600,c_limit",
};

export function deliveryUrls(secureUrl) {
  return {
    url: withTransform(secureUrl, TRANSFORMS.full),
    thumbUrl: withTransform(secureUrl, TRANSFORMS.thumb),
    codeUrl: withTransform(secureUrl, TRANSFORMS.code),
  };
}

/** Extract a public_id from a Cloudinary delivery URL (transforms included). */
export function publicIdFromUrl(url) {
  const marker = "/upload/";
  const index = url.indexOf(marker);
  if (index === -1) return url;
  const parts = url.slice(index + marker.length).split("/").filter(Boolean);
  while (parts.length && (/^[a-z]{1,3}_[^/]*$/i.test(parts[0]) || /^v\d+$/.test(parts[0]))) {
    parts.shift();
  }
  return parts.join("/").replace(/\.[a-z0-9]+$/i, "");
}
