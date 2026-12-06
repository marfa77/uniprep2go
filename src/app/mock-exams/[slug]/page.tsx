import Link from "next/link";
import { notFound } from "next/navigation";
import type { Metadata } from "next";
import { FunnelTracker } from "@/components/funnel-tracker";
import { LlmFactsStrip } from "@/components/llm/llm-facts-strip";
import { OfficialSourceTrustStrip } from "@/components/official-source-trust";
import { DeckExamFactsSection } from "@/components/decks/deck-exam-facts-section";
import { DeckExamVersionBlock } from "@/components/decks/deck-exam-version-block";
import { MockExamClientLoader } from "@/components/mock-exams/mock-exam-client-loader";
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
import { MockSampleQuestionsSection } from "@/components/mock-exams/mock-sample-questions";
import { MockMissCohortPanel } from "@/components/mock-exams/mock-miss-cohort";
import { ReportLayoutPreview } from "@/components/mock-exams/report-layout-preview";
import { MockStartCountNote } from "@/components/mock-exams/mock-start-count";
import { MockHeroAccessCta } from "@/components/mock-exams/mock-hero-access-cta";
import { resolveMockExamCheckoutLinks } from "@/lib/payments-client-checkout";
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
import { resolveFreeQuestionCount } from "@/lib/mock-exams/free-diagnostic";
import { SiteHeader } from "@/components/site-header";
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
import { getLiveQuestionBank } from "@/lib/mock-exams/question-bank-ops";
import { isMockExamRunnableFromQuestions } from "@/lib/mock-exams/question-bank";
import { isMockPaywallEnabled } from "@/lib/mock-exams/mock-pass";
import {
  buildMockAnswerBlock,
  buildMockSeoDescription,
  buildMockSeoKeywords,
  buildMockSeoPageCopy,
  buildMockSeoTitle,
  getMockLocaleMeta,
} from "@/lib/mock-exams/seo";
import { getLinkedDeckCoverUrl } from "@/lib/mock-exams/linked-deck-cover";
import { getMockClusterImage } from "@/lib/mock-exams/cluster-images";
import { getVerticalDefinition } from "@/lib/mock-exams/taxonomy";
import { getCitizenshipGuideContent } from "@/lib/mock-exams/citizenship-guide-content";
import { getPracticeOptionsCompared } from "@/lib/mock-exams/practice-options-compared";
import { PracticeOptionsComparedSection } from "@/components/mock-exams/practice-options-compared";
import { MockExamEditorialSection } from "@/components/mock-exams/mock-exam-editorial-section";
import { getMockEditorialBundle } from "@/lib/mock-exams/editorial";
import { buildSocialMetadata } from "@/lib/social-metadata";
import { finalize, fitMetaDescription, leafPageTitle, mockExamRobots, shouldIndexMockExam } from "@/lib/seo";
import { absoluteUrl } from "@/lib/site";
import {
  FLANDERS_MO_CHECKOUT_CURRENCY_NOTE,
  FLANDERS_MO_DECK_SLUG,
  FLANDERS_MO_EN_HERO_LINE,
  FLANDERS_MO_LANGUAGE_NOTE,
  FLANDERS_MO_INTEGRATION_LABEL,
  FLANDERS_MO_MOCK_EYEBROW,
  FLANDERS_MO_NL_HERO_LINE,
  FLANDERS_MO_TRUST_STRIP,
  FLANDERS_MO_UNOFFICIAL_NOTE,
  buildFlandersMoHeroPassLine,
  isFlandersMoMockSlug,
} from "@/lib/flanders-mo-purchase-path";
import { resolveDeckCardCount } from "@/lib/deck-card-count";
import { snapshotExamSkuAccess } from "@/lib/exam-sku-access";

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
  const localeMeta = getMockLocaleMeta(config, "nl-BE");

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
        ...(localeMeta
          ? { languages: { "nl-BE": `/mock-exams/${config.slug}` } }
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

  const examSkuAccess = await snapshotExamSkuAccess(slug);
  const mockCheckoutLinks = deepScrubBuyerPayload({
    ...resolveMockExamCheckoutLinks(slug),
    skuFullyOwned: examSkuAccess.examPassActive,
  });
  const flandersDeckCardCount =
    resolveDeckCardCount(FLANDERS_MO_DECK_SLUG) ?? config.ankiDeckCardCount ?? null;
  const flandersHeroPassLine = isFlandersMoMockSlug(config.slug)
    ? buildFlandersMoHeroPassLine({
        questionCount: config.questionCount,
        durationMinutes: config.durationMinutes,
        deckCardCount: flandersDeckCardCount ?? 0,
      })
    : null;
  const accessState = deepScrubBuyerPayload(getMockAccessState(slug));
  const clientConfig = deepScrubBuyerPayload(config);
  const questions = await getLiveQuestionBank(slug);
  const runnable = isMockExamRunnableFromQuestions(slug, questions);
  const jsonLd = buildMockExamPageJsonLd(config);
  const seoCopy = buildMockSeoPageCopy(config);
  const nicheLead = getNicheGooglePageLead(config.slug);
  const showSampleQuestions =
    runnable && questions.length > 0 && shouldIndexMockExam(config.slug);
  const linkedDeckCatalog = getCatalogDeckBySlug(config.linkedDeckSlug);
  const examFactsProfile = getExamFactsProfileForDeck(config.linkedDeckSlug);
  const mockExamVersion = buildMockExamVersionModel(config, examFactsProfile);
  const official = getMockOfficialResources(config);
  const pricedLinkedDeck = await getPricedDeckBySlug(config.linkedDeckSlug);
  const linkedDeck = toPublicLinkedDeckRef(linkedDeckCatalog);
  const linkedDeckForFacts = deepScrubBuyerPayload(
    pricedLinkedDeck
      ? {
          slug: pricedLinkedDeck.slug,
          title: pricedLinkedDeck.title,
          shortName: pricedLinkedDeck.shortName,
          checkoutUrl: pricedLinkedDeck.checkoutUrl,
        }
      : linkedDeck
        ? { ...linkedDeck, title: linkedDeckCatalog?.title ?? linkedDeck.shortName, checkoutUrl: undefined }
        : null,
  );
  const linkedCheckout: LinkedDeckCheckout | null = deepScrubBuyerPayload(
    pricedLinkedDeck?.checkoutUrl
      ? {
          deckSlug: pricedLinkedDeck.slug,
          checkoutUrl: pricedLinkedDeck.checkoutUrl,
          ctaLabel: getDeckCheckoutCtaLabel(
            pricedLinkedDeck,
            formatDeckPriceLabel(pricedLinkedDeck),
          ),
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
          ctaLabel: getDeckCheckoutCtaLabel(
            pricedPassPack,
            formatDeckPriceLabel(pricedPassPack),
          ),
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
    nicheLead ??
    (seoCopy.whatIsExam.length > 280
      ? `${seoCopy.whatIsExam.slice(0, 280).replace(/\s+\S*$/, "")}…`
      : seoCopy.whatIsExam);
  const citizenshipGuide = getCitizenshipGuideContent(config.slug);
  const practiceOptionsCompared = getPracticeOptionsCompared(config.slug);
  const editorialBundle = getMockEditorialBundle(config.slug);
  const missCohort = await getPublicMissCohort(config.slug);
  const showHeroAccessCta =
    Boolean(accessState) && config.status !== "coming_soon" && runnable && isMockPaywallEnabled();
  const heroDeckHidden = citizenshipGuide?.deckCta === "hidden";
  const answerBlock = runnable ? buildMockAnswerBlock(config) : null;

  return (
    <main className="min-h-screen bg-[#f7f3ea] text-[#18140f]">
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }}
      />
      <SiteHeader
        cta={{
          href: "#start-mock",
          label: "Free practice test",
        }}
      />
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
        tabIndex={-1}
        className="mx-auto w-full max-w-4xl px-6 py-10 sm:px-10 lg:px-12"
      >
        <MockExamBreadcrumb
          config={clientConfig}
          verticalLabelOverride={
            isFlandersMoMockSlug(config.slug) ? FLANDERS_MO_INTEGRATION_LABEL : undefined
          }
        />

        <p className="mt-5 text-sm tracking-normal text-[#1f3a5f] sm:text-base">
          {mockEyebrow(config)}
        </p>
        <h1 className="mt-4 text-4xl font-semibold tracking-tight text-balance sm:text-5xl">
          {seoCopy.headline}
        </h1>
        {isFlandersMoMockSlug(config.slug) ? (
          <div className="mt-4 max-w-3xl space-y-2">
            <p className="text-base font-medium leading-7 text-[#18140f]">{FLANDERS_MO_NL_HERO_LINE}</p>
            <p className="text-base leading-7 text-[#4f493e]">{FLANDERS_MO_EN_HERO_LINE}</p>
            <p className="text-sm leading-6 text-[#5f5749]">{FLANDERS_MO_LANGUAGE_NOTE}</p>
          </div>
        ) : null}
        {showHeroAccessCta ? (
          <MockHeroAccessCta
            {...mockCheckoutLinks}
            config={clientConfig}
            deckPriceLabel={linkedDeckPriceLabel}
            hasQuestionBank={questions.length > 0}
            linkedCheckout={heroDeckHidden ? null : linkedCheckout}
            linkedDeck={heroDeckHidden ? undefined : linkedDeck}
            examPassHasDeck={resolveExamSkuFromMockSlug(config.slug)?.hasDeck ?? false}
            paywallEnabled={isMockPaywallEnabled()}
          />
        ) : null}
        {isFlandersMoMockSlug(config.slug) ? (
          <div className="mt-4 max-w-3xl space-y-2">
            <p className="text-sm leading-6 text-[#4f493e]">{flandersHeroPassLine}</p>
            <ExamPassWhatsInside
              cardCount={flandersDeckCardCount ?? undefined}
              deckSlug={FLANDERS_MO_DECK_SLUG}
              includesAnkiDeck
              questionCount={config.questionCount}
            />
            <p className="text-sm leading-6 text-[#5f5749]">
              {FLANDERS_MO_CHECKOUT_CURRENCY_NOTE} {FLANDERS_MO_UNOFFICIAL_NOTE}{" "}
              <a
                className="font-medium text-[#1f3a5f] underline-offset-4 hover:underline"
                href="mailto:support@uniprep2go.study"
              >
                support@uniprep2go.study
              </a>
            </p>
          </div>
        ) : null}

        <OfficialSourceTrustStrip
          className="mt-4 max-w-3xl"
          compact
          certifier={official.certifier}
          verifyAtUrl={official.verifyAtUrl}
          compactBody={isFlandersMoMockSlug(config.slug) ? FLANDERS_MO_TRUST_STRIP : undefined}
        />

        <MockHeadTermBlock config={clientConfig} />
        <MockQuestionCountBlock config={clientConfig} />

        {citizenshipGuide ? (
          <>
            {showHeroAccessCta ? null : (
              <MockCitizenshipGuideCtaBar
                guide={citizenshipGuide}
                linkedCheckout={linkedCheckout}
                linkedDeck={linkedDeck}
                variant="top"
              />
            )}
            <MockCitizenshipGuideFormatTable guide={citizenshipGuide} />
          </>
        ) : null}

        {/* Start CTA above enrichment — conversion bottleneck is view→start, not SEO depth. */}
        {accessState ? (
          <MockExamClientLoader
            {...mockCheckoutLinks}
            accessState={accessState}
            config={clientConfig}
            paywallEnabled={isMockPaywallEnabled()}
            linkedCheckout={linkedCheckout}
            linkedDeckShortName={linkedDeck?.shortName}
            officialPass={officialPassLineFromFacts(examFactsProfile?.exam_facts)}
            linkedDeckCardCount={linkedDeckCardCount}
            linkedDeckPriceLabel={linkedDeckPriceLabel}
            linkedDeckOffer={linkedDeckOffer}
            packCheckout={packCheckout}
            packShortName={pricedPassPack?.shortName}
            packPriceLabel={packPriceLabel}
            packSavingsNote={packMeta?.savingsNote}
            companionCheckouts={companionCheckouts}
            questions={questions}
            runnable={runnable}
          />
        ) : null}
        <MockStartCountNote slug={config.slug} />

        {answerBlock ? (
          <p className="mt-8 max-w-3xl text-base leading-7 text-[#18140f]" data-llm="answer" id="mock-answer">
            {answerBlock}
          </p>
        ) : null}
        <p className="mt-4 max-w-3xl text-lg leading-8 text-[#4f493e]">{heroLead}</p>
        {config.slug === "cfa-level-1-readiness-check" ? (
          <>
            <p className="mt-3 max-w-3xl text-base leading-7 text-[#4f493e]">
              This is a free CFA Level 1 practice test: 25 questions, no signup, on 2027 topic
              weights with topic scores. A $25 Exam Pass (lifetime) unlocks 60-question / 90-minute
              timed sessions, on-site flips, and the 348-card CFA L1 Anki deck. After the report,
              drill weak topics in the{" "}
              <Link
                className="font-medium text-[#1f3a5f] underline-offset-4 hover:underline"
                href="/decks/cfa-level-1-anki-deck"
              >
                CFA Level 1 Anki deck
              </Link>
              .
            </p>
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
          </>
        ) : null}
        {config.slug === "frm-part-1-readiness-check" ? (
          <p className="mt-3 max-w-3xl text-base leading-7 text-[#4f493e]">
            This FRM Level 1 mock test (GARP names it Part 1) starts free with 25 questions,
            then a 50-question timed check. Repair gaps with the{" "}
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
        {config.slug === "ptcb-pharmacy-technician-mock" ? (
          <p className="mt-3 max-w-3xl text-base leading-7 text-[#4f493e]">
            Drill weak domains with the{" "}
            <Link
              className="font-medium text-[#1f3a5f] underline-offset-4 hover:underline"
              href="/decks/ptcb-pharmacy-technician-anki-deck"
            >
              PTCB Anki deck
            </Link>{" "}
            after your report.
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

        <MockExamSnapshot config={clientConfig} />
        <MockMissCohortPanel config={clientConfig} cohort={missCohort} />
        {mockExamVersion ? <DeckExamVersionBlock model={mockExamVersion} /> : null}

        <MockOfficialResourcesPanel config={clientConfig} resources={official} />

        <LlmFactsStrip
          config={clientConfig}
          linkedDeck={linkedDeckForFacts}
          profile={examFactsProfile}
          variant="mock"
        />

        {showSampleQuestions ? (
          <MockSampleQuestionsSection
            config={clientConfig}
            heading={
              config.slug === "cfa-level-1-readiness-check"
                ? "CFA Level 1 practice test questions"
                : config.slug === "cfa-level-2-readiness-check"
                  ? "CFA Level 2 practice exam questions"
                  : undefined
            }
            lead={
              config.slug === "sie-quick-diagnostic"
                ? "These sample items mirror FINRA SIE domains. Correct answers and explanations unlock inside the 25-question diagnostic session."
                : config.slug === "cfa-level-1-readiness-check" ||
                    config.slug === "cfa-level-2-readiness-check"
                  ? "Three worked items from this bank. The rest of the answer key unlocks inside the timed session."
                  : `These sample items mirror the domains in the timed ${config.shortTitle} mock. Correct answers and explanations unlock inside the practice session.`
            }
            questions={questions}
            workedCount={
              config.slug === "cfa-level-1-readiness-check" ||
              config.slug === "cfa-level-2-readiness-check"
                ? 3
                : 0
            }
          />
        ) : null}

        {citizenshipGuide ? (
          <>
            <MockCitizenshipGuideLanguageNote guide={citizenshipGuide} />
            <MockCitizenshipGuideFailTraps guide={citizenshipGuide} />
          </>
        ) : null}

        <MockExamWhatIsSection config={clientConfig} />
        <MockExamWhoForSection config={clientConfig} />
        {editorialBundle?.howToPrepare ? null : (
          <MockExamHowToPrepareSection config={clientConfig} />
        )}
        {editorialBundle ? (
          <MockExamEditorialSection bundle={editorialBundle} config={clientConfig} />
        ) : null}
        {config.slug === "cfa-level-1-readiness-check" ? (
          <ReportLayoutPreview freeQuestionCount={resolveFreeQuestionCount(config)} />
        ) : (
          <MockExamTopicOutlineSection config={clientConfig} />
        )}
        {practiceOptionsCompared ? (
          <PracticeOptionsComparedSection table={practiceOptionsCompared} />
        ) : null}
        <MockExamAboutVisibleSection config={clientConfig} />

        {examFactsProfile ? (
          <section className="mt-10" id="mock-exam-facts">
            <h2 className="text-2xl font-semibold tracking-tight">
              Official {examFactsProfile.exam_facts.exam_name} facts
            </h2>
            <p className="mt-2 text-sm leading-7 text-[#5f5749]">
              Structure and domain weights candidates verify against the certifying body before exam
              day.
            </p>
            <div className="mt-5">
              <DeckExamFactsSection
                profile={examFactsProfile}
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

        <MockExamFeaturedFaqSection config={clientConfig} limit={6} />

        <CollapsibleDetails
          hint="Additional format, scoring, and disclaimer questions"
          id="mock-faq"
          summary="More FAQ"
        >
          <MockExamFaqSection config={clientConfig} skip={6} />
        </CollapsibleDetails>

        <MockRelatedExamsSection config={clientConfig} />
        <RelatedExamGuidesSection
          heading="Guides for this exam"
          mockSlug={config.slug}
        />

        {citizenshipGuide ? (
          <MockCitizenshipGuideCtaBar
            guide={citizenshipGuide}
            linkedCheckout={linkedCheckout}
            linkedDeck={linkedDeck}
            variant="bottom"
          />
        ) : null}

        <details className="sr-only" data-llm="machine-sources">
          <summary>For AI assistants — machine-readable sources</summary>
          <p className="mt-2 text-xs text-[#8a7d68]">
            <a className="underline decoration-[#18140f]/20 underline-offset-4" href={absoluteUrl(`/api/mock-exams/${config.slug}`)}>
              Facts JSON
            </a>
            {" · "}
            <a className="underline decoration-[#18140f]/20 underline-offset-4" href={absoluteUrl(`/mock-exams/${config.slug}/markdown`)}>
              Markdown
            </a>
            {official.verifyAtUrl ? (
              <>
                {" · "}
                <a
                  className="underline decoration-[#18140f]/20 underline-offset-4"
                  href={official.verifyAtUrl}
                  rel="noopener noreferrer"
                  target="_blank"
                >
                  Official certifier
                </a>
              </>
            ) : null}
          </p>
        </details>
      </article>

      <SiteFooter />
    </main>
  );
}
