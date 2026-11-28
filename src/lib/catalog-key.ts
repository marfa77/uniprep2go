import type { CatalogAvailableDeck } from "./decks";
import { isPrep2GoAppDeckSlug } from "./prep2go-app-decks";

/** One Gumroad license. Paste it on any file SKU page to download that file. */
export const CATALOG_KEY_PRICE_USD = 23;
export const CATALOG_KEY_PRODUCT_URL = "https://pixidstudio.gumroad.com/l/uniprep-deck";
export const CATALOG_KEY_CHECKOUT_URL = `${CATALOG_KEY_PRODUCT_URL}?wanted=true`;
/** Draft until CATALOG_KEY is turned on. Env overrides the constant. */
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

/** Off until files are in the bucket and a test key has downloaded one. */
export function isCatalogKeyEnabled(): boolean {
  const value = process.env.CATALOG_KEY?.trim().toLowerCase();
  return value === "on" || value === "1" || value === "true";
}

export function isCatalogKeyCheckoutUrl(url: string | undefined): boolean {
  return Boolean(url && url.startsWith(CATALOG_KEY_PRODUCT_URL));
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

/** Single-file SKUs have a bucket object. Packs are the same key, not a third file. */
export function catalogKeyFileExtension(
  format: CatalogAvailableDeck["format"],
): "apkg" | "pdf" | "csv" | null {
  if (format === ".apkg") return "apkg";
  if (format === "PDF") return "pdf";
  if (format === ".csv") return "csv";
  return null;
}

export function catalogSkuPath(slug: string, extension: "apkg" | "pdf" | "csv"): string {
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
  return {
    deck: {
      ...deck,
      checkoutUrl: CATALOG_KEY_CHECKOUT_URL,
      checkoutProvider: "Gumroad",
      checkoutSeller: "PixID Studio",
      subtitle: rewritePackCopy(deck.subtitle),
      directAnswer: rewritePackCopy(deck.directAnswer),
      facts: {
        ...deck.facts,
        delivery: "Download on this page with the $23 catalog key",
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
