export const FIRST_TOUCH_STORAGE_KEY = "uniprep2go:firstTouch";
export const ATTRIBUTION_COOKIE_NAME = "uniprep2go_attribution";
/** ~30 days, aligned with Google click attribution windows and event log retention. */
export const ATTRIBUTION_MAX_AGE_SECONDS = 60 * 60 * 24 * 30;

export type FirstTouchAttribution = {
  utmSource?: string;
  utmMedium?: string;
  utmCampaign?: string;
  utmTerm?: string;
  utmContent?: string;
  gclid?: string;
  referrer?: string;
  landingPath?: string;
  capturedAt: string;
  /** ISO timestamp when this touch should be discarded (first-touch TTL). */
  expiresAt: string;
};

export function parseUtmParams(search: string): {
  utmSource?: string;
  utmMedium?: string;
  utmCampaign?: string;
  utmTerm?: string;
  utmContent?: string;
  gclid?: string;
} {
  const query = search.startsWith("?") ? search.slice(1) : search;

  if (!query) {
    return {};
  }

  const params = new URLSearchParams(query);
  const utmSource = params.get("utm_source")?.trim() || undefined;
  const utmMedium = params.get("utm_medium")?.trim() || undefined;
  const utmCampaign = params.get("utm_campaign")?.trim() || undefined;
  const utmTerm = params.get("utm_term")?.trim() || undefined;
  const utmContent = params.get("utm_content")?.trim() || undefined;
  const gclid = params.get("gclid")?.trim() || undefined;

  return { utmSource, utmMedium, utmCampaign, utmTerm, utmContent, gclid };
}

export function isLlmUtm(utmSource?: string, utmMedium?: string) {
  const source = utmSource?.trim().toLowerCase();
  const medium = utmMedium?.trim().toLowerCase();

  return source === "llm" || medium === "llm" || medium === "llms.txt";
}

/** Tagged UniPrep Threads links only — not a generic threads.net referrer. */
export function isThreadsTaggedTouch(utmSource?: string) {
  return utmSource?.trim().toLowerCase() === "threads";
}

function isExpired(touch: FirstTouchAttribution, now: Date) {
  if (!touch.expiresAt) return false;
  const expires = Date.parse(touch.expiresAt);
  return Number.isFinite(expires) && expires <= now.getTime();
}

function normalizeStoredTouch(raw: unknown, now: Date): FirstTouchAttribution | undefined {
  if (!raw || typeof raw !== "object") return undefined;
  const parsed = raw as FirstTouchAttribution;
  if (typeof parsed.capturedAt !== "string") return undefined;

  const expiresAt =
    typeof parsed.expiresAt === "string"
      ? parsed.expiresAt
      : new Date(now.getTime() + ATTRIBUTION_MAX_AGE_SECONDS * 1000).toISOString();

  const touch: FirstTouchAttribution = {
    utmSource: typeof parsed.utmSource === "string" ? parsed.utmSource : undefined,
    utmMedium: typeof parsed.utmMedium === "string" ? parsed.utmMedium : undefined,
    utmCampaign: typeof parsed.utmCampaign === "string" ? parsed.utmCampaign : undefined,
    utmTerm: typeof parsed.utmTerm === "string" ? parsed.utmTerm : undefined,
    utmContent: typeof parsed.utmContent === "string" ? parsed.utmContent : undefined,
    gclid: typeof parsed.gclid === "string" ? parsed.gclid : undefined,
    referrer: typeof parsed.referrer === "string" ? parsed.referrer : undefined,
    landingPath: typeof parsed.landingPath === "string" ? parsed.landingPath : undefined,
    capturedAt: parsed.capturedAt,
    expiresAt,
  };

  if (isExpired(touch, now)) return undefined;
  return touch;
}

function readStoredFirstTouch(storage: Storage | null, now = new Date()): FirstTouchAttribution | undefined {
  try {
    const raw = storage?.getItem(FIRST_TOUCH_STORAGE_KEY) ?? null;

    if (!raw) {
      return readAttributionCookie(now);
    }

    const touch = normalizeStoredTouch(JSON.parse(raw), now);
    if (!touch) {
      try {
        storage?.removeItem(FIRST_TOUCH_STORAGE_KEY);
      } catch {
        /* ignore */
      }
      clearAttributionCookie();
      return undefined;
    }
    return touch;
  } catch {
    return undefined;
  }
}

function readAttributionCookie(now = new Date()): FirstTouchAttribution | undefined {
  if (typeof document === "undefined") return undefined;
  const match = document.cookie
    .split(";")
    .map((part) => part.trim())
    .find((part) => part.startsWith(`${ATTRIBUTION_COOKIE_NAME}=`));
  if (!match) return undefined;
  try {
    const encoded = match.slice(ATTRIBUTION_COOKIE_NAME.length + 1);
    const touch = normalizeStoredTouch(JSON.parse(decodeURIComponent(encoded)), now);
    return touch ?? undefined;
  } catch {
    return undefined;
  }
}

