import { hasWrittenMockPage } from "@/lib/mock-exams/written-page";
import Link from "next/link";
import { notFound } from "next/navigation";
import type { Metadata } from "next";
import { FunnelTracker } from "@/components/funnel-tracker";
import { OfficialSourceTrustStrip } from "@/components/official-source-trust";
import { CfaFormulaSheetLink } from "@/components/decks/cfa-formula-sheet-link";
import { DeckExamFactsSection } from "@/components/decks/deck-exam-facts-section";
import { DeckExamVersionBlock } from "@/components/decks/deck-exam-version-block";
import { MockExamClientLoader } from "@/components/mock-exams/mock-exam-client-loader";
import { mockRunnerUiLocale } from "@/lib/mock-exams/runner-ui-locale";
import type { LinkedDeckCheckout } from "@/components/mock-exams/mock-report-handoff";
import {
  MockExamBreadcrumb,
  MockExamSnapshot,
  MockOfficialResourcesPanel,
  MockRelatedExamsSection,
} from "@/components/mock-exams/mock-page-enrichment";
import { RelatedExamGuidesSection } from "@/components/blog/related-exam-guides";
import { MockHeadTermBlock } from "@/components/mock-exams/mock-head-term-block";
import { MockQuestionCountBlock } from "@/components/mock-exams/mock-question-count-block";
import {
  MockExamAboutVisibleSection,
  MockExamFeaturedFaqSection,
  MockExamFaqSection,
  MockExamHowToPrepareSection,
  MockExamTopicOutlineSection,
  MockExamWhatIsSection,
  MockExamWhoForSection,
} from "@/components/mock-exams/mock-seo-sections";
import { MockMissCohortPanel } from "@/components/mock-exams/mock-miss-cohort";
import { ReportLayoutPreview } from "@/components/mock-exams/report-layout-preview";
import { MockStartCountNote } from "@/components/mock-exams/mock-start-count";
import { MockHeroAccessCta } from "@/components/mock-exams/mock-hero-access-cta";
import { resolveMockExamCheckoutLinks } from "@/lib/payments-client-checkout";
import { deepScrubEurozoneExamPassPayload } from "@/lib/eurozone-exam-pass-page-copy";
import { deepScrubBuyerPayload, toPublicLinkedDeckRef } from "@/lib/public-buyer-wire";
import { getPublicMissCohort } from "@/lib/mock-exams/miss-cohort-store";
import {
  MockCitizenshipGuideCtaBar,
  MockCitizenshipGuideFailTraps,
  MockCitizenshipGuideFormatTable,
  MockCitizenshipGuideLanguageNote,
} from "@/components/mock-exams/mock-citizenship-guide";
import { ExamPassWhatsInside } from "@/components/exam-pass/exam-pass-whats-inside";
import { CollapsibleDetails } from "@/components/ui/collapsible-details";
import { SiteFooter } from "@/components/site-footer";
import { resolveExamSkuFromMockSlug } from "@/lib/exam-sku";
import {
  freeDiagnosticMinutes,
  resolveFreeQuestionCount,
} from "@/lib/mock-exams/free-diagnostic";
import { scrubExamPassBuyerSurface } from "@/lib/public-buy-surfaces";
import { civicLocalizedAboutExamName } from "@/lib/mock-exams/civic-localized-about-exam-name";
import { getCivicAboutBlockLabels } from "@/lib/mock-exams/civic-mock-about-block-labels";
import { buildCivicAboutSeoOverrides } from "@/lib/mock-exams/civic-mock-about-copy-overrides";
import { getLocalizedCitizenshipExplainer } from "@/lib/mock-exams/citizenship-explainer-locale-data";
import { SiteHeader } from "@/components/site-header";
import { DubaiReraSiteHeader } from "@/components/dubai-rera/dubai-rera-site-header";
import {
  initialSiteHeaderBadgeLabelsFromExamAccess,
  siteHeaderCtaForExamAccess,
} from "@/lib/dubai-rera/site-header-access";
import { headerDeckCtaLabel } from "@/lib/mock-exams/checkout-cta-labels";
import { getCatalogDeckBySlug } from "@/lib/decks";
import {
  formatCheckoutPrice,
  formatDeckPriceLabel,
  getDeckCheckoutCtaLabel,
  getPricedDeckBySlug,
} from "@/lib/checkout-pricing";
import { officialPassLineFromFacts } from "@/lib/mock-exams/result-upsell";
import { applyDiagnosticOffer } from "@/lib/mock-exams/diagnostic-offer";
import { passPackOfferForDeck } from "@/lib/mock-exams/pass-pack-for-deck";
import type { PassPackCheckout } from "@/components/mock-exams/mock-result-upsell";
import { freeAccessClause } from "@/lib/mock-exams/free-diagnostic";
import {
  buildMockAiCategory,
  buildMockAiDescription,
} from "@/lib/exam-llm-layer";
import { buildMockExamVersionModel } from "@/lib/deck-exam-version";
import {
  getCivicDeckExamVersionChrome,
  localizeCivicMockExamVersionModel,
} from "@/lib/mock-exams/civic-deck-exam-version-locale";
import { getExamFactsProfileForDeck } from "@/lib/exam-facts";
import { withAiMetadata } from "@/lib/llm-meta";
import { getMockAccessState } from "@/lib/mock-exams/access";
import { getAllMockExams, getMockExamConfig } from "@/lib/mock-exams/configs";
import {
  getNicheGooglePageLead,
} from "@/lib/mock-exams/hub-clusters";
import { buildMockExamPageJsonLd } from "@/lib/mock-exams/llm";
import { buildMockCompanionCheckouts } from "@/lib/mock-exams/mock-companion-decks";
import { getMockOfficialResources } from "@/lib/mock-exams/official-resources";
import { resolveCivicOfficialResources } from "@/lib/mock-exams/civic-official-resources-locale";
import {
  getCivicExamFactsChrome,
  localizeCivicExamFactsProfile,
} from "@/lib/mock-exams/civic-exam-facts-locale";
import { MockSampleQuestionsSection, SAMPLE_COUNT, pickMockSampleQuestions } from "@/components/mock-exams/mock-sample-questions";
import { getPinnedSampleQuestionIds } from "@/lib/mock-exams/sample-pins";
import { renderInlineMarkdown } from "@/lib/simple-markdown";
import { loadLiveQuestionBank } from "@/lib/mock-exams/question-bank-ops";
import { hasServeableMockBank } from "@/lib/mock-exams/serveable-mock-questions";
import { isMockPaywallEnabled } from "@/lib/mock-exams/mock-pass";
import {
  buildMockAnswerBlock,
  buildMockSeoDescription,
  buildMockSeoKeywords,
  buildMockSeoPageCopy,
  buildMockSeoTitle,
  getMockLocaleMeta,
  getMockSeoProfile,
} from "@/lib/mock-exams/seo";
import { buildMockOfficialSourceTrustStripForConfig } from "@/lib/mock-exams/mock-format-honesty";
import { getLinkedDeckCoverUrl } from "@/lib/mock-exams/linked-deck-cover";
import { getMockClusterImage } from "@/lib/mock-exams/cluster-images";
import { getVerticalDefinition } from "@/lib/mock-exams/taxonomy";
import { getCitizenshipGuideContent } from "@/lib/mock-exams/citizenship-guide-content";
import {
  getPracticeOptionsCompared,
  getPracticeOptionsComparedChrome,
} from "@/lib/mock-exams/practice-options-compared";
import { PracticeOptionsComparedSection } from "@/components/mock-exams/practice-options-compared";
import { CertificateLandingSection } from "@/components/certificates/certificate-landing-section";
import { MockExamEditorialSection } from "@/components/mock-exams/mock-exam-editorial-section";
import { getMockEditorialBundle } from "@/lib/mock-exams/editorial";
import { buildSocialMetadata } from "@/lib/social-metadata";
import { hreflangAlternates } from "@/lib/hreflang-alternates";
import { finalize, fitMetaDescription, leafPageTitle, mockExamRobots } from "@/lib/seo";
import { absoluteUrl } from "@/lib/site";
import { DubaiReraPremiumHeroBand } from "@/components/dubai-rera/dubai-rera-premium-hero";
import { DubaiReraPremiumPanel } from "@/components/dubai-rera/dubai-rera-premium-panel";
import { DubaiReraPremiumStyles } from "@/components/dubai-rera/dubai-rera-premium-styles";
import { dubaiPremium, isDubaiReraBrokerMockSlug } from "@/lib/dubai-rera-broker-premium";
import { FLANDERS_MO_MOCK_EYEBROW, isFlandersMoMockSlug } from "@/lib/flanders-mo-purchase-path";
import {
  FR_EXAMEN_CIVIQUE_AUDIENCE_LINE,
  FR_EXAMEN_CIVIQUE_CHECKOUT_BUTTON,
  FR_EXAMEN_CIVIQUE_DECK_SLUG,
  FR_EXAMEN_CIVIQUE_HEADER_CTA,
  FR_EXAMEN_CIVIQUE_HERO_LINE,
  FR_EXAMEN_CIVIQUE_MOCK_EYEBROW,
  FR_EXAMEN_CIVIQUE_SAMPLE_QUESTION_IDS,
  FR_EXAMEN_CIVIQUE_SAMPLE_SECTION_HEADING,
  FR_EXAMEN_CIVIQUE_SAMPLE_SECTION_LEAD,
  FR_EXAMEN_CIVIQUE_TRUST_STRIP,
  FR_EXAMEN_CIVIQUE_UNOFFICIAL_NOTE,
  frExamenCiviqueHeroPassLine,
  isFrExamenCiviqueMockSlug,
} from "@/lib/fr-examen-civique-purchase-path";
import { resolveDeckCardCount } from "@/lib/deck-card-count";
import { snapshotExamSkuAccess } from "@/lib/exam-sku-access";
import {
  buildCivicHeroPassLine,
  civicHeaderCtaLabel,
  civicHeroLine,
  civicLandingArticleLang,
  civicLandingDisplayHeadline,
  civicLandingEyebrow,
  civicUnofficialNote,
  usesGenericCivicLandingSurface,
} from "@/lib/mock-exams/civic-mock-landing-surface";
import {
  civicMockPageUiLocale,
  civicMockRunnerUiLocale,
} from "@/lib/mock-exams/civic-mock-ui-slugs";
import { getCivicPageEnrichmentCopy } from "@/lib/mock-exams/civic-mock-page-enrichment-copy";
import { getCivicGuideChrome } from "@/lib/mock-exams/civic-mock-guide-chrome";
import { getCivicMockHeroLead } from "@/lib/mock-exams/civic-mock-hero-leads";
import { buildCivicMockOfficialTrustStrip } from "@/lib/mock-exams/civic-mock-trust-strip";
import { examPassCheckoutLabelForLocale } from "@/lib/mock-exams/mock-result-copy";

