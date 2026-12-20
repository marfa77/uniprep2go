import { describe, expect, it, vi } from "vitest";
import { renderToStaticMarkup } from "react-dom/server";
import { MockExamClient } from "@/components/mock-exams/mock-exam-client";
import { MockSampleQuestionsSection } from "@/components/mock-exams/mock-sample-questions";
import { OfficialSourceTrustStrip } from "@/components/official-source-trust";
import { SiteFooter } from "@/components/site-footer";
import {
  MockExamBreadcrumb,
  MockOfficialResourcesPanel,
  MockRelatedExamsSection,
} from "@/components/mock-exams/mock-page-enrichment";
import { DeckExamFactsSection } from "@/components/decks/deck-exam-facts-section";
import { PracticeOptionsComparedSection } from "@/components/mock-exams/practice-options-compared";
import { CookieConsentBanner } from "@/components/cookie-consent-banner";
import { DeckExamVersionBlock } from "@/components/decks/deck-exam-version-block";
import {
  MockCitizenshipGuideFailTraps,
  MockCitizenshipGuideFormatTable,
  MockCitizenshipGuideLanguageNote,
} from "@/components/mock-exams/mock-citizenship-guide";
import { buildMockExamVersionModel } from "@/lib/deck-exam-version";
import {
  getCivicDeckExamVersionChrome,
  localizeCivicMockExamVersionModel,
} from "@/lib/mock-exams/civic-deck-exam-version-locale";
import { getCitizenshipGuideContent } from "@/lib/mock-exams/citizenship-guide-content";
import { getCivicGuideChrome } from "@/lib/mock-exams/civic-mock-guide-chrome";
import { getMockExamConfig } from "@/lib/mock-exams/configs";
import { getMockAccessState } from "@/lib/mock-exams/access";
import { getQuestionBank } from "@/lib/mock-exams/question-bank";
import { pickMockSampleQuestions } from "@/components/mock-exams/mock-sample-questions";
import { buildCivicMockOfficialTrustStrip } from "@/lib/mock-exams/civic-mock-trust-strip";
import { getCivicPageEnrichmentCopy } from "@/lib/mock-exams/civic-mock-page-enrichment-copy";
import { getLocalizedCitizenshipExplainer } from "@/lib/mock-exams/citizenship-explainer-locale-data";
import { resolveCivicOfficialResources } from "@/lib/mock-exams/civic-official-resources-locale";
import { getExamFactsProfileForDeck } from "@/lib/exam-facts";
import {
  getCivicExamFactsChrome,
  localizeCivicExamFactsProfile,
} from "@/lib/mock-exams/civic-exam-facts-locale";
import {
  getPracticeOptionsCompared,
  getPracticeOptionsComparedChrome,
} from "@/lib/mock-exams/practice-options-compared";
import { getMockSeoProfile } from "@/lib/mock-exams/seo";
import {
  CIVIC_MOCK_RUNNER_UI_LOCALE_BY_SLUG,
  civicMockPageUiLocale,
} from "@/lib/mock-exams/civic-mock-ui-slugs";
import { civicLocalizedAboutExamName } from "@/lib/mock-exams/civic-localized-about-exam-name";
import { getCivicAboutBlockLabels } from "@/lib/mock-exams/civic-mock-about-block-labels";
import { buildCivicAboutSeoOverrides } from "@/lib/mock-exams/civic-mock-about-copy-overrides";
import {
  MockExamAboutVisibleSection,
  MockExamHowToPrepareSection,
  MockExamWhatIsSection,
  MockExamWhoForSection,
} from "@/components/mock-exams/mock-seo-sections";
import { deepScrubBuyerPayload } from "@/lib/public-buyer-wire";
import { getMockResultCopy } from "@/lib/mock-exams/mock-result-copy";
import { resolveMockExamCheckoutLinks } from "@/lib/payments-client-checkout";
import { RelatedExamGuidesSection } from "@/components/blog/related-exam-guides";
import { SiteHeader } from "@/components/site-header";
import { MobileSiteNav } from "@/components/mobile-site-nav";
import { ExamPassWhatsInside } from "@/components/exam-pass/exam-pass-whats-inside";
import { getCivicMockHeroLead } from "@/lib/mock-exams/civic-mock-hero-leads";
import { getCivicChromeCopy } from "@/lib/mock-exams/civic-mock-chrome-copy";
import { NICHE_DISCLAIMER } from "@/lib/mock-exams/niche-readiness";
import { FLANDERS_MO_DECK_SLUG } from "@/lib/flanders-mo-purchase-path";
import {
  civicLandingDisplayHeadline,
  civicLandingEyebrow,
} from "@/lib/mock-exams/civic-mock-landing-surface";
import { getCivicSiteNavCopy } from "@/lib/mock-exams/civic-mock-site-nav-copy";
import { buildMockSeoPageCopy } from "@/lib/mock-exams/seo";
import { getCivicChromeAria } from "@/lib/mock-exams/civic-mock-chrome-aria";

