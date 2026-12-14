/**
 * End-to-end check of the admin panel with the system Chrome.
 *
 * Prerequisites:
 *   npm run dev        (or dev:client + dev:api)
 *
 *   npm run test:e2e
 */
import puppeteer from "puppeteer-core";
import sharp from "sharp";
import { rm } from "node:fs/promises";

await sharp({
  create: { width: 800, height: 600, channels: 3, background: { r: 46, g: 44, b: 138 } },
})
  .png()
  .toFile("tmp-e2e-upload.png");

await sharp({
  create: { width: 640, height: 480, channels: 3, background: { r: 246, g: 183, b: 60 } },
})
  .png()
  .toFile("tmp-e2e-replace.png");

const SITE = process.env.E2E_SITE || "http://localhost:5173";
const EMAIL = process.env.ADMIN_EMAIL || "ashrayforlifefoundation@gmail.com";
const PASSWORD = process.env.ADMIN_SEED_PASSWORD || "Ashray#2026#C8RE";

const CHROME =
  process.env.CHROME_PATH ||
  "C:\\Program Files\\Google\\Chrome\\Application\\chrome.exe";

const results = [];
function check(name, ok, detail = "") {
  results.push({ name, ok, detail });
  console.log(`  ${ok ? "ok  " : "FAIL"} ${name}${detail ? ` — ${detail}` : ""}`);
}

const browser = await puppeteer.launch({
  executablePath: CHROME,
  headless: "new",
  args: ["--no-sandbox", "--disable-gpu", "--disable-dev-shm-usage"],
});

const page = await browser.newPage();
await page.setViewport({ width: 1440, height: 1000 });
await page.setDefaultTimeout(20000);

