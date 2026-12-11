import { parseStripeCheckoutStartPath } from "./parse-checkout-start";

/** Decode HTML entities that leak into checkout hrefs from escaped markup (breaks query parsing). */
export function decodeStripeCheckoutHrefEntities(href: string): string {
  return href
    .replace(/&amp;/gi, "&")
    .replace(/&#0*38;/gi, "&")
    .replace(/&lt;/gi, "<")
    .replace(/&gt;/gi, ">")
    .replace(/&quot;/gi, '"')
    .replace(/&#0*39;/gi, "'");
}

export function isInternalStripeCheckoutHref(href: string): boolean {
  return parseStripeCheckoutStartPath(decodeStripeCheckoutHrefEntities(href.trim())) !== null;
}

/** Relative checkout path for client POST (catalog may expose absolute URLs). */
export function normalizeInternalStripeCheckoutHref(href: string): string | null {
  const trimmed = decodeStripeCheckoutHrefEntities(href.trim());
  const pathAndQuery = (() => {
    if (trimmed.startsWith("/api/stripe/checkout")) return trimmed;
    try {
      const url = new URL(trimmed);
      if (!url.pathname.startsWith("/api/stripe/checkout")) return null;
      return `${url.pathname}${url.search}`;
    } catch {
      return null;
    }
  })();
  if (!pathAndQuery || !parseStripeCheckoutStartPath(pathAndQuery)) {
    return null;
  }
  return pathAndQuery;
}