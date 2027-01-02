#!/usr/bin/env node
/**
 * Per-node WCAG contrast ratios on Dubai RERA (sticky bar, in-test chrome).
 * Usage: BASE_URL=http://127.0.0.1:3000 node scripts/dubai-rera-contrast-scan.mjs
 */
import fs from "node:fs";
import path from "node:path";
import { chromium } from "playwright";

const base = process.env.BASE_URL ?? "http://127.0.0.1:3000";
const EXAM_SLUG = "dubai-rera-broker-readiness-check";
const outPath =
  process.env.OUT ?? path.join(process.cwd(), "tmp/dubai-rera-contrast-scan-results.json");

const viewports = [
  { key: "390", width: 390, height: 844 },
  { key: "1024", width: 1024, height: 900 },
  { key: "1280", width: 1280, height: 900 },
  { key: "1440", width: 1440, height: 900 },
];

function contrastRatio(fg, bg) {
  const parse = (s) => {
    const m = s.match(/rgba?\((\d+),\s*(\d+),\s*(\d+)/);
    if (!m) return null;
    const [r, g, b] = [m[1], m[2], m[3]].map(Number);
    const lin = (c) => {
      const v = c / 255;
      return v <= 0.03928 ? v / 12.92 : ((v + 0.055) / 1.055) ** 2.4;
    };
    return 0.2126 * lin(r) + 0.7152 * lin(g) + 0.0722 * lin(b);
  };
  const l1 = parse(fg);
  const l2 = parse(bg);
  if (l1 == null || l2 == null) return null;
  const bright = Math.max(l1, l2);
  const dark = Math.min(l1, l2);
  return (bright + 0.05) / (dark + 0.05);
}

async function sample(page, selector, label) {
  const el = page.locator(selector).first();
  if (!(await el.count())) return { label, selector, skip: "missing" };
  const styles = await el.evaluate((node) => {
    const cs = getComputedStyle(node);
    let bg = cs.backgroundColor;
    let p = node.parentElement;
    while ((!bg || bg === "rgba(0, 0, 0, 0)" || bg === "transparent") && p) {
      bg = getComputedStyle(p).backgroundColor;
      p = p.parentElement;
    }
    return { color: cs.color, backgroundColor: bg };
  });
  const ratio = contrastRatio(styles.color, styles.backgroundColor);
  return {
    label,
    selector,
    color: styles.color,
    backgroundColor: styles.backgroundColor,
    ratio: ratio == null ? null : Math.round(ratio * 100) / 100,
    pass: ratio != null && ratio >= 4.5,
  };
}

async function withPaidRoutes(context) {
  await context.route("**/api/exam-sku/access?**", async (route) => {
    await route.fulfill({
      status: 200,
      contentType: "application/json",
      body: JSON.stringify({
        examPassActive: true,
        skuFullyOwned: true,
        mockUnlocked: true,
      }),
    });
  });
}

async function main() {
  const browser = await chromium.launch({ headless: true });
  const report = { scannedAt: new Date().toISOString(), base, runs: {} };

  for (const paid of [false, true]) {
    const state = paid ? "paid" : "guest";
    for (const vp of viewports) {
      const context = await browser.newContext({ viewport: { width: vp.width, height: vp.height } });
      if (paid) await withPaidRoutes(context);
      const page = await context.newPage();
      await page.goto(`${base}/decks/dubai-rera-broker-anki-deck`, {
        waitUntil: "networkidle",
        timeout: 120_000,
      });
      await page.locator("#sample-cards").scrollIntoViewIfNeeded().catch(() => {});
      await page.waitForTimeout(400);
      const deckNodes = await Promise.all([
        sample(page, "[data-deck-sticky-checkout] a.border-navy", "sticky diagnostic link"),
        sample(page, "[data-deck-sticky-checkout] .bg-navy", "sticky primary CTA"),
      ]);

      await page.goto(`${base}/mock-exams/${EXAM_SLUG}`, { waitUntil: "networkidle" });
      await page
        .waitForFunction(
          () => {
            const btn = document.querySelector("#start-mock button");
            return btn instanceof HTMLButtonElement && !btn.disabled;
          },
          { timeout: 90_000 },
        )
        .catch(() => null);
      await page.getByRole("button", { name: /start free practice/i }).click({ timeout: 10_000 }).catch(() => {});
      await page.waitForTimeout(2000);
      const mockNodes = await Promise.all([
        sample(page, "[data-dubai-premium] header span.font-semibold.tabular-nums", "progress 1/n"),
        sample(
          page,
          "[data-dubai-premium] p.text-\\[12px\\]",
          "topic mode label",
        ),
      ]);

      report.runs[`${state}/${vp.key}`] = { deckNodes, mockNodes };
      await context.close();
    }
  }

  await browser.close();
  fs.mkdirSync(path.dirname(outPath), { recursive: true });
  fs.writeFileSync(outPath, `${JSON.stringify(report, null, 2)}\n`);
  console.log(JSON.stringify(report, null, 2));
  const failing = Object.values(report.runs)
    .flatMap((r) => [...r.deckNodes, ...r.mockNodes])
    .filter((n) => n.ratio != null && n.ratio < 4.5);
  console.log(`\nper-node failing: ${failing.length}`);
  process.exit(failing.length > 0 ? 1 : 0);
}

main().catch((e) => {
  console.error(e);
  process.exit(1);
});