function clearAttributionCookie() {
  if (typeof document === "undefined") return;
  document.cookie = `${ATTRIBUTION_COOKIE_NAME}=; Path=/; Max-Age=0; SameSite=Lax`;
}

function writeStoredFirstTouch(storage: Storage | null, value: FirstTouchAttribution) {
  if (storage) {
    try {
      storage.setItem(FIRST_TOUCH_STORAGE_KEY, JSON.stringify(value));
    } catch {
      /* ignore blocked storage */
    }
  }
  if (typeof document !== "undefined") {
    const encoded = encodeURIComponent(JSON.stringify(value));
    const secure = typeof location !== "undefined" && location.protocol === "https:" ? "; Secure" : "";
    document.cookie = `${ATTRIBUTION_COOKIE_NAME}=${encoded}; Path=/; Max-Age=${ATTRIBUTION_MAX_AGE_SECONDS}; SameSite=Lax${secure}`;
  }
}

function enrichFirstTouch(existing: FirstTouchAttribution, utm: ReturnType<typeof parseUtmParams>) {
  const next: FirstTouchAttribution = { ...existing };
  let changed = false;
  if (!next.utmSource && utm.utmSource) {
    next.utmSource = utm.utmSource;
    changed = true;
  }
  if (!next.utmMedium && utm.utmMedium) {
    next.utmMedium = utm.utmMedium;
    changed = true;
  }
  if (!next.utmCampaign && utm.utmCampaign) {
    next.utmCampaign = utm.utmCampaign;
    changed = true;
  }
  if (!next.utmTerm && utm.utmTerm) {
    next.utmTerm = utm.utmTerm;
    changed = true;
  }
  if (!next.utmContent && utm.utmContent) {
    next.utmContent = utm.utmContent;
    changed = true;
  }
  if (!next.gclid && utm.gclid) {
    next.gclid = utm.gclid;
    changed = true;
  }
  return { next, changed };
}

/**
 * Capture first-touch UTM/referrer once per browser.
 * If an earlier touch had no UTM but the current URL has UTM, enrich the stored touch.
 */
export function captureFirstTouchAttribution(input: {
  search: string;
  referrer: string;
  path: string;
  storage: Storage | null;
  now?: Date;
}): FirstTouchAttribution {
  const now = input.now ?? new Date();
  const utm = parseUtmParams(input.search);
  const existing = readStoredFirstTouch(input.storage, now);

  if (existing) {
    const { next, changed } = enrichFirstTouch(existing, utm);
    if (changed) {
      writeStoredFirstTouch(input.storage, next);
      return next;
    }

    return existing;
  }

  const touch: FirstTouchAttribution = {
    utmSource: utm.utmSource,
    utmMedium: utm.utmMedium,
    utmCampaign: utm.utmCampaign,
    utmTerm: utm.utmTerm,
    utmContent: utm.utmContent,
    gclid: utm.gclid,
    referrer: input.referrer.trim() || undefined,
    landingPath: input.path || undefined,
    capturedAt: now.toISOString(),
    expiresAt: new Date(now.getTime() + ATTRIBUTION_MAX_AGE_SECONDS * 1000).toISOString(),
  };

  writeStoredFirstTouch(input.storage, touch);
  return touch;
}

export function getFirstTouchAttribution(storage: Storage | null): FirstTouchAttribution | undefined {
  return readStoredFirstTouch(storage);
}

const DEFAULT_SITE_HOSTS = ["uniprep2go.study"];

function isSameSiteReferrer(referrer: string, siteHosts: readonly string[]) {
  try {
    const host = new URL(referrer).hostname.replace(/^www\./, "").toLowerCase();
    if (host === "localhost" || host === "127.0.0.1") {
      return true;
    }
    return siteHosts.some((site) => host === site || host.endsWith(`.${site}`));
  } catch {
    return false;
  }
}

/**
 * Prefer first-touch acquisition referrer when the current document referrer is
 * same-site (internal navigation). Keeps Google/LLM channel attribution sticky
 * across page views in a session.
 */
export function resolveAttributionReferrer(
  documentReferrer: string,
  firstTouchReferrer?: string,
  siteHosts: readonly string[] = DEFAULT_SITE_HOSTS,
): string | undefined {
  const current = documentReferrer.trim();
  const firstTouch = firstTouchReferrer?.trim();

  if (!current) {
    return firstTouch || undefined;
  }

  if (isSameSiteReferrer(current, siteHosts) && firstTouch) {
    return firstTouch;
  }

  return current;
}