const { mockUsePathname } = vi.hoisted(() => ({
  mockUsePathname: vi.fn(() => "/mock-exams/ccse-espana-readiness-check"),
}));
vi.mock("next/navigation", () => ({
  usePathname: () => mockUsePathname(),
  useRouter: () => ({
    push: () => undefined,
    prefetch: () => undefined,
    replace: () => undefined,
  }),
}));

vi.mock("@/lib/use-analytics-consent-state", () => ({
  useAnalyticsConsentState: () => ({ bannerOpen: true }),
}));

vi.mock("next/headers", () => ({
  cookies: () =>
    Promise.resolve({
      get: () => undefined,
    }),
}));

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
  "downloadable Anki deck",
  "When this exam includes an Anki deck",
  "Each live UniPrep2Go exam SKU",
  "practice test gratuit",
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
  " · 60 full",
  "60 full",
  "Citizenship —",
  "Belgium Wallonie Citoyenneté",
  "Czech Citizenship",
  "Poland Citizenship",
  "Administered by:",
  "Official format:",
  "Official resources:",
  "Who this exam is for",
  "How to prepare",
  "Built for:",
  "Topics on this practice test:",
  "timed multiple-choice questions",
  "minute pacing target",
  "with topic breakdown",
  "Review the official",
  "Prep2Go languages",
  "Gaivota comics",
  "senior job digests",
  "des decks Anki",
  "-prøven-prøven",
  "prøven-prøven",
  "Topic weights and timing",
  "Verify fees and scheduling",
  "Passing score",
  "Knowledge domains and weights",
  "High-yield facts",
  "Independent study aid",
  "Official weight",
  "practice options compared",
  "Reject analytics",
  "Ministry of the Interior",
  "Federal Office",
  "State Secretariat",
  "Citizenship resources",
  "Exam version",
  "Last reviewed",
  "What this covers",
  "Does not replace",
  "what this product is",
  "topics on the live form",
  "MO course / test themes",
  "Civics pool theme",
  "exam items / 6h",
  "naturalization / Einbürgerung",
  "Swiss migration",
  "Acquiring Luxembourgish",
  "PDF index",
  "14 Mar ",
  "people have started",
  "What people miss",
  "vs this diagnostic",
  "Common mistakes before",
  "60-question timed diagnostic",
  "updates periodically",
  "temporarily unavailable",
  "Search exams",
  "Skip to content",
  "Practice questions are in Dutch",
  "What's inside",
  "PDF-index",
  "linkatulla",
  "OCZEKUJ",
  "3600 minuten",
  "verify current bulletin",
  "Study all 300",
  "On-site question flips",
  "download included",
  "Optional Telegram",
  "60 questions / 60 minutes",
  "tema scoring",
  "Notation",
  "testem wiedzy",
  "harjoitustesti-harjoitustesti",
  "kuin mock",
  "uma teste",
  "øving statsborgerprøven",
  'aria-label="Breadcrumb"',
  'aria-label="Open menu"',
  'aria-label="UniPrep2Go home"',
  'aria-label="Start practice"',
  'aria-label="Practice again"',
  'aria-label="Legal, contact, and machine-readable links"',
  'aria-label="Sister PixID products"',
  'aria-label="Official certification resources"',
  'aria-label="Breadcrumb"',
  "en gratis øvingsprøven",
  "en øvingsprøven",
  "övning medborgarskapsprov",
  "et erstat ",
  "provprov",
  "eine kostenlose Übungstest",
  "diese Übungstest",
  "C'è una test",
  "questa test",
  "la test naturalizzazione",
  "u Česká republika",
  "dla polskie obywatelstwo",
  "tematy civic",
  "Temat civic (",
  "test civic",
  "nie ten test civic",
  "para a civica da nacionalidade",
  "Oofficiell",
  "Live ·",
  "36 tellende",
  "polskiego obywatelstwa pod adresem",
  "u Rząd RP",
  "Prodotti sorelle PixID",
  "auprès de Fédération Wallonie-Bruxelles",
  "auprès de Confédération suisse",
  "auprès de Ministère",
  "con Instituto Cervantes",
  "con Confederazione svizzera",
  "Om detta gratis övning",
] as const;

