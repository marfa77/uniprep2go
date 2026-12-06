/**
 * Single source for UniPrep one-time product price copy.
 * Live checkout / JSON-LD still sync from Gumroad; this file backs list fallbacks
 * and marketing text (`{PRICE}` + legacy $9/$11/… mentions).
 */
import catalogListPrices from "@/data/catalog-list-prices.json";
import type { CatalogAvailableDeck } from "./decks";
import {
  CATALOG_KEY_PRICE_USD,
  isCatalogKeyEnabled,
  isCatalogKeyFileSku,
} from "./catalog-key-pricing";
import { PRICE_PLACEHOLDER } from "./catalog-price-constants";

export { PRICE_PLACEHOLDER } from "./catalog-price-constants";

type CatalogListPriceConfig = {
  defaults: {
    Gumroad: { apkg: number; PDF: number };
    "Lemon Squeezy": { apkg: number; PDF: number };
    buildingGumroadUsd: number;
  };
  overrides: Record<string, number>;
};

const listPriceConfig = catalogListPrices as CatalogListPriceConfig;

/**
 * Legacy hard-coded UniPrep product prices in marketing copy (pre flat $9.99).
 * Do not run this over exam-question banks or Cursor Ship Kit copy.
 * `$19` / `$14` / `$24` / `$29` are live money/pack list prices — do **not**
 * rewrite them to the Gumroad default (multi-SKU LLM blobs call fill without a slug).
 */
/** Matches whole price tokens only — not `$16.80` exam-math or `$9.99` already-correct. */
const LEGACY_UNIPREP_PRODUCT_PRICE_RE =
  /\$\s?(?:9(?!\.99\b)|11|16|39)(?:\.00)?(?!\.?\d)/g;

export function formatCheckoutPrice(amount: number) {
  return amount % 1 === 0 ? `$${amount}` : `$${amount.toFixed(2)}`;
}

/** Gumroad Anki/PDF default from `catalog-list-prices.json`. */
export function getCatalogGumroadDefaultUsd(format: "apkg" | "PDF" = "apkg"): number {
  return listPriceConfig.defaults.Gumroad[format];
}

/** Override for slug, else Gumroad default (apkg unless format=PDF). */
export function getCatalogListPriceUsd(slug?: string, format: "apkg" | "PDF" = "apkg"): number {
  if (slug) {
    const override = listPriceConfig.overrides[slug];
    if (typeof override === "number" && override > 0) {
      return override;
    }
  }
  return getCatalogGumroadDefaultUsd(format);
}

export function formatCatalogListPrice(slug?: string, format: "apkg" | "PDF" = "apkg"): string {
  return formatCheckoutPrice(getCatalogListPriceUsd(slug, format));
}

/** SEO / marketing one-time file price — catalog key when enabled, else list override or default. */
export function getDeckDisplayPriceLabel(
  deck: {
    slug: string;
    format: CatalogAvailableDeck["format"];
    status: string;
    checkoutProvider?: CatalogAvailableDeck["checkoutProvider"];
  },
  format: "apkg" | "PDF" = "apkg",
): string {
  if (
    isCatalogKeyEnabled() &&
    isCatalogKeyFileSku(deck as Parameters<typeof isCatalogKeyFileSku>[0])
  ) {
    return formatCheckoutPrice(CATALOG_KEY_PRICE_USD);
  }
  return formatCatalogListPrice(deck.slug, format);
}

/** One-time list price override in catalog-list-prices.json for premium finance decks. */
export const PREMIUM_CATALOG_USD = 19;

/**
 * Products at $19. CFA Level 2 Anki is $29 (catalog override).
 * Packs ($24 / $29) and the PTCB study guide ($14) are separate.
 */
export const PREMIUM_CATALOG_SLUGS = [
  "cfa-level-1-anki-deck",
  "cfa-level-1-formula-reference-2026",
  "cfa-level-2-formula-reference-2026",
  "series-7-anki-deck",
  "series-63-anki-deck",
  "sie-exam-anki-deck",
  "ptcb-pharmacy-technician-anki-deck",
  "life-and-health-insurance-exam-anki-deck",
  "property-casualty-insurance-exam-anki-deck",
] as const;