try {
  // 1. login screen ---------------------------------------------------------
  await page.goto(`${SITE}/admin`, { waitUntil: "networkidle0", timeout: 30000 });
  await page.waitForSelector(".admin-login-card", { timeout: 15000 });
  check("login screen renders", true);

  // 2. sign in --------------------------------------------------------------
  const inputs = await page.$$(".admin-login-card input");
  await inputs[0].type(EMAIL);
  await inputs[1].type(PASSWORD);
  await page.click(".admin-login-card button[type=submit]");
  await page.waitForSelector(".admin-shell", { timeout: 20000 });
  check("sign in succeeds", true);

  // 3. dashboard ------------------------------------------------------------
  await page.waitForSelector(".admin-quick-card", { timeout: 15000 });
  const pageRows = await page.$$eval(".admin-page-card", (rows) =>
    rows.map((row) => row.textContent.trim()),
  );
  check("dashboard lists pages", pageRows.some((text) => text.includes("Home")), `${pageRows.length} rows`);

  // 4. open the Home page editor -------------------------------------------
  await page.evaluate(() => {
    const link = [...document.querySelectorAll(".admin-page-card")].find((row) =>
      row.textContent.includes("Home"),
    );
    link?.click();
  });
  await page.waitForSelector(".admin-block", { timeout: 20000 });
  const sectionCount = await page.$$eval(".admin-block", (nodes) => nodes.length);
  check("page editor lists blocks", sectionCount >= 8, `${sectionCount} blocks`);

  await page.waitForFunction(
    () => {
      const frame = document.querySelector(".admin-preview iframe");
      return frame && frame.contentDocument && frame.contentDocument.body.innerText.length > 50;
    },
    { timeout: 45000 },
  );
  check("live preview is shown", true);

  // 5. edit the hero eyebrow ------------------------------------------------
  const marker = `E2E ${Date.now()}`;
  await page.evaluate(() => {
    const sections = [...document.querySelectorAll(".admin-block")];
    const hero = sections.find((section) => section.querySelector(".admin-block-main strong")?.textContent.trim() === "Hero section");
    const button = [...hero.querySelectorAll("button")].find((b) => b.textContent.trim() === "Edit");
    button?.click();
  });
  await page.waitForSelector(".admin-section-body", { timeout: 10000 });

  await page.evaluate((value) => {
    const labels = [...document.querySelectorAll(".admin-section-body .admin-field label")];
    const eyebrowLabel = labels.find((label) => label.textContent.trim() === "Small label above the heading");
    const input = eyebrowLabel.parentElement.querySelector("input");
    const setter = Object.getOwnPropertyDescriptor(window.HTMLInputElement.prototype, "value").set;
    setter.call(input, value);
    input.dispatchEvent(new Event("input", { bubbles: true }));
  }, marker);

  await page.evaluate(() => {
    const body = document.querySelector(".admin-section-body");
    const save = [...body.querySelectorAll("button")].find((b) => b.textContent.trim() === "Save changes");
    save?.click();
  });

  await new Promise((resolve) => setTimeout(resolve, 2500));

  // 6. verify on the public page -------------------------------------------
  await page.goto(`${SITE}/`, { waitUntil: "networkidle0", timeout: 30000 });
  const heroText = await page.evaluate(() => document.querySelector(".hero-badge")?.textContent || "");
  check("public page shows the edited value", heroText.includes(marker), heroText);

  // 7. revert ---------------------------------------------------------------
  await page.goto(`${SITE}/admin`, { waitUntil: "networkidle0", timeout: 30000 });
  await page.evaluate(() => {
    const link = [...document.querySelectorAll(".admin-page-card")].find((row) =>
      row.textContent.includes("Home"),
    );
    link?.click();
  });
  await page.waitForSelector(".admin-block", { timeout: 15000 });
  await page.evaluate(() => {
    const sections = [...document.querySelectorAll(".admin-block")];
    const hero = sections.find((section) => section.querySelector(".admin-block-main strong")?.textContent.trim() === "Hero section");
    [...hero.querySelectorAll("button")].find((b) => b.textContent.trim() === "Edit")?.click();
  });
  await page.waitForSelector(".admin-section-body", { timeout: 10000 });
  await page.evaluate(() => {
    const labels = [...document.querySelectorAll(".admin-section-body .admin-field label")];
    const eyebrowLabel = labels.find((label) => label.textContent.trim() === "Small label above the heading");
    const input = eyebrowLabel.parentElement.querySelector("input");
    const setter = Object.getOwnPropertyDescriptor(window.HTMLInputElement.prototype, "value").set;
    setter.call(input, "Empowering Lives Since 2022");
    input.dispatchEvent(new Event("input", { bubbles: true }));
    const body = document.querySelector(".admin-section-body");
    [...body.querySelectorAll("button")].find((b) => b.textContent.trim() === "Save changes")?.click();
  });
  await new Promise((resolve) => setTimeout(resolve, 2000));

  // 8. media: upload through Cloudinary, verify delivery, delete -----------
  await page.goto(`${SITE}/admin/media`, { waitUntil: "networkidle0" });
  await page.waitForSelector(".admin-media-grid", { timeout: 15000 });
  check("media library renders", true);

  const fileInput = await page.$(".admin-card input[type=file]");
  await fileInput.uploadFile("tmp-e2e-upload.png");

  await page.waitForFunction(
    () =>
      [...document.querySelectorAll(".admin-media-meta")].some((node) =>
        node.textContent.includes("tmp-e2e-upload"),
      ),
    { timeout: 60000 },
  );

  const cloudUrl = await page.evaluate(() => {
    const card = [...document.querySelectorAll(".admin-media-card")].find((entry) =>
      entry.querySelector(".admin-media-meta")?.textContent.includes("tmp-e2e-upload"),
    );
    return card?.querySelector("img")?.src || "";
  });
  check("admin upload reaches Cloudinary", cloudUrl.includes("res.cloudinary.com"), cloudUrl.slice(0, 80));

  const delivered = await page.evaluate(async (url) => {
    const response = await fetch(url, { method: "HEAD" });
    return response.status;
  }, cloudUrl);
  check("Cloudinary delivery responds", delivered === 200, `HTTP ${delivered}`);

  await page.evaluate(() => {
    const card = [...document.querySelectorAll(".admin-media-card")].find((entry) =>
      entry.querySelector(".admin-media-meta")?.textContent.includes("tmp-e2e-upload"),
    );
    [...card.querySelectorAll("button")].find((button) => button.textContent.trim() === "Gallery")?.click();
  });
  await page.waitForSelector(".admin-gallery-target", { timeout: 10000 });
  const albumCount = await page.$$eval(".admin-gallery-target", (nodes) => nodes.length);
  check("media can be added to a gallery", albumCount > 0, `${albumCount} albums`);
  await page.evaluate(() => {
    document.querySelector(".admin-modal-head button")?.click();
  });

  page.on("dialog", (dialog) => dialog.accept());
  await page.evaluate(() => {
    const card = [...document.querySelectorAll(".admin-media-card")].find((entry) =>
      entry.querySelector(".admin-media-meta")?.textContent.includes("tmp-e2e-upload"),
    );
    [...card.querySelectorAll("button")].find((button) => button.textContent.trim() === "Details")?.click();
  });
  await page.waitForSelector(".admin-media-preview", { timeout: 10000 });
  const canReplace = await page.evaluate(() => document.body.textContent.includes("Replace image"));
  check("media details can replace the image", canReplace);

  const beforeUrl = await page.$eval(".admin-media-preview img", (img) => img.src);
  const replaceInput = await page.$(".admin-modal input[type=file]");
  await replaceInput.uploadFile("tmp-e2e-replace.png");
  await page.waitForFunction(
    (oldUrl) => {
      const img = document.querySelector(".admin-media-preview img");
      return img && img.src !== oldUrl;
    },
    { timeout: 45000 },
    beforeUrl,
  );
  check("media image is replaced", true);

  await page.evaluate(() => {
    [...document.querySelectorAll(".admin-modal button")]
      .find((button) => button.textContent.trim() === "Delete image")
      ?.click();
  });
  await page.waitForFunction(
    () =>
      ![...document.querySelectorAll(".admin-media-meta")].some((node) =>
        node.textContent.includes("tmp-e2e-upload"),
      ),
    { timeout: 15000 },
  );
  check("media delete completes", true);

  await page.goto(`${SITE}/admin/settings`, { waitUntil: "networkidle0" });
  await page.waitForFunction(
    () => document.body.textContent.includes("Organisation details"),
    { timeout: 15000 },
  );
  const jsonEditors = await page.$$eval(".admin-textarea--code", (nodes) => nodes.length);
  check("settings uses forms, not JSON", jsonEditors === 0, `${jsonEditors} JSON editors`);

  await page.goto(`${SITE}/admin/inbox`, { waitUntil: "networkidle0" });
  await page.waitForSelector(".admin-card", { timeout: 15000 });
  check("inbox renders", true);
} finally {
  await browser.close();
  await rm("tmp-e2e-upload.png", { force: true });
  await rm("tmp-e2e-replace.png", { force: true });
}

const failures = results.filter((result) => !result.ok).length;
console.log(`\n${results.length} checks, ${failures} failures`);
process.exit(failures ? 1 : 0);