export const revalidate = 3600;

export function generateStaticParams() {
  return getAllMockExams().map((config) => ({ slug: config.slug }));
}

export async function generateMetadata({
  params,
}: {
  params: Promise<{ slug: string }>;
}): Promise<Metadata> {
  const { slug } = await params;
  const config = getMockExamConfig(slug);

  if (!config) {
    return { title: "Mock exam not found" };
  }

  const seoTitle = buildMockSeoTitle(config);
  const title = leafPageTitle(seoTitle);
  const description = fitMetaDescription(buildMockSeoDescription(config));
  const keywords = buildMockSeoKeywords(config);
  const hreflangLocale = isFrExamenCiviqueMockSlug(config.slug)
    ? "fr-FR"
    : isFlandersMoMockSlug(config.slug)
      ? "nl-BE"
      : null;
  const localeMeta = hreflangLocale ? getMockLocaleMeta(config, hreflangLocale) : null;

  const coverImage = absoluteUrl(
    getLinkedDeckCoverUrl(config.linkedDeckSlug) ?? getMockClusterImage(getVerticalDefinition(config.verticalId)?.imageType ?? config.verticalId),
  );
  const examFactsProfile = getExamFactsProfileForDeck(config.linkedDeckSlug);
  const robots = mockExamRobots(config.slug);

  return withAiMetadata(
    finalize({
      title,
      description,
      keywords,
      ...(robots ? { robots } : {}),
      alternates: {
        canonical: `/mock-exams/${config.slug}`,
        ...(hreflangLocale
          ? { languages: hreflangAlternates(hreflangLocale, `/mock-exams/${config.slug}`) }
          : {}),
      },
      ...buildSocialMetadata({
        title: localeMeta?.title ?? seoTitle,
        description: localeMeta?.description ?? description,
        path: `/mock-exams/${config.slug}`,
        image: coverImage,
        imageAlt: seoTitle,
        imageWidth: 1200,
        imageHeight: 630,
        ...(isFrExamenCiviqueMockSlug(config.slug) ? { locale: "fr_FR" } : {}),
      }),
    }),
    {
      aiDescription: buildMockAiDescription(config, examFactsProfile),
      aiCategory: buildMockAiCategory(config),
      path: `/mock-exams/${config.slug}`,
    },
  );
}

