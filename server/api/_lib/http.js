/**
 * Small HTTP helpers that work both on Vercel serverless functions and on the
 * local Node dev server (server/dev.mjs).
 */

export class HttpError extends Error {
  constructor(status, message, details) {
    super(message);
    this.name = "HttpError";
    this.status = status;
    this.details = details;
  }
}

export function sendJson(res, status, body, headers = {}) {
  const payload = JSON.stringify(body);
  res.statusCode = status;
  res.setHeader("Content-Type", "application/json; charset=utf-8");
  res.setHeader("Content-Length", Buffer.byteLength(payload));
  res.setHeader("X-Content-Type-Options", "nosniff");
  for (const [key, value] of Object.entries(headers)) res.setHeader(key, value);
  res.end(payload);
}

export function sendNoContent(res, headers = {}) {
  res.statusCode = 204;
  for (const [key, value] of Object.entries(headers)) res.setHeader(key, value);
  res.end();
}

/**
 * Vercel pre-parses JSON bodies into req.body; the dev server leaves the
 * stream untouched. This handles both.
 */
export async function readJson(req, limitBytes = 2 * 1024 * 1024) {
  if (req.body && typeof req.body === "object" && !Buffer.isBuffer(req.body)) {
    return req.body;
  }
  if (typeof req.body === "string" && req.body.length) {
    try {
      return JSON.parse(req.body);
    } catch {
      throw new HttpError(400, "Invalid JSON body");
    }
  }

  const chunks = [];
  let size = 0;
  for await (const chunk of req) {
    size += chunk.length;
    if (size > limitBytes) throw new HttpError(413, "Request body too large");
    chunks.push(chunk);
  }
  if (!chunks.length) return {};
  try {
    return JSON.parse(Buffer.concat(chunks).toString("utf8"));
  } catch {
    throw new HttpError(400, "Invalid JSON body");
  }
}

/** Catch-all route segments: api/<prefix>/[...path].js -> req.query.path */
export function pathSegments(req) {
  const value = req.query?.path;
  if (Array.isArray(value)) return value.filter(Boolean);
  if (typeof value === "string") return value.split("/").filter(Boolean);
  return [];
}

export function clientIp(req) {
  const forwarded = req.headers["x-forwarded-for"];
  if (typeof forwarded === "string" && forwarded.length) {
    return forwarded.split(",")[0].trim();
  }
  return req.socket?.remoteAddress || "unknown";
}

/** Wraps a handler so thrown HttpErrors become JSON responses. */
export function handle(fn) {
  return async function wrapped(req, res) {
    try {
      await fn(req, res);
    } catch (error) {
      if (error instanceof HttpError) {
        sendJson(res, error.status, {
          error: error.message,
          ...(error.details ? { details: error.details } : {}),
        });
        return;
      }
      console.error("[api] unhandled error:", error);
      sendJson(res, 500, { error: "Internal server error" });
    }
  };
}

export function methodNotAllowed(res, allowed) {
  sendJson(
    res,
    405,
    { error: `Method not allowed. Use ${allowed.join(", ")}.` },
    { Allow: allowed.join(", ") },
  );
}
