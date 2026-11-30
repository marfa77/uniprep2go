// Pure helpers for the admin stats dashboard. No server-only imports so the
// client table component can use them.

export type ProductCounts = {
  visitors: number;
  intents: number;
  completions: number;
  conversions: number;
  /** Unique visitors who opened the question-bank carousel (counting starts at deploy). */
  bank?: number;
  /** Unique visitors who started the test OR opened the bank. */
  engaged?: number;
};

export type SortDirection = "asc" | "desc";

export type StatsRow = {
  kind: "mock" | "deck";
  slug: string;
  title: string;
  href: string;
  views: number;
  /** mocks: unique starts; decks: unique checkout intents */
  second: number;
  /** mocks: unique completions; decks: unique checkout clicks */
  third: number;
  /** mocks: start rate; decks: checkout rate. null when there are no views. */
  rate: number | null;
  /** mocks only: Mock Pass checkout click events (not unique visitors). */
  mockPassClicks?: number;
  /** mocks: unique bank opens. */
  bank?: number;
  /** mocks: unique test-or-bank starters. */
  engaged?: number;
  /** mocks: engaged / views. */
  engagedRate?: number | null;
};

export type SortKey = "views" | "second" | "third" | "rate" | "title" | "mockPassClicks" | "bank" | "engaged" | "engagedRate";

const MOCK_PREFIX = "mock:";

export function splitProductKeys(keys: string[]) {
  const mocks: string[] = [];
  const decks: string[] = [];

  for (const key of keys) {
    if (key.startsWith(MOCK_PREFIX)) {
      const slug = key.slice(MOCK_PREFIX.length);
      if (slug) mocks.push(slug);
    } else if (key) {
      decks.push(key);
    }
  }

  return { mocks, decks };
}

export function computeRate(numerator: number, denominator: number): number | null {
  if (!denominator || denominator <= 0) return null;
  return numerator / denominator;
}

export function formatRate(rate: number | null) {
  return rate === null ? "—" : `${(rate * 100).toFixed(1)}%`;
}

export function isAllZero(row: Pick<StatsRow, "views" | "second" | "third"> & { mockPassClicks?: number; bank?: number; engaged?: number }) {
  return (
    row.views === 0 && row.second === 0 && row.third === 0 && !row.mockPassClicks && !row.bank && !row.engaged
  );
}

export function buildMockRow(
  slug: string,
  counts: ProductCounts | undefined,
  title?: string,
  mockPassClicks = 0,
): StatsRow {
  const views = counts?.visitors ?? 0;
  const starts = counts?.intents ?? 0;
  return {
    kind: "mock",
    slug,
    title: title || slug,
    href: `/mock-exams/${slug}`,
    views,
    second: starts,
    third: counts?.completions ?? 0,
    rate: computeRate(starts, views),
    mockPassClicks,
    bank: counts?.bank ?? 0,
    engaged: counts?.engaged ?? 0,
    engagedRate: computeRate(counts?.engaged ?? 0, views),
  };
}

export function buildDeckRow(slug: string, counts: ProductCounts | undefined, title?: string): StatsRow {
  const views = counts?.visitors ?? 0;
  const clicks = counts?.conversions ?? 0;
  return {
    kind: "deck",
    slug,
    title: title || slug,
    href: `/decks/${slug}`,
    views,
    second: counts?.intents ?? 0,
    third: clicks,
    rate: computeRate(clicks, views),
  };
}

export function sortRows(
  rows: StatsRow[],
  key: SortKey = "views",
  direction: SortDirection = "desc",
): StatsRow[] {
  const sign = direction === "desc" ? -1 : 1;

  return [...rows].sort((a, b) => {
    // All-zero rows always go last, whatever the sort.
    const zeroA = isAllZero(a);
    const zeroB = isAllZero(b);
    if (zeroA !== zeroB) return zeroA ? 1 : -1;

    let diff: number;
    if (key === "title") {
      diff = a.title.localeCompare(b.title);
    } else if (key === "rate" || key === "engagedRate") {
      // null rates (no views) sort below any real rate in desc order.
      diff = ((a[key] as number | null | undefined) ?? -1) - ((b[key] as number | null | undefined) ?? -1);
    } else {
      diff = (a[key] ?? 0) - (b[key] ?? 0);
    }

    if (diff !== 0) return diff * sign;
    // Stable, predictable tiebreak: views desc, then title.
    return b.views - a.views || a.title.localeCompare(b.title);
  });
}

