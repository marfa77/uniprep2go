import { renderToStaticMarkup } from "react-dom/server";
import { describe, expect, it, vi } from "vitest";
import { ExamPassWhatsInside } from "@/components/exam-pass/exam-pass-whats-inside";
import { MockHeroAccessCta } from "@/components/mock-exams/mock-hero-access-cta";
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
  getCivicHeroAccessCopy,
  getCivicLandingSurface,
  usesGenericCivicLandingSurface,
} from "@/lib/mock-exams/civic-mock-landing-surface";
import { resolveDeckCardCount } from "@/lib/deck-card-count";
import { getCivicChromeCopy } from "@/lib/mock-exams/civic-mock-chrome-copy";
import { examPassCheckoutLabelForLocale } from "@/lib/mock-exams/mock-result-copy";
import { resolveMockTopicDisplayLabel } from "@/lib/mock-exams/civic-mock-display-labels";
import { getCivicPageEnrichmentCopy } from "@/lib/mock-exams/civic-mock-page-enrichment-copy";
import { civicMockPageUiLocale } from "@/lib/mock-exams/civic-mock-ui-slugs";
import {
  MockExamBreadcrumb,
  MockExamSnapshot,
} from "@/components/mock-exams/mock-page-enrichment";
import { getQuestionReviewGateCopy } from "@/lib/mock-exams/question-review-gate";
import { EXAM_PASS_PRICE_USD } from "@/lib/mock-exams/exam-pass-buyer";
import { deepScrubBuyerPayload } from "@/lib/public-buyer-wire";
import { resolveMockExamCheckoutLinks } from "@/lib/payments-client-checkout";

vi.mock("@/lib/mock-exams/client-access", () => ({
  fetchClientProductAccess: async () => ({
    loaded: true,
    paywallEnabled: true,
    mockPassRemaining: 0,
    mockPassGranted: 0,
    mockPassHasSession: false,
    bankPassUnlocked: false,
    examPassUnlocked: false,
    skuFullyOwned: false,
    showExamPassCheckout: true,
    partialLegacyNote: null,
  }),
  notifyProductAccessRefresh: () => undefined,
  PRODUCT_ACCESS_REFRESH_EVENT: "product-access-refresh",
  mockPassIsActive: () => false,
}));

const ENGLISH_LANDING_CHROME = [
  "Free mocks",
  "Citizenship & naturalization",
  "Have a key?",
  "What this session is",
  "Guides for this exam",
] as const;

const ENGLISH_HERO_CHROME = [
  "What's inside",
  "Start free",
  "Loading your session",
  "Government & constitution",
  "14-day refund if unused",
  "Free CCSE (España) Readiness Check",
  "timed practice test ·",
  "Topic breakdown ▾",
  "Flip the question bank",
  "Get Exam Pass",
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
  const civicHero = locale ? getCivicHeroAccessCopy(locale, config) : null;
  const chrome = locale ? getCivicChromeCopy(locale) : null;

  const heroCtaHtml = renderToStaticMarkup(
    <MockHeroAccessCta
      {...resolveMockExamCheckoutLinks(slug)}
      config={deepScrubBuyerPayload(config)}
      deckPriceLabel=""
      examPassHasDeck
      hasQuestionBank
      linkedCheckout={null}
      linkedDeck={undefined}
      paywallEnabled
    />,
  );

  const topicSample =
    slug === "ccse-espana-readiness-check"
      ? resolveMockTopicDisplayLabel(slug, "constitution", "Government & constitution")
      : slug === "belgium-flanders-mo-readiness-check"
        ? resolveMockTopicDisplayLabel(
            slug,
            "institutions-orientation",
            "Institutions & orientation",
          )
        : null;

  const pageHtml = renderToStaticMarkup(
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
      {civicHero ? (
        <p data-testid="hero-cta">{civicHero.startFreeDiagnostic(25)}</p>
      ) : null}
      {chrome ? <p data-testid="flip-link">{chrome.flipQuestionBank}</p> : null}
      {locale ? (
        <p data-testid="checkout-cta">{examPassCheckoutLabelForLocale(locale)}</p>
      ) : null}
      {topicSample ? <p data-testid="topic-sample">{topicSample}</p> : null}
      {topicSample ? <p data-testid="review-sample">Q1 · {topicSample}</p> : null}
    </div>,
  );

  return `${pageHtml}${heroCtaHtml}`;
}

describe("civic mock landing hero SSR", () => {
  it("uses Spanish explicaciones plural in gate copy", () => {
    const line = getQuestionReviewGateCopy("es").lockedCount(3);
    expect(line).toContain("explicaciones");
    expect(line).not.toMatch(/explicaciónes/i);
  });

  it.each(CIVIC_MOCK_RUNNER_UI_SLUGS)("renders without English hero chrome for %s", (slug) => {
    const html = renderCivicLandingHeroHtml(slug);
    const locale = civicMockRunnerUiLocale(slug);
    expect(locale).toBeTruthy();
    expect(locale).not.toBe("en");

    for (const needle of ENGLISH_HERO_CHROME) {
      expect(html, `found English chrome "${needle}" on ${slug}`).not.toContain(needle);
    }

    const pageLocale = civicMockPageUiLocale(slug);
    if (pageLocale) {
      const enrichment = getCivicPageEnrichmentCopy(pageLocale);
      const scrubbed = deepScrubBuyerPayload(getMockExamConfig(slug)!);
      const landingHtml = renderToStaticMarkup(
        <div>
          <MockExamBreadcrumb config={scrubbed} />
          <MockExamSnapshot config={scrubbed} enrichment={enrichment} />
        </div>,
      );
      for (const needle of ENGLISH_LANDING_CHROME) {
        expect(landingHtml, `landing English "${needle}" on ${slug}`).not.toContain(needle);
      }
    }

    expect(examPassCheckoutLabelForLocale(locale!, slug)).toMatch(/25/);
    if (slug === "belgium-flanders-mo-readiness-check") {
      expect(examPassCheckoutLabelForLocale(locale!, slug)).toContain("$25");
      expect(examPassCheckoutLabelForLocale(locale!, slug)).not.toContain("€");
    }
    if (slug === "naturalisation-francaise-readiness-check") {
      expect(examPassCheckoutLabelForLocale("fr", slug)).toContain("$25");
      expect(examPassCheckoutLabelForLocale("fr", slug)).not.toContain("€");
    }

    const headingMatches = html.match(/Qué incluye|Inhalt|Cosa include|Obsah/gi) ?? [];
    if (usesGenericCivicLandingSurface(slug) || slug === "naturalisation-francaise-readiness-check") {
      expect(headingMatches.length).toBeLessThanOrEqual(1);
    }

    if (usesGenericCivicLandingSurface(slug)) {
      expect(getCivicLandingSurface(slug)?.headline.length).toBeGreaterThan(10);
    }

    if (slug === "ccse-espana-readiness-check") {
      expect(html).toContain("Gobierno y constitución");
      expect(html).toContain("Obtener Exam Pass");
      expect(html).toContain("Ver el banco de preguntas");
    }

    if (slug === "belgium-flanders-mo-readiness-check") {
      expect(html).toMatch(/Instellingen/i);
    }
  });
});