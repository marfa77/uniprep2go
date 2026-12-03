import { chromium } from "playwright";
import { spawn } from "node:child_process";
import { mkdir } from "node:fs/promises";

const PORT = 3847;
const base = `http://127.0.0.1:${PORT}`;

const server = spawn("npm", ["run", "start", "--", "-p", String(PORT)], {
  cwd: new URL("..", import.meta.url).pathname,
  env: { ...process.env, NODE_ENV: "production", PAYMENTS_PROVIDER: "stripe", CATALOG_KEY: "on" },
  stdio: "pipe",
});

async function waitReady() {
  for (let i = 0; i < 90; i++) {
    try {
      const res = await fetch(`${base}/`);
      if (res.ok) return;
    } catch {
      /* retry */
    }
    await new Promise((r) => setTimeout(r, 1000));
  }
  throw new Error("server not ready");
}

try {
  await waitReady();
  const browser = await chromium.launch();
  const page = await browser.newPage();
  await page.route("**/api/stripe/complete*", async (route) => {
    await route.fulfill({
      status: 200,
      contentType: "application/json",
      body: JSON.stringify({
        ok: true,
        kind: "catalog_key",
        deckSlug: "cfa-level-1-anki-deck",
        downloadToken: null,
        downloadPath: null,
        activationKey: null,
        returnPath: "/decks/cfa-level-1-anki-deck",
        mockPassUnlocked: false,
        catalogUnlocked: true,
      }),
    });
  });
  let downloadFired = false;
  page.on("request", (req) => {
    if (req.url().includes("/api/catalog-key/download")) downloadFired = true;
  });
  await page.goto(`${base}/checkout/complete?session_id=cs_test_catalog_key_demo`);
  await page.getByRole("heading", { name: "Thank you" }).waitFor();
  await page.getByRole("button", { name: "Download again" }).waitFor();
  await mkdir("/opt/cursor/artifacts", { recursive: true });
  await page.screenshot({ path: "/opt/cursor/artifacts/deck-checkout-complete-download-again.png", fullPage: true });
  await browser.close();
  if (!downloadFired) console.warn("warn: auto-download request not observed");
  console.log("saved /opt/cursor/artifacts/deck-checkout-complete-download-again.png");
} finally {
  server.kill("SIGTERM");
}