import {
  catalogAvailableDecks,
  storefrontAvailableDecks,
  categoryLabels,
  categoryOrder,
  featuredDeckSlugs,
  getCatalogDeckBySlug,
  sortDecksByCatalogOrder,
  type AvailableDeck,
  type CatalogAvailableDeck,
  type CheckoutProvider,
  type DeckPrice,
} from "./decks";
import gumroadCatalog from "@/data/gumroad/building-anki-decks.json";
import catalogListPrices from "@/data/catalog-list-prices.json";
import { getGumroadProductRecord, isBuildingAnkiDeckSlug } from "./anki-deck-launch";
import {
  fillProductPriceMentions,
  formatCatalogListPrice,
  formatCheckoutPrice,
  withCatalogProductPrices,
} from "./catalog-price";
import { isCatalogKeyEnabled, offerCatalogKey } from "./catalog-key";
import { isStripePayments } from "./payments-provider";
import { deckCheckoutButtonLabel } from "./mock-exams/checkout-cta-labels";
import { deepScrubBuyerPayload } from "./public-buyer-wire";
import { scrubLegacyBuyCopy } from "./public-buy-surfaces";
import { resolveDeckCheckoutUrl } from "./stripe/checkout-url";
import { applyExamPassDeckBuyerCopy } from "./exam-pass-deck-surface";
import { resolveExamSkuFromDeckSlug } from "./exam-sku";
import {
  examPassChargesInEuro,
  examPassDeckPriceRecord,
  formatExamPassListPriceDisplay,
  formatExamPassListPriceWithTaxHint,
} from "./exam-pass-checkout-pricing";
import { mockRunnerUiLocale } from "./mock-exams/runner-ui-locale";
import { PUBLIC_EXAM_PASS_PRICE_USD } from "./public-buy-surfaces";
import { isPrep2GoAppDeckSlug, PREP2GO_APP_STORE_MONTHLY_PRICE } from "./prep2go-app-decks";
import { getRedisClient } from "./redis";

export {
  PRICE_PLACEHOLDER,
  fillProductPriceMentions,
  formatCatalogListPrice,
  formatCheckoutPrice,
  getCatalogGumroadDefaultUsd,
  getCatalogListPriceUsd,
  withCatalogProductPrices,
} from "./catalog-price";

export type SyncedPriceRecord = {
  amount: number;
  currency: "USD";
  syncedAt: string;
  source: "gumroad" | "lemon";
};

export type PricedDeck = AvailableDeck;

export type CheckoutPriceSyncResult = {
  synced: number;
  gumroad: number;
  lemon: number;
  failed: number;
  errors: string[];
};

const CACHE_KEY = "checkout:prices";
const PENDING_PRICE_LABEL = "See checkout";
/** Do not re-hit Gumroad after a failed price scrape for this long. */
const GUMROAD_FAILURE_CACHE_MS = 60 * 60 * 1000;

type GlobalWithCheckoutPrices = typeof globalThis & {
  __uniprep2goCheckoutPrices?: Map<string, SyncedPriceRecord>;
  __uniprep2goGumroadFailures?: Map<string, number>;
};

function getMemoryCache() {
  const globalStore = globalThis as GlobalWithCheckoutPrices;

  if (!globalStore.__uniprep2goCheckoutPrices) {
    globalStore.__uniprep2goCheckoutPrices = new Map();
  }

  return globalStore.__uniprep2goCheckoutPrices;
}

function getGumroadFailureCache() {
  const globalStore = globalThis as GlobalWithCheckoutPrices;

  if (!globalStore.__uniprep2goGumroadFailures) {
    globalStore.__uniprep2goGumroadFailures = new Map();
  }

  return globalStore.__uniprep2goGumroadFailures;
}

