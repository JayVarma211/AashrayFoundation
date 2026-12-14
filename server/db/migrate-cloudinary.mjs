/**
 * One-time migration: compress every image in client/public/images and upload
 * it to Cloudinary under the `ashray` folder.
 *
 *   npm run media:migrate
 *
 * Resumable: progress is saved in server/db/cloudinary-manifest.json, so a
 * re-run skips files that already uploaded.
 */
import { readFile, writeFile, readdir, stat } from "node:fs/promises";
import path from "node:path";
import sharp from "sharp";
import { uploadBuffer } from "../api/_lib/cloudinary.js";

const ROOT = "client/public/images";
const MANIFEST = "server/db/cloudinary-manifest.json";
const FOLDER = (process.env.CLOUDINARY_FOLDER || "ashray").replace(/^\/+|\/+$/g, "");
const MAX_WIDTH = 1920;
const JPEG_QUALITY = 82;

async function loadManifest() {
  try {
    return JSON.parse(await readFile(MANIFEST, "utf8"));
  } catch {
    return {};
  }
}

async function saveManifest(data) {
  await writeFile(MANIFEST, JSON.stringify(data, null, 2));
}

async function walk(dir) {
  const entries = await readdir(dir, { withFileTypes: true });
  const files = [];
  for (const entry of entries) {
    const full = path.join(dir, entry.name);
    if (entry.isDirectory()) files.push(...(await walk(full)));
    else files.push(full);
  }
  return files;
}

function sanitize(name) {
  return name
    .replace(/\.[^.]+$/, "")
    .replace(/[^\w.-]+/g, "-")
    .replace(/-+/g, "-")
    .replace(/^[-.]+|[-.]+$/g, "") || "file";
}

function localPath(fullPath) {
  return `/${path.relative("client/public", fullPath).split(path.sep).join("/")}`;
}

async function compress(fullPath) {
  const input = await readFile(fullPath);
  const image = sharp(input, { failOn: "none" }).rotate();
  const meta = await image.metadata();

  const isPng = meta.format === "png";
  const keepPng = isPng && meta.hasAlpha;

  let pipeline = image.resize({ width: MAX_WIDTH, withoutEnlargement: true });
  pipeline = keepPng
    ? pipeline.png({ compressionLevel: 9, quality: 80 })
    : pipeline.jpeg({ quality: JPEG_QUALITY, mozjpeg: true, progressive: true });

  const buffer = await pipeline.toBuffer();
  return {
    buffer,
    format: keepPng ? "png" : "jpg",
    contentType: keepPng ? "image/png" : "image/jpeg",
    width: meta.width,
    height: meta.height,
    originalBytes: input.length,
  };
}

async function main() {
  const manifest = await loadManifest();
  const files = (await walk(ROOT)).filter((file) =>
    /\.(jpe?g|png)$/i.test(file),
  );

  console.log(`Found ${files.length} images; ${Object.keys(manifest).length} already migrated.\n`);

  let uploaded = 0;
  let failed = 0;
  let originalTotal = 0;
  let compressedTotal = 0;

  for (const [index, fullPath] of files.entries()) {
    const local = localPath(fullPath);

    if (manifest[local]) {
      originalTotal += manifest[local].originalBytes || 0;
      compressedTotal += manifest[local].bytes || 0;
      continue;
    }

    const relativeDir = path.dirname(path.relative(ROOT, fullPath));
    const folder =
      relativeDir === "." ? FOLDER : `${FOLDER}/${relativeDir.split(path.sep).join("/")}`;
    const publicId = sanitize(path.basename(fullPath));

    try {
      const compressed = await compress(fullPath);
      const result = await uploadBuffer({
        buffer: compressed.buffer,
        filename: `${publicId}.${compressed.format}`,
        contentType: compressed.contentType,
        folder,
        publicId,
      });

      manifest[local] = {
        local,
        publicId: result.public_id,
        secureUrl: result.secure_url,
        width: result.width || compressed.width,
        height: result.height || compressed.height,
        format: result.format || compressed.format,
        bytes: result.bytes || compressed.buffer.length,
        originalBytes: compressed.originalBytes,
      };

      originalTotal += compressed.originalBytes;
      compressedTotal += manifest[local].bytes;
      uploaded += 1;

      const before = (compressed.originalBytes / 1024).toFixed(0);
      const after = (manifest[local].bytes / 1024).toFixed(0);
      console.log(
        `[${index + 1}/${files.length}] ${local}  ${before}KB → ${after}KB  ${result.public_id}`,
      );

      await saveManifest(manifest);
    } catch (error) {
      failed += 1;
      console.error(`[${index + 1}/${files.length}] FAILED ${local}: ${error.message}`);
    }
  }

  console.log(
    `\nUploaded ${uploaded}, failed ${failed}. ` +
      `Size ${(originalTotal / 1024 / 1024).toFixed(1)}MB → ${(compressedTotal / 1024 / 1024).toFixed(1)}MB.`,
  );
  console.log(`Manifest: ${MANIFEST}`);
}

main().catch((error) => {
  console.error("Migration failed:", error);
  process.exit(1);
});
