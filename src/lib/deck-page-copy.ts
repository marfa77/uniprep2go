import { examPassChargesInEuro } from "./exam-pass-checkout-pricing";
import { scrubEurozoneExamPassUsdLeaks } from "./eurozone-exam-pass-page-copy";
import {
  fillProductPriceMentions,
  resolveDeckPriceLabel,
} from "./checkout-pricing";
import { withCatalogProductPrices } from "./catalog-price";
import { isCatalogKeyEnabled } from "./catalog-key";
import { isCatalogKeyStorefrontEnabled } from "./storefront-catalog";
import type { Deck } from "./decks";
import { getDeckSeoProfile } from "./deck-seo";
import { pitchOverrides, longDescriptionOverrides } from "./deck-money-page-content";

/** Hero one-liner — distinct from audience and longDescription. */
function fillDeckMarketingCopy(deck: Deck, raw: string): string {
  let out =
    isCatalogKeyEnabled() && isCatalogKeyStorefrontEnabled()
      ? withCatalogProductPrices(raw, deck.slug)
      : fillProductPriceMentions(raw, resolveDeckPriceLabel(deck));
  if (examPassChargesInEuro({ deckSlug: deck.slug })) {
    out = scrubEurozoneExamPassUsdLeaks(out, { deckSlug: deck.slug });
  }
  return out;
}

export function getDeckShortPitch(deck: Deck): string {
  const raw = pitchOverrides[deck.slug] ?? deck.subtitle;
  return fillDeckMarketingCopy(deck, raw);
}

/** Deck-page checkout name when the URL intent is narrower than the catalog shortName. */
const deckPageCheckoutNameOverrides: Partial<Record<string, string>> = {
  "delf-b2-french-anki-deck": "DELF B2 French",
};

export function getDeckPageCheckoutName(deck: Pick<Deck, "slug" | "shortName">): string {
  return deckPageCheckoutNameOverrides[deck.slug] ?? deck.shortName;
}

/** Overview block — 2–3 sentences; not repeated elsewhere on the page. */
export function getDeckLongDescription(deck: Deck): string {
  const raw = longDescriptionOverrides[deck.slug] ?? getDeckSeoProfile(deck).intro;
  return fillDeckMarketingCopy(deck, raw);
}

/** Short noun for CTAs and compare tables — PDF guides are not Anki decks. */
export function formatProductNoun(deck: Pick<Deck, "format">): "PDF" | "app" | "deck" {
  if (deck.format === "PDF") return "PDF";
  if (deck.format === "App") return "app";
  return "deck";
}

/** Bullet label for exam-focused content size (fixes "{count}+ of …" grammar). */
export function formatExamFocusedContent(deck: Deck): string {
  const { cards } = deck.facts;

  if (deck.format === "PDF") {
    if (/pages?|questions/i.test(cards)) return cards;
    return `${cards} of printable study material`;
  }

  if (deck.format === "App") {
    return `${cards} study modules`;
  }

  if (/\bflashcards?\b/i.test(cards)) {
    return cards;
  }

  if (/\bcards?\b/i.test(cards)) {
    return cards;
  }

  return `${cards} exam-focused flashcards`;
}
