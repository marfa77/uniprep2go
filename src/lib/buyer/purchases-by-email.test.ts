import { beforeEach, describe, expect, it } from "vitest";
import { resetBuyerPurchaseIndexMemoryForTests, indexStripePurchaseByEmail, listStripePurchasesByEmail, purchaseEmailMatchesBuyer } from "./purchases-by-email";
import { resetStripePurchaseMemoryForTests, writeStripePurchase } from "@/lib/stripe/fulfillment-store";

describe("purchases by email index", () => {
  beforeEach(() => {
    resetBuyerPurchaseIndexMemoryForTests();
    resetStripePurchaseMemoryForTests();
  });

  it("indexes and lists purchases by normalized email", async () => {
    await writeStripePurchase({
      sessionId: "cs_test_1",
      kind: "exam_pass",
      email: "Buyer@UniPrep.io",
      deckSlug: "cfa-level-1-anki-deck",
      examSlug: "cfa-level-1-readiness-check",
      paymentStatus: "paid",
      fulfilledAt: new Date().toISOString(),
      activationKey: "UNIPREP-EXAM-AAA-BBB",
    });
    await indexStripePurchaseByEmail("cs_test_1", "buyer@uniprep.io");

    const list = await listStripePurchasesByEmail("BUYER@uniprep.io");
    expect(list).toHaveLength(1);
    expect(list[0]!.sessionId).toBe("cs_test_1");
  });

  it("matches buyer email to purchase record", () => {
    const purchase = {
      sessionId: "cs_x",
      kind: "exam_pass" as const,
      email: "User@Example.com",
      deckSlug: null,
      examSlug: "x",
      paymentStatus: "paid",
      fulfilledAt: "",
    };
    expect(purchaseEmailMatchesBuyer(purchase, "user@example.com")).toBe(true);
    expect(purchaseEmailMatchesBuyer(purchase, "other@example.com")).toBe(false);
  });
});