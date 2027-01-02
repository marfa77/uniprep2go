import { chromium } from "playwright";
import { mkdirSync } from "node:fs";

const slugs = [
  "dha-registered-nurse-readiness-check",
  "scfhs-snle-readiness-check",
  "uae-cisi-financial-rules-readiness-check",
];

const baseUrl = process.env.GULF_SCREENSHOT_BASE ?? "http://localhost:3000";

mkdirSync("/opt/cursor/artifacts/gulf-screenshots", { recursive: true });

const browser = await chromium.launch();

async function captureViewport(slug, width, height, suffix, fn) {
  const context = await browser.newContext({
    viewport: { width, height },
    deviceScaleFactor: 1,
  });
  const page = await context.newPage();
  await page.goto(`${baseUrl}/mock-exams/${slug}`, { waitUntil: "networkidle" });
  await fn(page);
  const path = `/opt/cursor/artifacts/gulf-screenshots/${slug}-${suffix}-${width}.png`;
  await page.screenshot({ path });
  await context.close();
  return path;
}

for (const slug of slugs) {
  await captureViewport(slug, 1280, 900, "guest", async () => {});
  await captureViewport(slug, 390, 844, "guest", async () => {});

  await captureViewport(slug, 1280, 900, "paid", async (page) => {
    const buyBtn = page.getByRole("button", { name: /exam pass/i }).first();
    await buyBtn.scrollIntoViewIfNeeded();
    await buyBtn.click();
    await page.waitForTimeout(400);
  });
  await captureViewport(slug, 390, 844, "paid", async (page) => {
    const buyBtn = page.getByRole("button", { name: /exam pass/i }).first();
    await buyBtn.scrollIntoViewIfNeeded();
    await buyBtn.click();
    await page.waitForTimeout(400);
  });

  console.log("captured", slug);
}

await browser.close();