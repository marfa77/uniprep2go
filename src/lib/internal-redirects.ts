import {
  coerceMockVerticalHubHref,
  isInternalHrefLinkableFromIndexableSurface,
} from "./internal-link-policy";
import { PATH_REDIRECTS } from "./path-redirects";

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