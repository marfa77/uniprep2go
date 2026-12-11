import { readFileSync } from "node:fs";
import path from "node:path";
import { describe, expect, it } from "vitest";

/**
 * Guard: client Stripe checkout must not import server fulfillment (pulls full deck catalog).
 */
describe("mock client checkout import guard", () => {
  it("parse-checkout-start does not import fulfillment", () => {
    const file = path.join(process.cwd(), "src/lib/stripe/parse-checkout-start.ts");
    const source = readFileSync(file, "utf8");
    expect(source).not.toMatch(/from\s+["'].*fulfillment["']/);
    expect(source).toMatch(/checkout-kind/);
  });
});