function isGumroadFailureCached(slug: string) {
  const failedAt = getGumroadFailureCache().get(slug);
  if (!failedAt) {
    return false;
  }
  if (Date.now() - failedAt > GUMROAD_FAILURE_CACHE_MS) {
    getGumroadFailureCache().delete(slug);
    return false;
  }
  return true;
}

/** Fallback when Gumroad HTML scrape fails but the product is in our building catalog. */
export function getBuildingGumroadFallbackPriceRecord(slug: string): SyncedPriceRecord | null {
  if (!isBuildingAnkiDeckSlug(slug)) {
    return null;
  }

  const cents = gumroadCatalog.defaultPriceCents;
  return {
    amount: cents / 100,
    currency: "USD",
    syncedAt: new Date().toISOString(),
    source: "gumroad",
  };
}
/** Building decks without a live Gumroad product — use catalog default, never scrape 404 URLs. */
export function getStaticBuildingDeckPriceRecord(slug: string): SyncedPriceRecord | null {
  if (!isBuildingAnkiDeckSlug(slug)) {
    return null;
  }

  const product = getGumroadProductRecord(slug);
  if (product?.gumroadProductId) {
    return null;
  }

  return getBuildingGumroadFallbackPriceRecord(slug);
}

type CatalogListPriceConfig = {
  defaults: {
    Gumroad: { apkg: number; PDF: number };
    "Lemon Squeezy": { apkg: number; PDF: number };
    buildingGumroadUsd: number;
  };
  overrides: Record<string, number>;
};

const listPriceConfig = catalogListPrices as CatalogListPriceConfig;

/** Static list prices when live checkout scrape fails — keeps CTAs and Product schema on-page. */
export function getCatalogListPriceRecord(deck: CatalogAvailableDeck): SyncedPriceRecord | null {
  const override = listPriceConfig.overrides[deck.slug];
  if (override !== undefined) {
    return {
      amount: override,
      currency: "USD",
      syncedAt: new Date().toISOString(),
      source: deck.checkoutProvider === "Lemon Squeezy" ? "lemon" : "gumroad",
    };
  }

  if (deck.checkoutProvider === "Gumroad" && isBuildingAnkiDeckSlug(deck.slug)) {
    return {
      amount: listPriceConfig.defaults.buildingGumroadUsd,
      currency: "USD",
      syncedAt: new Date().toISOString(),
      source: "gumroad",
    };
  }

  if (deck.checkoutProvider === "Lemon Squeezy") {
    const formatKey = deck.format === "PDF" ? "PDF" : "apkg";
    return {
      amount: listPriceConfig.defaults["Lemon Squeezy"][formatKey],
      currency: "USD",
      syncedAt: new Date().toISOString(),
      source: "lemon",
    };
  }

  if (deck.checkoutProvider === "Gumroad") {
    const formatKey = deck.format === "PDF" ? "PDF" : "apkg";
    return {
      amount: listPriceConfig.defaults.Gumroad[formatKey],
      currency: "USD",
      syncedAt: new Date().toISOString(),
      source: "gumroad",
    };
  }

  return null;
}

function hasExplicitCatalogListPriceOverride(slug: string) {
  return listPriceConfig.overrides[slug] !== undefined;
}

function preferCatalogOverrideOverSynced(
  deck: CatalogAvailableDeck,
  synced: SyncedPriceRecord,
): SyncedPriceRecord {
  const catalogFallback = getCatalogListPriceRecord(deck);
  if (
    catalogFallback &&
    hasExplicitCatalogListPriceOverride(deck.slug) &&
    Math.abs(synced.amount - catalogFallback.amount) > 0.01
  ) {
    console.warn(
      `[checkout_pricing] ${deck.slug}: synced $${synced.amount} != catalog $${catalogFallback.amount}; using catalog list price`,
    );
    return catalogFallback;
  }

  return synced;
}

