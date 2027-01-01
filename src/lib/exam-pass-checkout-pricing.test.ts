import { describe, expect, it } from "vitest";
import {
  EXAM_PASS_LIST_MINOR_UNITS,
  EXAM_PASS_POSTMOCK_MINOR_UNITS,
  examPassChargesInEuro,
  formatExamPassListPriceDisplay,
  formatExamPassPostmockPriceDisplay,
  resolveExamPassCheckoutPricing,
  stripeExamPassUnitAmountCents,
} from "./exam-pass-checkout-pricing";

describe("examPassChargesInEuro", () => {
  it("charges naturalisation française and Belgium Flanders civic mocks in USD on Stripe", () => {
    expect(examPassChargesInEuro({ examSlug: "naturalisation-francaise-readiness-check" })).toBe(
      false,
    );
    expect(examPassChargesInEuro({ examSlug: "belgium-flanders-mo-readiness-check" })).toBe(false);
  });

  it("keeps Belgium Wallonie civic mocks in EUR", () => {
    expect(examPassChargesInEuro({ examSlug: "belgium-wallonie-citoyennete-readiness-check" })).toBe(
      true,
    );
  });

  it("keeps US CFA mocks in USD", () => {
    expect(examPassChargesInEuro({ examSlug: "cfa-level-1-readiness-check" })).toBe(false);
  });
});

describe("resolveExamPassCheckoutPricing", () => {
  it("uses EUR list and postmock minor units for eurozone exams", () => {
    const pricing = resolveExamPassCheckoutPricing({
      examSlug: "ccse-espana-readiness-check",
    });
    expect(pricing.currency).toBe("eur");
    expect(pricing.unitAmountCents).toBe(EXAM_PASS_LIST_MINOR_UNITS);
    expect(pricing.postmockUnitAmountCents).toBe(EXAM_PASS_POSTMOCK_MINOR_UNITS);
  });

  it("uses USD for US exams", () => {
    expect(
      resolveExamPassCheckoutPricing({ examSlug: "cfa-level-1-readiness-check" }).currency,
    ).toBe("usd");
  });
});

describe("stripeExamPassUnitAmountCents", () => {
  it("charges 1900 cents post-mock without coupon math", () => {
    const usd = stripeExamPassUnitAmountCents({
      kind: "exam_pass",
      examSlug: "cfa-level-1-readiness-check",
      postmockOffer: true,
    });
    expect(usd).toEqual({ currency: "usd", unitAmount: 1900 });

    const eur = stripeExamPassUnitAmountCents({
      kind: "exam_pass",
      examSlug: "belgium-wallonie-citoyennete-readiness-check",
      postmockOffer: true,
    });
    expect(eur).toEqual({ currency: "eur", unitAmount: 1900 });
  });
});

describe("formatExamPassListPriceDisplay", () => {
  it("formats EUR and USD buyer labels", () => {
    expect(formatExamPassListPriceDisplay({ examSlug: "ccse-espana-readiness-check" })).toBe(
      "25 €",
    );
    expect(formatExamPassPostmockPriceDisplay({ examSlug: "ccse-espana-readiness-check" })).toBe(
      "19 €",
    );
    expect(formatExamPassListPriceDisplay({ examSlug: "cfa-level-1-readiness-check" })).toBe("$25");
    expect(formatExamPassPostmockPriceDisplay({ examSlug: "cfa-level-1-readiness-check" })).toBe(
      "$19",
    );
  });
});