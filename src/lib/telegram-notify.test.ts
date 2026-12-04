import { describe, expect, it } from "vitest";
import { createFunnelEvent } from "./analytics";
import { applyPriceRecordToDeck } from "./checkout-pricing";
import { getCatalogDeckBySlug } from "./decks";
import { getMockExamConfig } from "./mock-exams/configs";
import {
  toBankPassPaywallViewMessage,
  toCheckoutClickMessage,
  toDeckWaitlistMessage,
  toMockInterestMessage,
  toMockPassCheckoutClickMessage,
  toMockPassPaywallViewMessage,
  toMockPassRedeemMessage,
  toMockStartedMessage,
  toStripePurchaseCompletedMessage,
  shortStripeSessionId,
} from "./telegram-notify";

describe("telegram stripe purchase alerts", () => {
  it("formats paid purchases without customer PII", () => {
    const text = toStripePurchaseCompletedMessage(
      {
        id: "cs_live_a1b2c3d4e5f6g7h8i9j0",
        amount_subtotal: 1900,
        amount_total: 1900,
        currency: "usd",
        livemode: true,
      } as import("stripe").Stripe.Checkout.Session,
      { kind: "mock_pass", deckSlug: null, fulfilledAt: "2026-12-04T10:15:00.000Z" },
    );

    expect(text).toContain("UniPrep2Go · Stripe purchase completed");
    expect(text).toContain("Site: UniPrep2Go");
    expect(text).toContain("Product kind: mock_pass");
    expect(text).toContain("Subtotal: $19.00");
    expect(text).toContain("Paid: $19.00");
    expect(text).toContain(`Session: ${shortStripeSessionId("cs_live_a1b2c3d4e5f6g7h8i9j0")}`);
    expect(text).not.toContain("@");
    expect(text).not.toContain("email");
    expect(text).not.toContain("Label: TEST / $0 promo");
  });

  it("labels full promo checkouts", () => {
    const text = toStripePurchaseCompletedMessage(
      {
        id: "cs_test_promo",
        amount_subtotal: 1900,
        amount_total: 0,
        currency: "usd",
        total_details: { amount_discount: 1900 },
        livemode: false,
      } as import("stripe").Stripe.Checkout.Session,
      { kind: "deck", deckSlug: "cfa-level-1-anki-deck" },
    );

    expect(text).toContain("Product kind: deck");
    expect(text).toContain("Deck slug: cfa-level-1-anki-deck");
    expect(text).toContain("Label: TEST / $0 promo");
    expect(text).toContain("Paid: $0.00");
  });
});

describe("telegram checkout alerts", () => {
  it("formats Gumroad checkout click messages with deck facts", () => {
    const gumroadCatalog = getCatalogDeckBySlug("cfa-level-1-anki-deck");
    const languageCatalog = getCatalogDeckBySlug("leben-in-deutschland-anki-deck");

    expect(gumroadCatalog).toBeDefined();
    expect(languageCatalog).toBeDefined();

    const gumroadDeck = applyPriceRecordToDeck(gumroadCatalog!, {
      amount: 11,
      currency: "USD",
      syncedAt: "2026-06-01T00:00:00.000Z",
      source: "gumroad",
    });
    const languageDeck = applyPriceRecordToDeck(languageCatalog!, {
      amount: 9,
      currency: "USD",
      syncedAt: "2026-07-22T00:00:00.000Z",
      source: "gumroad",
    });

    const gumroadMessage = toCheckoutClickMessage(
      createFunnelEvent({
        name: "checkout_click",
        deckSlug: gumroadDeck.slug,
        source: "deck_page",
        path: `/decks/${gumroadDeck.slug}`,
      }),
      gumroadDeck,
    );

    expect(gumroadMessage).toContain("UniPrep2Go checkout click");
    expect(gumroadMessage).toContain("Provider: Gumroad");
    expect(gumroadMessage).toContain("https://pixidstudio.gumroad.com/l/ivjmuu?wanted=true");

    const languageMessage = toCheckoutClickMessage(
      createFunnelEvent({
        name: "checkout_click",
        deckSlug: languageDeck.slug,
        source: "catalog_buy",
        path: "/",
      }),
      languageDeck,
    );

    expect(languageMessage).toContain("Provider: Gumroad");
    expect(languageMessage).toContain(
      "https://pixidstudio.gumroad.com/l/leben-in-deutschland-anki-deck?wanted=true",
    );
    expect(languageMessage).not.toContain("Click #:");
  });

  it("includes the deck checkout ordinal when provided", () => {
    const deck = getCatalogDeckBySlug("ptcb-pharmacy-technician-anki-deck");
    expect(deck).toBeDefined();

    const message = toCheckoutClickMessage(
      createFunnelEvent({
        name: "checkout_click",
        deckSlug: deck!.slug,
        source: "mock:ptcb-pharmacy-technician-mock:hero:deck",
        path: "/mock-exams/ptcb-pharmacy-technician-mock",
      }),
      deck,
      { n: 3, since: "2026-11-13T18:04:48.338Z" },
    );

    expect(message).toContain("Click #: 3rd for this deck (since 2026-11-13)");
    expect(message).toContain("Slug: ptcb-pharmacy-technician-anki-deck");
  });
});