export function premiumCatalogPriceLine(): string {
  return `Each live exam SKU: one $25 Exam Pass (lifetime) for unlimited mocks, on-site question flips, and the Anki deck when included. CFA Level 2 Anki-only list remains $29 where no unified checkout applies. Other file SKUs from ${formatCatalogListPrice()}.`;
}

/**
 * Fill `{PRICE}` and legacy `$9` / `$11` / `$16` / `$39` product mentions.
 * When the catalog list price is no longer $9.99, also rewrite hard-coded `$9.99`
 * (SEO/money copy still has many of those from the flat-price era).
 */
export function fillProductPriceMentions(text: string, priceLabel: string): string {
  if (!text) return text;
  // Rewrite leftover $9.99 before {PRICE}. A label like "$9.99 USD" contains
  // "$9.99", so rewriting after the placeholder turns it into "$9.99 USD USD".
  let out = text.replace(LEGACY_UNIPREP_PRODUCT_PRICE_RE, priceLabel);
  if (!priceLabel.startsWith("$9.99")) {
    out = out.replace(/\$9\.99\b/g, priceLabel);
  }
  return out.replaceAll(PRICE_PLACEHOLDER, priceLabel);
}

function replacePriceToken(text: string, from: string, to: string): string {
  if (!from || from === to) return text;
  const escaped = from.replace(/[.*+?^${}()|[\]\\]/g, "\\$&");
  const lookahead = from.includes(".") ? "(?!\\d)" : "(?![\\d]|\\.\\d|,\\d)";
  return text.replace(new RegExp(`${escaped}${lookahead}`, "g"), to);
}

/** Keep Mock Pass and Bank Pass at $19 while file prices move to the catalog key. */
function shieldPassPrices(text: string): { text: string; restore: (value: string) => string } {
  const kept: string[] = [];
  const shielded = text.replace(
    /[^.\n]*(?:Mock Pass|Bank Pass|unlimited attempts)[^.\n]*/g,
    (sentence) => {
      kept.push(sentence);
      return `\u0000${kept.length - 1}\u0000`;
    },
  );
  return {
    text: shielded,
    restore: (value) => value.replace(/\u0000(\d+)\u0000/g, (_, index) => kept[Number(index)] ?? ""),
  };
}

/**
 * One catalog-key price for every file SKU. Runs only while CATALOG_KEY is on.
 * Sentences that name Mock Pass, Bank Pass, or unlimited attempts keep legacy copy.
 */
export function applyCatalogKeyFilePrices(text: string): string {
  if (!text || !isCatalogKeyEnabled()) return text;
  const keyPrice = formatCheckoutPrice(CATALOG_KEY_PRICE_USD);
  const { text: shielded, restore } = shieldPassPrices(text);
  let out = fillProductPriceMentions(shielded, keyPrice);
  for (const token of ["$19", "$29", "$24", "$14", "$16", "$11", "$9"]) {
    out = replacePriceToken(out, token, keyPrice);
  }
  const key = keyPrice.replace("$", "\\$");
  out = out
    .replace(new RegExp(`${key}–${key}`, "g"), keyPrice)
    .replace(new RegExp(`${key} vs \\$38 separate\\.?`, "g"), `the same ${keyPrice} catalog key`)
    .replace(new RegExp(`${key} vs \\$33 separate\\.?`, "g"), `the same ${keyPrice} catalog key`)
    .replace(
      /save versus(?: buying)?[^.]+\./gi,
      `the same ${keyPrice} catalog key downloads every Anki deck and PDF on the site.`,
    );
  return restore(out);
}

/** Fill marketing copy from catalog list price (override → Gumroad default). */
export function withCatalogProductPrices(text: string, slug?: string): string {
  if (isCatalogKeyEnabled()) return applyCatalogKeyFilePrices(text);
  return fillProductPriceMentions(text, formatCatalogListPrice(slug));
}

export { listPriceConfig };
