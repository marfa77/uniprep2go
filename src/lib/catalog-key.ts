import type { CatalogAvailableDeck } from "./decks";
import { isPrep2GoAppDeckSlug } from "./prep2go-app-decks";
import { stripeCheckoutStartPath } from "./stripe/checkout-url";

/** One catalog activation key unlocks every file SKU. Legacy Gumroad keys still redeem. */
export const CATALOG_KEY_PRICE_USD = 23;
/** Legacy Gumroad product id for license verify only — not shown on buyer UI. */
export const CATALOG_KEY_PRODUCT_URL = "https://pixidstudio.gumroad.com/l/uniprep-deck";
export const CATALOG_KEY_CHECKOUT_URL = stripeCheckoutStartPath({
  kind: "catalog_key",
  returnPath: "/decks",
});
/** Published product id. Env overrides the constant. */
export const CATALOG_KEY_PRODUCT_ID = "nxD2lplcC0FSf5EEbTpa0Q==";

export const CATALOG_KEY_COOKIE = "uniprep_catalog_key";
export const CATALOG_KEY_COOKIE_MAX_AGE = 60 * 60 * 24 * 365;
/** Refunds are picked up on the next download after this age. */
export const CATALOG_KEY_REVERIFY_SEC = 60 * 60 * 24;

const PACK_PITCH =
  "Included with the $23 catalog key, which downloads every Anki deck and PDF on the site.";

export function catalogKeyProductId(): string {
  return process.env.GUMROAD_CATALOG_KEY_PRODUCT_ID?.trim() || CATALOG_KEY_PRODUCT_ID;
}

/** On when CATALOG_KEY is on, 1, or true. */
export function isCatalogKeyEnabled(): boolean {
  const value = process.env.CATALOG_KEY?.trim().toLowerCase();
  return value === "on" || value === "1" || value === "true";
}

export function isCatalogKeyCheckoutUrl(url: string | undefined): boolean {
  if (!url) return false;
  if (url.startsWith(CATALOG_KEY_PRODUCT_URL)) return true;
  if (url.includes("kind=catalog_key")) return true;
  return false;
}

export function isCatalogKeyFileSku(
  deck: Pick<CatalogAvailableDeck, "status" | "format" | "slug" | "checkoutProvider">,
): boolean {
  if (deck.status !== "available") return false;
  if (deck.checkoutProvider === "App Store") return false;
  if (isPrep2GoAppDeckSlug(deck.slug)) return false;
  return (
    deck.format === ".apkg" ||
    deck.format === "PDF" ||
    deck.format === ".csv" ||
    deck.format === ".apkg + PDF"
  );
}

export type CatalogFileExtension = "apkg" | "pdf" | "csv" | "zip";

/**
 * These SKUs are more than one file on Gumroad. The bucket stores one zip
 * with the same files the buyer gets today.
 */
const ARCHIVE_SLUGS = new Set([
  "delf-prim-printable-french-flashcards",
  "cat4-level-d-anki-deck-printable-pdf",
  "commodity-trader-pack-bundle",
]);

/** Single-file SKUs have a bucket object. Packs are the same key, not a third file. */
export function catalogKeyFileExtension(
  format: CatalogAvailableDeck["format"],
): CatalogFileExtension | null {
  if (format === ".apkg") return "apkg";
  if (format === "PDF") return "pdf";
  if (format === ".csv") return "csv";
  return null;
}

/** Bucket extension. Multi-file SKUs are a zip even when the page format is apkg or PDF. */
export function catalogKeyDownloadExtension(
  slug: string,
  format: CatalogAvailableDeck["format"],
): CatalogFileExtension | null {
  if (ARCHIVE_SLUGS.has(slug)) return "zip";
  return catalogKeyFileExtension(format);
}

export function catalogSkuPath(slug: string, extension: CatalogFileExtension): string {
  return `skus/${slug}.${extension}`;
}

function rewritePackCopy(text: string): string {
  return text
    .replace(/Delivered for \{PRICE\} — save versus buying[^.]+\./g, PACK_PITCH)
    .replace(/\$29 vs \$38 separate\.?/g, PACK_PITCH)
    .replace(/\$24 vs \$33 separate\.?/g, PACK_PITCH);
}

export type CatalogKeyOffer = {
  deck: CatalogAvailableDeck;
  price: {
    amount: number;
    currency: "USD";
    syncedAt: string;
    source: "gumroad";
  };
};

/** Point a file SKU at the shared $23 checkout. Returns null when the flag is off or the SKU is not a file. */
export function offerCatalogKey(deck: CatalogAvailableDeck): CatalogKeyOffer | null {
  if (!isCatalogKeyEnabled() || !isCatalogKeyFileSku(deck)) return null;
  const checkoutUrl = stripeCheckoutStartPath({
    kind: "catalog_key",
    deckSlug: deck.slug,
    returnPath: `/decks/${deck.slug}`,
  });
  return {
    deck: {
      ...deck,
      checkoutUrl,
      checkoutProvider: "Stripe",
      checkoutSeller: "PixID Studio",
      subtitle: rewritePackCopy(deck.subtitle),
      directAnswer: rewritePackCopy(deck.directAnswer),
      facts: {
        ...deck.facts,
        delivery: "Instant download on uniprep2go.study after Stripe checkout",
      },
    },
    price: {
      amount: CATALOG_KEY_PRICE_USD,
      currency: "USD",
      syncedAt: "catalog-key",
      source: "gumroad",
    },
  };
}
