import { examPassChargesInEuro } from "@/lib/exam-pass-checkout-pricing";
import { scrubEurozoneExamPassUsdLeaks } from "@/lib/eurozone-exam-pass-page-copy";
import { isCatalogKeyCheckoutUrl, isCatalogKeyEnabled } from "@/lib/catalog-key";
import { getCatalogDeckBySlug, type CatalogAvailableDeck } from "@/lib/decks";
import { EXAM_PASS_PRICE_USD } from "@/lib/mock-exams/exam-pass-buyer";
import { absoluteUrl } from "@/lib/site";
import { stripeCheckoutStartPath } from "@/lib/stripe/checkout-start-path";
import {
  resolveExamSkuFromDeckSlug,
  resolveExamSkuFromExamSlug,
} from "@/lib/exam-sku";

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
    (input.examSlug ? resolveExamSkuFromExamSlug(input.examSlug) : null) ??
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
/** Remove public $19 / $23 product offers (Exam Pass is $25 per SKU). Keeps exam fees like $19,200. */
export function scrubLegacyPublicOfferPrices(text: string): string {
  if (!text) return text;
  const p = String(PUBLIC_EXAM_PASS_PRICE_USD);
  let out = text;
  out = out.replace(/\bMock Pass \$19\b/gi, `Exam Pass $${p}`);
  out = out.replace(/\bBank Pass \$19\b/gi, `Exam Pass $${p}`);
  out = out.replace(/\*\*\$23\*\*/g, `**$${p} Exam Pass**`);
  out = out.replace(/\*\*\$19\*\*/g, `**$${p} Exam Pass**`);
  out = out.replace(/\$23 \/ (\d[\d,]*)/g, `$${p} Exam Pass · $1`);
  out = out.replace(/\$19 \/ (\d[\d,]*)/g, `$${p} Exam Pass · $1`);
  out = out.replace(/\bAnki deck is \$23\b/gi, `Exam Pass is $${p} (includes Anki)`);
  out = out.replace(/\bThe (\d+-card )?Anki deck is \$23\b/gi, `Exam Pass is $${p} (includes the Anki deck)`);
  out = out.replace(/(\d+-card [^($\n]+)\(\$19\)/gi, `$1(Exam Pass $${p})`);
  out = out.replace(/(\d+-card [^($\n]+)\(\$23\)/gi, `$1(Exam Pass $${p})`);
  out = out.replace(/\bfor \$23\b/gi, `for $${p} Exam Pass`);
  out = out.replace(/\bfor \$19\b/gi, `for $${p} Exam Pass`);
  out = out.replace(/\bdeck \(\$23\)/gi, `Exam Pass ($${p})`);
  out = out.replace(/\bdeck \(\$19\)/gi, `Exam Pass ($${p})`);
  out = out.replace(/\$23 catalog key/gi, `$${p} catalog key`);
  out = out.replace(/\$19 unlimited Mock Pass/gi, `Exam Pass $${p}`);
  out = out.replace(/\bmore mock attempts via the \$19/gi, `more mock attempts via the $${p} Exam Pass`);
  out = out.replace(/\[(\d+-card [^\]]+)\]\(\$19\)/gi, `[$1](Exam Pass $${p})`);
  out = out.replace(/\[(\d+-card [^\]]+)\]\(\$23\)/gi, `[$1](Exam Pass $${p})`);
  out = out.replace(/\bAnki \(\$19\)/gi, `Exam Pass ($${p})`);
  out = out.replace(/\bAnki \(\$23\)/gi, `Exam Pass ($${p})`);
  out = out.replace(/\bthe Anki \(\$19\)/gi, `the Exam Pass ($${p})`);
  out = out.replace(/\bthe Anki \(\$23\)/gi, `the Exam Pass ($${p})`);
  out = out.replace(/\bBuying the Anki \(\$19\)/gi, `Buying the Exam Pass ($${p})`);
  out = out.replace(/\bBuying the Anki \(\$23\)/gi, `Buying the Exam Pass ($${p})`);
  out = out.replace(/\bAnki deck \(\$19\)/gi, `Exam Pass ($${p})`);
  out = out.replace(/\bAnki deck \(\$23\)/gi, `Exam Pass ($${p})`);
  out = out.replace(/ \(\$19\)(?![,\d])/g, ` (Exam Pass $${p})`);
  out = out.replace(/ \(\$23\)(?![,\d])/g, ` (Exam Pass $${p})`);
  out = out.replace(/\$19 USD/g, `$${p} USD Exam Pass`);
  out = out.replace(/\$23 USD/g, `$${p} USD Exam Pass`);
  out = out.replace(/\b19 USD\b/g, `${p} USD Exam Pass`);
  out = out.replace(/\b23 USD\b/g, `${p} USD Exam Pass`);
  out = out.replace(/formula sheet \(\$19,/gi, `formula sheet (Exam Pass $${p},`);
  out = out.replace(/typically \$23\)/gi, `typically Exam Pass $${p})`);
  out = out.replace(/\bLive (\d+-card )?Anki \(\$19\)/gi, `Live $1Anki (Exam Pass $${p})`);
  out = out.replace(/\bone-time \$19 purchase\b/gi, `one-time $${p} Exam Pass purchase`);
  out = out.replace(/\$19 one-time/gi, `$${p} Exam Pass`);
  out = out.replace(/unlimited attempts on any mock/gi, "unlimited retakes for this exam");
  out = out.replace(/unlimited attempts on any UniPrep2Go mock/gi, "unlimited retakes for this exam");
  out = out.replace(/unlimited full timed attempts on any/gi, "unlimited full timed attempts for this");
  out = out.replace(/attempts on any UniPrep2Go mock/gi, "retakes for this exam");
  out = out.replace(/via a one-time \$\d+ Mock Pass/gi, `via a one-time $${p} Exam Pass`);
  out = out.replace(/unlimited mocks\)/gi, "unlimited retakes for this exam)");
  out = out.replace(/unlimited mocks\./gi, "unlimited retakes for this exam.");
  out = out.replace(/\bon Mock Pass\b/gi, `on the $${p} Exam Pass for this exam`);
  out = out.replace(/\bfull session runs on Mock Pass\b/gi, `full session runs on the $${p} Exam Pass for this exam`);
  out = out.replace(/\bfull (\d+)Q on Mock Pass\b/gi, `full $1Q on Exam Pass`);
  out = out.replace(
    /requires \*\*UniPrep (?:Mock Pass \$19|Exam Pass \$25), unlimited mocks\*\; [^.]+\./gi,
    "uses one **$25 Exam Pass (lifetime, per exam)** — full mocks, on-site flips, and the linked Anki deck when included.",
  );
  out = out.replace(/\bUniPrep Mock Pass\b/gi, "Exam Pass");
  out = out.replace(/\bwith Mock Pass\b/gi, "with Exam Pass");
  out = out.replace(/\bMock Pass unlocks\b/gi, "Exam Pass unlocks");
  out = out.replace(/\bMock Pass for retakes\b/gi, "Exam Pass for retakes");
  out = out.replace(/\bThe Anki file is a separate purchase\.?/gi, "Anki is included in Exam Pass when this exam ships a deck.");
  out = out.replace(/\bThe Anki file stays a separate purchase\.?/gi, "Anki is included in Exam Pass when this exam ships a deck.");
  out = out.replace(/\bdeck catalog flashcards still checkout separately\b/gi, "deck and mocks are included in Exam Pass per exam SKU");
  out = out.replace(/\bcheckout separately\b/gi, "included in Exam Pass");
  out = out.replace(/\bstill checkout separately\b/gi, "included in Exam Pass");
  out = out.replace(/\bLemon Squeezy\b/gi, "Stripe checkout");
  out = out.replace(/\bPrep2Go Immigration App Store\b/gi, "Prep2Go");
  out = out.replace(/, and the Prep2Go Immigration App Store/gi, "");
  out = out.replace(/\bGumroad or Lemon Squeezy receipt\b/gi, "your checkout receipt email");
  return out;
}