export function resolveDeckPriceLabel(
  deck: Pick<CatalogAvailableDeck, "slug" | "format"> &
    Partial<Pick<PricedDeck, "price" | "pricePending" | "checkoutProvider">>,
): string {
  if (deck.checkoutProvider === "App Store") {
    return `From $${PREP2GO_APP_STORE_MONTHLY_PRICE}/mo`;
  }
  const examSku = resolveExamSkuFromDeckSlug(deck.slug);
  if (
    examSku &&
    examPassChargesInEuro({ examSlug: examSku.examSlug, deckSlug: deck.slug })
  ) {
    return formatExamPassListPriceWithTaxHint({
      examSlug: examSku.examSlug,
      deckSlug: deck.slug,
      locale: mockRunnerUiLocale(examSku.examSlug),
    });
  }
  if (deck.price && !deck.pricePending && deck.price.amount > 0) {
    if (deck.price.currency === "EUR") {
      return formatExamPassListPriceDisplay({ deckSlug: deck.slug });
    }
    return formatCheckoutPrice(deck.price.amount);
  }
  const formatKey = deck.format === "PDF" ? "PDF" : "apkg";
  return formatCatalogListPrice(deck.slug, formatKey);
}

export function formatCompactUsdAmount(amount: number) {
  return amount % 1 === 0 ? `$${amount}` : `$${amount.toFixed(2)}`;
}

export function formatDeckPriceLabel(
  deck: Pick<PricedDeck, "price" | "checkoutProvider" | "pricePending">,
) {
  if (deck.checkoutProvider === "App Store") {
    return `From $${PREP2GO_APP_STORE_MONTHLY_PRICE}/mo`;
  }

  if (deck.pricePending || deck.price.amount <= 0) {
    return PENDING_PRICE_LABEL;
  }

  if (deck.price.currency === "EUR") {
    return `${deck.price.amount} €`;
  }

  return `$${deck.price.amount} ${deck.price.currency}`;
}

export function getCheckoutActionLabel(provider: CheckoutProvider) {
  if (provider === "App Store") {
    return "Open in App Store";
  }
  if (provider === "Gumroad" || provider === "Stripe") {
    return "Buy now";
  }
  if (provider === "Lemon Squeezy") {
    return "Buy on Lemon Squeezy";
  }
  return "Buy";
}

export function getDeckCheckoutCtaLabel(
  deck: Pick<PricedDeck, "slug" | "shortName" | "format" | "facts" | "checkoutProvider" | "price" | "pricePending">,
  priceLabel: string,
) {
  if (deck.checkoutProvider === "App Store") {
    return getCheckoutActionLabel(deck.checkoutProvider);
  }

  if (deck.pricePending || deck.price.amount <= 0) {
    if (deck.format === "PDF") return `Get ${deck.shortName} PDF`;
    return "Get the deck";
  }

  if (deck.checkoutProvider === "Stripe" || deck.checkoutProvider === "Gumroad") {
    return deckCheckoutButtonLabel(priceLabel, deck.slug);
  }

  if (deck.format === "PDF") {
    return `Get ${deck.shortName} PDF — ${priceLabel}`;
  }

  const cardMatch = deck.facts.cards.match(/^\d+/);
  const cardPart = cardMatch ? `${cardMatch[0]}-Card ` : "";
  return `Get ${cardPart}${deck.shortName} Deck — ${priceLabel}`;
}

export {
  extractCheckoutPriceSuffix,
  getMockRepairCheckoutCtaLabel,
} from "./mock-exams/mock-repair-cta-label";

export function parseLemonVariantId(checkoutUrl: string) {
  const match = checkoutUrl.match(/\/checkout\/buy\/([0-9a-f-]{36})/i);
  return match?.[1] ?? null;
}

type LemonVariantRecord = {
  priceCents: number;
};

let lemonVariantIndexPromise: Promise<Map<string, LemonVariantRecord>> | null = null;

export function resetLemonVariantIndexCache() {
  lemonVariantIndexPromise = null;
}

