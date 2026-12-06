import { attributionFromFirstTouch, type AttributionFields } from "./attribution-fields";
import { getLocalStorage } from "./safe-storage";
import { captureFirstTouchAttribution, getFirstTouchAttribution } from "./traffic-attribution";
import { getOrCreateVisitorId } from "./visitor-id";

export function readClientAttribution(storage?: Storage | null): AttributionFields {
  const touch = getFirstTouchAttribution(storage ?? getLocalStorage());
  return touch ? attributionFromFirstTouch(touch) : {};
}

/** Persist first-touch params from the current URL (call on first paint). */
export function bootstrapClientAttribution() {
  if (typeof window === "undefined") return;
  try {
    captureFirstTouchAttribution({
      search: window.location.search,
      referrer: document.referrer,
      path: window.location.pathname,
      storage: getLocalStorage(),
    });
  } catch {
    /* storage blocked — attribution bootstrap must not break the page */
  }
}

export function attributionForFunnelPayload(): AttributionFields {
  if (typeof window === "undefined") return {};
  const firstTouch = captureFirstTouchAttribution({
    search: window.location.search,
    referrer: document.referrer,
    path: window.location.pathname,
    storage: getLocalStorage(),
  });
  return attributionFromFirstTouch(firstTouch);
}

export function attributionForStripeCheckoutBody(): AttributionFields & { visitorId?: string } {
  if (typeof window === "undefined") return {};
  const fields = attributionForFunnelPayload();
  return {
    ...fields,
    visitorId: getOrCreateVisitorId(),
  };
}