import { chromium } from "playwright";
import fs from "fs";
import path from "path";

const OUT = "/opt/cursor/artifacts/round5-screenshots";
fs.mkdirSync(OUT, { recursive: true });

const BASE = process.env.BASE_URL ?? "http://127.0.0.1:3456";
const DUBAI_URLS = [
  "/mock-exams/dubai-rera-broker-readiness-check",
  "/decks/dubai-rera-broker-anki-deck",
  "/mock-exams/dubai-rera-broker-readiness-check#certificate",
];

const GUEST_FORBIDDEN = ["items align", "| 25Q", "cards per day", "missed table rows"];
const PAID_FORBIDDEN = ["One-time payment", "Purchase Exam Pass", "Get Exam Pass", "Exam Pass — $25"];

function visibleHtml(html) {
  return html
    .replace(/<head[\s\S]*?<\/head>/gi, "")
    .replace(/<script[\s\S]*?<\/script>/gi, "");
}

async function fetchHtml(url) {
  const res = await fetch(url);
  return visibleHtml(await res.text());
}

const browser = await chromium.launch();

async function menuShot(file, pagePath, width) {
  const page = await browser.newPage({
    viewport: { width: width > 500 ? width : 390, height: 900 },
  });
  if (width > 500) {
    await page.setViewportSize({ width: 390, height: 900 });
  }
  await page.goto(`${BASE}${pagePath}`, { waitUntil: "networkidle", timeout: 120_000 });
  const menuBtn = page.getByRole("button", { name: /open menu/i });
  await menuBtn.click();
  await page.locator('[data-dubai-mobile-menu=""]').waitFor({ state: "visible" });
  await page.screenshot({ path: path.join(OUT, file), fullPage: false });
  await page.close();
}

for (const p of DUBAI_URLS) {
  const html = await fetchHtml(`${BASE}${p}`);
  for (const needle of GUEST_FORBIDDEN) {
    if (html.includes(needle)) {
      console.error(`FAIL guest ${p}: found "${needle}"`);
      process.exitCode = 1;
    }
  }
  console.log(`OK guest grep ${p}`);
}

await menuShot("dubai-mock-menu-390.png", "/mock-exams/dubai-rera-broker-readiness-check", 390);
await menuShot("dubai-mock-menu-1440.png", "/mock-exams/dubai-rera-broker-readiness-check", 1440);
await menuShot("dubai-deck-menu-390.png", "/decks/dubai-rera-broker-anki-deck", 390);
await menuShot("dubai-deck-menu-1440.png", "/decks/dubai-rera-broker-anki-deck", 1440);

await browser.close();
console.log("Wrote", OUT);