export function nextSort(
  current: { key: SortKey; direction: SortDirection },
  clicked: SortKey,
): { key: SortKey; direction: SortDirection } {
  if (current.key === clicked) {
    return { key: clicked, direction: current.direction === "desc" ? "asc" : "desc" };
  }
  return { key: clicked, direction: "desc" };
}

export function computeTotals(rows: StatsRow[]) {
  const views = rows.reduce((sum, row) => sum + row.views, 0);
  const second = rows.reduce((sum, row) => sum + row.second, 0);
  const third = rows.reduce((sum, row) => sum + row.third, 0);
  return { views, second, third, rate: computeRate(kindTotalNumerator(rows), views) };
}

// Mocks: rate numerator is starts (second). Decks: clicks (third).
function kindTotalNumerator(rows: StatsRow[]) {
  return rows.reduce((sum, row) => sum + (row.kind === "mock" ? row.second : row.third), 0);
}

// ---------------------------------------------------------------------------
// Ranges (global toggle)
// ---------------------------------------------------------------------------

export type RangeId = "all" | "month" | "week";
export const RANGE_LABELS: Record<RangeId, string> = { all: "All time", month: "Month (30 days)", week: "Week (7 days)" };

// ---------------------------------------------------------------------------
// Generic sorting: descending by default, all-zero rows always last.
// ---------------------------------------------------------------------------

export function sortByColumn<T>(
  rows: T[],
  get: (row: T) => number | string | null,
  direction: SortDirection,
  isZero: (row: T) => boolean,
  tiebreak: (a: T, b: T) => number = () => 0,
): T[] {
  const sign = direction === "desc" ? -1 : 1;
  return [...rows].sort((a, b) => {
    const zeroA = isZero(a);
    const zeroB = isZero(b);
    if (zeroA !== zeroB) return zeroA ? 1 : -1;
    const va = get(a);
    const vb = get(b);
    let diff: number;
    if (typeof va === "string" || typeof vb === "string") {
      diff = String(va ?? "").localeCompare(String(vb ?? ""));
    } else {
      diff = (va ?? -1) - (vb ?? -1);
    }
    return diff !== 0 ? diff * sign : tiebreak(a, b);
  });
}

// ---------------------------------------------------------------------------
// Mock Pass funnel (B) and Flips (C) from funnel `bySource` EVENT counts
// ---------------------------------------------------------------------------

export type MockPassFunnel = { paywall: number; checkout: number; redeem: number };
export type BankFunnel = { carousel: number; flips: number; paywall: number; checkout: number; redeem: number };

const SLUG = "([^:]+)";
const MOCK_PASS_PATTERNS: Array<[keyof MockPassFunnel, RegExp]> = [
  ["paywall", new RegExp(`^mock:${SLUG}:paywall:`)],
  ["checkout", new RegExp(`^mock:${SLUG}:pass:checkout:`)],
  ["checkout", new RegExp(`^mock_result:${SLUG}:upsell:mock_pass(?::.*)?$`)],
  ["redeem", new RegExp(`^mock:${SLUG}:pass:redeem:`)],
];
const BANK_PATTERNS: Array<[keyof BankFunnel, RegExp]> = [
  ["carousel", new RegExp(`^mock:${SLUG}:bank-carousel(?::.*)?$`)],
  ["flips", new RegExp(`^mock:${SLUG}:bank-reveal(?::.*)?$`)],
  ["paywall", new RegExp(`^mock:${SLUG}:bank-paywall(?::.*)?$`)],
  ["checkout", new RegExp(`^mock:${SLUG}:bank-pass:checkout(?::.*)?$`)],
  ["redeem", new RegExp(`^mock:${SLUG}:bank-pass:redeem(?::.*)?$`)],
];

export function parseMockFunnelSources(bySource: Record<string, number>) {
  const mockPass: Record<string, MockPassFunnel> = {};
  const bank: Record<string, BankFunnel> = {};
  for (const [source, raw] of Object.entries(bySource)) {
    const count = Number(raw) || 0;
    if (!count) continue;
    for (const [field, pattern] of MOCK_PASS_PATTERNS) {
      const slug = source.match(pattern)?.[1];
      if (slug) {
        mockPass[slug] ??= { paywall: 0, checkout: 0, redeem: 0 };
        mockPass[slug][field] += count;
      }
    }
    for (const [field, pattern] of BANK_PATTERNS) {
      const slug = source.match(pattern)?.[1];
      if (slug) {
        bank[slug] ??= { carousel: 0, flips: 0, paywall: 0, checkout: 0, redeem: 0 };
        bank[slug][field] += count;
      }
    }
  }
  return { mockPass, bank };
}

