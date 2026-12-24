import { GSC_NOINDEX_DECK_SLUGS } from "./gsc-hidden-skus";
import type { Metadata } from "next";
import { getHomeCatalogCounts } from "./catalog-stats";
import type { Deck } from "./decks";
import { getMockExamConfig } from "./mock-exams/configs";
import {
  isGoogleHeadExamSlug,
  isNicheGooglePrioritySlug,
} from "./mock-exams/hub-clusters";
import { getNicheExamExplainer } from "./mock-exams/niche-exam-explainers";
import { LIVE_MOCKS_WITHOUT_BANK } from "./mock-exams/live-mocks-without-bank";
import {
  isGscHiddenWeakDeckSlug,
  isGscHiddenWeakMockSlug,
} from "./gsc-hidden-skus";
import { isLegacyStorefrontDeckSlug } from "./storefront-catalog";
import { absoluteUrl, siteConfig } from "./site";

/** State real-estate mocks Google may index — hub spear + majors only. */
export const INDEXABLE_STATE_RE_SLUGS = new Set([
  "california-real-estate-readiness-check",
  "fl-real-estate-readiness-check",
  "tx-real-estate-readiness-check",
  "ny-real-estate-readiness-check",
]);

export const SITE_NAME = siteConfig.name;
/** Ahrefs: keep primary title under ~57 chars before the layout template suffix. */
export const SEO_TITLE_MAX = 57;

/** Max rendered `<title>` for absolute/leaf pages (SERP display ~60 chars). */
export const SERP_TITLE_ABSOLUTE_MAX = 60;

/** Suffix appended by root layout when `title` is a plain string. */
export const SEO_TITLE_TEMPLATE_SUFFIX = ` | ${SITE_NAME}`;

export const SEO_KEYWORDS = [
  "free practice test",
  "readiness check",
  "exam prep",
  "anki deck",
  "flashcards",
  "FINRA SIE",
  "Series 7",
  "CFA Level 1",
  "FRM Part 1",
  "ServSafe Manager",
  "EPA 608",
  "LEED Green Associate",
  "MRICS APC",
  "WELL AP",
  "CFPS",
  "NEBOSH IGC",
  "UniPrep2Go",
] as const;

export const SERVICE_TAGLINE = siteConfig.primaryPositioning;

export const SERVICE_DESCRIPTION_SHORT = siteConfig.description;

/** Pages with empty mock banks or placeholder content — crawlable but not indexed (Barakhlo thin-content pattern). */
export const thinContentRobots: Metadata["robots"] = {
  index: false,
  follow: true,
};

export const privatePageRobots: Metadata["robots"] = {
  index: false,
  follow: false,
};

export const defaultMetadata: Metadata = {
  metadataBase: new URL(siteConfig.url),
  title: {
    default: `${SITE_NAME} | US Exam Prep — Free Practice Tests & Flashcards`,
    template: `%s | ${SITE_NAME}`,
  },
  description: SERVICE_DESCRIPTION_SHORT,
  keywords: [...SEO_KEYWORDS],
  applicationName: SITE_NAME,
  authors: [{ name: SITE_NAME, url: siteConfig.url }],
  creator: SITE_NAME,
  alternates: {
    canonical: "/",
  },
  openGraph: {
    type: "website",
    locale: "en_US",
    siteName: SITE_NAME,
    title: `${SITE_NAME} — Free Practice Tests & Exam Prep`,
    description: SERVICE_TAGLINE,
  },
  twitter: {
    card: "summary_large_image",
    title: SITE_NAME,
    description: SERVICE_TAGLINE,
  },
  robots: {
    index: true,
    follow: true,
    googleBot: { index: true, follow: true, "max-image-preview": "large" },
  },
};

/**
 * Words and punctuation that leave a cut SERP title or snippet visibly unfinished
 * ("… Fingerprinting &", "… $653 & How to", "… Comparison & First", "… 250 DRE Cards + Free").
 */
