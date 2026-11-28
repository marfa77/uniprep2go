import { describe, expect, it } from "vitest";
import { heroAccessActions } from "./mock-hero-access-cta";
import type { Deck } from "@/lib/decks";
import type { LinkedDeckCheckout } from "./mock-report-handoff";

const checkout = { checkoutUrl: "https://gumroad.com/l/example", deckSlug: "example", ctaLabel: "Get the deck" } as LinkedDeckCheckout;
const planned = { status: "planned", shortName: "Example", slug: "example" } as Deck;

describe("heroAccessActions", () => {
  it("puts the question bank second and keeps a live deck as a line", () => {
    expect(heroAccessActions({ linkedCheckout: checkout, linkedDeck: undefined, hasQuestionBank: true })).toEqual({
      showCarousel: true,
      showDeckLine: true,
      showDeckCheckout: false,
      showMockPass: false,
      showWaitlist: false,
    });
  });

  it("shows only the question bank when the exam has no deck for sale", () => {
    expect(heroAccessActions({ linkedCheckout: null, linkedDeck: planned, hasQuestionBank: true })).toEqual({
      showCarousel: true,
      showDeckLine: false,
      showDeckCheckout: false,
      showMockPass: false,
      showWaitlist: false,
    });
  });

  it("keeps Mock Pass and a waitlist when there is no bank and no live deck", () => {
    expect(heroAccessActions({ linkedCheckout: null, linkedDeck: planned, hasQuestionBank: false })).toEqual({
      showCarousel: false,
      showDeckLine: false,
      showDeckCheckout: false,
      showMockPass: true,
      showWaitlist: true,
    });
    expect(heroAccessActions({ linkedCheckout: null, linkedDeck: undefined, hasQuestionBank: false }).showMockPass).toBe(true);
  });

  it("keeps a live deck button when the exam has no question bank", () => {
    expect(heroAccessActions({ linkedCheckout: checkout, linkedDeck: undefined, hasQuestionBank: false })).toEqual({
      showCarousel: false,
      showDeckLine: false,
      showDeckCheckout: true,
      showMockPass: false,
      showWaitlist: false,
    });
  });
});
