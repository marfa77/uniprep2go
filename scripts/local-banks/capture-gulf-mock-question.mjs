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

const start = page.getByRole("button", { name: /Start diagnostic/i });
await start.waitFor({ state: "visible", timeout: 90000 });
await start.click();

await page.getByText(/^Q1\/25\b/).waitFor({ state: "visible", timeout: 90000 });
await page.getByRole("radio").first().waitFor({ state: "visible", timeout: 60000 });
await page.waitForTimeout(800);

await page.screenshot({
  path: `/opt/cursor/artifacts/gulf-screenshots/${slug}-mock-question-desktop.png`,
});

const mobile = await browser.newContext({ ...devices["iPhone 13"] });
const mpage = await mobile.newPage();
await mpage.goto(url, { waitUntil: "networkidle" });
await mpage.getByRole("button", { name: /Start diagnostic/i }).click();
await mpage.getByText(/^Q1\/25\b/).waitFor({ state: "visible", timeout: 90000 });
await mpage.getByRole("radio").first().waitFor({ state: "visible", timeout: 60000 });
await mpage.waitForTimeout(800);
await mpage.screenshot({
  path: `/opt/cursor/artifacts/gulf-screenshots/${slug}-mock-question-mobile.png`,
});

console.log("saved question screens for", slug);
await browser.close();