import { afterEach, beforeEach, describe, expect, it, vi } from "vitest";
import { POST } from "./route";

const createStripeCheckoutSession = vi.hoisted(() =>
  vi.fn(async () => ({
    id: "cs_test_exam_pass",
    url: "https://checkout.stripe.test/c/pay/cs_test_exam_pass",
  })),
);

vi.mock("@/lib/payments-provider", () => ({
  isStripePayments: () => true,
}));

vi.mock("@/lib/stripe/config", async (importOriginal) => {
  const actual = await importOriginal<typeof import("@/lib/stripe/config")>();
  return {
    ...actual,
    isStripeConfigured: () => true,
  };
});

vi.mock("@/lib/stripe/create-checkout", () => ({
  createStripeCheckoutSession: (...args: unknown[]) => createStripeCheckoutSession(...args),
}));

describe("POST /api/stripe/checkout", () => {
  beforeEach(() => {
    createStripeCheckoutSession.mockClear();
  });

  afterEach(() => {
    vi.unstubAllGlobals();
  });

  it("returns ok and Stripe session url for exam_pass", async () => {
    const response = await POST(
      new Request("https://uniprep2go.study/api/stripe/checkout", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          kind: "exam_pass",
          deckSlug: "series-7-anki-deck",
          examSlug: "series-7-readiness-check",
          returnPath: "/decks/series-7-anki-deck",
        }),
      }),
    );

    const data = (await response.json()) as { ok?: boolean; url?: string };
    expect(response.status).toBe(200);
    expect(data.ok).toBe(true);
    expect(data.url).toBe("https://checkout.stripe.test/c/pay/cs_test_exam_pass");
    expect(createStripeCheckoutSession).toHaveBeenCalledWith(
      expect.objectContaining({
        kind: "exam_pass",
        deckSlug: "series-7-anki-deck",
        examSlug: "series-7-readiness-check",
        returnPath: "/decks/series-7-anki-deck",
      }),
    );
  });
});