describe("telegram mock alerts", () => {
  it("formats mock start messages with source and visitor context", () => {
    const mock = getMockExamConfig("series-7-readiness-check");
    expect(mock).toBeDefined();

    const message = toMockStartedMessage(
      createFunnelEvent({
        name: "mock_started",
        deckSlug: "series-7-anki-deck",
        source: "mock:series-7-readiness-check:start:exam",
        path: "/mock-exams/series-7-readiness-check",
        referrer: "https://google.com/search?q=series+7+mock",
        browserLanguage: "en-US",
        country: "US",
        region: "CA",
        city: "Los Angeles",
        screen: "1440x900",
        clientIp: "203.0.113.42",
        userAgent: "Mozilla/5.0",
      }),
      mock,
    );

    expect(message).toContain("UniPrep2Go mock started · Exam");
    expect(message).toContain("Mode: Exam");
    expect(message).toContain("Mock: Series 7 Readiness Check");
    expect(message).toContain("Linked deck: series-7-anki-deck");
    expect(message).toContain("Referrer: https://google.com/search?q=series+7+mock");
    expect(message).toContain("IP: 203.0.113.42");
    expect(message).not.toContain("Start #:");
  });

  it("includes observation start ordinal when provided", () => {
    const mock = getMockExamConfig("series-7-readiness-check");
    const message = toMockStartedMessage(
      createFunnelEvent({
        name: "mock_started",
        deckSlug: "series-7-anki-deck",
        source: "mock:series-7-readiness-check:start:exam:free",
      }),
      mock,
      { n: 3, since: "2026-09-01T12:00:00.000Z" },
    );

    expect(message).toContain("Start #: 3rd for this mock (since 2026-09-01)");
    expect(message).toContain("Access: free first mock");
  });

  it("labels Learn mode starts distinctly", () => {
    const mock = getMockExamConfig("epa-608-readiness-check");
    const message = toMockStartedMessage(
      createFunnelEvent({
        name: "mock_started",
        deckSlug: "hvac-epa-608-anki-deck",
        source: "mock:epa-608-readiness-check:start:learn",
      }),
      mock,
    );

    expect(message).toContain("UniPrep2Go mock started · Learn");
    expect(message).toContain("Mode: Learn");
  });
});

describe("telegram waitlist and mock interest alerts", () => {
  it("formats deck waitlist messages", () => {
    const message = toDeckWaitlistMessage(
      createFunnelEvent({
        name: "deck_waitlist_interest",
        deckSlug: "cdl-general-knowledge-anki-deck",
        source: "deck:cdl-general-knowledge-anki-deck:waitlist",
        path: "/decks/cdl-general-knowledge-anki-deck",
        country: "US",
      }),
      { slug: "cdl-general-knowledge-anki-deck", title: "CDL General Knowledge Anki Deck", status: "planned" },
      "learner@example.com",
    );

    expect(message).toContain("UniPrep2Go deck waitlist request");
    expect(message).toContain("Slug: cdl-general-knowledge-anki-deck");
    expect(message).toContain("Email: learner@example.com");
    expect(message).toContain("Status: planned");
  });

  it("formats mock interest messages", () => {
    const mock = getMockExamConfig("cdl-general-knowledge-readiness-check");
    expect(mock).toBeDefined();

    const message = toMockInterestMessage(
      createFunnelEvent({
        name: "mock_unlock_interest",
        deckSlug: "cdl-general-knowledge-anki-deck",
        source: "mock:cdl-general-knowledge-readiness-check:interest:NO PASS",
        path: "/mock-exams/cdl-general-knowledge-readiness-check",
      }),
      mock,
      "learner@example.com",
    );

    expect(message).toContain("UniPrep2Go mock interest");
    expect(message).toContain("Mock slug: cdl-general-knowledge-readiness-check");
    expect(message).toContain("Email: learner@example.com");
  });
});

