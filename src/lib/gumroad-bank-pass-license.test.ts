import { afterEach, describe, expect, it, vi } from "vitest";
import { verifyBankPassLicense } from "./gumroad-bank-pass-license";
import { MOCK_PASS_PRODUCT_ID } from "./mock-exams/mock-pass";
import { resetStripeActivationMemoryForTests, storeStripeActivationKey } from "./stripe/activation-key";
import { resetStripePurchaseMemoryForTests, writeStripePurchase } from "./stripe/fulfillment-store";

afterEach(() => {
  vi.unstubAllGlobals();
  delete process.env.GUMROAD_BANK_PASS_PRODUCT_ID;
  delete process.env.BANK_PASS_UNLIMITED_KEYS;
});

describe("Bank Pass license", () => {
  it("rejects a key Gumroad does not accept for the Bank Pass product", async () => {
    process.env.GUMROAD_BANK_PASS_PRODUCT_ID = "bank-product";
    const fetchMock = vi.fn(async (_url: string, init: RequestInit) => {
      const body = String(init.body);
      expect(body).toContain("product_id=bank-product");
      expect(body).not.toContain(MOCK_PASS_PRODUCT_ID);
      return new Response(JSON.stringify({ success: false, message: "wrong product" }), { status: 200 });
    });
    vi.stubGlobal("fetch", fetchMock);
    const result = await verifyBankPassLicense("MOCK-PASS-KEY-NOT-BANK");
    expect(result.ok).toBe(false);
    if (!result.ok) expect(result.message).toMatch(/not a Bank Pass/);
  });

  it("rejects a refunded Bank Pass purchase", async () => {
    process.env.GUMROAD_BANK_PASS_PRODUCT_ID = "bank-product";
    vi.stubGlobal(
      "fetch",
      vi.fn(async () => new Response(JSON.stringify({ success: true, purchase: { refunded: true } }), { status: 200 })),
    );
    const result = await verifyBankPassLicense("BANK-KEY-REFUNDED");
    expect(result.ok).toBe(false);
    if (!result.ok) expect(result.message).toMatch(/refunded or disputed/);
  });

  it("accepts a fulfilled Stripe Bank Pass activation key", async () => {
    resetStripeActivationMemoryForTests();
    resetStripePurchaseMemoryForTests();
    const key = "UNIPREP-BANK-AAA-BBB";
    await storeStripeActivationKey({ licenseKey: key, sessionId: "cs_test_bank", kind: "bank_pass" });
    await writeStripePurchase({
      sessionId: "cs_test_bank",
      kind: "bank_pass",
      email: null,
      deckSlug: null,
      paymentStatus: "paid",
      fulfilledAt: new Date().toISOString(),
      activationKey: key,
    });
    const fetchMock = vi.fn();
    vi.stubGlobal("fetch", fetchMock);
    const result = await verifyBankPassLicense(key);
    expect(result.ok).toBe(true);
    expect(fetchMock).not.toHaveBeenCalled();
  });

  it("accepts an internal Bank Pass key without calling Gumroad", async () => {
    process.env.BANK_PASS_UNLIMITED_KEYS = "internal-bank-pass-key";
    const fetchMock = vi.fn();
    vi.stubGlobal("fetch", fetchMock);
    const result = await verifyBankPassLicense("internal-bank-pass-key");
    expect(result.ok).toBe(true);
    expect(fetchMock).not.toHaveBeenCalled();
  });
});
