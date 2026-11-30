// Per-UTC-day funnel counters (event counts per source/event, unique visitors per product metric)
// so the admin dashboard can show "last 7 / 30 days". Pure helpers are client-safe-ish (no Redis import).
import type { FunnelEvent } from "./analytics";
import { productMetricsForEvent, resolveProductKey, type ProductMetricName } from "./visitor-metrics";

export const DAILY_TTL_SECONDS = 60 * 60 * 24 * 40;
export const DAILY_MAX_DAYS = 30;
export const DAILY_METRICS: ProductMetricName[] = ["visitors", "intents", "completions", "conversions", "bank", "engaged"];

export const DAILY_KEYS = {
  startedOn: "funnel:daily:startedOn",
  bySource: (date: string) => `funnel:daily:${date}:bySource`,
  byEvent: (date: string) => `funnel:daily:${date}:byEvent`,
  productIndex: (date: string) => `funnel:daily:${date}:productIndex`,
  product: (date: string, metric: ProductMetricName, productKey: string) =>
    `funnel:daily:${date}:product:${metric}:${productKey}`,
};

export type DailyProductCounts = Record<string, Record<ProductMetricName, number>>;

export function utcDateKey(value: string | Date): string {
  return (typeof value === "string" ? value : value.toISOString()).slice(0, 10);
}

/** The last `days` UTC dates ending at `now` (inclusive), newest first, capped at 30. */
export function windowDates(days: number, now: Date = new Date()): string[] {
  const count = Math.max(1, Math.min(DAILY_MAX_DAYS, Math.floor(days)));
  const base = Date.UTC(now.getUTCFullYear(), now.getUTCMonth(), now.getUTCDate());
  return Array.from({ length: count }, (_, i) => utcDateKey(new Date(base - i * 86_400_000)));
}

export function sumCountMaps(maps: Array<Record<string, number | string> | null | undefined>): Record<string, number> {
  const out: Record<string, number> = {};
  for (const map of maps) {
    for (const [key, value] of Object.entries(map ?? {})) {
      out[key] = (out[key] ?? 0) + (Number(value) || 0);
    }
  }
  return out;
}

export function unionSets(sets: Array<Iterable<string> | null | undefined>): Set<string> {
  const out = new Set<string>();
  for (const set of sets) for (const member of set ?? []) out.add(member);
  return out;
}

/** True when the window starts before daily tracking began (so earlier days are missing). */
export function windowPredatesTracking(dates: string[], startedOn: string | null | undefined): boolean {
  if (!startedOn) return true;
  const oldest = dates[dates.length - 1];
  return oldest !== undefined && oldest < startedOn;
}

type DailyPipeline = {
  hincrby: (key: string, field: string, n: number) => unknown;
  sadd: (key: string, member: string) => unknown;
  expire: (key: string, seconds: number) => unknown;
  set: (key: string, value: string, options?: { nx?: boolean }) => unknown;
};

/** Redis writes for one event; add them to the existing pipeline. */
export function dailyFunnelRedisOperations(event: FunnelEvent): Array<(pipeline: DailyPipeline) => void> {
  const date = utcDateKey(event.occurredAt);
  const ops: Array<(pipeline: DailyPipeline) => void> = [];

  ops.push((pipeline) => {
    pipeline.set(DAILY_KEYS.startedOn, date, { nx: true });
    pipeline.hincrby(DAILY_KEYS.byEvent(date), event.name, 1);
    pipeline.expire(DAILY_KEYS.byEvent(date), DAILY_TTL_SECONDS);
    if (event.source) {
      pipeline.hincrby(DAILY_KEYS.bySource(date), event.source, 1);
      pipeline.expire(DAILY_KEYS.bySource(date), DAILY_TTL_SECONDS);
    }
  });

  const visitorId = event.visitorId?.trim();
  const productKey = resolveProductKey(event);
  const metrics = visitorId && productKey ? productMetricsForEvent(event) : [];
  if (visitorId && productKey && metrics.length > 0) {
    ops.push((pipeline) => {
      for (const metric of metrics) {
        const key = DAILY_KEYS.product(date, metric, productKey);
        pipeline.sadd(key, visitorId);
        pipeline.expire(key, DAILY_TTL_SECONDS);
      }
      pipeline.sadd(DAILY_KEYS.productIndex(date), productKey);
      pipeline.expire(DAILY_KEYS.productIndex(date), DAILY_TTL_SECONDS);
    });
  }

  return ops;
}

type DailyMemory = {
  startedOn: string | null;
  bySource: Map<string, Record<string, number>>;
  byEvent: Map<string, Record<string, number>>;
  products: Map<string, Set<string>>; // `${date}|${metric}|${productKey}`
};

export function dailyMemory(): DailyMemory {
  const g = globalThis as typeof globalThis & { __uniprep2goFunnelDaily?: DailyMemory };
  if (!g.__uniprep2goFunnelDaily) {
    g.__uniprep2goFunnelDaily = { startedOn: null, bySource: new Map(), byEvent: new Map(), products: new Map() };
  }
  return g.__uniprep2goFunnelDaily;
}

export function recordDailyFunnelInMemory(event: FunnelEvent) {
  const mem = dailyMemory();
  const date = utcDateKey(event.occurredAt);
  mem.startedOn ??= date;
  const events = mem.byEvent.get(date) ?? {};
  events[event.name] = (events[event.name] ?? 0) + 1;
  mem.byEvent.set(date, events);
  if (event.source) {
    const sources = mem.bySource.get(date) ?? {};
    sources[event.source] = (sources[event.source] ?? 0) + 1;
    mem.bySource.set(date, sources);
  }
  const visitorId = event.visitorId?.trim();
  const productKey = resolveProductKey(event);
  if (visitorId && productKey) {
    for (const metric of productMetricsForEvent(event)) {
      const key = `${date}|${metric}|${productKey}`;
      const set = mem.products.get(key) ?? new Set<string>();
      set.add(visitorId);
      mem.products.set(key, set);
    }
  }
}

/** Windowed read from the in-memory fallback. */
export function readDailyWindowFromMemory(dates: string[]) {
  const mem = dailyMemory();
  const bySource = sumCountMaps(dates.map((d) => mem.bySource.get(d)));
  const byEvent = sumCountMaps(dates.map((d) => mem.byEvent.get(d)));
  const grouped = new Map<string, Set<string>[]>(); // `${metric}|${productKey}` -> per-day sets
  for (const date of dates) {
    for (const [key, set] of mem.products) {
      if (!key.startsWith(`${date}|`)) continue;
      const rest = key.slice(date.length + 1);
      const list = grouped.get(rest) ?? [];
      list.push(set);
      grouped.set(rest, list);
    }
  }
  const products: DailyProductCounts = {};
  for (const [rest, sets] of grouped) {
    const sep = rest.indexOf("|");
    const metric = rest.slice(0, sep) as ProductMetricName;
    const productKey = rest.slice(sep + 1);
    products[productKey] ??= { visitors: 0, intents: 0, completions: 0, conversions: 0, bank: 0, engaged: 0 };
    products[productKey][metric] = unionSets(sets).size;
  }
  return { bySource, byEvent, products, startedOn: mem.startedOn };
}
