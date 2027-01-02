import { chromium, devices } from "playwright";
import { mkdirSync } from "node:fs";

mkdirSync("/opt/cursor/artifacts/gulf-screenshots", { recursive: true });

const slug = process.argv[2] ?? "dha-registered-nurse-readiness-check";
const baseUrl = process.env.MOCK_BASE_URL ?? "http://localhost:3000";
const url = `${baseUrl}/mock-exams/${slug}`;

const browser = await chromium.launch();
const context = await browser.newContext({
  viewport: { width: 1280, height: 900 },
  storageState: undefined,
});
const page = await context.newPage();
await page.goto(url, { waitUntil: "networkidle" });
await page.waitForTimeout(3000);

const start = page
  .locator("button")
  .filter({ hasText: /timed|practice|exam|start mock|start/i })
  .first();
await start.waitFor({ state: "visible", timeout: 90000 });
await start.click();

await page.waitForFunction(
  () => {
    const text = document.body.innerText ?? "";
    return /Question\s+1\s+of|1\s+of\s+25|Skip|Submit/i.test(text);
  },
  { timeout: 60000 },
);

await page.screenshot({
  path: `/opt/cursor/artifacts/gulf-screenshots/${slug}-mock-question-desktop.png`,
});

const mobile = await browser.newContext({ ...devices["iPhone 13"] });
const mpage = await mobile.newPage();
await mpage.goto(url, { waitUntil: "networkidle" });
await mpage
  .locator("button")
  .filter({ hasText: /timed|practice|exam|start mock|start/i })
  .first()
  .click();
await mpage.waitForFunction(
  () => {
    const text = document.body.innerText ?? "";
    return /Question\s+1\s+of|1\s+of\s+25|Skip|Submit/i.test(text);
  },
  { timeout: 60000 },
);
await mpage.screenshot({
  path: `/opt/cursor/artifacts/gulf-screenshots/${slug}-mock-question-mobile.png`,
});

console.log("saved question screens for", slug);
await browser.close();