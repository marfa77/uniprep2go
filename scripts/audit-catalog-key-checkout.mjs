#!/usr/bin/env node
/**
 * Smoke-test GET /api/stripe/checkout?kind=catalog_key for every available deck slug.
 * Usage: BASE_URL=https://uniprep2go.study node scripts/audit-catalog-key-checkout.mjs
 */
import { readFileSync } from "node:fs";
import path from "node:path";
import { fileURLToPath } from "node:url";

const root = path.dirname(path.dirname(fileURLToPath(import.meta.url)));
const base = (process.env.BASE_URL ?? "http://127.0.0.1:3099").replace(/\/$/, "");

// Import catalog slugs without tsx: parse from decks.ts available exports
const decksTs = readFileSync(path.join(root, "src/lib/decks.ts"), "utf8");
const slugMatches = [...decksTs.matchAll(/slug: "([a-z0-9-]+)"/g)].map((m) => m[1]);
const unique = [...new Set(slugMatches)];

const results = [];
for (const slug of unique) {
  const url = `${base}/api/stripe/checkout?kind=catalog_key&deckSlug=${encodeURIComponent(slug)}&returnPath=${encodeURIComponent(`/decks/${slug}`)}`;
  try {
    const res = await fetch(url, { redirect: "manual", headers: { Accept: "*/*" } });
    const loc = res.headers.get("location") ?? "";
    const ok = res.status === 303 && loc.includes("checkout.stripe.com");
    results.push({ slug, status: res.status, ok, location: ok ? "stripe" : loc.slice(0, 80) });
  } catch (error) {
    results.push({ slug, status: 0, ok: false, error: String(error) });
  }
}

const failed = results.filter((r) => !r.ok);
console.log(JSON.stringify({ base, total: results.length, failed: failed.length, sampleFail: failed.slice(0, 5), failedSlugs: failed.map((f) => f.slug) }, null, 2));
if (failed.length) process.exit(1);