import type { Metadata } from "next";
import { describe, expect, it } from "vitest";
import { metadata as aboutMetadata } from "@/app/about/page";
import { metadata as cfaCompareMetadata } from "@/app/cfa-level-1-anki-deck-vs-curriculum/page";
import { generateMetadata as financeHubMetadata } from "@/app/finance-anki-decks/page";
import { generateMetadata as mockHubMetadata } from "@/app/mock-exams/page";
import { generateMetadata as deckPageMetadata } from "@/app/decks/[slug]/page";
import { generateMetadata as mockPageMetadata } from "@/app/mock-exams/[slug]/page";
import { metadata as studyTelegramMetadata } from "@/app/study-in-telegram/page";
import { fitMetaDescription, leafPageTitle, SERP_TITLE_ABSOLUTE_MAX, SEO_META_DESCRIPTION_MAX } from "@/lib/seo";

function titleText(title: Metadata["title"]): string {
  if (typeof title === "string") return title;
  if (title && typeof title === "object" && "absolute" in title && typeof title.absolute === "string") {
    return title.absolute;
  }
  return "";
}

function descriptionText(description: Metadata["description"]): string {
  return typeof description === "string" ? description : "";
}

describe("P1 GSC audit pages — title and meta description limits", () => {
  const staticPages: { path: string; meta: Metadata }[] = [
    { path: "/study-in-telegram", meta: studyTelegramMetadata },
    { path: "/cfa-level-1-anki-deck-vs-curriculum", meta: cfaCompareMetadata },
    { path: "/about", meta: aboutMetadata },
  ];

  it("static routes stay within SERP limits", () => {
    for (const { path, meta } of staticPages) {
      const title = titleText(meta.title);
      const description = descriptionText(meta.description);
      expect(title.length, `${path} title`).toBeLessThanOrEqual(SERP_TITLE_ABSOLUTE_MAX);
      expect(description.length, `${path} description`).toBeLessThanOrEqual(SEO_META_DESCRIPTION_MAX);
    }
  });

  it("hub routes stay within SERP limits", async () => {
    const hubs = [
      { path: "/mock-exams", meta: await mockHubMetadata() },
      { path: "/finance-anki-decks", meta: await financeHubMetadata() },
    ];
    for (const { path, meta } of hubs) {
      const title = titleText(meta.title);
      const description = fitMetaDescription(descriptionText(meta.description));
      expect(title.length, `${path} title`).toBeLessThanOrEqual(SERP_TITLE_ABSOLUTE_MAX);
      expect(description.length, `${path} description`).toBeLessThanOrEqual(SEO_META_DESCRIPTION_MAX);
    }
  });

  it("priority mock and deck routes stay within SERP limits", async () => {
    const mockSlugs = [
      "cfa-level-1-readiness-check",
      "cfa-level-2-readiness-check",
      "frm-part-1-readiness-check",
      "gmat-focus-readiness-check",
      "nclex-rn-readiness-check",
      "series-63-readiness-check",
    ];
    const deckSlugs = [
      "servsafe-manager-complete-study-guide",
      "series-7-anki-deck",
      "pmp-anki-deck",
    ];

    for (const slug of mockSlugs) {
      const meta = await mockPageMetadata({ params: Promise.resolve({ slug }) });
      const title = titleText(meta.title);
      const description = fitMetaDescription(descriptionText(meta.description));
      expect(title.length, `/mock-exams/${slug} title`).toBeLessThanOrEqual(SERP_TITLE_ABSOLUTE_MAX);
      expect(description.length, `/mock-exams/${slug} description`).toBeLessThanOrEqual(
        SEO_META_DESCRIPTION_MAX,
      );
    }

    for (const slug of deckSlugs) {
      const meta = await deckPageMetadata({ params: Promise.resolve({ slug }) });
      const title = titleText(meta.title);
      const description = fitMetaDescription(descriptionText(meta.description));
      expect(title.length, `/decks/${slug} title`).toBeLessThanOrEqual(SERP_TITLE_ABSOLUTE_MAX);
      expect(description.length, `/decks/${slug} description`).toBeLessThanOrEqual(
        SEO_META_DESCRIPTION_MAX,
      );
    }
  });
});