async function loadLemonVariantIndex(apiKey: string) {
  const index = new Map<string, LemonVariantRecord>();
  let page = 1;

  while (true) {
    const response = await fetch(
      `https://api.lemonsqueezy.com/v1/variants?page[number]=${page}&page[size]=100`,
      {
        headers: {
          Authorization: `Bearer ${apiKey}`,
          Accept: "application/vnd.api+json",
        },
        cache: "no-store",
      },
    );

    if (!response.ok) {
      throw new Error(`Lemon Squeezy variants API failed (${response.status})`);
    }

    const payload = (await response.json()) as {
      data?: Array<{ id: string; attributes?: { slug?: string; price?: number } }>;
      meta?: { page?: { lastPage?: number } };
    };

    for (const variant of payload.data ?? []) {
      const priceCents = variant.attributes?.price;
      if (typeof priceCents !== "number" || priceCents <= 0) {
        continue;
      }

      const record = { priceCents };
      index.set(String(variant.id), record);

      const slug = variant.attributes?.slug;
      if (slug) {
        index.set(slug, record);
      }
    }

    const lastPage = payload.meta?.page?.lastPage ?? page;
    if (page >= lastPage) {
      break;
    }

    page += 1;
  }

  return index;
}

async function getLemonVariantIndex(apiKey: string) {
  if (!lemonVariantIndexPromise) {
    lemonVariantIndexPromise = loadLemonVariantIndex(apiKey).catch((error) => {
      lemonVariantIndexPromise = null;
      throw error;
    });
  }

  return lemonVariantIndexPromise;
}