export type MockPassFunnelRow = MockPassFunnel & { slug: string; title: string; href: string };
export type BankFunnelRow = BankFunnel & { slug: string; title: string; href: string };

export function buildMockPassRows(
  funnel: Record<string, MockPassFunnel>,
  titleOf: (slug: string) => string | undefined,
): MockPassFunnelRow[] {
  return Object.entries(funnel).map(([slug, f]) => ({
    ...f,
    slug,
    title: titleOf(slug) || slug,
    href: `/mock-exams/${slug}`,
  }));
}

export function buildBankRows(
  funnel: Record<string, BankFunnel>,
  titleOf: (slug: string) => string | undefined,
): BankFunnelRow[] {
  return Object.entries(funnel).map(([slug, f]) => ({
    ...f,
    slug,
    title: titleOf(slug) || slug,
    href: `/mock-exams/${slug}`,
  }));
}

export const BANK_EVENT_TOTALS = [
  ["bank_carousel_view", "Carousel views"],
  ["bank_card_reveal", "Card flips"],
  ["bank_paywall_view", "Bank paywall views"],
  ["bank_pass_checkout_click", "Bank checkout clicks"],
  ["bank_pass_redeem_success", "Bank redeems"],
] as const;

export function bankEventTotals(byEvent: Record<string, number>) {
  return BANK_EVENT_TOTALS.map(([name, label]) => ({ name, label, count: Number(byEvent[name]) || 0 }));
}

// ---------------------------------------------------------------------------
// Anki decks (D): list ALL available decks, zeros where there is no data
// ---------------------------------------------------------------------------

export function buildAllDeckRows(
  availableDecks: Array<{ slug: string; title: string }>,
  data: Record<string, ProductCounts>,
): StatsRow[] {
  return availableDecks.map((deck) => buildDeckRow(deck.slug, data[deck.slug], deck.title));
}

// ---------------------------------------------------------------------------
// Payments: license-key redemptions (the paid signal)
// ---------------------------------------------------------------------------

export type RedemptionProduct = "mock_pass" | "bank_pass" | "catalog_key";
export type Redemption = { product: RedemptionProduct; redeemedAt: string; email: string | null };

export const REDEMPTION_PRODUCTS: Array<{ id: RedemptionProduct; label: string; priceUsd: number | null }> = [
  { id: "mock_pass", label: "Mock Pass", priceUsd: 19 },
  { id: "bank_pass", label: "Bank Pass (question-bank flips)", priceUsd: 19 },
  { id: "catalog_key", label: "Anki decks (Catalog Key)", priceUsd: 23 },
];

/** a***@domain; never the full address. */
export function maskEmail(email: string | null | undefined): string | null {
  const value = email?.trim();
  if (!value) return null;
  const at = value.lastIndexOf("@");
  if (at < 1) return null;
  return `${value[0]}***@${value.slice(at + 1)}`;
}

const DAY_MS = 86_400_000;

export type RedemptionCounts = { week: number; month: number; all: number };

export function countRedemptions(
  redemptions: Redemption[],
  product: RedemptionProduct,
  now: Date = new Date(),
): RedemptionCounts {
  const counts: RedemptionCounts = { week: 0, month: 0, all: 0 };
  const t = now.getTime();
  for (const r of redemptions) {
    if (r.product !== product) continue;
    const at = Date.parse(r.redeemedAt);
    if (Number.isNaN(at)) continue;
    counts.all += 1;
    if (at >= t - 30 * DAY_MS) counts.month += 1;
    if (at >= t - 7 * DAY_MS) counts.week += 1;
  }
  return counts;
}

export function latestRedemptions(redemptions: Redemption[], limit = 20): Redemption[] {
  return [...redemptions]
    .filter((r) => !Number.isNaN(Date.parse(r.redeemedAt)))
    .sort((a, b) => Date.parse(b.redeemedAt) - Date.parse(a.redeemedAt))
    .slice(0, limit);
}
