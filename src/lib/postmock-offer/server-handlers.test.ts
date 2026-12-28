import { afterEach, describe, expect, it, vi } from "vitest";
import {
  buildPostmockOfferRecord,
  resetPostmockOfferMemoryForTests,
  writePostmockOffer,
} from "./store";
import {
  resetPostmockOfferSuppressionMemoryForTests,
  suppressPostmockOfferEmailsForAddress,
} from "./email-suppression";
import { emailPostmockOffer, startPostmockOfferCheckout } from "./server-handlers";
import { POSTMOCK_OFFER_COPY } from "./copy";

vi.mock("@/lib/payments-provider", () => ({
  isStripePayments: () => true,
}));

vi.mock("@/lib/stripe/config", async (importOriginal) => ({
  ...(await importOriginal<typeof import("@/lib/stripe/config")>()),
  isStripeConfigured: () => true,
  stripePublicSiteUrl: () => "https://uniprep2go.study",
}));

vi.mock("@/lib/postmock-offer/config", () => ({
  isPostmockOfferConfigured: () => true,
  postmockStripeCouponId: () => "coupon_test_postmock",
}));

const createSession = vi.fn(async () => ({ id: "cs_test", url: "https://checkout.stripe.test/x" }));

vi.mock("@/lib/stripe/create-checkout", async (importOriginal) => ({
  ...(await importOriginal<typeof import("@/lib/stripe/create-checkout")>()),
  createStripeCheckoutSession: (...args: unknown[]) => createSession(...args),
}));

vi.mock("@/lib/postmock-offer/email", () => ({
  sendPostmockOfferEmail: vi.fn(async () => true),
}));

import { sendPostmockOfferEmail } from "./email";

describe("postmock offer server handlers", () => {
  afterEach(() => {
    resetPostmockOfferMemoryForTests();
    resetPostmockOfferSuppressionMemoryForTests();
    createSession.mockClear();
  });

  it("rejects checkout when visitor does not own the offer", async () => {
    const record = buildPostmockOfferRecord({
      visitorId: "vis_owner",
      attemptSeed: "seed_a",
      examSlug: "cfa-level-1-readiness-check",
      deckSlug: "cfa-level-1-anki-deck",
      heading: POSTMOCK_OFFER_COPY.passedHeading,
      body: "body",
      hasDeck: true,
    });
    await writePostmockOffer(record);

    const result = await startPostmockOfferCheckout({
      request: new Request("https://uniprep2go.study/api/postmock-offer/x/checkout"),
      token: record.token,
      visitorId: "vis_other",
      accessMode: "session",
      attribution: undefined,
    });
    expect(result.ok).toBe(false);
    expect(createSession).not.toHaveBeenCalled();
  });

  it("allows reclaim checkout with a different or missing visitorId", async () => {
    const record = buildPostmockOfferRecord({
      visitorId: "vis_owner",
      attemptSeed: "seed_a",
      examSlug: "cfa-level-1-readiness-check",
      deckSlug: "cfa-level-1-anki-deck",
      heading: POSTMOCK_OFFER_COPY.passedHeading,
      body: "body",
      hasDeck: true,
    });
    await writePostmockOffer(record);

    const result = await startPostmockOfferCheckout({
      request: new Request("https://uniprep2go.study/api/postmock-offer/x/checkout"),
      token: record.token,
      visitorId: "vis_other_device",
      accessMode: "reclaim",
      attribution: undefined,
    });
    expect(result.ok).toBe(true);
    expect(createSession).toHaveBeenCalledWith(
      expect.objectContaining({
        examSlug: record.examSlug,
        postmockOfferToken: record.token,
      }),
    );
  });

  it("starts exam_pass checkout with offer token for the owner", async () => {
    const record = buildPostmockOfferRecord({
      visitorId: "vis_owner",
      attemptSeed: "seed_a",
      examSlug: "cfa-level-1-readiness-check",
      deckSlug: "cfa-level-1-anki-deck",
      heading: POSTMOCK_OFFER_COPY.passedHeading,
      body: "body",
      hasDeck: true,
    });
    await writePostmockOffer(record);

    const result = await startPostmockOfferCheckout({
      request: new Request("https://uniprep2go.study/api/postmock-offer/x/checkout"),
      token: record.token,
      visitorId: "vis_owner",
      attemptSeed: "seed_a",
      attribution: { visitorId: "vis_owner" },
    });
    expect(result.ok).toBe(true);
    expect(createSession).toHaveBeenCalledWith(
      expect.objectContaining({
        kind: "exam_pass",
        examSlug: record.examSlug,
        postmockOfferToken: record.token,
      }),
    );
  });

  it("rate-limits email to one send per offer", async () => {
    const record = buildPostmockOfferRecord({
      visitorId: "vis_owner",
      attemptSeed: "seed_a",
      examSlug: "cfa-level-1-readiness-check",
      deckSlug: "cfa-level-1-anki-deck",
      heading: "h",
      body: "b",
      hasDeck: true,
    });
    record.emailSentAt = new Date().toISOString();
    await writePostmockOffer(record);

    const result = await emailPostmockOffer({
      request: new Request("https://uniprep2go.study"),
      token: record.token,
      email: "buyer@example.com",
      visitorId: "vis_owner",
    });
    expect(result.ok).toBe(false);
    expect(result.status).toBe(429);
    expect(sendPostmockOfferEmail).not.toHaveBeenCalled();
  });

  it("blocks email me when the address is suppressed", async () => {
    const record = buildPostmockOfferRecord({
      visitorId: "vis_owner",
      attemptSeed: "seed_a",
      examSlug: "cfa-level-1-readiness-check",
      deckSlug: "cfa-level-1-anki-deck",
      heading: "h",
      body: "b",
      hasDeck: true,
    });
    await writePostmockOffer(record);
    await suppressPostmockOfferEmailsForAddress("buyer@example.com");

    const result = await emailPostmockOffer({
      request: new Request("https://uniprep2go.study"),
      token: record.token,
      email: "buyer@example.com",
      visitorId: "vis_owner",
    });
    expect(result.ok).toBe(false);
    expect(result.status).toBe(403);
    expect(sendPostmockOfferEmail).not.toHaveBeenCalled();
  });
});