const DANGLING_TAIL =
  /(?:\s*[|,:;(—–&+/·-]+|\s+(?:and|or|to|for|the|a|an|of|with|in|on|at|by|from|vs\.?|how|what|why|which|when|your|first|free|best|new|full|top|more|plus))+$/i;

function stripDanglingTail(text: string): string {
  let out = text.trim();
  for (let guard = 0; guard < 8; guard += 1) {
    const next = out.replace(DANGLING_TAIL, "").trim();
    if (next === out) break;
    out = next;
  }
  return out;
}

/**
 * Trim to max length on a word boundary — no ellipsis (clean SERP display).
 * A cut never ends on a connector ("&", "How to", "First", "Free", trailing comma) or
 * inside an unclosed parenthesis.
 */
export function fitSeoTitle(title: string, max = SEO_TITLE_MAX): string {
  const trimmed = title.trim();
  if (trimmed.length <= max) {
    return trimmed;
  }
  let cut = trimmed.slice(0, max);
  const lastSpace = cut.lastIndexOf(" ");
  if (lastSpace > Math.floor(max * 0.55)) {
    cut = cut.slice(0, lastSpace);
  }
  const minKeep = Math.floor(max * 0.55);
  let cleaned = stripDanglingTail(cut);
  const openParen = cleaned.lastIndexOf("(");
  if (openParen !== -1 && cleaned.indexOf(")", openParen) === -1) {
    const beforeParen = stripDanglingTail(cleaned.slice(0, openParen));
    if (beforeParen.length >= minKeep) cleaned = beforeParen;
    else if (cleaned.length < max) cleaned = `${cleaned})`;
  }
  return cleaned.length >= minKeep ? cleaned : cut.trim();
}

/** Google SERP meta description sweet spot (~70–155 chars). */
export const SEO_META_DESCRIPTION_MAX = 155;

/** Trim meta description to max length, ending on a full sentence when possible. */
export function fitMetaDescription(
  description: string,
  max = SEO_META_DESCRIPTION_MAX,
): string {
  const trimmed = description.trim();
  if (trimmed.length <= max) {
    return trimmed;
  }

  const window = trimmed.slice(0, max + 1);
  const sentencePattern = /[.!?](?=\s|$)/g;
  let lastSentenceEnd = -1;
  for (const match of window.matchAll(sentencePattern)) {
    const end = (match.index ?? 0) + 1;
    if (end <= max) {
      lastSentenceEnd = end;
    }
  }
  if (lastSentenceEnd >= Math.floor(max * 0.45)) {
    return trimmed.slice(0, lastSentenceEnd).trim();
  }

  return fitSeoTitle(trimmed, max);
}

/** @deprecated Prefer fitSeoTitle — kept for tests and hub pages with title template suffix. */
export function truncateSeoTitle(title: string, max = SEO_TITLE_MAX): string {
  return fitSeoTitle(title, max);
}

/** Leaf/hub pages — skip layout `| SiteName` suffix so titles are not double-truncated in SERPs. */
export function leafPageTitle(title: string, max = SERP_TITLE_ABSOLUTE_MAX): Metadata["title"] {
  return { absolute: fitSeoTitle(title, max) };
}

/** Plain metadata titles that use the root layout template — keep total under SERP_TITLE_ABSOLUTE_MAX. */
export function templatePageTitle(title: string, max = SEO_TITLE_MAX): string {
  return fitSeoTitle(title, max);
}

/**
 * Indexable mocks:
 * - live + runnable bank (state-RE limited to INDEXABLE_STATE_RE_SLUGS)
 * - coming_soon waitlist pages with a niche explainer (thick SEO guide + notify CTA)
 */
export function shouldIndexMockExam(slug: string): boolean {
  if (isGscHiddenWeakMockSlug(slug)) {
    return false;
  }
  const config = getMockExamConfig(slug);
  if (!config) {
    return false;
  }
  if (config.familyId === "state-re" && !INDEXABLE_STATE_RE_SLUGS.has(slug)) {
    return false;
  }
  if (config.status === "live") {
    return !LIVE_MOCKS_WITHOUT_BANK.has(slug);
  }
  if (config.status === "coming_soon") {
    const explainer = getNicheExamExplainer(slug);
    return Boolean(explainer?.whatIsExam && (explainer.examFaqs?.length ?? 0) >= 6);
  }
  return false;
}

export function mockExamRobots(slug: string): Metadata["robots"] | undefined {
  if (isGscHiddenWeakMockSlug(slug)) {
    return privatePageRobots;
  }
  return shouldIndexMockExam(slug) ? undefined : thinContentRobots;
}

/** Planned waitlist decks stay crawlable for GEO/notify but are not Google-indexed. */
export function shouldIndexDeck(deck: Pick<Deck, "status" | "slug">): boolean {
  if (isGscHiddenWeakDeckSlug(deck.slug) || GSC_NOINDEX_DECK_SLUGS.has(deck.slug)) return false;
  if (deck.status === "planned") return false;
  if (isLegacyStorefrontDeckSlug(deck.slug)) return false;
  return true;
}

export function deckRobots(deck: Pick<Deck, "status" | "slug">): Metadata["robots"] | undefined {
  if (isGscHiddenWeakDeckSlug(deck.slug)) {
    return privatePageRobots;
  }
  return shouldIndexDeck(deck) ? undefined : thinContentRobots;
}

/**
 * Headers for LLM/GEO markdown surfaces (/*.md, mock markdown).
 * Keep crawlable for AI + follow to HTML canonicals; do not compete in Google index.
 */
export function geoMarkdownHeaders(canonicalPath: string): HeadersInit {
  const canonical = absoluteUrl(canonicalPath.startsWith("/") ? canonicalPath : `/${canonicalPath}`);
  return {
    "Cache-Control": "public, max-age=3600, s-maxage=86400, stale-while-revalidate=86400",
    "Content-Type": "text/markdown; charset=utf-8",
    "X-Robots-Tag": "noindex, follow",
    Link: `<${canonical}>; rel="canonical"`,
  };
}

/** Sitemap priority: US money-priority URLs high; parked/head exams low; other indexed mocks mid. */
export function mockExamSitemapPriority(slug: string): number {
  if (isNicheGooglePrioritySlug(slug)) {
    return 0.98;
  }
  if (isGoogleHeadExamSlug(slug)) {
    return 0.72;
  }
  return 0.88;
}

function hasOgImages(images: NonNullable<Metadata["openGraph"]>["images"]): boolean {
  if (!images) {
    return false;
  }
  return Array.isArray(images) ? images.length > 0 : true;
}

function enrichOpenGraph(
  partial: NonNullable<Metadata["openGraph"]>,
): NonNullable<Metadata["openGraph"]> {
  const url = partial.url ? absoluteUrl(String(partial.url)) : undefined;

  return {
    type: "website",
    locale: "en_US",
    siteName: SITE_NAME,
    ...partial,
    url,
  };
}

/** Merge page metadata with site-wide OG defaults (Barakhlo `finalize` pattern). */
export function finalize(meta: Metadata): Metadata {
  return {
    ...meta,
    openGraph: meta.openGraph ? enrichOpenGraph(meta.openGraph) : undefined,
  };
}

export type HomeCatalogCounts = {
  /** Indexable live mocks (shouldIndexMockExam). */
  indexedMockCount: number;
  /** Live catalog decks (excludes planned). */
  availableDeckCount: number;
};

export function buildHomeMetadata(counts: HomeCatalogCounts): Metadata {
  const title = fitSeoTitle(
    `UniPrep2Go — Free Practice Tests & Anki Decks for ${counts.indexedMockCount}+ Exams`,
    SERP_TITLE_ABSOLUTE_MAX,
  );
  const description = fitMetaDescription(
    `${counts.indexedMockCount} free timed practice tests and ${counts.availableDeckCount} Anki decks and PDFs on UniPrep2Go. Start with 25 questions free, no signup, topic scoring, then drill weak topics in the matching deck.`,
  );

  return finalize({
    title: {
      absolute: title,
    },
    description,
    alternates: { canonical: absoluteUrl("/") },
    openGraph: {
      title,
      description,
      url: absoluteUrl("/"),
      images: [
        {
          url: "/home/hero.webp",
          width: 1200,
          height: 630,
          alt: "UniPrep2Go free online practice tests for US licensing exams",
        },
      ],
    },
    twitter: {
      card: "summary_large_image",
      title,
      description,
      images: ["/home/hero.webp"],
    },
  });
}

/** @deprecated Use buildHomeMetadata with live catalog counts. */
export function homeMetadata(): Metadata {
  return buildHomeMetadata(getHomeCatalogCounts());
}
