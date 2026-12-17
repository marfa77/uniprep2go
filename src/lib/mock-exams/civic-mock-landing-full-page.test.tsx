import { describe, expect, it, vi } from "vitest";
import { renderToStaticMarkup } from "react-dom/server";
import { MockExamClient } from "@/components/mock-exams/mock-exam-client";
import { MockSampleQuestionsSection } from "@/components/mock-exams/mock-sample-questions";
import { OfficialSourceTrustStrip } from "@/components/official-source-trust";
import { SiteFooter } from "@/components/site-footer";
import { MockRelatedExamsSection } from "@/components/mock-exams/mock-page-enrichment";
import { getMockExamConfig } from "@/lib/mock-exams/configs";
import { getMockAccessState } from "@/lib/mock-exams/access";
import { getQuestionBank } from "@/lib/mock-exams/question-bank";
import { pickMockSampleQuestions } from "@/components/mock-exams/mock-sample-questions";
import { buildCivicMockOfficialTrustStrip } from "@/lib/mock-exams/civic-mock-trust-strip";
import { getCivicPageEnrichmentCopy } from "@/lib/mock-exams/civic-mock-page-enrichment-copy";
import { getLocalizedCitizenshipExplainer } from "@/lib/mock-exams/citizenship-explainer-locale-data";
import { getMockOfficialResources } from "@/lib/mock-exams/official-resources";
import { getMockSeoProfile } from "@/lib/mock-exams/seo";
import {
  CIVIC_MOCK_RUNNER_UI_LOCALE_BY_SLUG,
  civicMockPageUiLocale,
} from "@/lib/mock-exams/civic-mock-ui-slugs";
import { civicLocalizedAboutExamName } from "@/lib/mock-exams/civic-localized-about-exam-name";
import { deepScrubBuyerPayload } from "@/lib/public-buyer-wire";
import { getMockResultCopy } from "@/lib/mock-exams/mock-result-copy";
import { resolveMockExamCheckoutLinks } from "@/lib/payments-client-checkout";

vi.mock("@/lib/mock-exams/client-access", () => ({
  fetchClientProductAccess: async () => ({
    loaded: true,
    paywallEnabled: true,
    mockPassHasSession: false,
    mockPassRemaining: 0,
    mockPassGranted: 0,
    examPassUnlocked: false,
    bankPassUnlocked: false,
  }),
  notifyProductAccessRefresh: () => undefined,
}));

const NON_ENGLISH_CIVIC_SLUGS = Object.keys(CIVIC_MOCK_RUNNER_UI_LOCALE_BY_SLUG).filter(
  (slug) => civicMockPageUiLocale(slug) !== "en",
);

const ENGLISH_LEAKS = [
  "Unofficial practice",
  "This is an independent readiness diagnostic",
  "These sample items mirror",
  "25 free · 60 full",
  "Related exams in this path",
  "About the ",
  "Sample ",
  " practice questions",
  "Verify on the official site",
  "The full mock is",
  "U.S. Citizenship Readiness practice test",
  " Anki deck",
  "Practice tests",
  "About & methodology",
  "Privacy Policy",
  "Terms of Service",
  "Cookie Policy",
  "Press & citations",
  "Do not track / Cookie settings",
  "Site by",
  "Guides for this exam",
  "Exam prep guides",
  "Browse all exam prep",
  "Flanders inburgeringstraject",
  "Czech Life and Institutions",
  "Swiss ordinary naturalisation",
  "certificate via exam or course",
  "Finnish citizenship knowledge test",
] as const;

