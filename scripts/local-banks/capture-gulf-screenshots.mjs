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

  const buyBtn = page.getByRole("button", { name: /exam pass/i });
  await buyBtn.scrollIntoViewIfNeeded();
  await buyBtn.click();
  await page.getByText("full question bank for this exam is in preparation").waitFor();
  await page.screenshot({ path: `${base}-desktop-buy-note.png` });
  await desktop.close();

  const iphone = devices["iPhone 13"];
  const mobile = await browser.newContext({ ...iphone });
  const mpage = await mobile.newPage();
  await mpage.goto(url, { waitUntil: "networkidle" });
  await mpage.screenshot({ path: `${base}-mobile-hero.png`, fullPage: false });
  const mbuy = mpage.getByRole("button", { name: /exam pass/i });
  await mbuy.scrollIntoViewIfNeeded();
  await mbuy.click();
  await mpage.getByText("full question bank for this exam is in preparation").waitFor();
  await mpage.screenshot({ path: `${base}-mobile-buy-note.png` });
  await mobile.close();

  console.log("captured", slug);
}

await browser.close();