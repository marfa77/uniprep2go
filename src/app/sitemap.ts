import { GSC_NOINDEX_DECK_SLUGS } from "../lib/gsc-hidden-skus";
import type { MetadataRoute } from "next";
import { getAllBlogPosts } from "../lib/blog";
import { storefrontAvailableDecks } from "../lib/decks";
import {
  deckSitemapPriority,
  getGoogleSitemapBlogSlugs,
  getGoogleSitemapMockSlugs,
  getGoogleSitemapVerticalPaths,
  GOOGLE_SITEMAP_HUB_LASTMOD,
  GOOGLE_SITEMAP_HUB_PATHS,
  GOOGLE_SITEMAP_INTENT_SLUGS,
  GOOGLE_SITEMAP_SUPPORT_LASTMOD,
  GOOGLE_SITEMAP_SUPPORT_PATHS,
  isGoogleSitemapMoneyBlogSlug,
  isPrep2GoAppDeckSlug,
  LAYER_B_BLOG_SLUGS,
  LAYER_B_MOCK_SLUGS,
  parseSitemapDate,
} from "../lib/google-sitemap-allowlist";
import { getMockExamConfig } from "../lib/mock-exams/configs";
import { mockExamSitemapPriority } from "../lib/seo";
import { siteConfig } from "../lib/site";

const siteUrl = siteConfig.url;

function dedupeByUrl(entries: MetadataRoute.Sitemap): MetadataRoute.Sitemap {
  return Array.from(new Map(entries.map((entry) => [entry.url, entry])).values());
}

export default function sitemap(): MetadataRoute.Sitemap {
  const hubLastModified = parseSitemapDate(GOOGLE_SITEMAP_HUB_LASTMOD);
  const supportLastModified = parseSitemapDate(GOOGLE_SITEMAP_SUPPORT_LASTMOD);
  const sitemapBlogSlugs = new Set(getGoogleSitemapBlogSlugs());
  const layerBMocks = new Set<string>(LAYER_B_MOCK_SLUGS);
  const layerBBlogs = new Set<string>(LAYER_B_BLOG_SLUGS);

  const hubs = GOOGLE_SITEMAP_HUB_PATHS.map((path) => ({
    url: path === "/" ? `${siteUrl}/` : `${siteUrl}${path}`,
    lastModified: hubLastModified,
    changeFrequency: (path === "/blog" || path === "/mock-exams" || path === "/decks"
      ? "weekly"
      : "monthly") as "weekly" | "monthly",
    priority:
      path === "/"
        ? 1
        : path === "/mock-exams"
          ? 0.95
          : path === "/decks"
            ? 0.94
            : path === "/language-certification-decks"
              ? 0.78
              : 0.93,
  }));

  const supportPages = GOOGLE_SITEMAP_SUPPORT_PATHS.map(({ path, priority }) => ({
    url: `${siteUrl}${path}`,
    lastModified: supportLastModified,
    changeFrequency: "monthly" as const,
    priority,
  }));

  const intentLastModified: Record<string, Date> = {
    "frm-part-1-anki-compared": parseSitemapDate("2026-11-13"),
    "best-frm-part-1-anki-deck": parseSitemapDate("2026-11-13"),
  };
  const intentPages = GOOGLE_SITEMAP_INTENT_SLUGS.map((slug) => ({
    url: `${siteUrl}/${slug}`,
    lastModified: intentLastModified[slug] ?? supportLastModified,
    changeFrequency: "monthly" as const,
    priority:
      slug === "frm-part-1-anki-compared" || slug === "best-frm-part-1-anki-deck"
        ? 0.86
        : slug === "which-citizenship-anki-deck" || slug === "language-exam-vs-citizenship-civics-anki"
        ? 0.84
        : 0.7,
  }));

  const blogPosts = getAllBlogPosts()
    .filter((post) => sitemapBlogSlugs.has(post.slug))
    .map((post) => ({
      url: `${siteUrl}/blog/${post.slug}`,
      lastModified: parseSitemapDate(post.contentUpdated ?? post.publishedAt),
      changeFrequency: "monthly" as const,
      priority: layerBBlogs.has(post.slug)
        ? 0.97
        : isGoogleSitemapMoneyBlogSlug(post.slug)
          ? 0.84
          : 0.7,
    }));

  const deckPages = storefrontAvailableDecks
    .filter((deck) => !isPrep2GoAppDeckSlug(deck.slug) && !GSC_NOINDEX_DECK_SLUGS.has(deck.slug))
    .map((deck) => ({
      url: `${siteUrl}/decks/${deck.slug}`,
      lastModified: parseSitemapDate(deck.lastUpdated),
      changeFrequency: "monthly" as const,
      priority: deckSitemapPriority(deck.slug, deck.category),
    }));

  const mockPages = getGoogleSitemapMockSlugs().map((slug) => {
    const config = getMockExamConfig(slug);
    return {
      url: `${siteUrl}/mock-exams/${slug}`,
      lastModified: parseSitemapDate(config?.lastUpdated ?? GOOGLE_SITEMAP_HUB_LASTMOD),
      changeFrequency: "weekly" as const,
      priority: layerBMocks.has(slug) ? 0.99 : mockExamSitemapPriority(slug),
    };
  });

  const verticalPages = getGoogleSitemapVerticalPaths().map((path) => ({
    url: `${siteUrl}${path}`,
    lastModified: hubLastModified,
    changeFrequency: "weekly" as const,
    priority: 0.86,
  }));

  return dedupeByUrl([
    ...hubs,
    ...supportPages,
    ...intentPages,
    ...blogPosts,
    ...verticalPages,
    ...mockPages,
    ...deckPages,
  ]);
}