describe("telegram mock pass alerts", () => {
  it("formats the bank carousel wall", () => {
    const mock = getMockExamConfig("series-7-readiness-check");
    const text = toBankPassPaywallViewMessage(
      createFunnelEvent({
        name: "bank_paywall_view",
        deckSlug: "series-7-anki-deck",
        source: "mock:series-7-readiness-check:bank-paywall",
        country: "PT",
      }),
      mock,
    );
    expect(text).toContain("carousel hit the wall");
    expect(text).toContain("after the 9 free cards");
    expect(text).toContain("Mock slug: series-7-readiness-check");
    expect(text).toContain("Country: PT");
  });

  it("formats Start → paywall modal opens (free used)", () => {
    const mock = getMockExamConfig("ptcb-pharmacy-technician-mock");
    const text = toMockPassPaywallViewMessage(
      createFunnelEvent({
        name: "mock_paywall_view",
        deckSlug: "ptcb-pharmacy-technician-anki-deck",
        source: "mock:ptcb-pharmacy-technician-mock:paywall:landing:free_used",
        country: "US",
      }),
      mock,
    );
    expect(text).toContain("Start hit paywall");
    expect(text).toContain("Mock slug: ptcb-pharmacy-technician-mock");
    expect(text).toContain("Where: mock landing → Start");
    expect(text).toContain("Why: free diagnostic used");
  });

  it("formats the Mock Pass pay click with mock, placement and geo", () => {
    const mock = getMockExamConfig("series-63-readiness-check");
    const text = toMockPassCheckoutClickMessage(
      createFunnelEvent({
        name: "mock_pass_checkout_click",
        deckSlug: "series-63-anki-deck",
        source: "mock:series-63-readiness-check:pass:checkout:retake",
        destinationUrl: "https://pixidstudio.gumroad.com/l/uniprep-mock-pass?wanted=true",
        country: "US",
      }),
      mock,
    );
    expect(text).toContain("Mock Pass — pay click ($19 unlimited)");
    expect(text).toContain("Mock slug: series-63-readiness-check");
    expect(text).toContain("Paywall: results → retake");
    expect(text).toContain("Country: US");
  });

  it("resolves mock slug from mock_result checkout sources", () => {
    const mock = getMockExamConfig("series-63-readiness-check");
    const text = toMockPassCheckoutClickMessage(
      createFunnelEvent({
        name: "mock_pass_checkout_click",
        deckSlug: "series-63-anki-deck",
        source: "mock_result:series-63-readiness-check:upsell:mock_pass",
        country: "DE",
      }),
      mock,
    );
    expect(text).toContain("Mock slug: series-63-readiness-check");
  });

  it("formats unlocks and tags free vs paid starts", () => {
    const text = toMockPassRedeemMessage(
      createFunnelEvent({
        name: "mock_pass_redeem_success",
        deckSlug: "series-63-anki-deck",
        source: "mock:series-63-readiness-check:pass:redeem:new:left:5",
      }),
    );
    expect(text).toContain("Key: new key");
    expect(text).toContain("Attempts left: 5");

    const started = toMockStartedMessage(
      createFunnelEvent({
        name: "mock_started",
        deckSlug: "series-63-anki-deck",
        source: "mock:series-63-readiness-check:start:learn:free",
      }),
    );
    expect(started).toContain("Mode: Learn");
    expect(started).toContain("Access: free first mock");
  });
});
