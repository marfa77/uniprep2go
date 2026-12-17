import { describe, expect, it, vi } from "vitest";
import { renderToStaticMarkup } from "react-dom/server";
import { MockHeroAccessCta } from "@/components/mock-exams/mock-hero-access-cta";
import { getMockExamConfig } from "@/lib/mock-exams/configs";
import { CIVIC_MOCK_RUNNER_UI_LOCALE_BY_SLUG, civicMockPageUiLocale } from "@/lib/mock-exams/civic-mock-ui-slugs";
import { resolveMockExamCheckoutLinks } from "@/lib/payments-client-checkout";
import { deepScrubBuyerPayload } from "@/lib/public-buyer-wire";
import { getExamFactsProfileForDeck } from "@/lib/exam-facts";
import { localizeCivicExamFactsProfile } from "@/lib/mock-exams/civic-exam-facts-locale";
import { buildResultUpsell, officialPassLineFromFacts } from "@/lib/mock-exams/result-upsell";
import { getMockResultCopy } from "@/lib/mock-exams/mock-result-copy";
import { getQuestionBank } from "@/lib/mock-exams/question-bank";
import { getCivicAboutBlockLabels } from "@/lib/mock-exams/civic-mock-about-block-labels";
import { getCivicLocaleAboutSeo } from "@/lib/mock-exams/civic-locale-about-seo";
import {
  civicFrenchAupresPhrase,
  civicVerifyContactCertifier,
  getCivicChromeAria,
} from "@/lib/mock-exams/civic-mock-chrome-aria";
import type { MockTopicResult } from "@/lib/mock-exams/types";

const { mockFetchClientProductAccess } = vi.hoisted(() => ({
  mockFetchClientProductAccess: vi.fn(async () => ({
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
  })),
}));

vi.mock("@/lib/mock-exams/client-access", async (importOriginal) => {
  const actual = await importOriginal<typeof import("@/lib/mock-exams/client-access")>();
  return {
    ...actual,
    fetchClientProductAccess: mockFetchClientProductAccess,
  };
});

const ENGLISH_HERO_ARIA = "Mock access and question bank";

/** English fragments that must not appear in localized official pass / results copy. */
const ENGLISH_RESULTS_LEAK = [
  /\b\d+ of \d+ correct\b/i,
  /typical published threshold/i,
  /verify current BAMF/i,
  /\bcorrect \(/i,
] as const;

function minimalTopicResults(): MockTopicResult[] {
  return [
    {
      topicId: "t1",
      label: "Thema A",
      weightPercent: 50,
      targetPercent: 70,
      correct: 2,
      total: 5,
      scorePercent: 40,
      status: "needs_work",
      missedQuestionIds: ["q1", "q2", "q3"],
    },
  ];
}

describe("civic localized surfaces — no English leaks", () => {
  it("uses des Centres agréés in French auprès phrases", () => {
    const phrase = civicFrenchAupresPhrase(
      "Centres agréés (CCI Paris Île-de-France, France Éducation international)",
    );
    expect(phrase.startsWith("des Centres agréés")).toBe(true);
  });

  it.each(Object.entries(CIVIC_MOCK_RUNNER_UI_LOCALE_BY_SLUG))(
    "%s hero start panel omits English section aria",
    (slug, locale) => {
      const config = getMockExamConfig(slug);
      expect(config).toBeTruthy();
      const html = renderToStaticMarkup(
        <MockHeroAccessCta
          {...resolveMockExamCheckoutLinks(slug)}
          config={deepScrubBuyerPayload(config!)}
          deckPriceLabel=""
          examPassHasDeck
          hasQuestionBank
          linkedCheckout={null}
          linkedDeck={undefined}
          paywallEnabled
        />,
      );
      expect(html).not.toContain(ENGLISH_HERO_ARIA);
      const expectedAria = getCivicChromeAria(locale).mockAccessSection;
      expect(html).toContain(`aria-label="${expectedAria}"`);
    },
  );

  it.each(Object.entries(CIVIC_MOCK_RUNNER_UI_LOCALE_BY_SLUG))(
    "%s results official pass line uses localized facts when bank is live",
    (slug, locale) => {
      const config = getMockExamConfig(slug);
      expect(config).toBeTruthy();
      const questions = getQuestionBank(slug);
      expect(questions.length, `${slug} git question bank`).toBeGreaterThan(0);

      const pageLocale = civicMockPageUiLocale(slug);
      expect(pageLocale).toBe(locale);

      const baseProfile = getExamFactsProfileForDeck(config!.linkedDeckSlug);
      const localizedProfile =
        baseProfile && pageLocale
          ? localizeCivicExamFactsProfile(slug, pageLocale, baseProfile, config!)
          : baseProfile;

      const officialPass = officialPassLineFromFacts(localizedProfile?.exam_facts);
      const copy = getMockResultCopy(pageLocale);
      const topicResults = minimalTopicResults();

      const upsell = buildResultUpsell({
        report: {
          verdict: "PASS",
          scorePercent: 72,
          passThresholdPercent: 70,
          totalCount: 25,
          topicResults,
          repairPlan: [],
        },
        isFreeDiagnostic: true,
        fullQuestionCount: config!.questionCount,
        examBody: "Test",
        locale: pageLocale,
        officialPass,
        passRemaining: 0,
        paywallEnabled: true,
      });

      const blob = [
        upsell.headline,
        upsell.reality,
        upsell.misses,
        upsell.close,
        upsell.sampleNote ?? "",
      ].join("\n");

      if (officialPass) {
        const officialLine = copy.officialPassLine(
          officialPass.examName,
          officialPass.passingScore,
          officialPass.questionCount,
        );
        expect(blob).toContain(officialPass.passingScore);
        for (const re of ENGLISH_RESULTS_LEAK) {
          expect(officialLine, `official pass line for ${slug}`).not.toMatch(re);
          expect(officialPass.passingScore, `passing_score for ${slug}`).not.toMatch(re);
        }
      }

      expect(blob).not.toContain(ENGLISH_HERO_ARIA);
    },
  );

  it("naturalisation française verify lead uses auprès des Centres agréés", () => {
    const slug = "naturalisation-francaise-readiness-check";
    const locale = civicMockPageUiLocale(slug);
    expect(locale).toBe("fr");
    const aboutSeo = getCivicLocaleAboutSeo(slug, locale!);
    expect(aboutSeo?.verifyCertifier).toBeTruthy();
    const verifyCertifier = civicVerifyContactCertifier(locale!, aboutSeo!.verifyCertifier!);
    const labels = getCivicAboutBlockLabels(locale!);
    const verifyLead = labels.howToPrepareVerifyLead(verifyCertifier);
    expect(verifyLead).toContain("auprès des Centres agréés");
    expect(verifyLead).not.toContain("auprès de Centres agréés");
  });
});