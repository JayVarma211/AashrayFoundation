/**
 * Vercel only serves serverless functions from a root-level /api directory, so
 * this single file is the adapter. The actual backend lives in server/api.
 *
 *   /api/content/*  -> server/api/content/[...path].js
 *   /api/admin/*    -> server/api/admin/[...path].js
 *   /api/forms/*    -> server/api/forms/[...path].js
 */
import content from "../server/api/content/[...path].js";
import admin from "../server/api/admin/[...path].js";
import forms from "../server/api/forms/[...path].js";
import { sendJson } from "../server/api/_lib/http.js";

const handlers = { content, admin, forms };

export default function handler(req, res) {
  const raw = req.query?.path;
  const segments = Array.isArray(raw)
    ? raw.filter(Boolean)
    : String(raw || "")
        .split("/")
        .filter(Boolean);

  const [namespace, ...rest] = segments;
  const target = handlers[namespace];

  if (!target) {
    return sendJson(res, 404, { error: `Unknown API namespace: ${namespace || "(none)"}` });
  }

  req.query = { ...req.query, path: rest };
  return target(req, res);
}
