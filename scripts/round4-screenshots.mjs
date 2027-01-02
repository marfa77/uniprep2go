import { chromium } from "playwright";
import fs from "fs";
import path from "path";

const OUT = "/opt/cursor/artifacts/round4-screenshots";
fs.mkdirSync(OUT, { recursive: true });

const PREVIEW = process.env.BASE_URL ?? "http://127.0.0.1:3456";
const PROD = "https://uniprep2go.study";

const jobs = [
  { file: "preview-dubai-mock-guest-390", url: `${PREVIEW}/mock-exams/dubai-rera-broker-readiness-check`, w: 390, h: 844 },
  { file: "preview-dubai-mock-guest-1440", url: `${PREVIEW}/mock-exams/dubai-rera-broker-readiness-check`, w: 1440, h: 900 },
  { file: "preview-dubai-deck-guest-390", url: `${PREVIEW}/decks/dubai-rera-broker-anki-deck`, w: 390, h: 844 },
  { file: "preview-dubai-deck-guest-1440", url: `${PREVIEW}/decks/dubai-rera-broker-anki-deck`, w: 1440, h: 900 },
  { file: "prod-cfa-header-390", url: `${PROD}/decks/cfa-level-1-anki-deck`, w: 390, h: 200, headerOnly: true },
  { file: "preview-cfa-header-390", url: `${PREVIEW}/decks/cfa-level-1-anki-deck`, w: 390, h: 200, headerOnly: true },
  { file: "prod-cfa-header-1024", url: `${PROD}/decks/cfa-level-1-anki-deck`, w: 1024, h: 120, headerOnly: true },
  { file: "preview-cfa-header-1024", url: `${PREVIEW}/decks/cfa-level-1-anki-deck`, w: 1024, h: 120, headerOnly: true },
  { file: "prod-cfa-header-1440", url: `${PROD}/decks/cfa-level-1-anki-deck`, w: 1440, h: 120, headerOnly: true },
  { file: "preview-cfa-header-1440", url: `${PREVIEW}/decks/cfa-level-1-anki-deck`, w: 1440, h: 120, headerOnly: true },
  { file: "prod-ca-header-390", url: `${PROD}/decks/california-real-estate-exam-anki-deck`, w: 390, h: 200, headerOnly: true },
  { file: "preview-ca-header-390", url: `${PREVIEW}/decks/california-real-estate-exam-anki-deck`, w: 390, h: 200, headerOnly: true },
  { file: "prod-ca-header-1024", url: `${PROD}/decks/california-real-estate-exam-anki-deck`, w: 1024, h: 120, headerOnly: true },
  { file: "preview-ca-header-1024", url: `${PREVIEW}/decks/california-real-estate-exam-anki-deck`, w: 1024, h: 120, headerOnly: true },
  { file: "prod-ca-header-1440", url: `${PROD}/decks/california-real-estate-exam-anki-deck`, w: 1440, h: 120, headerOnly: true },
  { file: "preview-ca-header-1440", url: `${PREVIEW}/decks/california-real-estate-exam-anki-deck`, w: 1440, h: 120, headerOnly: true },
];

const browser = await chromium.launch();
for (const job of jobs) {
  const page = await browser.newPage({ viewport: { width: job.w, height: job.h } });
  await page.goto(job.url, { waitUntil: "networkidle", timeout: 120_000 });
  const header = page.locator("header").first();
  const outPath = path.join(OUT, `${job.file}.png`);
  if (job.headerOnly) {
    await header.screenshot({ path: outPath });
  } else {
    await page.screenshot({ path: outPath, fullPage: false });
  }
  const logoBox = await page.locator("header nav a").first().boundingBox();
  console.log(job.file, logoBox);
  await page.close();
}
await browser.close();
console.log("Wrote", OUT);