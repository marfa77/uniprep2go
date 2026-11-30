import { getFunnelStats } from "@/lib/funnel-store";
import { getRedisClient } from "@/lib/redis";
import { VISITOR_REDIS_KEYS } from "@/lib/visitor-metrics";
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
  return {
    period: stats.visitors.products,
    lifetime: {},
    storage: "memory",
    lifetimeAvailable: false,
    updatedAt: new Date().toISOString(),
  };
}
