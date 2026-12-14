/**
 * End-to-end check of the admin panel with the system Chrome.
 *
 * Prerequisites:
 *   npm run dev        (or dev:client + dev:api)
 *
 *   npm run test:e2e
 */
import puppeteer from "puppeteer-core";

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
  await page.waitForSelector(".admin-stat", { timeout: 15000 });
  const pageRows = await page.$$eval(".admin-list-row", (rows) =>
    rows.map((row) => row.textContent.trim()),
  );
  check("dashboard lists pages", pageRows.some((text) => text.includes("Home")), `${pageRows.length} rows`);

  // 4. open the Home page editor -------------------------------------------
  await page.evaluate(() => {
    const link = [...document.querySelectorAll(".admin-list-row")].find((row) =>
      row.textContent.includes("Home"),
    );
    link?.click();
  });
  await page.waitForSelector(".admin-section", { timeout: 20000 });
  const sectionCount = await page.$$eval(".admin-section", (nodes) => nodes.length);
  check("page editor lists sections", sectionCount >= 8, `${sectionCount} sections`);

  // 5. edit the hero eyebrow ------------------------------------------------
  const marker = `E2E ${Date.now()}`;
  await page.evaluate(() => {
    const sections = [...document.querySelectorAll(".admin-section")];
    const hero = sections.find((section) => section.textContent.includes("\nhero") || section.textContent.includes("hero"));
    const button = [...hero.querySelectorAll("button")].find((b) => b.textContent.trim() === "Edit");
    button?.click();
  });
  await page.waitForSelector(".admin-section-body", { timeout: 10000 });

  await page.evaluate((value) => {
    const labels = [...document.querySelectorAll(".admin-section-body .admin-field label")];
    const eyebrowLabel = labels.find((label) => label.textContent.trim() === "Eyebrow");
    const input = eyebrowLabel.parentElement.querySelector("input");
    const setter = Object.getOwnPropertyDescriptor(window.HTMLInputElement.prototype, "value").set;
    setter.call(input, value);
    input.dispatchEvent(new Event("input", { bubbles: true }));
  }, marker);

  await page.evaluate(() => {
    const body = document.querySelector(".admin-section-body");
    const save = [...body.querySelectorAll("button")].find((b) => b.textContent.trim() === "Save section");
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
    const link = [...document.querySelectorAll(".admin-list-row")].find((row) =>
      row.textContent.includes("Home"),
    );
    link?.click();
  });
  await page.waitForSelector(".admin-section", { timeout: 15000 });
  await page.evaluate(() => {
    const sections = [...document.querySelectorAll(".admin-section")];
    const hero = sections.find((section) => section.textContent.includes("hero"));
    [...hero.querySelectorAll("button")].find((b) => b.textContent.trim() === "Edit")?.click();
  });
  await page.waitForSelector(".admin-section-body", { timeout: 10000 });
  await page.evaluate(() => {
    const labels = [...document.querySelectorAll(".admin-section-body .admin-field label")];
    const eyebrowLabel = labels.find((label) => label.textContent.trim() === "Eyebrow");
    const input = eyebrowLabel.parentElement.querySelector("input");
    const setter = Object.getOwnPropertyDescriptor(window.HTMLInputElement.prototype, "value").set;
    setter.call(input, "Empowering Lives Since 2022");
    input.dispatchEvent(new Event("input", { bubbles: true }));
    const body = document.querySelector(".admin-section-body");
    [...body.querySelectorAll("button")].find((b) => b.textContent.trim() === "Save section")?.click();
  });
  await new Promise((resolve) => setTimeout(resolve, 2000));

  // 8. media + settings + inbox screens ------------------------------------
  await page.goto(`${SITE}/admin/media`, { waitUntil: "networkidle0" });
  await page.waitForSelector(".admin-media-grid", { timeout: 15000 });
  check("media library renders", true);

  await page.goto(`${SITE}/admin/settings`, { waitUntil: "networkidle0" });
  await page.waitForSelector(".admin-textarea--code", { timeout: 15000 });
  check("settings page renders", true);

  await page.goto(`${SITE}/admin/inbox`, { waitUntil: "networkidle0" });
  await page.waitForSelector(".admin-card", { timeout: 15000 });
  check("inbox renders", true);
} finally {
  await browser.close();
}

const failures = results.filter((result) => !result.ok).length;
console.log(`\n${results.length} checks, ${failures} failures`);
process.exit(failures ? 1 : 0);
