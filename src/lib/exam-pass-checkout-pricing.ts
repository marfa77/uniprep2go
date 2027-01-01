import civicCatalog from "@/data/gumroad/civic-anki-decks.json";
import type { MockRunnerUiLocale } from "@/lib/mock-exams/runner-ui-locale-types";

/** Tax-inclusive list price — same minor units in USD and EUR markets. */
export const EXAM_PASS_LIST_MINOR_UNITS = 2500;
export const EXAM_PASS_POSTMOCK_MINOR_UNITS = 1900;

export const EXAM_PASS_LIST_MAJOR = EXAM_PASS_LIST_MINOR_UNITS / 100;
export const EXAM_PASS_POSTMOCK_MAJOR = EXAM_PASS_POSTMOCK_MINOR_UNITS / 100;

/** Eurozone EU civic / European exams sold in EUR TTC on Stripe (not USD + FX). */
export const EUROZONE_EXAM_PASS_EXAM_SLUGS = new Set([
  "naturalisation-francaise-readiness-check",
  "belgium-flanders-mo-readiness-check",
  "belgium-wallonie-citoyennete-readiness-check",
  "ccse-espana-readiness-check",
  "leben-in-deutschland-readiness-check",
  "portugal-nacionalidade-readiness-check",
  "luxembourg-vivre-ensemble-readiness-check",
  "finland-kansalaisuuskoe-readiness-check",
]);

const EUROZONE_EXAM_PASS_DECK_SLUGS = new Set(
  Object.entries(civicCatalog.products)
    .filter(
      ([, product]) =>
        product.mockSlug && EUROZONE_EXAM_PASS_EXAM_SLUGS.has(product.mockSlug as string),
    )
    .map(([slug]) => slug),
);

export type ExamPassCheckoutCurrency = "usd" | "eur";

export type ExamPassCheckoutPricing = {
  currency: ExamPassCheckoutCurrency;
  unitAmountCents: number;
  postmockUnitAmountCents: number;
  examSlug: string | null;
};

/** Deck slug → live eurozone mock slug (civic catalog only; safe for client bundles). */
export function eurozoneMockSlugForDeckSlug(deckSlug: string): string | null {
  const product = (civicCatalog.products as Record<string, { mockSlug?: string }>)[deckSlug];
  const mockSlug = product?.mockSlug?.trim();
  if (!mockSlug || !EUROZONE_EXAM_PASS_EXAM_SLUGS.has(mockSlug)) return null;
  return mockSlug;
}

export function examPassChargesInEuro(input?: {
  examSlug?: string;
  deckSlug?: string;
}): boolean {
  const examSlug = input?.examSlug?.trim();
  if (examSlug && EUROZONE_EXAM_PASS_EXAM_SLUGS.has(examSlug)) return true;
  const deckSlug = input?.deckSlug?.trim();
  if (deckSlug && EUROZONE_EXAM_PASS_DECK_SLUGS.has(deckSlug)) return true;
  return false;
}

export function resolveExamPassCheckoutPricing(input?: {
  examSlug?: string;
  deckSlug?: string;
  postmock?: boolean;
}): ExamPassCheckoutPricing {
  const currency: ExamPassCheckoutCurrency = examPassChargesInEuro(input) ? "eur" : "usd";
  return {
    currency,
    unitAmountCents: input?.postmock ? EXAM_PASS_POSTMOCK_MINOR_UNITS : EXAM_PASS_LIST_MINOR_UNITS,
    postmockUnitAmountCents: EXAM_PASS_POSTMOCK_MINOR_UNITS,
    examSlug: input?.examSlug?.trim() ?? null,
  };
}

export function stripeExamPassUnitAmountCents(input: {
  kind: "exam_pass" | "deck" | "mock_pass" | "bank_pass" | "catalog_key";
  examSlug?: string;
  deckSlug?: string;
  postmockOffer?: boolean;
}): { currency: ExamPassCheckoutCurrency; unitAmount: number } {
  if (input.kind === "exam_pass") {
    const pricing = resolveExamPassCheckoutPricing({
      examSlug: input.examSlug,
      deckSlug: input.deckSlug,
      postmock: input.postmockOffer,
    });
    return {
      currency: pricing.currency,
      unitAmount: input.postmockOffer ? pricing.postmockUnitAmountCents : EXAM_PASS_LIST_MINOR_UNITS,
    };
  }
  return { currency: "usd", unitAmount: EXAM_PASS_LIST_MINOR_UNITS };
}

function euroDisplay(major: number): string {
  return `${major} €`;
}

function usdDisplay(major: number): string {
  return `$${major}`;
}

/** Buyer-facing list price (UI, FAQs, CTAs). */
export function formatExamPassListPriceDisplay(input?: {
  examSlug?: string;
  deckSlug?: string;
}): string {
  const major = EXAM_PASS_LIST_MAJOR;
  return examPassChargesInEuro(input) ? euroDisplay(major) : usdDisplay(major);
}

export function formatExamPassPostmockPriceDisplay(input?: {
  examSlug?: string;
  deckSlug?: string;
}): string {
  const major = EXAM_PASS_POSTMOCK_MAJOR;
  return examPassChargesInEuro(input) ? euroDisplay(major) : usdDisplay(major);
}

/** Short tax hint for FR/NL/EN civic copy when prices are EUR TTC. */
export function examPassTaxInclusiveHint(locale: MockRunnerUiLocale): string | null {
  if (locale === "fr") return "TTC";
  if (locale === "nl") return "incl. btw";
  if (locale === "en") return "incl. VAT";
  return null;
}

export type ExamPassSchemaCurrency = "USD" | "EUR";

/** Schema.org Offer price fields — same currency Stripe charges for Exam Pass. */
export function examPassJsonLdPrice(input?: { examSlug?: string; deckSlug?: string }): {
  price: number;
  priceCurrency: ExamPassSchemaCurrency;
} {
  const inEuro = examPassChargesInEuro(input);
  return {
    price: EXAM_PASS_LIST_MAJOR,
    priceCurrency: inEuro ? "EUR" : "USD",
  };
}

export function examPassDeckPriceRecord(input?: {
  examSlug?: string;
  deckSlug?: string;
}): { amount: number; currency: ExamPassSchemaCurrency } {
  const { price, priceCurrency } = examPassJsonLdPrice(input);
  return { amount: price, currency: priceCurrency };
}

export function formatExamPassListPriceWithTaxHint(input: {
  examSlug?: string;
  deckSlug?: string;
  locale?: MockRunnerUiLocale;
}): string {
  const base = formatExamPassListPriceDisplay(input);
  if (!examPassChargesInEuro(input) || !input.locale) return base;
  const hint = examPassTaxInclusiveHint(input.locale);
  return hint ? `${base} ${hint}` : base;
}