function mockEyebrow(config: NonNullable<ReturnType<typeof getMockExamConfig>>) {
  if (isFrExamenCiviqueMockSlug(config.slug)) {
    return FR_EXAMEN_CIVIQUE_MOCK_EYEBROW;
  }
  if (isFlandersMoMockSlug(config.slug)) {
    return FLANDERS_MO_MOCK_EYEBROW;
  }
  const vertical = getVerticalDefinition(config.verticalId);
  if (config.status === "coming_soon") {
    return `${vertical?.label ?? "Exam prep"} · practice test coming soon · notify me`;
  }
  if (config.slug === "servsafe-manager-mock" || config.slug === "ptcb-pharmacy-technician-mock") {
    return `${vertical?.label ?? "Professional certification"} · timed practice test · ${freeAccessClause(config)}`;
  }
  return `${vertical?.label ?? "Exam prep"} · timed practice test · ${freeAccessClause(config)} · ${config.examBody}`;
}

export default async function MockExamPage({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;
  // `?mode=learn` is read in MockExamClient so this landing stays ISR/cacheable.
  const config = getMockExamConfig(slug);

  if (!config) {
    notFound();
  }

  const dubaiChrome = isDubaiReraBrokerMockSlug(config.slug);

  const examSkuAccess = await snapshotExamSkuAccess(slug);
  const scrubMockBuyerPayload = <T,>(value: T): T =>
    deepScrubEurozoneExamPassPayload(deepScrubBuyerPayload(value), { examSlug: slug });

  const mockCheckoutLinks = scrubMockBuyerPayload({
    ...resolveMockExamCheckoutLinks(slug),
    skuFullyOwned: examSkuAccess.examPassActive,
  });
  const frDeckCardCount =
    resolveDeckCardCount(FR_EXAMEN_CIVIQUE_DECK_SLUG) ?? config.ankiDeckCardCount ?? 200;
  const frHeroPassLine = isFrExamenCiviqueMockSlug(config.slug)
    ? frExamenCiviqueHeroPassLine(config)
    : null;
  const civicPageLocale = civicMockPageUiLocale(config.slug);
  const civicEnrichment = civicPageLocale ? getCivicPageEnrichmentCopy(civicPageLocale) : null;
  const civicExplainer =
    civicPageLocale && !isFrExamenCiviqueMockSlug(config.slug)
      ? getLocalizedCitizenshipExplainer(config.slug, civicPageLocale)
      : null;
  const civicAboutLabels = civicPageLocale ? getCivicAboutBlockLabels(civicPageLocale) : null;
  const civicAboutSeoOverrides =
    civicAboutLabels && civicPageLocale
      ? buildCivicAboutSeoOverrides(
          config.slug,
          civicPageLocale,
          config,
          civicExplainer,
          civicAboutLabels,
        )
      : null;
  const civicGuideChrome = civicPageLocale ? getCivicGuideChrome(civicPageLocale) : null;
  const civicExamPassCheckoutCta = civicPageLocale
    ? examPassCheckoutLabelForLocale(civicPageLocale, config.slug)
    : null;
  const genericCivicLocale = usesGenericCivicLandingSurface(config.slug)
    ? civicMockRunnerUiLocale(config.slug)
    : null;
  const civicDeckCardCount =
    genericCivicLocale && config.linkedDeckSlug
      ? resolveDeckCardCount(config.linkedDeckSlug) ?? config.ankiDeckCardCount ?? null
      : null;
  const civicHeroPassLine =
    genericCivicLocale && civicDeckCardCount != null
      ? buildCivicHeroPassLine(config.slug, config, civicDeckCardCount)
      : null;
  const civicUnofficial = civicUnofficialNote(config.slug);
  const accessState = scrubMockBuyerPayload(getMockAccessState(slug));
  const clientConfig = scrubMockBuyerPayload({
    ...config,
    ...(civicExplainer?.disclaimer ? { disclaimer: civicExplainer.disclaimer } : {}),
  });
  const bankLoad = await loadLiveQuestionBank(slug);
  const questions = bankLoad.ok ? bankLoad.questions : [];
  const runnable = bankLoad.ok && hasServeableMockBank(slug, questions);
  const seoCopy = buildMockSeoPageCopy(config);
  const displayHeadline = civicLandingDisplayHeadline(config.slug, seoCopy.headline);
  const displayEyebrow = civicLandingEyebrow(config.slug, mockEyebrow(config));
  const nicheLead = getNicheGooglePageLead(config.slug);
  const sampleQuestions =
    // Samples are the main proof of quality for ad visitors, so show them on
    // every runnable landing, including noindex ones (e.g. state real estate).
    runnable && questions.length > 0
      ? pickMockSampleQuestions(
          questions,
          SAMPLE_COUNT,
          config.slug,
          isFrExamenCiviqueMockSlug(config.slug)
            ? FR_EXAMEN_CIVIQUE_SAMPLE_QUESTION_IDS
            : getPinnedSampleQuestionIds(config.slug),
        )
      : [];
  const showSampleQuestions = sampleQuestions.length > 0;
  const jsonLd = buildMockExamPageJsonLd(config, civicPageLocale ? [] : sampleQuestions);
  const linkedDeckCatalog = getCatalogDeckBySlug(config.linkedDeckSlug);
  const examFactsProfile = getExamFactsProfileForDeck(config.linkedDeckSlug);
  const official = civicPageLocale
    ? resolveCivicOfficialResources(config, civicPageLocale)
    : getMockOfficialResources(config);
  const civicLocalizedExamFactsProfile =
    examFactsProfile && civicPageLocale
      ? localizeCivicExamFactsProfile(
          config.slug,
          civicPageLocale,
          examFactsProfile,
          config,
        )
      : examFactsProfile;
  const mockExamVersionBase = buildMockExamVersionModel(config, examFactsProfile);
  const mockExamVersion =
    mockExamVersionBase && civicPageLocale && civicPageLocale !== "en"
      ? localizeCivicMockExamVersionModel(
          config.slug,
          civicPageLocale,
          mockExamVersionBase,
          config,
          {
            sourceLabel:
              official.sources.find((s) => s.url === mockExamVersionBase.sourceUrl)
                ?.label ?? official.sources[0]?.label,
            profile: civicLocalizedExamFactsProfile ?? examFactsProfile,
          },
        )
      : mockExamVersionBase;
  const civicDeckExamVersionChrome =
    civicPageLocale && civicPageLocale !== "en"
      ? getCivicDeckExamVersionChrome(civicPageLocale)
      : undefined;
  const pricedLinkedDeck = await getPricedDeckBySlug(config.linkedDeckSlug);
  const linkedDeck = toPublicLinkedDeckRef(linkedDeckCatalog);
  const linkedCheckout: LinkedDeckCheckout | null = scrubMockBuyerPayload(
    pricedLinkedDeck?.checkoutUrl
      ? {
          deckSlug: pricedLinkedDeck.slug,
          checkoutUrl: pricedLinkedDeck.checkoutUrl,
          ctaLabel:
            civicExamPassCheckoutCta ??
            getDeckCheckoutCtaLabel(pricedLinkedDeck, formatDeckPriceLabel(pricedLinkedDeck)),
        }
      : null,
  );
  const linkedDeckCardCount = Number(pricedLinkedDeck?.facts.cards.match(/^\d+/)?.[0]) || undefined;
  const linkedDeckPriceLabel =
    pricedLinkedDeck && !pricedLinkedDeck.pricePending && pricedLinkedDeck.price.amount > 0
      ? formatCheckoutPrice(pricedLinkedDeck.price.amount)
      : undefined;
  const diagnosticOffer =
    linkedDeckPriceLabel && pricedLinkedDeck
      ? applyDiagnosticOffer(pricedLinkedDeck.checkoutUrl, pricedLinkedDeck.price.amount)
      : null;
  const linkedDeckOffer = diagnosticOffer
    ? {
        checkoutUrl: diagnosticOffer.checkoutUrl,
        priceLabel: formatCheckoutPrice(diagnosticOffer.amount),
        percentOff: diagnosticOffer.percentOff,
      }
    : undefined;
  const packMeta = passPackOfferForDeck(config.linkedDeckSlug);
  const pricedPassPack = packMeta ? await getPricedDeckBySlug(packMeta.packSlug) : null;
  const packCheckout: PassPackCheckout | null =
    pricedPassPack?.checkoutUrl
      ? {
          deckSlug: pricedPassPack.slug,
          checkoutUrl: pricedPassPack.checkoutUrl,
          ctaLabel:
            civicExamPassCheckoutCta ??
            getDeckCheckoutCtaLabel(pricedPassPack, formatDeckPriceLabel(pricedPassPack)),
        }
      : null;
  const packPriceLabel =
    pricedPassPack && !pricedPassPack.pricePending && pricedPassPack.price.amount > 0
      ? formatCheckoutPrice(pricedPassPack.price.amount)
      : undefined;
  const companionCheckouts = await buildMockCompanionCheckouts(config, async (deckSlug) => {
    const deck = await getPricedDeckBySlug(deckSlug);
    if (!deck) return undefined;
    return {
      slug: deck.slug,
      checkoutUrl: deck.checkoutUrl,
      priceLabel: formatDeckPriceLabel(deck),
    };
  });
  const heroLead =
    (civicPageLocale && getCivicMockHeroLead(config.slug)) ||
    (civicPageLocale && civicAboutSeoOverrides?.mockAboutIntro?.trim()) ||
    nicheLead ||
    (seoCopy.whatIsExam.length > 280
      ? `${seoCopy.whatIsExam.slice(0, 280).replace(/\s+\S*$/, "")}…`
      : seoCopy.whatIsExam);
  const citizenshipGuide = getCitizenshipGuideContent(
    config.slug,
    civicPageLocale ?? undefined,
  );
  const practiceOptionsCompared = getPracticeOptionsCompared(config.slug, civicPageLocale);
  const practiceOptionsChrome = getPracticeOptionsComparedChrome(civicPageLocale);
  const editorialBundle = getMockEditorialBundle(config.slug);
  // Exams with a written article show that article and its FAQ, without the generated blocks.
  const written = hasWrittenMockPage(config.slug);
  const missCohort = await getPublicMissCohort(config.slug);
  const heroDeckHidden = citizenshipGuide?.deckCta === "hidden";
  const dubaiPaywallHero =
    dubaiChrome &&
    written &&
    Boolean(accessState) &&
    config.status === "live" &&
    isMockPaywallEnabled();
  const showHeroAccessCta =
    Boolean(accessState) && config.status !== "coming_soon" && runnable && isMockPaywallEnabled();
  const showHeroAccessCtaOrDubaiExamPass = showHeroAccessCta || Boolean(dubaiPaywallHero);
  const mockHeroLinkedCheckout =
    dubaiChrome && !(resolveExamSkuFromMockSlug(config.slug)?.hasDeck ?? false)
      ? null
      : heroDeckHidden
        ? null
        : linkedCheckout;
  const practice = showHeroAccessCta && config.status === "live" &&
    !civicPageLocale && mockRunnerUiLocale(slug) === "en"
    ? {
        title: config.shortTitle.replace(/ (Readiness|Full Mock|Mock|Quick Diagnostic)$/, "")
          .replace(/^CFA L([12])$/, "CFA Level $1"),
        headline: displayHeadline,
        hasDeck: resolveExamSkuFromMockSlug(slug)?.hasDeck ?? false,
        scopeNote: config.scopeNote,
      }
    : undefined;
  const startPanel = accessState ? (
    <MockExamClientLoader
      {...mockCheckoutLinks}
      practice={practice}
      accessState={accessState}
      config={clientConfig}
      paywallEnabled={isMockPaywallEnabled()}
      linkedCheckout={linkedCheckout}
      linkedDeckShortName={linkedDeck?.shortName}
      officialPass={officialPassLineFromFacts(
        (civicLocalizedExamFactsProfile ?? examFactsProfile)?.exam_facts,
      )}
      linkedDeckCardCount={linkedDeckCardCount}
      linkedDeckPriceLabel={linkedDeckPriceLabel}
      linkedDeckOffer={linkedDeckOffer}
      packCheckout={packCheckout}
      packShortName={pricedPassPack?.shortName}
      packPriceLabel={packPriceLabel}
      packSavingsNote={packMeta?.savingsNote}
      companionCheckouts={companionCheckouts}
      hasQuestionBank={runnable && questions.length > 0}
      runnable={runnable}
    />
  ) : null;
  let answerBlock = runnable ? buildMockAnswerBlock(config) : null;
  if (answerBlock && civicEnrichment && civicPageLocale && !isFrExamenCiviqueMockSlug(config.slug)) {
    const practiceLabel =
      civicExplainer?.practiceTestLabel ?? getMockSeoProfile(config).practiceTestLabel;
    answerBlock = scrubExamPassBuyerSurface(
      civicEnrichment.landingAnswerBlock(
        practiceLabel,
        resolveFreeQuestionCount(config),
        freeDiagnosticMinutes(config),
        civicEnrichment.examPassAnswerBlockTail(
          config.questionCount,
          config.durationMinutes,
          config.slug,
        ),
      ),
      { examSlug: config.slug },
    );
  }

  const mainSurfaceClass = dubaiChrome
    ? practice
      ? dubaiPremium.pageMainPractice
      : dubaiPremium.pageMain
    : practice
      ? "min-h-screen bg-[#f8f5ed] text-ink"
      : "min-h-screen bg-[#f7f3ea] text-[#18140f]";

  const dubaiMockHeaderCta = dubaiChrome
    ? siteHeaderCtaForExamAccess({
        snap: examSkuAccess,
        practiceMockHref: `/mock-exams/${config.slug}`,
        purchase: {
          href: "#start-mock",
          label: headerDeckCtaLabel(undefined, config.linkedDeckSlug),
          tone: "purchase",
        },
      })
    : null;

  return (
    <main
      className={mainSurfaceClass}
      data-theme={dubaiChrome ? "dubai" : undefined}
      data-dubai-premium={dubaiChrome ? "" : undefined}
    >
      {dubaiChrome ? <DubaiReraPremiumStyles /> : null}
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }}
      />
      {dubaiChrome && dubaiMockHeaderCta ? (
        <DubaiReraSiteHeader
          cta={dubaiMockHeaderCta}
          examSlug={config.slug}
          hidePurchaseCta={examSkuAccess.examPassActive}
          initialBadgeLabels={initialSiteHeaderBadgeLabelsFromExamAccess(examSkuAccess)}
          initialExamPassActive={examSkuAccess.examPassActive}
          practice={Boolean(practice)}
        />
      ) : (
        <SiteHeader
          practice={Boolean(practice)}
          chromeLocale={civicPageLocale}
          cta={{
            href: "#start-mock",
            label: isFrExamenCiviqueMockSlug(config.slug)
              ? FR_EXAMEN_CIVIQUE_HEADER_CTA
              : civicHeaderCtaLabel(config.slug, "Free practice test"),
          }}
        />
      )}
      <FunnelTracker
        deckSlug={config.linkedDeckSlug}
        sectionEvents={[
          { selector: "#main-content", name: "mock_landing_view" },
          { selector: "#mock-faq", name: "faq_view" },
          { selector: "#official-resources", name: "exam_facts_view" },
        ]}
        source={`mock:${config.slug}`}
      />

      <article
        data-mock-landing=""
        id="main-content"
        lang={
          isFrExamenCiviqueMockSlug(config.slug)
            ? "fr"
            : civicLandingArticleLang(config.slug)
        }
        tabIndex={-1}
        className={practice
          ? "mx-auto w-full max-w-2xl px-5 pb-10"
          : dubaiChrome
            ? "mx-auto w-full max-w-4xl px-6 py-5 sm:px-10 sm:py-8 lg:px-12"
            : "mx-auto w-full max-w-4xl px-6 py-5 sm:px-10 sm:py-10 lg:px-12"}
        data-dubai-premium={dubaiChrome ? "" : undefined}
        data-dubai-surface={dubaiChrome ? "dark" : undefined}
      >
        {practice ? startPanel : null}
        {/* On phones the first screen is short, so the breadcrumb and
            eyebrow give way there to keep the free start button visible above it. */}
        <div className={practice ? undefined : "max-sm:hidden"}>
          <MockExamBreadcrumb config={clientConfig} />
        </div>

        {dubaiChrome && !practice ? (
          <DubaiReraPremiumHeroBand>
            <p className={dubaiPremium.eyebrow}>
              {written && config.status !== "coming_soon"
                ? `${getVerticalDefinition(config.verticalId)?.label ?? "Exam prep"} · ${config.examBody}`
                : displayEyebrow}
            </p>
            <h1 className={`${dubaiPremium.heading} mt-4`}>{displayHeadline}</h1>
            <p className={`${dubaiPremium.bodyMuted} mt-5 max-w-3xl text-sm leading-6`}>
              Independent practice modelled on DLD&apos;s published Real Estate Brokerage Practice Guide — not official
              exam papers. Premium Gulf study experience by UniPrep2Go.
            </p>
          </DubaiReraPremiumHeroBand>
        ) : (
          <>
            <p
              className={`${practice ? "" : "max-sm:hidden "}mt-5 text-sm tracking-normal sm:text-base ${
                dubaiChrome ? dubaiPremium.eyebrow : "text-[#1f3a5f]"
              }`}
            >
              {written && config.status !== "coming_soon"
                ? `${getVerticalDefinition(config.verticalId)?.label ?? "Exam prep"} · ${config.examBody}`
                : displayEyebrow}
            </p>
            {!practice ? (
              <h1 className="text-3xl font-semibold sm:mt-4 tracking-tight text-balance sm:text-5xl">
                {displayHeadline}
              </h1>
            ) : null}
          </>
        )}
        {isFrExamenCiviqueMockSlug(config.slug) ? (
          <div className="mt-4 max-w-3xl space-y-2">
            <p className="text-base font-medium leading-7 text-[#18140f]">{FR_EXAMEN_CIVIQUE_HERO_LINE}</p>
          </div>
        ) : null}
        {genericCivicLocale && civicHeroLine(config.slug) ? (
          <div className="mt-4 max-w-3xl space-y-2">
            <p className="text-base font-medium leading-7 text-[#18140f]">{civicHeroLine(config.slug)}</p>
          </div>
        ) : null}
        {showHeroAccessCtaOrDubaiExamPass && !practice ? (
          <MockHeroAccessCta
            {...mockCheckoutLinks}
            config={clientConfig}
            deckPriceLabel={linkedDeckPriceLabel}
            hasQuestionBank={runnable && questions.length > 0}
            linkedCheckout={mockHeroLinkedCheckout}
            linkedDeck={heroDeckHidden ? undefined : linkedDeck}
            examPassHasDeck={resolveExamSkuFromMockSlug(config.slug)?.hasDeck ?? false}
            paywallEnabled={isMockPaywallEnabled()}
          />
        ) : null}
        {isFrExamenCiviqueMockSlug(config.slug) ? (
          <div className="mt-4 max-w-3xl space-y-2">
            <p className="text-sm leading-6 text-[#4f493e]">{FR_EXAMEN_CIVIQUE_AUDIENCE_LINE}</p>
            <p className="text-sm leading-6 text-[#4f493e]">{frHeroPassLine}</p>
            <ExamPassWhatsInside
              cardCount={frDeckCardCount}
              deckSlug={FR_EXAMEN_CIVIQUE_DECK_SLUG}
              includesAnkiDeck
              mockSlug={config.slug}
              questionCount={config.questionCount}
              locale="fr"
            />
            <p className="text-sm leading-6 text-[#5f5749]">
              {FR_EXAMEN_CIVIQUE_UNOFFICIAL_NOTE}{" "}
              <a
                className="font-medium text-[#1f3a5f] underline-offset-4 hover:underline"
                href="mailto:support@uniprep2go.study"
              >
                support@uniprep2go.study
              </a>
            </p>
          </div>
        ) : null}
        {genericCivicLocale && civicHeroPassLine && config.linkedDeckSlug ? (
          <div className="mt-4 max-w-3xl space-y-2">
            <p className="text-sm leading-6 text-[#4f493e]">{civicHeroPassLine}</p>
            <ExamPassWhatsInside
              cardCount={civicDeckCardCount ?? undefined}
              deckSlug={config.linkedDeckSlug}
              includesAnkiDeck={resolveExamSkuFromMockSlug(config.slug)?.hasDeck ?? false}
              locale={genericCivicLocale}
              mockSlug={config.slug}
              questionCount={config.questionCount}
            />
            {civicUnofficial ? (
              <p className="text-sm leading-6 text-[#5f5749]">
                {civicUnofficial}{" "}
                <a
                  className="font-medium text-[#1f3a5f] underline-offset-4 hover:underline"
                  href="mailto:support@uniprep2go.study"
                >
                  support@uniprep2go.study
                </a>
              </p>
            ) : null}
          </div>
        ) : null}

        {dubaiChrome && !practice ? (
          <DubaiReraPremiumPanel className="mt-6 max-w-none">
            <OfficialSourceTrustStrip
              className="max-w-3xl"
              compact
              certifier={official.certifier}
              verifyAtUrl={official.verifyAtUrl}
              verifyLinkLabel={civicEnrichment?.verifyOfficialSiteLabel}
              compactBody={
                written
                  ? `Independent practice. The questions are ours, not from the real exam, and the ${config.passRule.passPercent}% target is a study goal. Not affiliated with ${official.certifier}.`
                  : buildMockOfficialSourceTrustStripForConfig(clientConfig, {
                      officialFormat: getMockSeoProfile(clientConfig).officialFormat,
                      certifier: official.certifier,
                    })
              }
            />
          </DubaiReraPremiumPanel>
        ) : (
        <OfficialSourceTrustStrip
          className="mt-4 max-w-3xl"
          compact
          certifier={official.certifier}
          verifyAtUrl={official.verifyAtUrl}
          verifyLinkLabel={civicEnrichment?.verifyOfficialSiteLabel}
          compactBody={
            written
              ? `Independent practice. The questions are ours, not from the real exam, and the ${config.passRule.passPercent}% target is a study goal. Not affiliated with ${official.certifier}.`
              : isFrExamenCiviqueMockSlug(config.slug)
              ? FR_EXAMEN_CIVIQUE_TRUST_STRIP
              : civicPageLocale
                ? buildCivicMockOfficialTrustStrip(clientConfig, civicPageLocale, {
                    officialFormat: getMockSeoProfile(clientConfig).officialFormat,
                    certifier: official.certifier,
                  })
                : buildMockOfficialSourceTrustStripForConfig(clientConfig, {
                    officialFormat: getMockSeoProfile(clientConfig).officialFormat,
                    certifier: official.certifier,
                  })
          }
        />
        )}
        {civicExplainer?.disclaimer ? (
          <p className="mt-2 max-w-3xl text-sm leading-6 text-[#5f5749]">{civicExplainer.disclaimer}</p>
        ) : null}

        <MockHeadTermBlock config={clientConfig} />
        <MockQuestionCountBlock config={clientConfig} />

        {dubaiChrome && written && !practice ? (
          <p className="mt-4 max-w-3xl">
            <Link className={dubaiPremium.link} href={`/certificates/sample/${config.slug}`}>
              View sample completion certificate
            </Link>
          </p>
        ) : null}

        {citizenshipGuide ? (
          <>
            {showHeroAccessCta ? null : (
              <MockCitizenshipGuideCtaBar
                guide={citizenshipGuide}
                guideChrome={civicGuideChrome ?? undefined}
                linkedCheckout={linkedCheckout}
                linkedDeck={linkedDeck}
                variant="top"
              />
            )}
            <MockCitizenshipGuideFormatTable
              guide={citizenshipGuide}
              guideChrome={civicGuideChrome ?? undefined}
            />
          </>
        ) : null}

        {!practice ? startPanel : null}
        <MockStartCountNote slug={config.slug} />

        {answerBlock ? (
          <p className="mt-8 max-w-3xl text-base leading-7 text-[#18140f]" id="mock-answer">
            {answerBlock}
          </p>
        ) : null}
        {written && !nicheLead ? null : (
          <p className="mt-4 max-w-3xl text-lg leading-8 text-[#4f493e]">{renderInlineMarkdown(heroLead)}</p>
        )}
        {config.slug === "cfa-level-1-readiness-check" ? (
            <p className="mt-3 max-w-3xl text-base leading-7 text-[#4f493e]">
              Already through Level I? Sit the{" "}
              <Link
                className="font-medium text-[#1f3a5f] underline-offset-4 hover:underline"
                href="/mock-exams/cfa-level-2-readiness-check"
              >
                CFA Level 2 practice exam
              </Link>
              .
            </p>
        ) : null}
        {config.slug === "frm-part-1-readiness-check" ? (
          <p className="mt-3 max-w-3xl text-base leading-7 text-[#4f493e]">
            This FRM Level 1 mock test (GARP names it Part 1) starts free with 25 questions,
            then a 50-question timed check. Study gaps with the{" "}
            <Link
              className="font-medium text-[#1f3a5f] underline-offset-4 hover:underline"
              href="/decks/frm-part-1-anki-deck"
            >
              FRM Part 1 Exam Pass ($25 · lifetime, includes the Anki deck)
            </Link>
            . Compare Anki and Q-bank options on{" "}
            <Link
              className="font-medium text-[#1f3a5f] underline-offset-4 hover:underline"
              href="/frm-part-1-anki-compared"
            >
              FRM Part 1 Anki compared
            </Link>
            . Looking for CFA Level 1 instead? The{" "}
            <Link
              className="font-medium text-[#1f3a5f] underline-offset-4 hover:underline"
              href="/mock-exams/cfa-level-1-readiness-check"
            >
              CFA Level 1 practice test
            </Link>{" "}
            is a different exam, not this FRM mock.
          </p>
        ) : null}
        {config.slug === "cfa-level-2-readiness-check" ? (
          <p className="mt-3 max-w-3xl text-base leading-7 text-[#4f493e]">
            Still on Level I? Start with the{" "}
            <Link
              className="font-medium text-[#1f3a5f] underline-offset-4 hover:underline"
              href="/mock-exams/cfa-level-1-readiness-check"
            >
              CFA Level 1 practice test
            </Link>
            .
          </p>
        ) : null}

        {/* What the free run gives you is the main reason to start, so it sits right under the start block. */}
        {config.slug === "cfa-level-1-readiness-check" ? (
          <ReportLayoutPreview freeQuestionCount={resolveFreeQuestionCount(config)} />
        ) : (
          <MockExamTopicOutlineSection
            config={clientConfig}
            enrichment={civicEnrichment ?? undefined}
          />
        )}

        {showSampleQuestions ? (
          <div className="[content-visibility:auto] [contain-intrinsic-size:1px_900px]">
          <MockSampleQuestionsSection
            config={clientConfig}
            heading={
              isFrExamenCiviqueMockSlug(config.slug)
                ? FR_EXAMEN_CIVIQUE_SAMPLE_SECTION_HEADING
                : civicEnrichment
                  ? civicEnrichment.sampleSectionHeading(
                      civicExplainer?.practiceTestLabel ?? config.shortTitle,
                    )
                  : config.slug === "cfa-level-1-readiness-check"
                    ? "CFA Level 1 practice test questions"
                    : config.slug === "cfa-level-2-readiness-check"
                      ? "CFA Level 2 practice exam questions"
                      : undefined
            }
            sampleCardLabel={civicEnrichment?.sampleCardLabel}
            lead={
              isFrExamenCiviqueMockSlug(config.slug)
                ? FR_EXAMEN_CIVIQUE_SAMPLE_SECTION_LEAD
                : civicEnrichment
                  ? civicEnrichment.sampleSectionLead(
                      civicExplainer?.practiceTestLabel ?? config.shortTitle,
                    )
                  : "Choose your answer, then open the explanation."
            }
            pinnedQuestionIds={
              isFrExamenCiviqueMockSlug(config.slug)
                ? FR_EXAMEN_CIVIQUE_SAMPLE_QUESTION_IDS
                : getPinnedSampleQuestionIds(config.slug)
            }
            questions={sampleQuestions}
            workedCount={civicPageLocale ? 0 : SAMPLE_COUNT}
          />
          </div>
        ) : null}

        {citizenshipGuide ? (
          <>
            <MockCitizenshipGuideLanguageNote guide={citizenshipGuide} />
            <MockCitizenshipGuideFailTraps guide={citizenshipGuide} />
          </>
        ) : null}

        {showHeroAccessCta && config.status === "live" ? (
          dubaiChrome ? (
            <DubaiReraPremiumPanel className="mt-10" id="certificate">
              <CertificateLandingSection config={clientConfig} locale={civicPageLocale} />
            </DubaiReraPremiumPanel>
          ) : (
            <CertificateLandingSection config={clientConfig} locale={civicPageLocale} />
          )
        ) : null}

        {written ? null : (
          <MockExamSnapshot config={clientConfig} enrichment={civicEnrichment ?? undefined} />
        )}
        <MockMissCohortPanel config={clientConfig} cohort={missCohort} />
        {mockExamVersion ? (
          <DeckExamVersionBlock chrome={civicDeckExamVersionChrome} model={mockExamVersion} />
        ) : null}


        {written && editorialBundle ? (
          dubaiChrome ? (
            <>
              <DubaiReraPremiumPanel className="mt-10">
                <MockExamEditorialSection bundle={editorialBundle} config={clientConfig} />
              </DubaiReraPremiumPanel>
              <DubaiReraPremiumPanel className="mt-10" id="mock-faq">
                <h2 className="font-serif text-2xl font-semibold tracking-tight text-[#f0dca8]">Common questions</h2>
                <div className="mt-6">
                  <MockExamFaqSection config={clientConfig} />
                </div>
              </DubaiReraPremiumPanel>
            </>
          ) : (
          <>
            <MockExamEditorialSection bundle={editorialBundle} config={clientConfig} />
            <section className="mt-10" id="mock-faq">
              <h2 className="text-2xl font-semibold tracking-tight">Common questions</h2>
              <div className="mt-6">
                <MockExamFaqSection config={clientConfig} />
              </div>
            </section>
          </>
          )
        ) : (
          <>
            <MockExamFeaturedFaqSection
              config={clientConfig}
              featuredFaqHeading={civicEnrichment?.featuredFaqHeading(config.shortTitle)}
              limit={6}
            />

            <CollapsibleDetails
              hint={civicEnrichment?.moreFaqHint ?? "Additional format, scoring, and disclaimer questions"}
              id="mock-faq"
              summary={civicEnrichment?.moreFaqSummary ?? "More FAQ"}
            >
              <MockExamFaqSection config={clientConfig} skip={6} />
            </CollapsibleDetails>
          </>
        )}

        {/* Reference material sits behind one toggle, so the page after the start block is short. */}
        <CollapsibleDetails
          hint={
            civicEnrichment?.aboutExamHint ??
            (written ? "Official format, facts and links" : "What it is, who it is for, how to prepare, official facts and sources")
          }
          id="about-exam"
          summary={
            civicEnrichment?.aboutExamSummary(
              civicLocalizedAboutExamName(config.slug) ??
                examFactsProfile?.exam_facts.exam_name ??
                config.shortTitle,
            ) ?? `About the ${examFactsProfile?.exam_facts.exam_name ?? config.shortTitle} exam`
          }
        >
          <div className="space-y-10 [&_aside]:!mt-0 [&_section]:!mt-0">
            <MockOfficialResourcesPanel
              chromeLocale={civicPageLocale}
              config={clientConfig}
              enrichment={civicEnrichment ?? undefined}
              resources={official}
            />
            {written ? null : (
              <>
                <MockExamWhatIsSection
                  aboutLabels={civicAboutLabels ?? undefined}
                  config={clientConfig}
                  seoOverrides={civicAboutSeoOverrides ?? undefined}
                />
                <MockExamWhoForSection
                  aboutLabels={civicAboutLabels ?? undefined}
                  config={clientConfig}
                  seoOverrides={civicAboutSeoOverrides ?? undefined}
                />
                {editorialBundle?.howToPrepare ? null : (
                  <MockExamHowToPrepareSection
                    aboutLabels={civicAboutLabels ?? undefined}
                    config={clientConfig}
                    seoOverrides={civicAboutSeoOverrides ?? undefined}
                  />
                )}
                {editorialBundle ? (
                  <MockExamEditorialSection bundle={editorialBundle} config={clientConfig} />
                ) : null}
              </>
            )}
            {practiceOptionsCompared ? (
              <PracticeOptionsComparedSection
                chrome={practiceOptionsChrome}
                table={practiceOptionsCompared}
              />
            ) : null}
            {written ? null : (
              <MockExamAboutVisibleSection
                aboutLabels={civicAboutLabels ?? undefined}
                chromeLocale={civicPageLocale ?? undefined}
                config={clientConfig}
                seoOverrides={civicAboutSeoOverrides ?? undefined}
              />
            )}
            {examFactsProfile ? (
              <section className="mt-10" id="mock-exam-facts">
                <h2 className="text-2xl font-semibold tracking-tight">
                  {civicAboutLabels
                    ? civicAboutLabels.headingOfficialFacts(
                        civicLocalizedAboutExamName(config.slug) ??
                          examFactsProfile.exam_facts.exam_name,
                      )
                    : `Official ${examFactsProfile.exam_facts.exam_name} facts`}
                </h2>
                <p className="mt-2 text-sm leading-7 text-[#5f5749]">
                  {civicAboutLabels?.leadOfficialFacts ??
                    "Structure and domain weights candidates verify against the certifying body before exam day."}
                </p>
                <div className="mt-5">
                  <DeckExamFactsSection
                    fieldChrome={
                      civicPageLocale ? getCivicExamFactsChrome(civicPageLocale) : undefined
                    }
                    profile={civicLocalizedExamFactsProfile ?? examFactsProfile}
                    compact
                    hideDomainWeights={Boolean(editorialBundle?.replaceExamFactsDomainWeights)}
                    sessionQuestions={
                      config.slug === "cfa-level-1-readiness-check"
                        ? config.topics.map((topic) => ({
                            domain: topic.label,
                            questions: topic.questionCount ?? 0,
                          }))
                        : undefined
                    }
                  />
                </div>
              </section>
            ) : null}
          </div>
        </CollapsibleDetails>

        <CfaFormulaSheetLink slug={config.slug} />
        <MockRelatedExamsSection config={clientConfig} enrichment={civicEnrichment ?? undefined} />
        {civicEnrichment ? null : (
          <RelatedExamGuidesSection
            heading="Guides for this exam"
            mockSlug={config.slug}
          />
        )}

        {citizenshipGuide ? (
          <MockCitizenshipGuideCtaBar
            guide={citizenshipGuide}
            guideChrome={civicGuideChrome ?? undefined}
            linkedCheckout={linkedCheckout}
            linkedDeck={linkedDeck}
            variant="bottom"
          />
        ) : null}

      </article>

      <SiteFooter chromeLocale={civicPageLocale} />
    </main>
  );
}
