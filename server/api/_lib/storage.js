import { randomUUID } from "node:crypto";
import {
  S3Client,
  PutObjectCommand,
  HeadObjectCommand,
  DeleteObjectCommand,
} from "@aws-sdk/client-s3";
import { getSignedUrl } from "@aws-sdk/s3-request-presigner";
import { env } from "./env.js";

let s3;

function client() {
  if (!s3) {
    s3 = new S3Client({
      region: env.storage.region,
      endpoint: env.storage.endpoint,
      credentials: {
        accessKeyId: env.storage.accessKeyId,
        secretAccessKey: env.storage.secretAccessKey,
      },
      forcePathStyle: true, // required by Neon Object Storage
    });
  }
  return s3;
}

function encodeKey(key) {
  return key.split("/").map(encodeURIComponent).join("/");
}

/** Public (anonymous read) URL for an object in the public_read bucket. */
export function publicUrl(key) {
  return `${env.storage.endpoint}/${env.storage.bucket}/${encodeKey(key)}`;
}

/**
 * The browser uploads straight to storage, so large files never pass through
 * a serverless function (Vercel caps request bodies around 4.5 MB).
 */
export async function presignUpload({ key, contentType, expiresIn = 600 }) {
  const cacheControl = "public, max-age=31536000, immutable";
  const command = new PutObjectCommand({
    Bucket: env.storage.bucket,
    Key: key,
    ContentType: contentType,
    CacheControl: cacheControl,
  });
  const url = await getSignedUrl(client(), command, { expiresIn });
  return {
    url,
    headers: { "Content-Type": contentType, "Cache-Control": cacheControl },
  };
}

export async function headObject(key) {
  const result = await client().send(
    new HeadObjectCommand({ Bucket: env.storage.bucket, Key: key }),
  );
  return {
    size: Number(result.ContentLength || 0),
    contentType: result.ContentType || null,
  };
}

export async function deleteObject(key) {
  await client().send(new DeleteObjectCommand({ Bucket: env.storage.bucket, Key: key }));
}

export function buildObjectKey({ kind, filename }) {
  const now = new Date();
  const yyyy = now.getUTCFullYear();
  const mm = String(now.getUTCMonth() + 1).padStart(2, "0");
  const safeName =
    String(filename || "")
      .toLowerCase()
      .replace(/[^a-z0-9.]+/g, "-")
      .replace(/^[-.]+|[-.]+$/g, "")
      .slice(-64) || "file";
  return `${kind}/${yyyy}/${mm}/${randomUUID()}-${safeName}`;
}