async function renderFullCivicLandingHtml(slug: string): Promise<string> {
  mockUsePathname.mockReturnValue(`/mock-exams/${slug}`);
  const config = getMockExamConfig(slug);
  if (!config) throw new Error(`missing ${slug}`);
  const locale = civicMockPageUiLocale(slug)!;
  const enrichment = getCivicPageEnrichmentCopy(locale);
  const explainer = getLocalizedCitizenshipExplainer(slug, locale);
  const official = resolveCivicOfficialResources(config, locale);
  const examFactsProfile = getExamFactsProfileForDeck(config.linkedDeckSlug);
  const civicExamFactsProfile =
    examFactsProfile &&
    localizeCivicExamFactsProfile(slug, locale, examFactsProfile, config);
  const practiceOptionsCompared = getPracticeOptionsCompared(slug, locale);
  const practiceOptionsChrome = getPracticeOptionsComparedChrome(locale);
  const explainerDisclaimer = explainer?.disclaimer;
  const localizedDisclaimer =
    explainerDisclaimer ?? getMockResultCopy(locale).resultsFooterDisclaimer;
  const clientConfig = deepScrubBuyerPayload({
    ...config,
    disclaimer:
      slug === "naturalisation-francaise-readiness-check"
        ? NICHE_DISCLAIMER
        : localizedDisclaimer,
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
  const aboutLabels = getCivicAboutBlockLabels(locale)!;
  const aboutSeoOverrides = buildCivicAboutSeoOverrides(
    slug,
    locale,
    config,
    explainer,
    aboutLabels,
  );
  const examVersionBase = buildMockExamVersionModel(config, examFactsProfile);
  const examVersionModel =
    examVersionBase && locale !== "en"
      ? localizeCivicMockExamVersionModel(slug, locale, examVersionBase, config, {
          sourceLabel:
            official.sources.find((s) => s.url === examVersionBase.sourceUrl)?.label ??
            official.sources[0]?.label,
          profile: civicExamFactsProfile ?? examFactsProfile,
        })
      : examVersionBase;
  const deckExamVersionChrome =
    locale !== "en" ? getCivicDeckExamVersionChrome(locale) : undefined;
  const citizenshipGuide = getCitizenshipGuideContent(slug, locale);
  const guideChrome = getCivicGuideChrome(locale);
  const answerBlock = enrichment.landingAnswerBlock(
    practiceLabel,
    25,
    45,
    enrichment.examPassAnswerBlockTail(
      config.questionCount,
      config.durationMinutes,
      config.slug,
    ),
  );
  const navCopy = getCivicSiteNavCopy(locale);
  const seoCopy = buildMockSeoPageCopy(config);
  const heroLead =
    getCivicMockHeroLead(slug) ||
    aboutSeoOverrides.mockAboutIntro?.trim() ||
    seoCopy.whatIsExam;
  const headline = civicLandingDisplayHeadline(slug, seoCopy.headline);
  const chromeCopy = getCivicChromeCopy(locale);
  const headerHtml = renderToStaticMarkup(
    await SiteHeader({
      chromeLocale: locale,
      cta: { href: `/mock-exams/${slug}`, label: navCopy.practiceTests },
    }),
  );
  const mobileNavHtml = renderToStaticMarkup(
    <MobileSiteNav
      authHref="/login"
      authLabel={navCopy.signIn}
      chromeLocale={locale}
      defaultOpen
      menuLabel={chromeCopy.menu}
    />,
  );
  const bodyHtml = renderToStaticMarkup(
    <div>
      <a href="#main-content">{navCopy.skipToContent}</a>
      <MockExamBreadcrumb
        chromeLocale={locale}
        config={clientConfig}
        enrichment={enrichment}
      />
      <p>{civicLandingEyebrow(slug, config.examBody)}</p>
      <h1>{headline}</h1>
      <p>{heroLead}</p>
      <p>{navCopy.practiceTestUnavailable}</p>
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
      <MockExamWhatIsSection
        aboutLabels={aboutLabels}
        config={clientConfig}
        seoOverrides={aboutSeoOverrides}
      />
      <MockExamWhoForSection
        aboutLabels={aboutLabels}
        config={clientConfig}
        seoOverrides={aboutSeoOverrides}
      />
      <MockExamHowToPrepareSection
        aboutLabels={aboutLabels}
        config={clientConfig}
        seoOverrides={aboutSeoOverrides}
      />
      <MockExamAboutVisibleSection
        aboutLabels={aboutLabels}
        chromeLocale={locale}
        config={clientConfig}
        seoOverrides={aboutSeoOverrides}
      />
      <MockOfficialResourcesPanel
        chromeLocale={locale}
        config={clientConfig}
        enrichment={enrichment}
        resources={official}
      />
      {civicExamFactsProfile ? (
        <DeckExamFactsSection
          compact
          fieldChrome={getCivicExamFactsChrome(locale)}
          profile={civicExamFactsProfile}
        />
      ) : null}
      {practiceOptionsCompared ? (
        <PracticeOptionsComparedSection
          chrome={practiceOptionsChrome}
          table={practiceOptionsCompared}
        />
      ) : null}
      {slug === "belgium-flanders-mo-readiness-check" ? (
        <ExamPassWhatsInside
          cardCount={300}
          deckSlug={FLANDERS_MO_DECK_SLUG}
          includesAnkiDeck
          locale="nl"
          telegram
        />
      ) : null}
      {citizenshipGuide ? (
        <>
          <MockCitizenshipGuideFormatTable
            guide={citizenshipGuide}
            guideChrome={guideChrome}
          />
          <MockCitizenshipGuideLanguageNote guide={citizenshipGuide} />
          <MockCitizenshipGuideFailTraps guide={citizenshipGuide} />
        </>
      ) : null}
      {examVersionModel ? (
        <DeckExamVersionBlock chrome={deckExamVersionChrome} model={examVersionModel} />
      ) : null}
      <MockRelatedExamsSection config={clientConfig} enrichment={enrichment} />
      <SiteFooter chromeLocale={locale} />
      <CookieConsentBanner />
    </div>,
  );

  return `${headerHtml}${mobileNavHtml}${bodyHtml}`;
}

describe("naturalisation-francaise runner footer disclaimer", () => {
  it("uses localized footer even when config carries English niche disclaimer", async () => {
    const slug = "naturalisation-francaise-readiness-check";
    const html = await renderFullCivicLandingHtml(slug);
    const fr = getMockResultCopy("fr").resultsFooterDisclaimer;
    expect(html).toContain(fr);
    expect(html).not.toContain("This is an independent readiness diagnostic");
  });
});

describe("civic landing full-page chrome (15+ non-English slugs)", () => {
  it.each(NON_ENGLISH_CIVIC_SLUGS)(
    "%s has no reviewed English leak strings",
    async (slug) => {
      const html = await renderFullCivicLandingHtml(slug);
      for (const needle of ENGLISH_LEAKS) {
        expect(html, `leak "${needle}" on ${slug}`).not.toContain(needle);
      }
    },
  );

  it("leben hero lead uses 60 minutes and 55% mock targets", async () => {
    const html = await renderFullCivicLandingHtml("leben-in-deutschland-readiness-check");
    const lead = getCivicMockHeroLead("leben-in-deutschland-readiness-check");
    expect(lead).toContain("60 Minuten");
    expect(lead).toContain("55 %");
    expect(lead).not.toContain("45 Minuten");
    expect(html).toContain("60 Minuten");
    expect(html).toContain("55 %");
  });

  it("norway hero lead omits wrong tellende wording", async () => {
    const lead = getCivicMockHeroLead("norway-statsborgerproven-readiness-check");
    expect(lead).toBeDefined();
    expect(lead).not.toContain("36 tellende");
    expect(lead).toMatch(/32 tellende/);
  });

  it.each(NON_ENGLISH_CIVIC_SLUGS)(
    "%s exposes localized chrome aria-labels (not English defaults)",
    async (slug) => {
      const locale = civicMockPageUiLocale(slug)!;
      const aria = getCivicChromeAria(locale);
      const html = await renderFullCivicLandingHtml(slug);
      expect(html).toContain(`aria-label="${aria.navProduct}"`);
      expect(html).toContain(`aria-label="${aria.navLegalLinks}"`);
      expect(html).toContain(`aria-label="${aria.navSisterProducts}"`);
      expect(html).toContain(`aria-label="${aria.officialResourcesAside}"`);
      expect(html).not.toContain('aria-label="Legal, contact, and machine-readable links"');
      expect(html).not.toContain('aria-label="Official certification resources"');
    },
  );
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

  it("us citizenship related guides keep Guides for this exam heading", () => {
    const html = renderToStaticMarkup(
      <RelatedExamGuidesSection
        heading="Guides for this exam"
        mockSlug="us-citizenship-readiness-check"
      />,
    );
    if (html.length > 0) {
      expect(html).toContain("Guides for this exam");
      expect(html).not.toContain("Exam prep guides");
    }
  });

  it("cfa-level-1 related section has no civic cross-locale headline", () => {
    const config = getMockExamConfig("cfa-level-1-readiness-check")!;
    const html = renderToStaticMarkup(
      <MockRelatedExamsSection config={deepScrubBuyerPayload(config)} />,
    );
    expect(html).not.toContain("Leben in Deutschland");
  });
});