function renderFullCivicLandingHtml(slug: string): string {
  const config = getMockExamConfig(slug);
  if (!config) throw new Error(`missing ${slug}`);
  const locale = civicMockPageUiLocale(slug)!;
  const enrichment = getCivicPageEnrichmentCopy(locale);
  const explainer = getLocalizedCitizenshipExplainer(slug, locale);
  const official = getMockOfficialResources(config);
  const explainerDisclaimer = explainer?.disclaimer;
  const localizedDisclaimer =
    explainerDisclaimer ?? getMockResultCopy(locale).resultsFooterDisclaimer;
  const clientConfig = deepScrubBuyerPayload({
    ...config,
    disclaimer: localizedDisclaimer,
  });
  const bank = getQuestionBank(slug);
  const samples = pickMockSampleQuestions(bank, 3, slug);
  const accessState = getMockAccessState(slug);
  if (!accessState) throw new Error(`no access ${slug}`);
  const trustBody = buildCivicMockOfficialTrustStrip(clientConfig, locale, {
    officialFormat: getMockSeoProfile(clientConfig).officialFormat,
    certifier: official.certifier,
  });
  const practiceLabel = explainer?.practiceTestLabel ?? config.shortTitle;
  const aboutName =
    civicLocalizedAboutExamName(slug) ?? config.shortTitle;
  const answerBlock = enrichment.landingAnswerBlock(
    practiceLabel,
    25,
    45,
    enrichment.examPassAnswerBlockTail(config.questionCount, config.durationMinutes),
  );

  return renderToStaticMarkup(
    <div>
      <OfficialSourceTrustStrip
        compact
        compactBody={trustBody}
        certifier={official.certifier}
        verifyAtUrl={official.verifyAtUrl ?? "https://example.gov"}
        verifyLinkLabel={enrichment.verifyOfficialSiteLabel}
      />
      {explainer?.disclaimer ? <p>{explainer.disclaimer}</p> : null}
      <p>{answerBlock}</p>
      <MockExamClient
        {...resolveMockExamCheckoutLinks(slug)}
        accessState={deepScrubBuyerPayload(accessState)}
        config={clientConfig}
        hasQuestionBank
        linkedCheckout={null}
        paywallEnabled
        runnable
      />
      <MockSampleQuestionsSection
        config={clientConfig}
        heading={enrichment.sampleSectionHeading(practiceLabel)}
        lead={enrichment.sampleSectionLead(practiceLabel)}
        questions={samples}
        sampleCardLabel={enrichment.sampleCardLabel}
      />
      <p>{enrichment.aboutExamSummary(aboutName)}</p>
      <MockRelatedExamsSection config={clientConfig} enrichment={enrichment} />
      <SiteFooter chromeLocale={locale} />
    </div>,
  );
}

describe("civic landing full-page chrome (15+ non-English slugs)", () => {
  it.each(NON_ENGLISH_CIVIC_SLUGS)("%s has no reviewed English leak strings", (slug) => {
    const html = renderFullCivicLandingHtml(slug);
    for (const needle of ENGLISH_LEAKS) {
      expect(html, `leak "${needle}" on ${slug}`).not.toContain(needle);
    }
  });
});

describe("English mock landings unchanged related/footer labels", () => {
  it("australian citizenship related section keeps English catalog anchors", () => {
    const config = getMockExamConfig("australian-citizenship-readiness-check")!;
    const html = renderToStaticMarkup(
      <MockRelatedExamsSection config={deepScrubBuyerPayload(config)} />,
    );
    expect(html).not.toContain("kostenlose Übungsprüfung");
    expect(html).not.toContain("simulacro gratuito");
    expect(html).toMatch(/practice test|Readiness/i);
  });

  it("us citizenship footer stays English without chromeLocale", () => {
    const html = renderToStaticMarkup(<SiteFooter />);
    expect(html).toContain("Practice tests");
    expect(html).toContain("Decks");
    expect(html).toMatch(/About (&|&amp;) methodology/);
    expect(html).toContain("Do not track / Cookie settings");
    expect(html).toContain("Site by");
  });

  it("cfa-level-1 related section has no civic cross-locale headline", () => {
    const config = getMockExamConfig("cfa-level-1-readiness-check")!;
    const html = renderToStaticMarkup(
      <MockRelatedExamsSection config={deepScrubBuyerPayload(config)} />,
    );
    expect(html).not.toContain("Leben in Deutschland");
  });
});