import { isCatalogKeyCheckoutUrl, isCatalogKeyEnabled } from "@/lib/catalog-key";
import { getCatalogDeckBySlug, type CatalogAvailableDeck } from "@/lib/decks";
import { EXAM_PASS_PRICE_USD } from "@/lib/mock-exams/exam-pass-buyer";
import { absoluteUrl } from "@/lib/site";
import { stripeCheckoutStartPath } from "@/lib/stripe/checkout-start-path";
import { resolveExamSkuFromDeckSlug, resolveExamSkuFromMockSlug } from "@/lib/exam-sku";

/** Site policy: one $25 Exam Pass per live exam SKU on Stripe. */
export const PUBLIC_EXAM_PASS_PRICE_USD = EXAM_PASS_PRICE_USD;

/** @deprecated Legacy list price — public checkout is Exam Pass. */
export const PUBLIC_DECK_PRICE_USD = PUBLIC_EXAM_PASS_PRICE_USD;

export function publicExamPassCheckoutPath(input: {
  examSlug?: string;
  deckSlug?: string;
  returnPath?: string;
}): string | null {
  const sku =
    (input.examSlug ? resolveExamSkuFromMockSlug(input.examSlug) : null) ??
    (input.deckSlug ? resolveExamSkuFromDeckSlug(input.deckSlug) : null);
  if (!sku) return null;
  return stripeCheckoutStartPath({
    kind: "exam_pass",
    examSlug: sku.examSlug,
    deckSlug: sku.deckSlug ?? undefined,
    returnPath: input.returnPath,
  });
}

export function publicExamPassCheckoutUrl(input: {
  examSlug?: string;
  deckSlug?: string;
  returnPath?: string;
}): string | null {
  const path = publicExamPassCheckoutPath(input);
  return path ? absoluteUrl(path) : null;
}

/** @deprecated Use publicExamPassCheckoutPath for mock landings. */
export function publicMockPassCheckoutPath(returnPath = "/mock-exams"): string {
  const mockSlug = returnPath.match(/^\/mock-exams\/([^/]+)/)?.[1];
  if (mockSlug) {
    const exam = publicExamPassCheckoutPath({ examSlug: mockSlug, returnPath });
    if (exam) return exam;
  }
  return stripeCheckoutStartPath({ kind: "mock_pass", returnPath });
}

/** @deprecated Use publicExamPassCheckoutPath for carousel paywalls. */
export function publicBankPassCheckoutPath(returnPath = "/mock-exams"): string {
  const mockSlug = returnPath.match(/^\/mock-exams\/([^/]+)/)?.[1];
  if (mockSlug) {
    const exam = publicExamPassCheckoutPath({ examSlug: mockSlug, returnPath });
    if (exam) return exam;
  }
  return stripeCheckoutStartPath({ kind: "bank_pass", returnPath });
}

export function publicMockPassCheckoutUrl(returnPath = "/mock-exams"): string {
  return absoluteUrl(publicMockPassCheckoutPath(returnPath));
}

export function publicBankPassCheckoutUrl(returnPath = "/mock-exams"): string {
  return absoluteUrl(publicBankPassCheckoutPath(returnPath));
}

/** On-site Stripe checkout for a deck/PDF SKU (Exam Pass when a live mock exists). */
export function publicDeckCheckoutPath(deck: Pick<CatalogAvailableDeck, "slug" | "checkoutUrl" | "checkoutProvider">): string {
  if (deck.checkoutProvider === "App Store" || deck.checkoutProvider === "Lemon Squeezy") {
    return deck.checkoutUrl;
  }
  const returnPath = `/decks/${deck.slug}`;
  const examPass = publicExamPassCheckoutPath({ deckSlug: deck.slug, returnPath });
  if (examPass) return examPass;
  if (isCatalogKeyEnabled() && isCatalogKeyCheckoutUrl(deck.checkoutUrl)) {
    return stripeCheckoutStartPath({ kind: "catalog_key", deckSlug: deck.slug, returnPath });
  }
  return stripeCheckoutStartPath({ kind: "deck", deckSlug: deck.slug, returnPath });
}

export function publicDeckCheckoutUrl(deck: Pick<CatalogAvailableDeck, "slug" | "checkoutUrl" | "checkoutProvider">): string {
  const path = publicDeckCheckoutPath(deck);
  return path.startsWith("http") ? path : absoluteUrl(path);
}

export function publicDeckCheckoutBySlug(slug: string): string | null {
  const deck = getCatalogDeckBySlug(slug);
  if (!deck || deck.status !== "available" || !deck.checkoutUrl) return null;
  return publicDeckCheckoutUrl(deck);
}

export function publicExamPassScopeLine(): string {
  return `Each live exam: one $${PUBLIC_EXAM_PASS_PRICE_USD} Exam Pass · lifetime · mocks + on-site flips + Anki deck when included`;
}

/** @deprecated */
export function publicMockPassScopeLine(): string {
  return publicExamPassScopeLine();
}

export function publicSiteCheckoutFooterLine(): string {
  return `Stripe on uniprep2go.study — Exam Pass $${PUBLIC_EXAM_PASS_PRICE_USD} per exam (lifetime).`;
}

/** Scrub legacy third-party checkout phrasing in exported copy (not titles). */
export function scrubLegacyBuyCopy(text: string): string {
  return text
    .replace(/\bthrough Gumroad\b/gi, "via Stripe checkout on uniprep2go.study")
    .replace(/\bon Gumroad\b/gi, "on uniprep2go.study")
    .replace(/\bGumroad checkout\b/gi, "Stripe checkout")
    .replace(/https:\/\/pixidstudio\.gumroad\.com\/[^\s)\]"']+/gi, "uniprep2go.study checkout")
    .replace(/\bGumroad license key\b/gi, "order confirmation")
    .replace(/\bactivation key from Stripe checkout\b/gi, "secure card payment")
    .replace(/\bactivation key from checkout\b/gi, "secure card payment")
    .replace(/\bGumroad receipt\b/gi, "order confirmation")
    .replace(/\bGumroad\b/gi, "Stripe checkout on uniprep2go.study")
    .replace(/\bgumroad\.com\b/gi, "uniprep2go.study")
    .replace(/\bMock Pass \$19\b/gi, `Exam Pass $${PUBLIC_EXAM_PASS_PRICE_USD}`)
    .replace(/\bBank Pass \$19\b/gi, `Exam Pass $${PUBLIC_EXAM_PASS_PRICE_USD}`)
    .replace(/\bUniPrep2Go Mock Pass\b/gi, "UniPrep2Go Exam Pass")
    .replace(/\bUniPrep2Go Bank Pass\b/gi, "UniPrep2Go Exam Pass");
}