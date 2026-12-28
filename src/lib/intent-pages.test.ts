import { GSC_NOINDEX_DECK_SLUGS } from "./gsc-hidden-skus";
import { describe, expect, it } from "vitest";
import sitemap from "../app/sitemap";
import robots from "../app/robots";
import { catalogPlannedDecks, storefrontAvailableDecks } from "./decks";
import { isLegacyStorefrontDeckSlug } from "./storefront-catalog";
import { isPrep2GoAppDeckSlug } from "./prep2go-app-decks";
import { intentPages } from "./intent-pages";
import { isRetiredLanguageDeckSlug } from "./retired-language-decks";
import { getAllMockExams } from "./mock-exams/configs";
import { isMockExamRunnable } from "./mock-exams/question-bank";
import { shouldIndexMockExam } from "./seo";
import { absoluteUrl, siteConfig } from "./site";

describe("intent pages visibility", () => {
  it("defines the initial high-intent visibility pages", () => {
    expect(intentPages.map((page) => page.slug)).toEqual([
      "best-frm-part-1-anki-deck",
      "frm-part-1-anki-compared",
      "language-exam-vs-citizenship-civics-anki",
      "which-citizenship-anki-deck",
      "sell-anki-deck",
      "cursor-rules-for-indie-hackers",
    ]);

    expect(
      intentPages.every((page) => (page.deckSlugs?.length ?? 0) > 0 || (page.externalOffers?.length ?? 0) > 0),
    ).toBe(true);
    expect(intentPages.every((page) => page.faqs.length >= 3)).toBe(true);
  });

  it("attaches ai:description metadata for intent answer pages", async () => {
    const { buildIntentPageMetadata } = await import("./intent-pages");
    const page = intentPages.find((item) => item.slug === "sell-anki-deck");
    expect(page).toBeDefined();
    const metadata = buildIntentPageMetadata(page!);
    expect(metadata.other?.["ai:description"]).toContain("70%");
    expect(metadata.other?.["ai:category"]).toContain("sell-anki-deck");
    expect(metadata.alternates?.types?.["text/plain"]).toBeUndefined();
  });

  it("defines sell-anki-deck partner terms in plain words", () => {
    const page = intentPages.find((item) => item.slug === "sell-anki-deck");
    expect(page).toBeDefined();
    expect(page?.indexInSitemap).toBe(true);
    expect(page?.directAnswer).toMatch(/70%/);
    expect(page?.directAnswer).toMatch(/Telegram/i);
    expect(page?.directAnswer).toMatch(/Email intake only/i);
    expect(page?.directAnswer).toMatch(/practice test/i);
    expect(page?.directAnswer).not.toMatch(/LLM|GEO|funnel/i);
    expect(page?.directAnswer).toMatch(/\$100/);
    expect(page?.faqs.some((faq) => /Stripe|checkout/i.test(faq.question))).toBe(true);
    expect(page?.faqs.some((faq) => /Who sets the price/i.test(faq.question))).toBe(true);
    expect(page?.faqs.length).toBeGreaterThanOrEqual(5);
    expect(page?.externalOffers?.some((offer) => offer.url.includes("partner-decks"))).toBe(true);
    expect(absoluteUrl(`/${page!.slug}`)).toBe(`${siteConfig.url}/sell-anki-deck`);
  });

  it("routes language-exam deck intent to Prep2Go without linking retired decks", () => {
    const page = intentPages.find((item) => item.slug === "language-exam-vs-citizenship-civics-anki");

    expect(page).toBeDefined();
    expect(page?.directAnswer).toContain("Prep2Go");
    for (const intent of intentPages) {
      for (const deckSlug of intent.deckSlugs ?? []) {
        expect(isRetiredLanguageDeckSlug(deckSlug), `${intent.slug} → ${deckSlug}`).toBe(false);
      }
    }
  });

  it("keeps commercial intent + deck/mock magnets; drops llms catalogs from Google sitemap", () => {
    const urls = sitemap().map((entry) => entry.url);
    const rules = robots().rules;

    expect(urls).toContain(absoluteUrl("/sell-anki-deck"));
    expect(urls).toContain(absoluteUrl("/which-citizenship-anki-deck"));
    expect(urls).toContain(absoluteUrl("/language-exam-vs-citizenship-civics-anki"));
    expect(urls).toContain(absoluteUrl("/best-frm-part-1-anki-deck"));
    expect(urls).toContain(absoluteUrl("/frm-part-1-anki-compared"));
    expect(urls).not.toContain(absoluteUrl("/cursor-rules-for-indie-hackers"));

    expect(urls).toContain(absoluteUrl("/decks/frm-part-1-anki-deck"));
    expect(urls).toContain(absoluteUrl("/mock-exams/sie-full-mock"));
    expect(urls).toContain(absoluteUrl("/mock-exams/frm-part-1-readiness-check"));

    expect(urls).toContain(`${siteConfig.url}/`);
    expect(urls).toContain(absoluteUrl("/anki-starter-kit"));
    expect(urls).toContain(absoluteUrl("/decks/servsafe-manager-anki-deck"));
    expect(urls.every((url) => url.startsWith(siteConfig.url))).toBe(true);
    expect(urls.some((url) => url.includes("://www."))).toBe(false);
    expect(urls.every((url) => !url.endsWith(".md"))).toBe(true);
    expect(urls.every((url) => !url.includes("/api/"))).toBe(true);
    expect(urls).not.toContain(absoluteUrl("/llms.txt"));
    expect(urls).not.toContain(absoluteUrl("/llms-full.txt"));
    expect(robots().sitemap).toEqual([`${siteConfig.url}/sitemap.xml`]);
    expect(robots().sitemap).not.toContain(`${siteConfig.url}/llm-sitemap.xml`);
    expect(robots().host).toBe(siteConfig.url);
    expect(JSON.stringify(rules)).toContain("\"allow\":\"/\"");
  });

  it("lists every indexable deck page in the sitemap and omits planned decks", () => {
    const urls = sitemap().map((entry) => entry.url);

    for (const deck of storefrontAvailableDecks) {
      if (isPrep2GoAppDeckSlug(deck.slug)) continue;
      expect(urls.includes(absoluteUrl(`/decks/${deck.slug}`)), deck.slug).toBe(
        !GSC_NOINDEX_DECK_SLUGS.has(deck.slug),
      );
      expect(urls).not.toContain(absoluteUrl(`/${deck.slug}.md`));
    }
    for (const slug of [
      "cfa-level-1-pass-pack",
      "cfa-level-1-formula-reference-2026",
      "ptcb-study-guide-2026",
    ]) {
      expect(isLegacyStorefrontDeckSlug(slug)).toBe(true);
      expect(urls).not.toContain(absoluteUrl(`/decks/${slug}`));
    }
    for (const deck of catalogPlannedDecks) {
      expect(urls).not.toContain(absoluteUrl(`/decks/${deck.slug}`));
    }
  });

  it("lists indexable mock HTML pages in the Google sitemap with niche priority boost", () => {
    const entries = sitemap();
    const urls = entries.map((entry) => entry.url);
    const byUrl = new Map(entries.map((entry) => [entry.url, entry]));

    expect(urls).toContain(absoluteUrl("/mock-exams"));

    for (const mock of getAllMockExams()) {
      const mockUrl = absoluteUrl(`/mock-exams/${mock.slug}`);
      if (shouldIndexMockExam(mock.slug)) {
        expect(urls).toContain(mockUrl);
      } else {
        expect(urls).not.toContain(mockUrl);
      }
      expect(urls).not.toContain(absoluteUrl(`/api/mock-exams/${mock.slug}`));
      expect(urls).not.toContain(absoluteUrl(`/mock-exams/${mock.slug}/markdown`));
    }

    expect(byUrl.get(absoluteUrl("/mock-exams/sie-full-mock"))?.priority).toBe(0.98);
    expect(byUrl.get(absoluteUrl("/mock-exams/series-7-readiness-check"))?.priority).toBe(0.98);
    expect(byUrl.get(absoluteUrl("/mock-exams/cfa-level-1-readiness-check"))?.priority).toBe(0.98);
    expect(byUrl.get(absoluteUrl("/mock-exams/epa-608-readiness-check"))?.priority).toBe(0.72);
    expect(urls).not.toContain(absoluteUrl("/mock-exams/az-real-estate-readiness-check"));
    expect(urls).toContain(absoluteUrl("/building-certification-anki-decks"));
    expect(urls).toContain(absoluteUrl("/mock-exams/v/finance"));
    const runnableLiveMocks = getAllMockExams().filter(
      (mock) =>
        mock.status === "live" &&
        mock.slug !== "naturalisation-francaise-readiness-check",
    );
    expect(runnableLiveMocks.every((mock) => isMockExamRunnable(mock.slug))).toBe(
      true,
    );
  });

  it("frm-part-1-anki-compared keeps live-checked competitor facts", () => {
    const page = intentPages.find((item) => item.slug === "frm-part-1-anki-compared");
    expect(page).toBeDefined();
    expect(page?.indexInSitemap).toBe(true);
    expect(page?.directAnswer).toContain("Exam Pass $25");
    expect(page?.directAnswer).toContain("40 cards");
    expect(page?.directAnswer).toContain("13 October 2026");
    expect(page?.directAnswer).toMatch(/\$519\.00/);
    expect(page?.directAnswer).toMatch(/\$949\.00/);
    expect(page?.directAnswer).toContain("Practice $349");
    expect(page?.directAnswer).not.toMatch(/\$8\.99/);
    expect(page?.comparisonTable?.rows.map((row) => row.name)).toEqual([
      "UniPrep2Go FRM Part 1 Anki",
      "AnkiWeb UniPrep LITE sample",
      "Examius FRM",
      "Bionic Turtle",
      "AnalystPrep FRM Part 1",
    ]);
    expect(page?.comparisonTable?.rows.some((row) => /8\.99/.test(row.cells.join(" ")))).toBe(false);
  });
});