export function parseGumroadPriceCentsFromHtml(html: string) {
  const matches = [...html.matchAll(/price_cents(?:&quot;|"):(\d+)/g)];

  for (const match of matches) {
    const cents = Number.parseInt(match[1], 10);
    if (cents > 0) {
      return cents;
    }
  }

  return null;
}

function fillDeckCopyPrices<T extends CatalogAvailableDeck>(
  deck: T,
  priceLabel: string,
  directAnswerLabel = priceLabel,
): T {
  const catalogPrices = isCatalogKeyEnabled() && !resolveExamSkuFromDeckSlug(deck.slug);
  const fill = (text: string, label: string) =>
    catalogPrices ? withCatalogProductPrices(text, deck.slug) : fillProductPriceMentions(text, label);
  const faqs = deck.faqs?.map((faq) => ({
    ...faq,
    question: fill(faq.question, priceLabel),
    answer: fill(faq.answer, priceLabel),
  }));

  return {
    ...deck,
    subtitle: fill(deck.subtitle, priceLabel),
    directAnswer: fill(deck.directAnswer, directAnswerLabel),
    audience: fill(deck.audience, priceLabel),
    ...(faqs ? { faqs } : {}),
  };
}

export function applyPriceRecordToDeck(
  deck: CatalogAvailableDeck,
  record: SyncedPriceRecord,
): PricedDeck {
  const price: DeckPrice = { amount: record.amount, currency: record.currency };
  const formatted = formatCheckoutPrice(record.amount);
  const filled = fillDeckCopyPrices(deck, formatted, `${formatted} USD`);

  return { ...filled, price, priceSource: record.source };
}

export function applyPendingPriceToDeck(deck: CatalogAvailableDeck): PricedDeck {
  const filled = fillDeckCopyPrices(deck, PENDING_PRICE_LABEL, "the checkout price");
  return {
    ...filled,
    price: { amount: 0, currency: "USD" },
    pricePending: true,
  };
}

export async function fetchGumroadPriceCents(checkoutUrl: string) {
  const response = await fetch(checkoutUrl, {
    headers: {
      "User-Agent": "UniPrep2Go-PriceSync/1.0",
    },
    cache: "no-store",
  });

  if (!response.ok) {
    throw new Error(`Gumroad fetch failed (${response.status}) for ${checkoutUrl}`);
  }

  return parseGumroadPriceCentsFromHtml(await response.text());
}

export async function fetchLemonPriceUsd(checkoutVariantKey: string, apiKey: string) {
  const index = await getLemonVariantIndex(apiKey);
  const variant = index.get(checkoutVariantKey);

  if (!variant) {
    throw new Error(`Lemon variant not found for checkout key ${checkoutVariantKey}`);
  }

  return variant.priceCents / 100;
}

export function applyAppStorePriceToDeck(deck: CatalogAvailableDeck): PricedDeck {
  return {
    ...deck,
    price: { amount: PREP2GO_APP_STORE_MONTHLY_PRICE, currency: "USD" },
  };
}

export async function syncDeckPrice(deck: CatalogAvailableDeck): Promise<SyncedPriceRecord> {
  if (deck.checkoutProvider === "App Store") {
    throw new Error(`App Store decks do not sync checkout prices for ${deck.slug}`);
  }

  const syncedAt = new Date().toISOString();

  if (deck.checkoutProvider === "Gumroad") {
    const cents = await fetchGumroadPriceCents(deck.checkoutUrl);
    if (!cents) {
      throw new Error(`Gumroad price not found for ${deck.slug}`);
    }

    return { amount: cents / 100, currency: "USD", syncedAt, source: "gumroad" };
  }

  const apiKey = process.env.LEMON_SQUEEZY_API_KEY;
  const variantId = parseLemonVariantId(deck.checkoutUrl);

  if (!apiKey) {
    throw new Error(`LEMON_SQUEEZY_API_KEY is not configured for ${deck.slug}`);
  }

  if (!variantId) {
    throw new Error(`Lemon variant id not found for ${deck.slug}`);
  }

  const lemonPrice = await fetchLemonPriceUsd(variantId, apiKey);

  return { amount: lemonPrice, currency: "USD", syncedAt, source: "lemon" };
}

export async function readCachedPrice(slug: string) {
  const redis = getRedisClient();

  if (redis) {
    const value = await redis.hget<SyncedPriceRecord>(CACHE_KEY, slug);
    return value ?? null;
  }

  return getMemoryCache().get(slug) ?? null;
}

export async function readAllCachedPrices() {
  const redis = getRedisClient();

  if (redis) {
    const values = await redis.hgetall<Record<string, SyncedPriceRecord>>(CACHE_KEY);
    return new Map(Object.entries(values ?? {}));
  }

  return new Map(getMemoryCache());
}

export async function writeCachedPrice(slug: string, record: SyncedPriceRecord) {
  const redis = getRedisClient();

  if (redis) {
    await redis.hset(CACHE_KEY, { [slug]: record });
    return;
  }

  getMemoryCache().set(slug, record);
}

function cachedPriceMatchesCheckoutProvider(
  deck: CatalogAvailableDeck,
  cached: SyncedPriceRecord,
): boolean {
  if (deck.checkoutProvider === "Gumroad") return cached.source === "gumroad";
  if (deck.checkoutProvider === "Lemon Squeezy") return cached.source === "lemon";
  return true;
}

/**
 * Resolve price for page/SSR/GEO renders without live Gumroad/Lemon fetches.
 * Live scrapes use `cache: "no-store"` and force every money page to `Cache-Control: no-store`.
 * Keep catalog list prices (+ in-memory sync cache) for HTML; syncAllCheckoutPrices for ops.
 */
function applyPublicBuyCopy(deck: PricedDeck): PricedDeck {
  if (deck.checkoutProvider === "App Store" || deck.checkoutProvider === "Lemon Squeezy") {
    return deepScrubBuyerPayload(deck);
  }
  const scrubbed: PricedDeck = {
    ...deck,
    directAnswer: scrubLegacyBuyCopy(deck.directAnswer),
    facts: { ...deck.facts, delivery: scrubLegacyBuyCopy(deck.facts.delivery) },
    faqs: deck.faqs.map((faq) => ({ ...faq, answer: scrubLegacyBuyCopy(faq.answer) })),
    checkoutProvider: deck.checkoutProvider === "Gumroad" ? "Stripe" : deck.checkoutProvider,
    ...(deck.priceSource === "gumroad" ? { priceSource: undefined } : {}),
  };
  return deepScrubBuyerPayload(scrubbed);
}

function withStripeCheckoutIfEnabled(deck: PricedDeck): PricedDeck {
  if (deck.status !== "available") {
    return applyPublicBuyCopy(deck);
  }
  if (deck.checkoutProvider === "App Store" || deck.checkoutProvider === "Lemon Squeezy") {
    return deck;
  }
  const withUrl =
    deck.checkoutProvider === "Stripe" && deck.checkoutUrl.startsWith("/api/stripe/")
      ? deck
      : {
          ...deck,
          checkoutUrl: resolveDeckCheckoutUrl(deck.slug, deck.checkoutUrl, `/decks/${deck.slug}`),
          checkoutProvider: "Stripe" as CheckoutProvider,
        };
  return applyExamPassDeckBuyerCopy(applyPublicBuyCopy(withUrl));
}

export function resolveDeckPriceForRender(deck: CatalogAvailableDeck): PricedDeck {
  // Set the actual offer before expanding {PRICE} in descriptions and FAQs.
  // Overwriting only price.amount later leaves the legacy file price in the copy.
  const stripeFile = deck.status === "available" &&
    deck.checkoutProvider !== "App Store" && deck.checkoutProvider !== "Lemon Squeezy";
  const examSku = resolveExamSkuFromDeckSlug(deck.slug);
  if (stripeFile && (examSku || isStripePayments())) {
    const examSlug = examSku?.examSlug;
    const locale = examSlug ? mockRunnerUiLocale(examSlug) : "en";
    const label = examSlug
      ? formatExamPassListPriceWithTaxHint({
          examSlug,
          deckSlug: deck.slug,
          locale,
        })
      : formatCheckoutPrice(PUBLIC_EXAM_PASS_PRICE_USD);
    const price = examSku
      ? examPassDeckPriceRecord({ examSlug: examSku.examSlug, deckSlug: deck.slug })
      : { amount: PUBLIC_EXAM_PASS_PRICE_USD, currency: "USD" as const };
    const directAnswerLabel = price.currency === "EUR" ? label : `${label} USD`;
    return withStripeCheckoutIfEnabled({
      ...fillDeckCopyPrices(deck, label, directAnswerLabel),
      price,
      pricePending: false,
    });
  }
  if (isCatalogKeyEnabled()) {
    const offered = offerCatalogKey(deck);
    if (offered) {
      return withStripeCheckoutIfEnabled(applyPriceRecordToDeck(offered.deck, offered.price));
    }
  }

  if (deck.checkoutProvider === "App Store") {
    return applyAppStorePriceToDeck(deck);
  }

  const memoryCached = getMemoryCache().get(deck.slug);
  if (memoryCached && cachedPriceMatchesCheckoutProvider(deck, memoryCached)) {
    return withStripeCheckoutIfEnabled(applyPriceRecordToDeck(deck, preferCatalogOverrideOverSynced(deck, memoryCached)));
  }

  const staticBuilding = getStaticBuildingDeckPriceRecord(deck.slug);
  if (staticBuilding) {
    return withStripeCheckoutIfEnabled(applyPriceRecordToDeck(deck, staticBuilding));
  }

  const catalogFallback = getCatalogListPriceRecord(deck);
  if (catalogFallback) {
    // Offline exports also emit Stripe URLs for standalone storefront files.
    const record = stripeFile && storefrontAvailableDecks.some((item) => item.slug === deck.slug)
      ? { ...catalogFallback, amount: PUBLIC_EXAM_PASS_PRICE_USD }
      : catalogFallback;
    return withStripeCheckoutIfEnabled(applyPriceRecordToDeck(deck, record));
  }

  if (isGumroadFailureCached(deck.slug)) {
    const buildingFallback = getBuildingGumroadFallbackPriceRecord(deck.slug);
    if (buildingFallback) {
      return withStripeCheckoutIfEnabled(applyPriceRecordToDeck(deck, buildingFallback));
    }
  }

  return withStripeCheckoutIfEnabled(applyPendingPriceToDeck(deck));
}

export async function resolveDeckPrice(deck: CatalogAvailableDeck): Promise<PricedDeck> {
  return resolveDeckPriceForRender(deck);
}

export async function getPricedDeckBySlug(slug: string) {
  const deck = getCatalogDeckBySlug(slug);
  if (!deck) {
    return undefined;
  }

  return resolveDeckPrice(deck);
}

/** @deprecated Use getPricedDeckBySlug */
export const getAvailableDeckBySlugWithSyncedPrice = getPricedDeckBySlug;

export async function getPricedDecks() {
  // Prep2Go Immigration App Store survival guides stay reachable by slug, but they
  // are not UniPrep2Go catalog SKUs — keep them off /decks and /pricing.
  return Promise.all(
    storefrontAvailableDecks
      .filter((deck) => !isPrep2GoAppDeckSlug(deck.slug))
      .map((deck) => resolveDeckPrice(deck)),
  );
}

/** @deprecated Use getPricedDecks */
export const getAvailableDecksWithSyncedPrices = getPricedDecks;

export async function getPricedDecksByCategory() {
  const decks = await getPricedDecks();

  return categoryOrder
    .map((category) => ({
      category,
      label: categoryLabels[category],
      decks: sortDecksByCatalogOrder(decks.filter((deck) => deck.category === category)),
    }))
    .filter((group) => group.decks.length > 0);
}

export async function getFeaturedPricedDecks() {
  const decks = await getPricedDecks();
  const bySlug = new Map(decks.map((deck) => [deck.slug, deck]));

  return featuredDeckSlugs
    .map((slug) => bySlug.get(slug))
    .filter((deck): deck is PricedDeck => deck !== undefined);
}

/** @deprecated Use getFeaturedPricedDecks */
export const getFeaturedDecksWithSyncedPrices = getFeaturedPricedDecks;

/** @deprecated Use getPricedDecksByCategory */
export const getAvailableDecksByCategoryWithSyncedPrices = getPricedDecksByCategory;

async function mapWithConcurrency<T, R>(
  items: T[],
  limit: number,
  worker: (item: T) => Promise<R>,
) {
  const results: R[] = [];
  let index = 0;

  async function runWorker() {
    while (index < items.length) {
      const current = index;
      index += 1;
      results[current] = await worker(items[current]);
    }
  }

  await Promise.all(Array.from({ length: Math.min(limit, items.length) }, runWorker));
  return results;
}

export async function syncAllCheckoutPrices(): Promise<CheckoutPriceSyncResult> {
  resetLemonVariantIndexCache();

  const result: CheckoutPriceSyncResult = {
    synced: 0,
    gumroad: 0,
    lemon: 0,
    failed: 0,
    errors: [],
  };

  await mapWithConcurrency(
    catalogAvailableDecks.filter((deck) => deck.checkoutProvider !== "App Store"),
    5,
    async (deck) => {
      try {
        const record = await syncDeckPrice(deck);
        await writeCachedPrice(deck.slug, record);
        result.synced += 1;
        result[record.source] += 1;
      } catch (error) {
        result.failed += 1;
        result.errors.push(
          `${deck.slug}: ${error instanceof Error ? error.message : "Unknown sync error"}`,
        );
      }
    },
  );

  return result;
}

export { type AvailableDeck, applyPriceRecordToDeck as applySyncedPriceToDeck };