/** Price + scope scrub for mock/deck buyer surfaces (FAQs, schema, meta). */
export function scrubExamPassBuyerSurface(
  text: string,
  context?: { examSlug?: string; deckSlug?: string },
): string {
  let out = scrubLegacyBuyCopy(text);
  if (context && examPassChargesInEuro(context)) {
    out = scrubEurozoneExamPassUsdLeaks(out, context);
  }
  return out;
}

function collapseCheckoutSiteDuplicate(text: string): string {
  return text
    .replace(/\bon uniprep2go\.study(?:\s+on uniprep2go\.study)+/gi, "on uniprep2go.study")
    .replace(
      /\bvia (?:Stripe checkout|Exam Pass checkout) on uniprep2go\.study on uniprep2go\.study\b/gi,
      "via secure checkout",
    );
}

export function scrubLegacyBuyCopy(text: string): string {
  return collapseCheckoutSiteDuplicate(
    scrubLegacyPublicOfferPrices(
    text
    .replace(/\bthrough Gumroad\b/gi, "via secure checkout")
    .replace(/\bon Gumroad\b/gi, "on uniprep2go.study")
    .replace(/\bGumroad checkout\b/gi, "secure checkout")
    .replace(/https:\/\/pixidstudio\.gumroad\.com\/[^\s)\]"']+/gi, "uniprep2go.study checkout")
    .replace(/\bGumroad license key\b/gi, "order confirmation")
    .replace(/\bactivation key from Stripe checkout\b/gi, "secure card payment")
    .replace(/\bactivation key from checkout\b/gi, "secure card payment")
    .replace(/\bGumroad receipt\b/gi, "order confirmation")
    .replace(/\bStripe checkout on uniprep2go\.study\b/gi, "secure checkout")
    .replace(/\bInstant \.apkg download after Stripe checkout\b/gi, "Instant .apkg download after secure checkout")
    .replace(/\bGumroad\b/gi, "secure checkout")
    .replace(/\bgumroad\.com\b/gi, "uniprep2go.study")
    .replace(/\bMock Pass \$19\b/gi, `Exam Pass $${PUBLIC_EXAM_PASS_PRICE_USD}`)
    .replace(/\bBank Pass \$19\b/gi, `Exam Pass $${PUBLIC_EXAM_PASS_PRICE_USD}`)
    .replace(/\bUniPrep2Go Mock Pass\b/gi, "UniPrep2Go Exam Pass")
    .replace(/\bUniPrep2Go Bank Pass\b/gi, "UniPrep2Go Exam Pass")
    .replace(/\bMock Pass\b/gi, "Exam Pass")
    .replace(/\bBank Pass\b/gi, "Exam Pass"),
  ),
  );
}