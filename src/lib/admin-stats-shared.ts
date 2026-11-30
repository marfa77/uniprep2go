// Pure helpers for the admin stats dashboard. No server-only imports so the
// client table component can use them.

export type ProductCounts = {
  visitors: number;
  intents: number;
  completions: number;
  conversions: number;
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
};

export type SortKey = "views" | "second" | "third" | "rate" | "title";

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

export function isAllZero(row: Pick<StatsRow, "views" | "second" | "third">) {
  return row.views === 0 && row.second === 0 && row.third === 0;
}

export function buildMockRow(slug: string, counts: ProductCounts | undefined, title?: string): StatsRow {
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
    } else if (key === "rate") {
      // null rates (no views) sort below any real rate in desc order.
      diff = (a.rate ?? -1) - (b.rate ?? -1);
    } else {
      diff = a[key] - b[key];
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
