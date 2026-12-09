import type { NextRequest } from "next/server";
import { NextResponse } from "next/server";
import {
  CONSENT_GEO_DEBUG_COOKIE,
  CONSENT_REGION_COOKIE,
  CONSENT_REGION_REQUEST_HEADER,
  consentGeoDebugAllowed,
  resolveConsentRegionFromCountry,
  resolveVisitorCountryCode,
} from "./lib/consent-region";
import {
  FUNNEL_EXCLUDE_COOKIE,
  FUNNEL_EXCLUDE_QUERY,
  FUNNEL_INCLUDE_QUERY,
} from "./lib/funnel-exclude";
import { STRIPE_API_X_ROBOTS } from "./lib/stripe/api-robots";
import { htmlLangForPathname } from "./lib/html-lang";
import { siteConfig } from "./lib/site";

const EXCLUDE_COOKIE_MAX_AGE = 60 * 60 * 24 * 365 * 5;
const CONSENT_REGION_MAX_AGE = 60 * 60 * 24;
const CANONICAL_HOST = new URL(siteConfig.url).hostname;

function resolveConsentRegion(request: NextRequest) {
  const allowDebugGeo = consentGeoDebugAllowed();
  const queryGeo = request.nextUrl.searchParams.get("consent_geo");
  const cookieGeo = request.cookies.get(CONSENT_GEO_DEBUG_COOKIE)?.value;

  const country = resolveVisitorCountryCode({
    vercelCountry: request.headers.get("x-vercel-ip-country"),
    debugCountry: queryGeo ?? cookieGeo,
    allowDebugGeo,
  });

  return {
    allowDebugGeo,
    queryGeo,
    country,
    region: resolveConsentRegionFromCountry(country),
  };
}

function setConsentRegionCookies(
  request: NextRequest,
  response: NextResponse,
  input: ReturnType<typeof resolveConsentRegion>,
) {
  response.cookies.set(CONSENT_REGION_COOKIE, input.region, {
    maxAge: CONSENT_REGION_MAX_AGE,
    path: "/",
    sameSite: "lax",
    secure: request.nextUrl.protocol === "https:",
  });

  if (input.allowDebugGeo && input.queryGeo) {
    response.cookies.set(CONSENT_GEO_DEBUG_COOKIE, input.queryGeo.trim(), {
      maxAge: CONSENT_REGION_MAX_AGE,
      path: "/",
      sameSite: "lax",
      secure: request.nextUrl.protocol === "https:",
    });
  }
}

export function middleware(request: NextRequest) {
  const hostname = request.nextUrl.hostname;

  if (hostname.startsWith("www.") && hostname.slice(4) === CANONICAL_HOST) {
    const url = request.nextUrl.clone();
    url.hostname = CANONICAL_HOST;
    return NextResponse.redirect(url, 308);
  }

  const consent = resolveConsentRegion(request);
  const search = request.nextUrl.search;
  const requestHeaders = new Headers(request.headers);
  requestHeaders.set(CONSENT_REGION_REQUEST_HEADER, consent.region);

  const response = NextResponse.next({
    request: { headers: requestHeaders },
  });

  setConsentRegionCookies(request, response, consent);

  response.headers.set("x-html-lang", htmlLangForPathname(request.nextUrl.pathname));

  response.headers.set("X-Frame-Options", "DENY");
  response.headers.set("X-Content-Type-Options", "nosniff");
  response.headers.set("Referrer-Policy", "strict-origin-when-cross-origin");
  response.headers.set("Permissions-Policy", "camera=(), microphone=(), geolocation=()");

  if (request.nextUrl.pathname.startsWith("/api/stripe/")) {
    response.headers.set("X-Robots-Tag", STRIPE_API_X_ROBOTS);
  }

  if (search.includes(FUNNEL_INCLUDE_QUERY)) {
    response.cookies.delete(FUNNEL_EXCLUDE_COOKIE);
    return response;
  }

  if (!search.includes(FUNNEL_EXCLUDE_QUERY)) {
    return response;
  }

  response.cookies.set(FUNNEL_EXCLUDE_COOKIE, "1", {
    maxAge: EXCLUDE_COOKIE_MAX_AGE,
    path: "/",
    sameSite: "lax",
    secure: request.nextUrl.protocol === "https:",
  });

  return response;
}

export const config = {
  matcher: ["/((?!_next/static|_next/image|favicon.ico|robots.txt|sitemap.xml).*)"],
};