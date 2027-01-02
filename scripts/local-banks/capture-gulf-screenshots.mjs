import { chromium, devices } from "playwright";
import { mkdirSync } from "node:fs";

const slugs = [
  "dha-registered-nurse-readiness-check",
  "scfhs-snle-readiness-check",
  "uae-cisi-financial-rules-readiness-check",
];

mkdirSync("/opt/cursor/artifacts/gulf-screenshots", { recursive: true });

const browser = await chromium.launch();

for (const slug of slugs) {
  const url = `http://localhost:3000/mock-exams/${slug}`;
  const base = `/opt/cursor/artifacts/gulf-screenshots/${slug}`;

  const desktop = await browser.newContext({ viewport: { width: 1280, height: 900 } });
  const page = await desktop.newPage();
  await page.goto(url, { waitUntil: "networkidle" });
  await page.screenshot({ path: `${base}-desktop-hero.png` });

  await page.locator("#full-bank-waitlist").scrollIntoViewIfNeeded();
  await page.screenshot({ path: `${base}-desktop-waitlist.png` });
  await desktop.close();

  const iphone = devices["iPhone 13"];
  const mobile = await browser.newContext({ ...iphone });
  const mpage = await mobile.newPage();
  await mpage.goto(url, { waitUntil: "networkidle" });
  await mpage.screenshot({ path: `${base}-mobile-hero.png`, fullPage: false });
  await mpage.locator("#full-bank-waitlist").scrollIntoViewIfNeeded();
  await mpage.screenshot({ path: `${base}-mobile-waitlist.png` });
  await mobile.close();

  console.log("captured", slug);
}

await browser.close();