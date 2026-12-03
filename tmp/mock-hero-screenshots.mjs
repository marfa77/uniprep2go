import { chromium } from "playwright";
import { mkdirSync } from "node:fs";
import path from "node:path";

const base = process.env.SCREENSHOT_BASE ?? "http://127.0.0.1:3099";
const outDir = "/opt/cursor/artifacts";
mkdirSync(outDir, { recursive: true });

const unlimited = 999;

async function shot(page, name) {
  await page.screenshot({ path: path.join(outDir, name), fullPage: false });
}

async function main() {
  const browser = await chromium.launch();
  const context = await browser.newContext({ viewport: { width: 1280, height: 900 } });
  const page = await context.newPage();

  await page.route("**/api/mock-exams/pass/status", async (route) => {
    await route.fulfill({
      status: 200,
      contentType: "application/json",
      body: JSON.stringify({ paywallEnabled: true, hasPass: false, remaining: 0, granted: 0 }),
    });
  });
  await page.route("**/api/mock-exams/bank-pass/status", async (route) => {
    await route.fulfill({
      status: 200,
      contentType: "application/json",
      body: JSON.stringify({ unlocked: false }),
    });
  });

  await page.goto(`${base}/mock-exams/cfa-level-1-readiness-check`, { waitUntil: "networkidle" });
  await page.waitForSelector("#mock-hero-cta");
  await shot(page, "mock-hero-no-access.png");

  await page.route("**/api/mock-exams/pass/status", async (route) => {
    await route.fulfill({
      status: 200,
      contentType: "application/json",
      body: JSON.stringify({
        paywallEnabled: true,
        hasPass: true,
        remaining: unlimited,
        granted: unlimited,
      }),
    });
  });
  await page.route("**/api/mock-exams/bank-pass/status", async (route) => {
    await route.fulfill({
      status: 200,
      contentType: "application/json",
      body: JSON.stringify({ unlocked: true }),
    });
  });

  await page.reload({ waitUntil: "networkidle" });
  await page.waitForSelector("text=Mock Pass · unlimited · active");
  await page.waitForSelector("text=Unlimited access active");
  await shot(page, "mock-hero-unlimited-pass.png");
  await shot(page, "site-header-unlimited-pass.png");

  await browser.close();
  console.log(`Saved screenshots to ${outDir}`);
}

main().catch((err) => {
  console.error(err);
  process.exit(1);
});