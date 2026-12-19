import {
  coerceMockVerticalHubHref,
  isInternalHrefLinkableFromIndexableSurface,
} from "./internal-link-policy";

/**
 * Permanent internal paths from `next.config.ts` / `vercel.json`.
 * Use when emitting crawlable `<a href>` so auditors do not hit redirect chains.
 */
const PATH_REDIRECTS: Readonly<Record<string, string>> = {
  "/pricing": "/decks",
  "/decks/cfa-level-1-pass-pack": "/decks/cfa-level-1-anki-deck",
  "/decks/cfa-level-1-formula-reference-2026": "/decks/cfa-level-1-anki-deck",
  "/decks/cfa-level-2-formula-reference-2026": "/decks/cfa-level-2-anki-deck",
  "/decks/ptcb-2026-pass-pack": "/decks/ptcb-pharmacy-technician-anki-deck",
  "/decks/ptcb-study-guide-2026": "/decks/ptcb-pharmacy-technician-anki-deck",
  "/decks/ptcb-anki-deck": "/decks/ptcb-pharmacy-technician-anki-deck",
  "/decks/nha-excpt-anki-deck": "/decks/pharmacy-technician-excpt-anki-deck",
  "/decks/vtne-anki-deck": "/decks/veterinary-technician-vtne-anki-deck",
  "/mock-exams/life-health-insurance-readiness-check":
    "/mock-exams/life-and-health-insurance-readiness-check",
  "/mock-exams/nha-excpt-readiness-check":
    "/mock-exams/pharmacy-technician-excpt-readiness-check",
  "/mock-exams/vtne-readiness-check":
    "/mock-exams/veterinary-technician-vtne-readiness-check",
};

/** Normalize `/path` and follow one hop of known permanent redirects. */
export function resolveInternalHref(href: string): string {
  const path = href.split("#")[0]?.split("?")[0] ?? href;
  const normalized = path.startsWith("/") ? path.replace(/\/$/, "") || "/" : path;
  const target = PATH_REDIRECTS[normalized];
  const query =
    href.includes("?") && href.indexOf("?") < (href.includes("#") ? href.indexOf("#") : href.length)
      ? href.slice(href.indexOf("?"), href.includes("#") ? href.indexOf("#") : undefined)
      : "";
  const hash = href.includes("#") ? href.slice(href.indexOf("#")) : "";
  if (!target) {
    return coerceMockVerticalHubHref(href.startsWith("/") ? `${normalized}${query}${hash}` : href);
  }
  return coerceMockVerticalHubHref(`${target}${query}${hash}`);
}

/** Resolve redirects + hidden vertical hub targets for crawlable internal links. */
export function resolveInternalHrefForIndexableSurface(href: string): string | undefined {
  const resolved = resolveInternalHref(href);
  return isInternalHrefLinkableFromIndexableSurface(resolved) ? resolved : undefined;
}