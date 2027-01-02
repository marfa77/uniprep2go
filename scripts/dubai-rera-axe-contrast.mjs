#!/usr/bin/env node
/**
 * axe-core color-contrast on Dubai RERA money URLs (guest + simulated paid).
 * Scrolls for sticky bars; runs inside free practice test.
 *
 * Usage: BASE_URL=http://127.0.0.1:3000 node scripts/dubai-rera-axe-contrast.mjs
 */
import fs from "node:fs";
import path from "node:path";
import { chromium } from "playwright";
import AxeBuilder from "@axe-core/playwright";

const base = process.env.BASE_URL ?? "http://127.0.0.1:3000";
const EXAM_SLUG = "dubai-rera-broker-readiness-check";
const outPath =
  process.env.OUT ?? path.join(process.cwd(), "tmp/dubai-rera-axe-contrast-results.json");

const viewports = [
  { key: "390", width: 390, height: 844 },
  { key: "1024", width: 1024, height: 900 },
  { key: "1280", width: 1280, height: 900 },
  { key: "1440", width: 1440, height: 900 },
];

const pages = [
  {
    id: "mock-landing",
    path: `/mock-exams/${EXAM_SLUG}`,
    scroll: ["#certificate"],
  },
  {
    id: "mock-practice",
    path: `/mock-exams/${EXAM_SLUG}`,
    scroll: [],
    startPractice: true,
  },
  {
    id: "deck",
    path: `/decks/dubai-rera-broker-anki-deck`,
    scroll: ["#sample-cards", "#topic-matrix", "footer", "#deck-hero-cta"],
    scrollSticky: true,
  },
  {
    id: "mock-certificate",
    path: `/mock-exams/${EXAM_SLUG}#certificate`,
    scroll: ["#certificate"],
  },
];

async function withPaidRoutes(context) {
  await context.route("**/api/exam-sku/access?**", async (route) => {
    await route.fulfill({
      status: 200,
      contentType: "application/json",
      body: JSON.stringify({
        examPassActive: true,
        skuFullyOwned: true,
        showExamPassCheckout: false,
        mockUnlocked: true,
        bankUnlocked: true,
        deckPurchased: false,
      }),
    });
  });
  await context.route("**/api/mock-exams/pass/status?**", async (route) => {
    await route.fulfill({
      status: 200,
      contentType: "application/json",
      body: JSON.stringify({
        hasPass: false,
        remaining: 0,
        granted: 0,
        paywallEnabled: true,
        examPassUnlocked: true,
      }),
    });
  });
}

async function runAxe(page) {
  const results = await new AxeBuilder({ page }).withRules(["color-contrast"]).analyze();
  const violations = results.violations.filter((v) => v.id === "color-contrast");
  let minRatio = null;
  for (const v of violations) {
    for (const node of v.nodes) {
      for (const check of node.any) {
        const m = check.message?.match(/contrast of ([\d.]+)/i);
        if (m) {
          const ratio = Number.parseFloat(m[1]);
          if (minRatio === null || ratio < minRatio) minRatio = ratio;
        }
      }
    }
  }
  return {
    violationCount: violations.length,
    violations,
    minRatio,
    summaries: violations.flatMap((v) => v.nodes.map((n) => n.failureSummary?.slice(0, 120))),
  };
}

async function preparePage(page, pageDef) {
  for (const sel of pageDef.scroll ?? []) {
    const loc = page.locator(sel).first();
    if (await loc.count()) {
      await loc.scrollIntoViewIfNeeded().catch(() => {});
      await page.waitForTimeout(250);
    }
  }
  if (pageDef.scrollSticky) {
    await page.evaluate(() => window.scrollTo(0, document.body.scrollHeight));
    await page.waitForTimeout(400);
    const sticky = page.locator("[data-deck-sticky-checkout]").first();
    if (await sticky.count()) {
      await sticky.scrollIntoViewIfNeeded().catch(() => {});
      await page.waitForTimeout(200);
    }
  }
  if (pageDef.startPractice) {
    await page
      .waitForFunction(
        () => {
          const btn = document.querySelector("#start-mock button");
          return btn instanceof HTMLButtonElement && !btn.disabled;
        },
        { timeout: 90_000 },
      )
      .catch(() => null);
    const start = page.getByRole("button", { name: /start free practice|resume free practice/i });
    if (await start.count()) {
      await start.first().click({ timeout: 15_000 }).catch(() => {});
      await page.waitForTimeout(2000);
    }
  }
}

async function main() {
  const browser = await chromium.launch({ headless: true });
  const report = { scannedAt: new Date().toISOString(), base, runs: {} };
  let totalViolations = 0;

  for (const paid of [false, true]) {
    const state = paid ? "paid" : "guest";
    for (const vp of viewports) {
      for (const pageDef of pages) {
        const context = await browser.newContext({ viewport: { width: vp.width, height: vp.height } });
        if (paid) await withPaidRoutes(context);
        const page = await context.newPage();
        await page.goto(`${base}${pageDef.path}`, { waitUntil: "networkidle", timeout: 120_000 });
        await page.waitForTimeout(600);
        await preparePage(page, pageDef);
        const axe = await runAxe(page);
        const key = `${pageDef.id}/${state}/${vp.key}`;
        report.runs[key] = {
          minRatioFromMessages: axe.minRatio,
          colorContrastViolations: axe.violationCount,
          targets: axe.violations.flatMap((v) =>
            v.nodes.slice(0, 3).map((n) => n.target?.[0] ?? n.html?.slice(0, 80)),
          ),
          summaries: axe.summaries?.slice(0, 3),
        };
        totalViolations += axe.violationCount;
        await context.close();
      }
    }
  }

  await browser.close();
  fs.mkdirSync(path.dirname(outPath), { recursive: true });
  fs.writeFileSync(outPath, `${JSON.stringify(report, null, 2)}\n`);
  console.log(JSON.stringify(report.runs, null, 2));
  console.log(`\ncolor-contrast violations total: ${totalViolations}`);
  process.exit(totalViolations > 0 ? 1 : 0);
}

main().catch((err) => {
  console.error(err);
  process.exit(1);
});