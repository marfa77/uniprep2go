import {
  DAILY_KEYS,
  DAILY_METRICS,
  readDailyWindowFromMemory,
  sumCountMaps,
  unionSets,
  windowDates,
} from "@/lib/funnel-daily";
import { getFunnelStats } from "@/lib/funnel-store";
import { getRedisClient } from "@/lib/redis";
import { VISITOR_REDIS_KEYS, readLifetimeBankEngagedFromMemory } from "@/lib/visitor-metrics";
import type { ProductCounts } from "@/lib/admin-stats-shared";

export type AdminProductStats = {
  period: Record<string, ProductCounts>;
  lifetime: Record<string, ProductCounts>;
  storage: "redis" | "memory";
  /** True when all-time numbers could not be read (memory mode). */
  lifetimeAvailable: boolean;
  updatedAt: string;
};

/** Read-only: per-product unique counts, current period and all time. */
export async function getAdminProductStats(): Promise<AdminProductStats> {
  const client = getRedisClient();

  if (client) {
    try {
      const keys = ((await client.smembers(VISITOR_REDIS_KEYS.productIndex)) as string[]) ?? [];

      // The index is written for both period and lifetime sets, so it covers both.
      const pipeline = client.pipeline();
      for (const key of keys) {
        pipeline.scard(VISITOR_REDIS_KEYS.periodProductVisitors(key));
        pipeline.scard(VISITOR_REDIS_KEYS.periodProductIntents(key));
        pipeline.scard(VISITOR_REDIS_KEYS.periodProductCompletions(key));
        pipeline.scard(VISITOR_REDIS_KEYS.periodProductConversions(key));
        pipeline.scard(VISITOR_REDIS_KEYS.lifetimeProductVisitors(key));
        pipeline.scard(VISITOR_REDIS_KEYS.lifetimeProductIntents(key));
        pipeline.scard(VISITOR_REDIS_KEYS.lifetimeProductCompletions(key));
        pipeline.scard(VISITOR_REDIS_KEYS.lifetimeProductConversions(key));
      }
      const results = keys.length ? ((await pipeline.exec()) as unknown[]) : [];

      const period: Record<string, ProductCounts> = {};
      const lifetime: Record<string, ProductCounts> = {};
      const n = (value: unknown) => Number(value) || 0;

      keys.forEach((key, i) => {
        const o = i * 8;
        period[key] = {
          visitors: n(results[o]),
          intents: n(results[o + 1]),
          completions: n(results[o + 2]),
          conversions: n(results[o + 3]),
        };
        lifetime[key] = {
          visitors: n(results[o + 4]),
          intents: n(results[o + 5]),
          completions: n(results[o + 6]),
          conversions: n(results[o + 7]),
        };
      });

      // Bank opens / engaged: separate pipeline so the existing stride above stays untouched.
      const extra = client.pipeline();
      for (const key of keys) {
        extra.scard(VISITOR_REDIS_KEYS.lifetimeProductBank(key));
        extra.scard(VISITOR_REDIS_KEYS.lifetimeProductEngaged(key));
      }
      const extras = keys.length ? ((await extra.exec()) as unknown[]) : [];
      keys.forEach((key, i) => {
        lifetime[key].bank = n(extras[i * 2]);
        lifetime[key].engaged = n(extras[i * 2 + 1]);
      });

      return {
        period,
        lifetime,
        storage: "redis",
        lifetimeAvailable: true,
        updatedAt: new Date().toISOString(),
      };
    } catch (error) {
      console.error("[admin_stats] redis read failed, falling back to memory", error);
    }
  }

  const stats = await getFunnelStats();
  const memoryExtra = readLifetimeBankEngagedFromMemory();
  const memoryProducts: Record<string, ProductCounts> = { ...stats.visitors.products };
  for (const [key, extra] of Object.entries(memoryExtra)) {
    memoryProducts[key] = {
      ...({ visitors: 0, intents: 0, completions: 0, conversions: 0 } as ProductCounts),
      ...memoryProducts[key],
      ...extra,
    };
  }
  return {
    period: memoryProducts,
    lifetime: {},
    storage: "memory",
    lifetimeAvailable: false,
    updatedAt: new Date().toISOString(),
  };
}

export type AdminRangeFunnel = {
  bySource: Record<string, number>;
  byEvent: Record<string, number>;
  products: Record<string, ProductCounts>;
  /** First UTC day with daily tracking; windows reaching before it are incomplete. */
  dailyStartedOn: string | null;
};

