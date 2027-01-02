import { describe, expect, it } from "vitest";
import { heroAccessActions } from "./mock-hero-access-cta";
import type { PublicLinkedDeckRef } from "@/lib/public-buyer-wire";
import type { LinkedDeckCheckout } from "./mock-report-handoff";

const checkout = { checkoutUrl: "/api/stripe/checkout?kind=deck&deckSlug=example", deckSlug: "example", ctaLabel: "Get the deck" } as LinkedDeckCheckout;
const planned = { status: "planned", shortName: "Example", slug: "example" } as PublicLinkedDeckRef;

describe("heroAccessActions", () => {
  it("puts the question bank second and keeps a live deck as a line", () => {
    expect(heroAccessActions({ linkedCheckout: checkout, linkedDeck: undefined, hasQuestionBank: true })).toEqual({
      showCarousel: true,
      showDeckLine: true,
      showDeckCheckout: false,
      showMockPassCheckout: false,
      showFullBankBuyCta: false,
      showFullBankBuyAck: false,
      showWaitlist: false,
    });
  });

  it("shows only the question bank when the exam has no deck for sale", () => {
    expect(heroAccessActions({ linkedCheckout: null, linkedDeck: planned, hasQuestionBank: true })).toEqual({
      showCarousel: true,
      showDeckLine: false,
      showDeckCheckout: false,
      showMockPassCheckout: false,
      showFullBankBuyCta: false,
      showFullBankBuyAck: false,
      showWaitlist: false,
    });
  });

  it("keeps Mock Pass and a waitlist when there is no bank and no live deck", () => {
    expect(heroAccessActions({ linkedCheckout: null, linkedDeck: planned, hasQuestionBank: false })).toEqual({
      showCarousel: false,
      showDeckLine: false,
      showDeckCheckout: false,
      showMockPassCheckout: true,
      showFullBankBuyCta: false,
      showFullBankBuyAck: false,
      showWaitlist: true,
    });
    expect(
      heroAccessActions({ linkedCheckout: null, linkedDeck: undefined, hasQuestionBank: false }).showMockPassCheckout,
    ).toBe(true);
  });

  it("keeps a live deck button when the exam has no question bank", () => {
    expect(heroAccessActions({ linkedCheckout: checkout, linkedDeck: undefined, hasQuestionBank: false })).toEqual({
      showCarousel: false,
      showDeckLine: false,
      showDeckCheckout: true,
      showMockPassCheckout: false,
      showFullBankBuyCta: false,
      showFullBankBuyAck: false,
      showWaitlist: false,
    });
  });

  it("hides purchases and carousel on full-bank waitlist demand tests", () => {
    expect(
      heroAccessActions({
        linkedCheckout: null,
        linkedDeck: planned,
        hasQuestionBank: true,
        fullBankWaitlist: true,
      }),
    ).toEqual({
      showCarousel: false,
      showDeckLine: false,
      showDeckCheckout: false,
      showMockPassCheckout: false,
      showFullBankBuyCta: true,
      showFullBankBuyAck: false,
      showWaitlist: false,
    });
  });

  it("shows buy ack and hides full-bank buy CTA after interest click", () => {
    const acked = heroAccessActions({
      linkedCheckout: null,
      linkedDeck: planned,
      hasQuestionBank: true,
      fullBankWaitlist: true,
      fullBankBuyAcknowledged: true,
    });
    expect(acked.showFullBankBuyCta).toBe(false);
    expect(acked.showFullBankBuyAck).toBe(true);
  });
});