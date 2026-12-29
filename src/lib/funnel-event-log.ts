import type { FunnelEvent } from "./analytics";
import { utcDateKey } from "./funnel-daily";
import { getRedisClient } from "./redis";

const MAX_EXPORT_DAYS = 40;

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

/** Upstash Redis auto-deserializes JSON list elements into objects; legacy rows may still be strings. */
export function parseFunnelEventLogEntry(entry: unknown): FunnelEvent | null {
  if (typeof entry === "string") {
    try {
      return JSON.parse(entry) as FunnelEvent;
    } catch {
      return null;
    }
  }

  if (entry && typeof entry === "object" && typeof (entry as FunnelEvent).name === "string") {
    return entry as FunnelEvent;
  }

  return null;
}

function utcDayMs(day: string) {
  return Date.parse(`${day.slice(0, 10)}T00:00:00.000Z`);
}

/** Every UTC day from `from` through `to` (inclusive), capped at MAX_EXPORT_DAYS. */
export function utcDaysInRange(from: string, to: string): string[] {
  let start = from.slice(0, 10);
  let end = to.slice(0, 10);
  if (start > end) [start, end] = [end, start];

  const startMs = utcDayMs(start);
  const endMs = utcDayMs(end);
  if (Number.isNaN(startMs) || Number.isNaN(endMs)) {
    const today = utcDateKey(new Date());
    return [today];
  }

  const dates: string[] = [];
  for (let ms = startMs; ms <= endMs && dates.length < MAX_EXPORT_DAYS; ms += 86_400_000) {
    dates.push(utcDateKey(new Date(ms)));
  }
  return dates;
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
    // Store as object so Upstash serializes once; read path accepts objects and JSON strings.
    pipeline.rpush(key, event);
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
  const dates = utcDaysInRange(from, to);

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
      const event = parseFunnelEventLogEntry(entry);
      if (event && matchesFilters(event, query)) rows.push(event);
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

export const PAGE_FUNNEL_STEPS = [
  { key: "started", label: "Started", names: ["mock_started"] },
  { key: "completed", label: "Finished", names: ["mock_completed"] },
  { key: "result", label: "Saw result", names: ["mock_result_view"] },
  {
    key: "payClick",
    label: "Pay click",
    names: ["checkout_click", "mock_pass_checkout_click", "bank_pass_checkout_click", "postmock_offer_checkout_started"],
  },
  { key: "formShown", label: "Payment form", names: ["checkout_form_shown"] },
  { key: "closed", label: "Closed it", names: ["checkout_window_closed"] },
  { key: "failed", label: "Failed", names: ["checkout_failed"] },
  { key: "purchase", label: "Bought", names: ["purchase"] },
] as const satisfies ReadonlyArray<{ key: string; label: string; names: readonly FunnelEvent["name"][] }>;

export type PageFunnelRow = { page: string } & Record<(typeof PAGE_FUNNEL_STEPS)[number]["key"], number>;

/** People, not clicks: each visitor counts once per step on a page. The first row is the whole site. */
export function aggregatePageFunnels(events: FunnelEvent[]): PageFunnelRow[] {
  const pages = new Map<string, Map<string, Set<string>>>();
  const add = (page: string, step: string, person: string) => {
    const steps = pages.get(page) ?? new Map<string, Set<string>>();
    pages.set(page, steps);
    steps.set(step, (steps.get(step) ?? new Set()).add(person));
  };

  for (const event of events) {
    const step = PAGE_FUNNEL_STEPS.find(({ names }) => (names as readonly string[]).includes(event.name));
    if (!step) continue;
    const person = event.visitorId?.trim() || event.eventId;
    const page = event.path?.split(/[?#]/)[0].replace(/\/$/, "") || "/";
    add("All pages", step.key, person);
    add(page, step.key, person);
  }

  return [...pages]
    .map(([page, steps]) => ({
      page,
      ...(Object.fromEntries(PAGE_FUNNEL_STEPS.map(({ key }) => [key, steps.get(key)?.size ?? 0])) as Omit<
        PageFunnelRow,
        "page"
      >),
    }))
    .sort(
      (a, b) =>
        Number(b.page === "All pages") - Number(a.page === "All pages") ||
        b.purchase - a.purchase ||
        b.payClick - a.payClick ||
        b.started - a.started,
    );
}
