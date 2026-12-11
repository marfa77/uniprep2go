import { isApkgPendingDeck } from "@/lib/anki-deck-launch";
import { isCatalogKeyCheckoutUrl } from "@/lib/catalog-key";
import type { AvailableDeck } from "@/lib/decks";
import {
  FLANDERS_MO_CHECKOUT_CURRENCY_NOTE,
  FLANDERS_MO_DECK_DELIVERY_LINE,
  isFlandersMoDeckSlug,
} from "@/lib/flanders-mo-purchase-path";
import {
  FR_EXAMEN_CIVIQUE_DECK_DELIVERY_LINE,
  isFrExamenCiviqueDeckSlug,
} from "@/lib/fr-examen-civique-purchase-path";
import { publicDeckCheckoutPath } from "@/lib/public-buy-surfaces";

/** Server-only copy for the deck hero buy block delivery line (not shipped in client JS). */
export function buildDeckHeroDeliveryLine(
  deck: Pick<AvailableDeck, "slug" | "format" | "checkoutUrl" | "checkoutProvider" | "apkgStatus">,
  checkoutPath: string,
): string {
  if (isFrExamenCiviqueDeckSlug(deck.slug)) {
    return FR_EXAMEN_CIVIQUE_DECK_DELIVERY_LINE;
  }
  if (isFlandersMoDeckSlug(deck.slug)) {
    return `${FLANDERS_MO_DECK_DELIVERY_LINE} · ${FLANDERS_MO_CHECKOUT_CURRENCY_NOTE}`;
  }

  const fileLabel =
    deck.format === "PDF"
      ? "printable PDF"
      : deck.format === ".apkg"
        ? ".apkg for Anki (desktop, AnkiMobile, AnkiDroid)"
        : `${deck.format} file`;
  const stripeDeckPath = checkoutPath || publicDeckCheckoutPath(deck);
  const singleDeckStripe =
    stripeDeckPath.includes("kind=deck") || stripeDeckPath.includes(`deckSlug=${deck.slug}`);
  const delivery =
    isCatalogKeyCheckoutUrl(deck.checkoutUrl) && !singleDeckStripe
      ? "instant download on this site · unlocks every Anki deck and PDF in your catalog purchase"
      : isApkgPendingDeck(deck)
        ? ".apkg ships after bank validation"
        : "instant download on uniprep2go.study after checkout";
  return `One-time purchase · ${fileLabel} · ${delivery}`;
}

export function buildDeckHeroExamPassDeliveryLine(hasDeck: boolean): string {
  return `One-time payment · lifetime access${hasDeck ? " · .apkg downloads on uniprep2go.study right after checkout" : ""}`;
}