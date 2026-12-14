import sharp from "sharp";
import { uploadBuffer, destroyAsset } from "../api/_lib/cloudinary.js";

const buffer = await sharp({
  create: { width: 64, height: 64, channels: 3, background: { r: 46, g: 44, b: 138 } },
})
  .png()
  .toBuffer();

const result = await uploadBuffer({
  buffer,
  filename: "migration-check.png",
  contentType: "image/png",
  folder: "ashray/test",
  publicId: `migration-check-${Date.now()}`,
});

console.log("uploaded:", result.public_id, result.bytes, "bytes");
const head = await fetch(result.secure_url, { method: "HEAD" });
console.log("delivery:", head.status, head.headers.get("content-type"));
await destroyAsset({ publicId: result.public_id });
console.log("deleted ok");
