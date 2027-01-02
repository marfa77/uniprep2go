#!/usr/bin/env node
import fs from "node:fs";
import path from "node:path";
import { chromium, devices } from "playwright";

const base = process.env.BASE_URL ?? "http://localhost:3000";
const outDir = "/opt/cursor/artifacts";
fs.mkdirSync(outDir, { recursive: true });

const shots = [
  {
    name: "dubai-rera-mock-landing-desktop.png",
    url: `${base}/mock-exams/dubai-rera-broker-readiness-check`,
    viewport: { width: 1280, height: 900 },
  },
  {
    name: "dubai-rera-deck-landing-desktop.png",
    url: `${base}/decks/dubai-rera-broker-anki-deck`,
    viewport: { width: 1280, height: 900 },
  },
  {
    name: "dubai-rera-mock-landing-mobile.png",
    url: `${base}/mock-exams/dubai-rera-broker-readiness-check`,
    device: "iPhone 13",
  },
  {
    name: "dubai-rera-deck-landing-mobile.png",
    url: `${base}/decks/dubai-rera-broker-anki-deck`,
    device: "iPhone 13",
  },
];

const browser = await chromium.launch({ headless: true });
for (const s of shots) {
  const context = await browser.newContext(
    s.device ? { ...devices[s.device] } : { viewport: s.viewport },
  );
  const page = await context.newPage();
  await page.goto(s.url, { waitUntil: "networkidle", timeout: 120_000 });
  await page.waitForTimeout(1500);
  await page.screenshot({ path: path.join(outDir, s.name), fullPage: true });
  await context.close();
  console.log("Wrote", s.name);
}

// Mock session: open diagnostic start
const ctx = await browser.newContext({ viewport: { width: 1280, height: 900 } });
const page = await ctx.newPage();
await page.goto(`${base}/mock-exams/dubai-rera-broker-readiness-check`, {
  waitUntil: "networkidle",
  timeout: 120_000,
});
const start = page.getByRole("button", { name: /start|begin|free/i }).first();
if (await start.isVisible({ timeout: 8000 }).catch(() => false)) {
  await start.click();
  await page.waitForTimeout(2500);
  await page.waitForSelector("[data-mock-question], [role='radio'], .mock-", { timeout: 15000 }).catch(() => {});
}
await page.waitForTimeout(1000);
await page.screenshot({
  path: path.join(outDir, "dubai-rera-mock-test-page.png"),
  fullPage: false,
});
console.log("Wrote dubai-rera-mock-test-page.png");
await ctx.close();
await browser.close();