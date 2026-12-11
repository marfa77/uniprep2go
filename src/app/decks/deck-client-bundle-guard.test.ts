import { readFileSync } from "node:fs";
import path from "node:path";
import { describe, expect, it } from "vitest";

const DECKS_CLIENT_DIR = path.join(process.cwd(), "src/components/decks");

/** Deck page client components — must not pull the full catalog into the browser bundle. */
const CLIENT_DECK_COMPONENTS = [
  "deck-final-cta.tsx",
  "deck-hero-buy-block.tsx",
  "deck-sticky-checkout-bar.tsx",
  "deck-waitlist-cta.tsx",
] as const;

const FORBIDDEN_IMPORT = [
  /from\s+["']@\/lib\/decks["']/,
  /from\s+["'][^"']*\/fulfillment["']/,
  /from\s+["']@\/lib\/public-buy-surfaces["']/,
  /from\s+["']@\/lib\/checkout-pricing["']/,
  /from\s+["']@\/lib\/stripe\/checkout-url["']/,
  /from\s+["']@\/lib\/exam-sku["']/,
  /from\s+["']@\/lib\/anki-deck-launch["']/,
];

describe("decks client bundle import guard", () => {
  it("deck page client components do not import catalog or fulfillment modules", () => {
    for (const file of CLIENT_DECK_COMPONENTS) {
      const source = readFileSync(path.join(DECKS_CLIENT_DIR, file), "utf8");
      expect(source, file).toMatch(/^"use client"/m);
      for (const pattern of FORBIDDEN_IMPORT) {
        expect(source, `${file} must not match ${pattern}`).not.toMatch(pattern);
      }
    }
  });

  it("checkout-href-client stays independent of fulfillment", () => {
    const file = path.join(process.cwd(), "src/lib/stripe/checkout-href-client.ts");
    const source = readFileSync(file, "utf8");
    expect(source).not.toMatch(/from\s+["'].*fulfillment["']/);
    expect(source).not.toMatch(/from\s+["']@\/lib\/decks["']/);
  });
});