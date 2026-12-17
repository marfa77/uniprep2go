import { renderToStaticMarkup } from "react-dom/server";
import { describe, expect, it } from "vitest";
import { ExamPassWhatsInside } from "@/components/exam-pass/exam-pass-whats-inside";
import { getMockExamConfig } from "@/lib/mock-exams/configs";
import { buildMockSeoPageCopy } from "@/lib/mock-exams/seo";
import {
  CIVIC_MOCK_RUNNER_UI_SLUGS,
  civicMockRunnerUiLocale,
} from "@/lib/mock-exams/civic-mock-ui-slugs";
import {
  buildCivicHeroPassLine,
  civicHeroLine,
  civicLandingDisplayHeadline,
  civicLandingEyebrow,
  civicUnofficialNote,
  getCivicLandingSurface,
  usesGenericCivicLandingSurface,
} from "@/lib/mock-exams/civic-mock-landing-surface";
import { resolveDeckCardCount } from "@/lib/deck-card-count";

const ENGLISH_HERO_CHROME = [
  "What's inside",
  "Start free",
  "Loading your session",
  "Government & constitution",
  "14-day refund if unused",
  "Free CCSE (España) Readiness Check",
  "timed practice test ·",
  "Topic breakdown ▾",
] as const;

function mockEyebrowEnglish(slug: string): string {
  const config = getMockExamConfig(slug);
  if (!config) return "";
  const seo = buildMockSeoPageCopy(config);
  return `${seo.practiceTestLabel} · ${config.examBody}`;
}

function renderCivicLandingHeroHtml(slug: string): string {
  const config = getMockExamConfig(slug);
  if (!config) throw new Error(`missing config ${slug}`);
  const seoCopy = buildMockSeoPageCopy(config);
  const locale = civicMockRunnerUiLocale(slug);
  const displayHeadline = civicLandingDisplayHeadline(slug, seoCopy.headline);
  const displayEyebrow = civicLandingEyebrow(slug, mockEyebrowEnglish(slug));
  const cardCount =
    resolveDeckCardCount(config.linkedDeckSlug ?? "") ?? config.ankiDeckCardCount ?? 200;
  const passLine = buildCivicHeroPassLine(slug, config, cardCount);
  const heroLine = civicHeroLine(slug);
  const unofficial = civicUnofficialNote(slug);

  return renderToStaticMarkup(
    <div>
      <p data-testid="eyebrow">{displayEyebrow}</p>
      <h1>{displayHeadline}</h1>
      {heroLine ? <p data-testid="hero-line">{heroLine}</p> : null}
      {passLine ? <p data-testid="pass-line">{passLine}</p> : null}
      {locale && config.linkedDeckSlug ? (
        <ExamPassWhatsInside
          cardCount={cardCount}
          deckSlug={config.linkedDeckSlug}
          includesAnkiDeck
          locale={locale}
          questionCount={config.questionCount}
        />
      ) : null}
      {unofficial ? <p data-testid="unofficial">{unofficial}</p> : null}
    </div>,
  );
}

describe("civic mock landing hero SSR", () => {
  it.each(CIVIC_MOCK_RUNNER_UI_SLUGS)("renders without English hero chrome for %s", (slug) => {
    const html = renderCivicLandingHeroHtml(slug);
    const locale = civicMockRunnerUiLocale(slug);
    expect(locale).toBeTruthy();
    expect(locale).not.toBe("en");

    for (const needle of ENGLISH_HERO_CHROME) {
      expect(html, `found English chrome "${needle}" on ${slug}`).not.toContain(needle);
    }

    if (usesGenericCivicLandingSurface(slug)) {
      expect(getCivicLandingSurface(slug)?.headline.length).toBeGreaterThan(10);
    }
  });
});