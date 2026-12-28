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

vi.mock("@/lib/stripe/create-checkout", async (importOriginal) => ({
  ...(await importOriginal<typeof import("@/lib/stripe/create-checkout")>()),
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

  it("returns ok for PTCB exam_pass SKU mapping", async () => {
    const response = await POST(
      new Request("https://uniprep2go.study/api/stripe/checkout", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          kind: "exam_pass",
          deckSlug: "ptcb-pharmacy-technician-anki-deck",
          examSlug: "ptcb-pharmacy-technician-mock",
          returnPath: "/mock-exams/ptcb-pharmacy-technician-mock",
        }),
      }),
    );

    const data = (await response.json()) as { ok?: boolean; url?: string };
    expect(response.status).toBe(200);
    expect(data.ok).toBe(true);
    expect(createStripeCheckoutSession).toHaveBeenCalledWith(
      expect.objectContaining({
        kind: "exam_pass",
        deckSlug: "ptcb-pharmacy-technician-anki-deck",
        examSlug: "ptcb-pharmacy-technician-mock",
      }),
    );
  });

  it.each([
    ["cfa-level-1-pass-pack", "cfa-level-1-anki-deck", "cfa-level-1-readiness-check"],
    ["cfa-level-2-formula-reference-2026", "cfa-level-2-anki-deck", "cfa-level-2-readiness-check"],
    ["ptcb-study-guide-2026", "ptcb-pharmacy-technician-anki-deck", "ptcb-pharmacy-technician-mock"],
  ])("routes old %s links to the complete pass", async (slug, deckSlug, examSlug) => {
    const response = await POST(new Request("https://uniprep2go.study/api/stripe/checkout", {
      method: "POST",
      body: JSON.stringify({ kind: "deck", deckSlug: slug }),
    }));
    expect(response.status).toBe(200);
    expect(createStripeCheckoutSession).toHaveBeenCalledWith(
      expect.objectContaining({ kind: "exam_pass", deckSlug, examSlug }),
    );
  });

  it("does not create a checkout for a different exam's deck", async () => {
    const response = await POST(new Request("https://uniprep2go.study/api/stripe/checkout", {
      method: "POST",
      body: JSON.stringify({
        kind: "exam_pass", deckSlug: "cfa-level-1-anki-deck", examSlug: "cfa-level-2-readiness-check",
      }),
    }));
    expect(response.status).toBe(400);
    expect(createStripeCheckoutSession).not.toHaveBeenCalled();
  });

  it("rejects exam_pass when SKU cannot be resolved", async () => {
    const response = await POST(
      new Request("https://uniprep2go.study/api/stripe/checkout", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          kind: "exam_pass",
          deckSlug: "not-a-real-deck-slug",
          examSlug: "not-a-real-mock-slug",
          returnPath: "/mock-exams/not-a-real-mock-slug",
        }),
      }),
    );

    const data = (await response.json()) as { ok?: boolean; error?: string };
    expect(response.status).toBe(400);
    expect(data.ok).toBe(false);
    expect(createStripeCheckoutSession).not.toHaveBeenCalled();
  });
});
describe("checkout window", () => {
  afterEach(() => vi.unstubAllEnvs());
  const ask = async () =>
    (await POST(
      new Request("https://uniprep2go.study/api/stripe/checkout", {
        method: "POST",
        body: JSON.stringify({ kind: "exam_pass", examSlug: "series-7-readiness-check", embedded: true }),
      }),
    ).then((response) => response.json())) as Record<string, unknown>;

  it("stays on Stripe's page until a publishable key is set", async () => {
    createStripeCheckoutSession.mockClear();
    expect(await ask()).toMatchObject({ ok: true, url: expect.stringContaining("checkout.stripe.test") });
    expect(createStripeCheckoutSession).toHaveBeenCalledWith(expect.objectContaining({ embedded: false }));
  });

  it("returns the client secret once the key is set", async () => {
    vi.stubEnv("STRIPE_SECRET_KEY", "sk_test_x");
    vi.stubEnv("STRIPE_PUBLISHABLE_KEY", "pk_test_x");
    createStripeCheckoutSession.mockResolvedValueOnce({ id: "cs_1", url: null, client_secret: "cs_1_secret" } as never);
    expect(await ask()).toEqual({ ok: true, clientSecret: "cs_1_secret", publishableKey: "pk_test_x", sessionId: "cs_1" });
    expect(createStripeCheckoutSession).toHaveBeenLastCalledWith(expect.objectContaining({ embedded: true }));
  });
});
