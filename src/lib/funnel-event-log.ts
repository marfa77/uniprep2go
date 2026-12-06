import type { FunnelEvent } from "./analytics";
import { utcDateKey, windowDates } from "./funnel-daily";
import { getRedisClient } from "./redis";

export const EVENT_LOG_TTL_SECONDS = 60 * 60 * 24 * 40;

const dayKey = (date: string) => `funnel:elog:day:${date}`;

type GlobalEventLog = typeof globalThis & {
  __uniprep2goFunnelEventLog?: FunnelEvent[];
};

function memoryLog(): FunnelEvent[] {
  const g = globalThis as GlobalEventLog;
  if (!g.__uniprep2goFunnelEventLog) g.__uniprep2goFunnelEventLog = [];
  return g.__uniprep2goFunnelEventLog;
}

export async function appendFunnelEventLog(event: FunnelEvent) {
  const client = getRedisClient();
  if (!client) {
    const log = memoryLog();
    log.push(event);
    if (log.length > 20_000) log.splice(0, log.length - 20_000);
    return;
  }

  const date = utcDateKey(event.occurredAt);
  const key = dayKey(date);
  try {
    const pipeline = client.pipeline();
    pipeline.rpush(key, JSON.stringify(event));
    pipeline.expire(key, EVENT_LOG_TTL_SECONDS);
    await pipeline.exec();
  } catch (error) {
    console.error("[funnel_event_log] append failed", error);
  }
}

export type FunnelEventLogQuery = {
  from?: string;
  to?: string;
  event?: string;
  utmCampaign?: string;
  deckSlug?: string;
  utmSource?: string;
};

function parseDay(value: string | undefined, fallback: string) {
  const trimmed = value?.trim();
  if (!trimmed) return fallback;
  return trimmed.slice(0, 10);
}

function matchesFilters(event: FunnelEvent, query: FunnelEventLogQuery) {
  if (query.event && event.name !== query.event) return false;
  if (query.deckSlug && event.deckSlug !== query.deckSlug) return false;
  if (query.utmCampaign && event.utmCampaign !== query.utmCampaign) return false;
  if (query.utmSource && event.utmSource !== query.utmSource) return false;
  return true;
}

export async function queryFunnelEventLog(query: FunnelEventLogQuery): Promise<FunnelEvent[]> {
  const today = utcDateKey(new Date());
  const from = parseDay(query.from, today);
  const to = parseDay(query.to, from);
  const spanDays = Math.min(
    40,
    Math.max(1, Math.ceil((Date.parse(to) - Date.parse(from)) / 86_400_000) + 1),
  );
  const dates = windowDates(spanDays, new Date(`${to}T12:00:00.000Z`)).filter(
    (day) => day >= from && day <= to,
  );

  const client = getRedisClient();
  if (!client) {
    return memoryLog().filter((event) => {
      const day = utcDateKey(event.occurredAt);
      if (day < from || day > to) return false;
      return matchesFilters(event, query);
    });
  }

  const rows: FunnelEvent[] = [];
  for (const date of dates) {
    let raw: unknown[];
    try {
      raw = (await client.lrange(dayKey(date), 0, -1)) ?? [];
    } catch (error) {
      console.error("[funnel_event_log] read failed", date, error);
      continue;
    }
    for (const entry of raw) {
      if (typeof entry !== "string") continue;
      try {
        const event = JSON.parse(entry) as FunnelEvent;
        if (matchesFilters(event, query)) rows.push(event);
      } catch {
        /* skip corrupt row */
      }
    }
  }

  rows.sort((a, b) => a.occurredAt.localeCompare(b.occurredAt));
  return rows;
}

export type CampaignFunnelCounts = {
  utmCampaign: string;
  mockLandingView: number;
  mockStarted: number;
  mockPaywallView: number;
  mockPassCheckoutClick: number;
  checkoutClick: number;
  purchase: number;
};

const FUNNEL_STEPS: Array<{ key: keyof Omit<CampaignFunnelCounts, "utmCampaign">; name: FunnelEvent["name"] }> =
  [
    { key: "mockLandingView", name: "mock_landing_view" },
    { key: "mockStarted", name: "mock_started" },
    { key: "mockPaywallView", name: "mock_paywall_view" },
    { key: "mockPassCheckoutClick", name: "mock_pass_checkout_click" },
    { key: "checkoutClick", name: "checkout_click" },
    { key: "purchase", name: "purchase" },
  ];

export function aggregateCampaignFunnels(events: FunnelEvent[]): CampaignFunnelCounts[] {
  const map = new Map<string, CampaignFunnelCounts>();

  for (const event of events) {
    const campaign = event.utmCampaign?.trim() || "(none)";
    let row = map.get(campaign);
    if (!row) {
      row = {
        utmCampaign: campaign,
        mockLandingView: 0,
        mockStarted: 0,
        mockPaywallView: 0,
        mockPassCheckoutClick: 0,
        checkoutClick: 0,
        purchase: 0,
      };
      map.set(campaign, row);
    }
    for (const step of FUNNEL_STEPS) {
      if (event.name === step.name) row[step.key] += 1;
    }
  }

  return [...map.values()].sort((a, b) => b.mockLandingView - a.mockLandingView);
}