export type AdminFunnelRanges = {
  all: AdminRangeFunnel;
  month: AdminRangeFunnel;
  week: AdminRangeFunnel;
  windows: { month: string[]; week: string[] };
};

const emptyCounts = (): ProductCounts => ({
  visitors: 0,
  intents: 0,
  completions: 0,
  conversions: 0,
  bank: 0,
  engaged: 0,
});

async function readWindowFromRedis(
  client: NonNullable<ReturnType<typeof getRedisClient>>,
  dates: string[],
): Promise<AdminRangeFunnel> {
  const first = client.pipeline();
  for (const date of dates) {
    first.hgetall(DAILY_KEYS.bySource(date));
    first.hgetall(DAILY_KEYS.byEvent(date));
    first.smembers(DAILY_KEYS.productIndex(date));
  }
  first.get(DAILY_KEYS.startedOn);
  const res = (await first.exec()) as unknown[];
  const sourceMaps: Array<Record<string, number> | null> = [];
  const eventMaps: Array<Record<string, number> | null> = [];
  const keySets: string[][] = [];
  dates.forEach((_, i) => {
    sourceMaps.push(res[i * 3] as Record<string, number> | null);
    eventMaps.push(res[i * 3 + 1] as Record<string, number> | null);
    keySets.push((res[i * 3 + 2] as string[]) ?? []);
  });
  const startedOn = (res[dates.length * 3] as string | null) ?? null;

  const productKeys = [...unionSets(keySets)];
  const products: Record<string, ProductCounts> = {};
  const tmp = `funnel:daily:tmp:${Math.random().toString(36).slice(2)}`;
  const jobs = productKeys.flatMap((key) => DAILY_METRICS.map((metric) => ({ key, metric })));
  const CHUNK = 300;
  for (let i = 0; i < jobs.length; i += CHUNK) {
    const chunk = jobs.slice(i, i + CHUNK);
    const pipeline = client.pipeline();
    for (const { key, metric } of chunk) {
      const [firstKey, ...rest] = dates.map((d) => DAILY_KEYS.product(d, metric, key));
      pipeline.sunionstore(tmp, firstKey, ...rest);
      pipeline.scard(tmp);
      pipeline.del(tmp);
    }
    const out = (await pipeline.exec()) as unknown[];
    chunk.forEach(({ key, metric }, j) => {
      products[key] ??= emptyCounts();
      products[key][metric] = Number(out[j * 3 + 1]) || 0;
    });
  }

  return { bySource: sumCountMaps(sourceMaps), byEvent: sumCountMaps(eventMaps), products, dailyStartedOn: startedOn };
}

/** All-time (existing lifetime counters) plus 30-day and 7-day windows from the daily counters. */
export async function getAdminFunnelRanges(stats: AdminProductStats): Promise<AdminFunnelRanges> {
  const funnel = await getFunnelStats();
  const windows = { month: windowDates(30), week: windowDates(7) };
  const client = getRedisClient();

  let month: AdminRangeFunnel;
  let week: AdminRangeFunnel;
  let startedOn: string | null = null;
  if (client && stats.storage === "redis") {
    try {
      [month, week] = await Promise.all([
        readWindowFromRedis(client, windows.month),
        readWindowFromRedis(client, windows.week),
      ]);
      startedOn = month.dailyStartedOn;
    } catch (error) {
      console.error("[admin_stats] daily window read failed", error);
      month = week = { bySource: {}, byEvent: {}, products: {}, dailyStartedOn: null };
    }
  } else {
    const m = readDailyWindowFromMemory(windows.month);
    const w = readDailyWindowFromMemory(windows.week);
    startedOn = m.startedOn;
    month = { bySource: m.bySource, byEvent: m.byEvent, products: m.products, dailyStartedOn: m.startedOn };
    week = { bySource: w.bySource, byEvent: w.byEvent, products: w.products, dailyStartedOn: w.startedOn };
  }
  month.dailyStartedOn = week.dailyStartedOn = startedOn;

  const all: AdminRangeFunnel = {
    bySource: funnel.lifetime.bySource,
    byEvent: funnel.lifetime.byEvent,
    products: stats.lifetimeAvailable ? stats.lifetime : stats.period,
    dailyStartedOn: startedOn,
  };
  return { all, month, week, windows };
}
