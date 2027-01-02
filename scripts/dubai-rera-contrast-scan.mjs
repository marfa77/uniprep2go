#!/usr/bin/env node
/**
 * WCAG contrast scan for Dubai RERA premium pages (guest + simulated paid).
 * Usage: BASE_URL=http://127.0.0.1:3000 node scripts/dubai-rera-contrast-scan.mjs
 */
import fs from "node:fs";
import path from "node:path";
import { chromium, devices } from "playwright";

const base = process.env.BASE_URL ?? "http://127.0.0.1:3000";
const EXAM_SLUG = "dubai-rera-broker-readiness-check";
const outPath =
  process.env.OUT ??
  path.join(process.cwd(), "tmp/dubai-rera-contrast-scan-results.json");

const pages = [
  {
    id: "mock",
    url: `${base}/mock-exams/${EXAM_SLUG}`,
    scrollSelectors: ["#certificate"],
  },
  {
    id: "deck",
    url: `${base}/decks/dubai-rera-broker-anki-deck`,
    scrollSelectors: ["#certificate"],
  },
];

const viewports = [
  { key: "390", width: 390, height: 844 },
  { key: "1280", width: 1280, height: 900 },
];

function luminance(rgb) {
  const [r, g, b] = rgb.map((c) => {
    const s = c / 255;
    return s <= 0.03928 ? s / 12.92 : ((s + 0.055) / 1.055) ** 2.4;
  });
  return 0.2126 * r + 0.7152 * g + 0.0722 * b;
}

function parseRgb(css) {
  const m = css.match(/rgba?\((\d+),\s*(\d+),\s*(\d+)/);
  if (!m) return null;
  return [Number(m[1]), Number(m[2]), Number(m[3])];
}

function contrastRatio(fg, bg) {
  const l1 = luminance(fg);
  const l2 = luminance(bg);
  const lighter = Math.max(l1, l2);
  const darker = Math.min(l1, l2);
  return (lighter + 0.05) / (darker + 0.05);
}

async function scanPage(page) {
  return page.evaluate(() => {
    function getBg(el) {
      let node = el;
      while (node && node !== document.documentElement) {
        const bg = getComputedStyle(node).backgroundColor;
        const rgb = bg.match(/rgba?\((\d+),\s*(\d+),\s*(\d+)/);
        if (rgb) {
          const a = bg.includes("rgba")
            ? Number(bg.match(/,\s*([\d.]+)\s*\)/)?.[1] ?? 1)
            : 1;
          if (a > 0.05) {
            return [Number(rgb[1]), Number(rgb[2]), Number(rgb[3])];
          }
        }
        node = node.parentElement;
      }
      return [255, 255, 255];
    }

    const walk = document.createTreeWalker(document.body, NodeFilter.SHOW_TEXT);
    const results = [];
    let n;
    while ((n = walk.nextNode())) {
      const text = n.textContent?.replace(/\s+/g, " ").trim();
      if (!text || text.length < 2) continue;
      const el = n.parentElement;
      if (!el) continue;
      const style = getComputedStyle(el);
      if (style.display === "none" || style.visibility === "hidden" || style.opacity === "0")
        continue;
      const fg = style.color.match(/rgba?\((\d+),\s*(\d+),\s*(\d+)/);
      if (!fg) continue;
      const fgRgb = [Number(fg[1]), Number(fg[2]), Number(fg[3])];
      const bgRgb = getBg(el);
      results.push({
        text: text.slice(0, 80),
        tag: el.tagName.toLowerCase(),
        fg: fgRgb,
        bg: bgRgb,
      });
    }
    return results;
  });
}

async function main() {
  const browser = await chromium.launch({ headless: true });
  const report = { scannedAt: new Date().toISOString(), base, minByPage: {} };

  for (const paid of [false, true]) {
    const stateKey = paid ? "paid" : "guest";
    for (const vp of viewports) {
      for (const pageDef of pages) {
        const context = await browser.newContext({ viewport: { width: vp.width, height: vp.height } });
        if (paid) {
          await context.route(`**/api/exam-sku/access?**`, async (route) => {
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
          await context.route(`**/api/mock-exams/pass/status?**`, async (route) => {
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
        const page = await context.newPage();
        await page.goto(pageDef.url, { waitUntil: "networkidle", timeout: 120_000 });
        await page.waitForTimeout(paid ? 800 : 400);
        for (const sel of pageDef.scrollSelectors) {
          const el = page.locator(sel).first();
          if (await el.count()) {
            await el.scrollIntoViewIfNeeded().catch(() => {});
            await page.waitForTimeout(200);
          }
        }
        const nodes = await scanPage(page);
        let min = Infinity;
        let worst = null;
        const fails = [];
        for (const node of nodes) {
          const ratio = contrastRatio(node.fg, node.bg);
          if (ratio < min) {
            min = ratio;
            worst = { ...node, ratio: Math.round(ratio * 100) / 100 };
          }
          if (ratio < 4.5) {
            fails.push({
              ratio: Math.round(ratio * 100) / 100,
              text: node.text,
              tag: node.tag,
            });
          }
        }
        const key = `${pageDef.id}/${stateKey}/${vp.key}`;
        report.minByPage[key] = {
          minRatio: min === Infinity ? null : Math.round(min * 100) / 100,
          worstSample: worst,
          failCount: fails.length,
          fails: fails.slice(0, 8),
        };
        await context.close();
      }
    }
  }

  await browser.close();
  fs.mkdirSync(path.dirname(outPath), { recursive: true });
  fs.writeFileSync(outPath, `${JSON.stringify(report, null, 2)}\n`);
  console.log(JSON.stringify(report.minByPage, null, 2));
  const anyFail = Object.values(report.minByPage).some(
    (r) => r.minRatio != null && r.minRatio < 4.5,
  );
  process.exit(anyFail ? 1 : 0);
}

main().catch((err) => {
  console.error(err);
  process.exit(1);
});