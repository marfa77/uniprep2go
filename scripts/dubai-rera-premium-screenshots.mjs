#!/usr/bin/env node
/**
 * Full-page Dubai RERA premium screenshot set for PR review.
 * Usage: BASE_URL=http://127.0.0.1:3000 node scripts/dubai-rera-premium-screenshots.mjs
 */
import { mkdir, writeFile } from "node:fs/promises";
import { join } from "node:path";
import { chromium } from "playwright";

const BASE = process.env.BASE_URL ?? "http://127.0.0.1:3000";
const OUT = process.env.SCREENSHOT_DIR ?? "/opt/cursor/artifacts/dubai-rera-premium-screenshots";
const MOCK = "dubai-rera-broker-readiness-check";
const DECK = "dubai-rera-broker-anki-deck";
const VIEWPORTS = [
  { name: "1440", width: 1440, height: 900 },
  { name: "1280", width: 1280, height: 900 },
  { name: "1024", width: 1024, height: 900 },
  { name: "390", width: 390, height: 844 },
];

async function mockUnlimitedPass(page) {
  await page.route(`**/api/mock-exams/pass/status**`, async (route) => {
    await route.fulfill({
      status: 200,
      contentType: "application/json",
      body: JSON.stringify({
        hasPass: true,
        remaining: 9999,
        granted: 9999,
        paywallEnabled: true,
        examPassUnlocked: false,
      }),
    });
  });
  await page.route(`**/api/exam-sku/access**`, async (route) => {
    await route.fulfill({
      status: 200,
      contentType: "application/json",
      body: JSON.stringify({
        examPassActive: false,
        mockUnlocked: true,
        skuFullyOwned: false,
        showExamPassCheckout: true,
      }),
    });
  });
}

async function mockExamPass(page) {
  await page.route(`**/api/exam-sku/access**`, async (route) => {
    await route.fulfill({
      status: 200,
      contentType: "application/json",
      body: JSON.stringify({
        examPassActive: true,
        mockUnlocked: true,
        skuFullyOwned: true,
        showExamPassCheckout: false,
      }),
    });
  });
  await page.route(`**/api/mock-exams/pass/status**`, async (route) => {
    await route.fulfill({
      status: 200,
      contentType: "application/json",
      body: JSON.stringify({
        hasPass: true,
        remaining: 9999,
        granted: 9999,
        paywallEnabled: true,
        examPassUnlocked: true,
      }),
    });
  });
}

async function shot(page, file, url, setup) {
  if (setup) await setup(page);
  await page.goto(url, { waitUntil: "networkidle", timeout: 120_000 });
  await page.waitForTimeout(800);
  await page.screenshot({ path: file, fullPage: true });
}

async function main() {
  await mkdir(OUT, { recursive: true });
  const browser = await chromium.launch();
  const manifest = [];

  for (const vp of VIEWPORTS) {
    const context = await browser.newContext({
      viewport: { width: vp.width, height: vp.height },
      deviceScaleFactor: vp.width <= 390 ? 2 : 1,
    });
    const page = await context.newPage();

    const shots = [
      ["mock-landing-guest", `/mock-exams/${MOCK}`, null],
      ["mock-practice-guest", `/mock-exams/${MOCK}`, null],
      ["mock-landing-paid-mockpass", `/mock-exams/${MOCK}`, mockUnlimitedPass],
      ["mock-practice-paid-mockpass", `/mock-exams/${MOCK}`, mockUnlimitedPass],
      ["mock-landing-exampass", `/mock-exams/${MOCK}`, mockExamPass],
      ["deck-guest", `/decks/${DECK}`, null],
      ["deck-exampass", `/decks/${DECK}`, mockExamPass],
      ["certificate-sample", `/certificates/sample/${MOCK}`, null],
    ];

    for (const [slug, path, setup] of shots) {
      const name = `${slug}-${vp.name}.png`;
      const file = join(OUT, name);
      await shot(page, file, `${BASE}${path}`, setup);
      manifest.push({ viewport: vp.name, slug, file: name, url: `${BASE}${path}` });
    }

    try {
      await page.goto(`${BASE}/mock-exams/${MOCK}`, { waitUntil: "networkidle", timeout: 120_000 });
      await page.waitForFunction(
        () => {
          const button = [...document.querySelectorAll("button")].find((node) =>
            /Start free practice/i.test(node.textContent ?? ""),
          );
          return Boolean(button && !button.disabled);
        },
        undefined,
        { timeout: 120_000 },
      );
      await page.getByRole("button", { name: /Start free practice/i }).click({ timeout: 15_000 });
      await page.waitForTimeout(800);
      const runnerGuestQ = join(OUT, `runner-question-guest-${vp.name}.png`);
      await page.screenshot({ path: runnerGuestQ, fullPage: true });
      manifest.push({ viewport: vp.name, slug: "runner-question-guest", file: `runner-question-guest-${vp.name}.png` });

      if (vp.width >= 1024) {
        await page.getByRole("button", { name: /Review & finish/i }).click({ timeout: 15_000 }).catch(() => {});
        await page.waitForTimeout(500);
        const runnerReview = join(OUT, `runner-review-guest-${vp.name}.png`);
        await page.screenshot({ path: runnerReview, fullPage: true });
        manifest.push({ viewport: vp.name, slug: "runner-review-guest", file: `runner-review-guest-${vp.name}.png` });
      }
    } catch (runnerError) {
      console.warn(`Runner shots skipped for ${vp.name}:`, runnerError.message ?? runnerError);
    }

    await context.close();
  }

  await writeFile(join(OUT, "manifest.json"), JSON.stringify(manifest, null, 2));
  await browser.close();
  console.log(`Saved ${manifest.length} screenshots to ${OUT}`);
}

main().catch((error) => {
  console.error(error);
  process.exit(1);
});