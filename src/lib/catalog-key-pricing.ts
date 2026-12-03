import { isPrep2GoAppDeckSlug } from "./prep2go-app-decks";

/** One catalog activation key unlocks every file SKU. */
export const CATALOG_KEY_PRICE_USD = 23;

/** On when CATALOG_KEY is on, 1, or true. */
export function isCatalogKeyEnabled(): boolean {
  const value = process.env.CATALOG_KEY?.trim().toLowerCase();
  return value === "on" || value === "1" || value === "true";
}

export function isCatalogKeyFileSku(deck: {
  status: string;
  format: string;
  slug: string;
  checkoutProvider?: string;
}): boolean {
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