import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { FunnelTracker } from "@/components/funnel-tracker";
import { TrackedCheckoutLink } from "@/components/funnel-tracked-checkout-link";
import { BreadcrumbTrail } from "@/components/breadcrumb-trail";
import { buildDeckBreadcrumbList } from "@/lib/deck-breadcrumb";
import { deckHasExamPassSurface, examPassDeckJsonLdProductName } from "@/lib/exam-pass-deck-surface";
import { absoluteUrl } from "@/lib/site";
import { SiteFooter } from "@/components/site-footer";
import { SiteHeader } from "@/components/site-header";
import {
  buildDeckAiCategory,
  buildDeckAiDescription,
} from "@/lib/exam-llm-layer";
import { buildDeckExamVersionModel, formatLastReviewed } from "@/lib/deck-exam-version";
import { getExamFactsProfileForDeck } from "@/lib/exam-facts";
import { withAiMetadata } from "@/lib/llm-meta";
import { DeckApkgPendingNotice } from "@/components/decks/deck-apkg-pending-notice";
import { DeckCompanionProductSection } from "@/components/decks/deck-companion-product-section";
import { DeckExamVersionBlock } from "@/components/decks/deck-exam-version-block";
import { DeckExamFactsSection } from "@/components/decks/deck-exam-facts-section";
import { DeckEditorialSection } from "@/components/decks/deck-editorial-section";
import { getDeckEditorialBundle } from "@/lib/deck-editorial";
import { DeckHeroBuyBlock } from "@/components/decks/deck-hero-buy-block";
import { DeckPositioningSection } from "@/components/decks/deck-positioning-section";
import { DeckPassPackUpgradeSection } from "@/components/decks/deck-pass-pack-upgrade-section";
import { isLegacyStorefrontDeckSlug } from "@/lib/storefront-catalog";
import { DeckHowItWorks } from "@/components/decks/deck-how-it-works";
import { DeckSampleCardsSection } from "@/components/decks/deck-sample-cards-section";
import { DeckFinalCta } from "@/components/decks/deck-final-cta";
import { DeckRelatedDecks } from "@/components/decks/deck-related-decks";
import { DeckSeoSections } from "@/components/decks/deck-seo-sections";
import { DeckUniqueContentSection } from "@/components/decks/deck-unique-content-section";
import { DeckStickyCheckoutBar } from "@/components/decks/deck-sticky-checkout-bar";
import { DeckPurchaseCountNote } from "@/components/decks/deck-purchase-count";
import { ReportLayoutPreview } from "@/components/mock-exams/report-layout-preview";
import { CertificateLandingSection } from "@/components/certificates/certificate-landing-section";
import { DeckWaitlistCta } from "@/components/decks/deck-waitlist-cta";
import { CfaFormulaSheetLink } from "@/components/decks/cfa-formula-sheet-link";
import { CfaLevel2FormulaPreviewSection } from "@/components/decks/cfa-level-2-formula-preview-section";
import { RelatedExamGuidesSection } from "@/components/blog/related-exam-guides";
import { CollapsibleDetails } from "@/components/ui/collapsible-details";
import { btnPrimary, btnSecondary } from "@/lib/ui-button-classes";
import {
  BUILDING_CERTIFICATION_HUB_SLUG,
  getBuildingClusterStudyPaths,
  isBuildingCertDeckSlug,
} from "@/lib/building-cert-clusters";
import { buildMergedDeckFaqs } from "@/lib/deck-faq";
import {
  getCompanionDeck,
  getDeckPracticeMock,
  isMockFirstDeckPage,
  getCompanionNote,
  isSameBankCompanion,
} from "@/lib/deck-funnel";
import {
  formatProductNoun,
  getDeckPageCheckoutName,
  getDeckShortPitch,
} from "@/lib/deck-page-copy";
import {
  catalogAvailableDecks,
  catalogPlannedDecks,
  categoryLabels,
  getDeckBySlug,
  type AvailableDeck,
  type Deck,
} from "@/lib/decks";
import { withCatalogProductPrices } from "@/lib/catalog-price";
import { formatCompactUsdAmount, formatDeckPriceLabel, getDeckCheckoutCtaLabel, getPricedDeckBySlug } from "@/lib/checkout-pricing";
import { examPassChargesInEuro } from "@/lib/exam-pass-checkout-pricing";
import {
  eurozonePageChromeLocale,
  examPassHeroPriceHeadline,
  publicSiteCheckoutFooterLineForContext,
  scrubEurozoneExamFactsProfile,
} from "@/lib/eurozone-exam-pass-page-copy";
import { DubaiReraSiteHeader } from "@/components/dubai-rera/dubai-rera-site-header";
import { DubaiDeckHeroBuyBlock } from "@/components/dubai-rera/dubai-deck-hero-buy-block";
import { DubaiDeckFinalCta } from "@/components/dubai-rera/dubai-deck-final-cta";
import { DubaiDeckStickyCheckoutBar } from "@/components/dubai-rera/dubai-deck-sticky-checkout-bar";
import {
  deckPageHeaderPurchaseCta,
  initialSiteHeaderBadgeLabelsFromExamAccess,
  siteHeaderCtaForExamAccess,
} from "@/lib/dubai-rera/site-header-access";
import { dubaiReraDeckMoreAboutHint } from "@/lib/dubai-rera/deck-page-copy";
import { DubaiReraPremiumHeroBand } from "@/components/dubai-rera/dubai-rera-premium-hero";
import { DubaiReraPremiumPanel } from "@/components/dubai-rera/dubai-rera-premium-panel";
import { DubaiReraPremiumStyles } from "@/components/dubai-rera/dubai-rera-premium-styles";
import {
  DUBAI_RERA_CURATED_BANK_ITEM_COUNT,
  DUBAI_RERA_DECK_HERO_HEADLINE,
  dubaiPremium,
  dubaiReraCompactExamPassCheckoutLabel,
  dubaiReraDeckHeroLead,
  isDubaiReraBrokerDeckSlug,
} from "@/lib/dubai-rera-broker-premium";
import { getMockExamConfig } from "@/lib/mock-exams/configs";
import { headerDeckCtaLabel } from "@/lib/mock-exams/checkout-cta-labels";
import {
  buildDeckSeoDescription,
  buildDeckSeoHeadline,
  buildDeckSeoKeywords,
  buildDeckSeoMetaDescription,
  buildDeckSeoTitle,
  getDeckLinkedMock,
  getDeckSeoProfile,
} from "@/lib/deck-seo";
import { buildFrExamenCiviqueDeckPageJsonLd } from "@/lib/fr-examen-civique-jsonld";
import { getDeckCoverUrl } from "@/lib/deck-media";
import { buildDeckPageJsonLd } from "@/lib/product-jsonld";
import {
  buildDeckHeroDeliveryLine,
  buildDeckHeroExamPassDeliveryLine,
} from "@/lib/deck-hero-delivery-line";
import { deepScrubBuyerPayload } from "@/lib/public-buyer-wire";
import { publicDeckCheckoutPath, scrubExamPassBuyerSurface } from "@/lib/public-buy-surfaces";
import { resolveExamSkuFromDeckSlug } from "@/lib/exam-sku";
import { snapshotExamSkuAccess } from "@/lib/exam-sku-access";
import {
  VISIBLE_FAQ_COUNT,
  VISIBLE_FAQ_COUNT_WITH_EXAM,
  deckMoreAboutHint,
  splitFaqs,
} from "@/lib/page-layout";
import { hreflangAlternates } from "@/lib/hreflang-alternates";
import { deckRobots, finalize, leafPageTitle } from "@/lib/seo";
import { buildSocialMetadata } from "@/lib/social-metadata";
import { renderInlineMarkdown } from "@/lib/simple-markdown";
import {
  freeMockLinkNote,
  freeMockStartLabel,
  resolveFreeQuestionCount,
} from "@/lib/mock-exams/free-diagnostic";
import {
  feederDeckSlugForPassPack,
  passPackOfferForDeck,
} from "@/lib/mock-exams/pass-pack-for-deck";
import {
  FLANDERS_MO_DECK_EXAM_CYCLE,
  FLANDERS_MO_DECK_FACTS_DELIVERY,
  FLANDERS_MO_DECK_HOW_IT_WORKS_PASS,
  FLANDERS_MO_DECK_POST_SAMPLES_LINE,
  FLANDERS_MO_INTEGRATION_LABEL,
  isFlandersMoDeckSlug,
} from "@/lib/flanders-mo-purchase-path";
import {
  FR_EXAMEN_CIVIQUE_CHECKOUT_BUTTON,
  FR_EXAMEN_CIVIQUE_HEADER_CTA,
  FR_EXAMEN_CIVIQUE_INTEGRATION_LABEL,
  FR_EXAMEN_CIVIQUE_EXAM_CYCLE,
  FR_EXAMEN_CIVIQUE_UNOFFICIAL_NOTE,
  isFrExamenCiviqueDeckSlug,
} from "@/lib/fr-examen-civique-purchase-path";

export const revalidate = 3600;

export function generateStaticParams() {
  return [...catalogAvailableDecks, ...catalogPlannedDecks].map((deck) => ({
    slug: deck.slug,
  }));
}

async function resolveDeckPage(slug: string): Promise<Deck | null> {
  const priced = await getPricedDeckBySlug(slug);
  if (priced) return priced;

  const deck = getDeckBySlug(slug);
  return deck?.status === "planned" ? deck : null;
}

export async function generateMetadata({
  params,
}: {
  params: Promise<{ slug: string }>;
}): Promise<Metadata> {
  const { slug } = await params;
  const deck = await resolveDeckPage(slug);

  if (!deck) {
    return { title: "Deck not found" };
  }

  const image = getDeckCoverUrl(deck);
  const seoTitle = buildDeckSeoTitle(deck);
  const title = leafPageTitle(seoTitle);
  const description = buildDeckSeoMetaDescription(deck);
  const keywords = buildDeckSeoKeywords(deck);
  const examProfile = getExamFactsProfileForDeck(deck.slug);
  const linkedMockForMeta = getDeckLinkedMock(deck.slug);
  const robots = deckRobots(deck);
  const frDeck = isFrExamenCiviqueDeckSlug(deck.slug);
  const flandersDeck = isFlandersMoDeckSlug(deck.slug);
  const deckHreflangLocale = frDeck ? "fr-FR" : flandersDeck ? "nl-BE" : null;
  const frLocaleMeta = frDeck ? getDeckSeoProfile(deck).localeMeta?.["fr-FR"] : null;
  const frSocialDescription = frLocaleMeta?.description
    ? scrubExamPassBuyerSurface(frLocaleMeta.description, { deckSlug: deck.slug })
  : undefined;

  return withAiMetadata(
    finalize({
      title,
      description,
      keywords,
      ...(robots ? { robots } : {}),
      alternates: {
        canonical: `/decks/${deck.slug}`,
        ...(deckHreflangLocale
          ? { languages: hreflangAlternates(deckHreflangLocale, `/decks/${deck.slug}`) }
          : {}),
      },
      ...buildSocialMetadata({
        title: frLocaleMeta?.title ?? seoTitle,
        description: frSocialDescription ?? description,
        path: `/decks/${deck.slug}`,
        image,
        imageAlt: frDeck ? "Aperçu deck examen civique" : `${deck.shortName} exam prep preview`,
        ...(frDeck ? { locale: "fr_FR" } : {}),
      }),
    }),
    {
      aiDescription: buildDeckAiDescription(deck, examProfile, linkedMockForMeta),
      aiCategory: buildDeckAiCategory(deck),
      path: `/decks/${deck.slug}`,
    },
  );
}

function topicMatchesRepairFocus(topicName: string, focusIds: string[]): boolean {
  if (focusIds.length === 0) return false;
  const normalized = topicName.toLowerCase();
  return focusIds.some(
    (id) =>
      normalized.includes(id.replace(/-/g, " ")) ||
      normalized.includes(id) ||
      id.split("-").every((token) => token.length > 2 && normalized.includes(token)),
  );
}

export default async function DeckPage({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;
  // Repair deep-links (?topics=) are handled client-side so this page stays ISR/cacheable.
  const repairTopicIds: string[] = [];
  const deck = await resolveDeckPage(slug);

  if (!deck) {
    notFound();
  }

  const dubaiChrome = isDubaiReraBrokerDeckSlug(deck.slug);

  const isPlanned = deck.status === "planned";
  const availableDeck = !isPlanned ? (deck as AvailableDeck) : null;
  const priceLabel = availableDeck ? formatDeckPriceLabel(availableDeck) : "Coming soon";
  const checkoutCtaLabel = availableDeck
    ? isFrExamenCiviqueDeckSlug(deck.slug)
      ? FR_EXAMEN_CIVIQUE_CHECKOUT_BUTTON
      : getDeckCheckoutCtaLabel(
          { ...availableDeck, shortName: getDeckPageCheckoutName(availableDeck) },
          priceLabel,
        )
    : "Notify me when Anki launches";
  const examPassPriceHeadline = availableDeck
    ? examPassHeroPriceHeadline({ deckSlug: deck.slug })
    : undefined;
  const practiceMock = getDeckPracticeMock(deck.slug);
  const dubaiMockConfig =
    dubaiChrome && practiceMock ? getMockExamConfig(practiceMock.slug) : undefined;
  const dubaiHeroLead =
    dubaiMockConfig &&
    dubaiReraDeckHeroLead(
      DUBAI_RERA_CURATED_BANK_ITEM_COUNT,
      dubaiMockConfig.questionCount,
      resolveFreeQuestionCount(dubaiMockConfig),
    );
  const standaloneExamSku = resolveExamSkuFromDeckSlug(deck.slug);
  const examAccessSnap =
    practiceMock
      ? await snapshotExamSkuAccess(practiceMock.slug)
      : standaloneExamSku && !standaloneExamSku.mockSlug
        ? await snapshotExamSkuAccess(standaloneExamSku.examSlug)
        : null;
  const examAccessUi = examAccessSnap ? { examPassActive: examAccessSnap.examPassActive } : null;
  const deckCheckoutPath =
    availableDeck && availableDeck.checkoutProvider !== "App Store"
      ? publicDeckCheckoutPath(availableDeck)
      : null;
  const resolvedDeckCheckoutPath = deckCheckoutPath ?? null;
  const hideDeckBuyCta =
    Boolean(examAccessUi?.examPassActive) || isLegacyStorefrontDeckSlug(deck.slug);
  const mockFirst = isMockFirstDeckPage(deck.slug);
  const companionDeck = getCompanionDeck(deck.slug);
  const pricedCompanionDeck =
    !isPlanned && companionDeck ? await getPricedDeckBySlug(companionDeck.slug) : null;
  const passPackMeta = passPackOfferForDeck(deck.slug);
  const pricedPassPack =
    !isPlanned && passPackMeta ? await getPricedDeckBySlug(passPackMeta.packSlug) : null;
  const feederDeckSlug = feederDeckSlugForPassPack(deck.slug);
  const pricedFeederDeck =
    !isPlanned && feederDeckSlug ? await getPricedDeckBySlug(feederDeckSlug) : null;
  const examFactsProfileRaw = getExamFactsProfileForDeck(deck.slug);
  const examFactsProfile = examFactsProfileRaw
    ? scrubEurozoneExamFactsProfile(examFactsProfileRaw, deck.slug)
    : null;
  const secondaryCta = practiceMock
    ? {
        href: `/mock-exams/${practiceMock.slug}`,
        label: `Free ${deck.shortName} practice test`,
      }
    : deck.format === "PDF"
      ? {
          href: "/mock-exams/servsafe-manager-mock",
          label: "Try free practice test",
        }
      : deck.slug === "cfa-level-1-anki-deck"
        ? {
            href: "/how-to-import-cfa-anki-deck",
            label: "How to import",
          }
        : {
            href: "/anki-starter-kit",
            label: "Anki starter kit",
          };

  const freeQuestionCount = practiceMock ? resolveFreeQuestionCount(practiceMock) : 0;
  const examSkuHasDeck = resolveExamSkuFromDeckSlug(deck.slug)?.hasDeck ?? true;
  const deckHeroDeliveryLine =
    availableDeck && resolvedDeckCheckoutPath
      ? resolvedDeckCheckoutPath.includes("kind=exam_pass") &&
        !isFlandersMoDeckSlug(availableDeck.slug) &&
        !isFrExamenCiviqueDeckSlug(availableDeck.slug)
        ? buildDeckHeroExamPassDeliveryLine(examSkuHasDeck)
        : buildDeckHeroDeliveryLine(availableDeck, resolvedDeckCheckoutPath)
      : "";

  const sectionEvents = [
    ...(practiceMock
      ? [{ selector: "#how-it-works", name: "mock_landing_view" as const }]
      : []),
    { selector: "#facts", name: "product_facts_view" as const },
    { selector: "#topic-matrix", name: "topic_matrix_view" as const },
    { selector: "#sample-cards", name: "sample_cards_view" as const },
    { selector: "#how-this-compares", name: "positioning_view" as const },
    { selector: "#exam-facts", name: "exam_facts_view" as const },
    { selector: "#faq", name: "faq_view" as const },
  ];

  const mergedFaqs = buildMergedDeckFaqs(deck);
  const shownExamQuestions = new Set(
    (examFactsProfile?.candidate_qa ?? []).map((item) => item.q.trim().toLowerCase()),
  );
  const dedupedFaqs = mergedFaqs.filter(
    (faq) => !shownExamQuestions.has(faq.question.trim().toLowerCase()),
  );
  const { primary: primaryFaqs, extra: extraFaqs } = splitFaqs(
    dedupedFaqs,
    examFactsProfile ? VISIBLE_FAQ_COUNT_WITH_EXAM : VISIBLE_FAQ_COUNT,
  );
  const deckChromeLocale =
    isFrExamenCiviqueDeckSlug(deck.slug)
      ? ("fr" as const)
      : isFlandersMoDeckSlug(deck.slug)
        ? ("nl" as const)
        : eurozonePageChromeLocale({ deckSlug: deck.slug }) ?? undefined;
  const deckCheckoutFooterLine =
    examPassChargesInEuro({ deckSlug: deck.slug }) &&
    (!deckChromeLocale || deckChromeLocale === "en")
      ? publicSiteCheckoutFooterLineForContext({ deckSlug: deck.slug })
      : undefined;

  const shortPitch = getDeckShortPitch(deck);
  const deckEditorial = getDeckEditorialBundle(deck.slug);
  const productNoun = formatProductNoun(deck);
  const deckExamVersion = buildDeckExamVersionModel(deck, examFactsProfile);

  const jsonLd = availableDeck
    ? isFrExamenCiviqueDeckSlug(availableDeck.slug)
      ? buildFrExamenCiviqueDeckPageJsonLd(availableDeck)
      : deepScrubBuyerPayload(buildDeckPageJsonLd(availableDeck))
    : null;
  const relatedStudyPaths = [
    ...(isBuildingCertDeckSlug(deck.slug)
      ? getBuildingClusterStudyPaths(deck.slug)
      : [
          ...(practiceMock
            ? [
                {
                  href: `/mock-exams/${practiceMock.slug}`,
                  label: `${deck.shortName} practice test`,
                  note: `${freeMockLinkNote(practiceMock)} with topic scoring`,
                },
              ]
            : []),
          ...(companionDeck
            ? [
                {
                  href: `/decks/${companionDeck.slug}`,
                  label:
                    companionDeck.format === "PDF" && companionDeck.slug.includes("formula")
                      ? `Matching ${companionDeck.shortName} formula sheet`
                      : companionDeck.shortName,
                  note:
                    deck.format === "PDF"
                      ? "Daily spaced-repetition companion"
                      : companionDeck.format === "PDF" && companionDeck.slug.includes("formula")
                        ? "Printable formula reference"
                        : companionDeck.format === "PDF"
                          ? "Printable study guide companion"
                          : `${companionDeck.shortName} companion`,
                },
              ]
            : []),
          ...(pricedFeederDeck
            ? [
                {
                  href: `/decks/${pricedFeederDeck.slug}`,
                  label: `${pricedFeederDeck.shortName} Anki deck`,
                  note: `Buy Anki alone — ${formatDeckPriceLabel(pricedFeederDeck)}`,
                },
              ]
            : []),
        ]),
  ];

  return (
    <main
      className={dubaiChrome ? dubaiPremium.pageMain : "min-h-screen bg-[#f7f3ea] text-[#18140f]"}
      data-theme={dubaiChrome ? "dubai" : undefined}
      data-dubai-premium={dubaiChrome ? "" : undefined}
    >
      {dubaiChrome ? <DubaiReraPremiumStyles /> : null}
      {jsonLd ? (
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }}
        />
      ) : null}
      {dubaiChrome && practiceMock ? (
        <DubaiReraSiteHeader
          cta={siteHeaderCtaForExamAccess({
            snap: examAccessSnap,
            practiceMockHref: `/mock-exams/${practiceMock.slug}`,
            purchase: deckPageHeaderPurchaseCta({
              deckSlug: deck.slug,
              priceAmount: availableDeck?.price.amount ?? 0,
              pricePending: availableDeck?.pricePending,
            }),
          })}
          examSlug={practiceMock.slug}
          hidePurchaseCta={hideDeckBuyCta}
          initialBadgeLabels={initialSiteHeaderBadgeLabelsFromExamAccess(examAccessSnap)}
          initialExamPassActive={Boolean(examAccessSnap?.examPassActive)}
        />
      ) : (
        <SiteHeader
          cta={
            isFrExamenCiviqueDeckSlug(deck.slug)
              ? { href: "#deck-hero-cta", label: FR_EXAMEN_CIVIQUE_HEADER_CTA }
              : availableDeck && !availableDeck.pricePending && availableDeck.price.amount > 0
                ? {
                    href: "#deck-hero-cta",
                    label: headerDeckCtaLabel(
                      formatCompactUsdAmount(availableDeck.price.amount),
                      deck.slug,
                    ),
                  }
                : { href: "#deck-hero-cta", label: "View this deck" }
          }
        />
      )}
      <FunnelTracker deckSlug={deck.slug} sectionEvents={sectionEvents} source="deck_page" />

      <article
        className="mx-auto w-full max-w-4xl px-6 py-10 pb-28 sm:px-10 lg:px-12"
        data-dubai-premium={dubaiChrome ? "" : undefined}
        data-dubai-surface={dubaiChrome ? "dark" : undefined}
        id="main-content"
        lang={
          isFrExamenCiviqueDeckSlug(deck.slug)
            ? "fr"
            : isFlandersMoDeckSlug(deck.slug)
              ? "nl"
              : undefined
        }
        tabIndex={-1}
      >
        {dubaiChrome ? (
          <DubaiReraPremiumHeroBand>
            <p className={dubaiPremium.eyebrow}>{categoryLabels[deck.category]}</p>
            <BreadcrumbTrail
              className="mt-3 text-sm text-[#c9bfb0]"
              list={buildDeckBreadcrumbList(deck)}
              pageUrl={absoluteUrl(`/decks/${deck.slug}`)}
            />
            <h1 className={`${dubaiPremium.heading} mt-4`}>{DUBAI_RERA_DECK_HERO_HEADLINE}</h1>
            <p className={`${dubaiPremium.lead} mt-6 max-w-3xl`}>
              {dubaiHeroLead ?? renderInlineMarkdown(shortPitch)}
            </p>
          </DubaiReraPremiumHeroBand>
        ) : (
          <>
            <p className="text-sm text-[#1f3a5f]">
              {isFrExamenCiviqueDeckSlug(deck.slug)
                ? FR_EXAMEN_CIVIQUE_INTEGRATION_LABEL
                : isFlandersMoDeckSlug(deck.slug)
                  ? FLANDERS_MO_INTEGRATION_LABEL
                  : categoryLabels[deck.category]}
            </p>
            <BreadcrumbTrail
              className="mt-3 text-sm text-[#5f5749]"
              list={buildDeckBreadcrumbList(deck)}
              pageUrl={absoluteUrl(`/decks/${deck.slug}`)}
            />
            <h1 className="mt-4 text-4xl font-semibold tracking-tight text-balance sm:text-5xl">
              {buildDeckSeoHeadline(deck)}
            </h1>
          </>
        )}

        <div className={dubaiChrome ? "mt-8 max-w-3xl" : "mt-6 max-w-3xl"}>
            {!dubaiChrome ? (
              <p className="text-xl leading-8 text-[#18140f]">{renderInlineMarkdown(shortPitch)}</p>
            ) : null}
            {availableDeck &&
            !isLegacyStorefrontDeckSlug(deck.slug) &&
            availableDeck.checkoutProvider !== "App Store" ? (
              dubaiChrome && practiceMock ? (
                <DubaiDeckHeroBuyBlock
                  checkoutCtaLabel={checkoutCtaLabel}
                  checkoutPath={resolvedDeckCheckoutPath ?? publicDeckCheckoutPath(availableDeck)}
                  deliveryLine={deckHeroDeliveryLine}
                  deckSlug={availableDeck.slug}
                  examAccess={examAccessUi}
                  examPassPriceHeadline={examPassPriceHeadline}
                  examSlugForAccess={practiceMock.slug}
                  practiceMock={{
                    slug: practiceMock.slug,
                    status: practiceMock.status,
                    questionCount: practiceMock.questionCount,
                    freeQuestionCount: practiceMock.freeQuestionCount,
                  }}
                  shortName={availableDeck.shortName}
                />
              ) : dubaiChrome ? null : (
                <DeckHeroBuyBlock
                  checkoutCtaLabel={checkoutCtaLabel}
                  checkoutPath={resolvedDeckCheckoutPath ?? publicDeckCheckoutPath(availableDeck)}
                  deliveryLine={deckHeroDeliveryLine}
                  examPassPriceHeadline={examPassPriceHeadline}
                  deck={{
                    slug: availableDeck.slug,
                    shortName: availableDeck.shortName,
                    facts: { cards: availableDeck.facts.cards },
                  }}
                  examAccess={examAccessUi}
                  practiceMock={
                    practiceMock
                      ? {
                          slug: practiceMock.slug,
                          status: practiceMock.status,
                          questionCount: practiceMock.questionCount,
                          freeQuestionCount: practiceMock.freeQuestionCount,
                        }
                      : undefined
                  }
                  secondaryLink={practiceMock ? undefined : secondaryCta}
                  hasDeck={examSkuHasDeck}
                  priceLabel={priceLabel}
                  productName={
                    deckHasExamPassSurface(deck.slug) && !isFrExamenCiviqueDeckSlug(deck.slug)
                      ? examPassDeckJsonLdProductName(deck)
                      : undefined
                  }
                />
              )
            ) : (
              <>
                <div
                  className="mt-6 flex flex-col gap-3 sm:flex-row sm:flex-wrap"
                  id="deck-hero-cta"
                >
                  {isPlanned ? (
                    <>
                      {practiceMock ? (
                        <Link
                          aria-label={`Try the ${freeMockStartLabel(practiceMock.questionCount, `${deck.shortName} practice test`)}`}
                          className={btnPrimary}
                          href={`/mock-exams/${practiceMock.slug}`}
                        >
                          Try the {freeMockStartLabel(practiceMock.questionCount)}
                        </Link>
                      ) : null}
                      <DeckWaitlistCta
                        compact
                        deckSlug={deck.slug}
                        deckTitle={deck.shortName}
                        mockSlug={practiceMock?.slug}
                      />
                    </>
                  ) : mockFirst && practiceMock ? (
                    <>
                      <Link
                        aria-label={`Try the ${freeMockStartLabel(practiceMock.questionCount, `${deck.shortName} practice test`)}`}
                        className={btnPrimary}
                        href={`/mock-exams/${practiceMock.slug}`}
                      >
                        Try the {freeMockStartLabel(practiceMock.questionCount)}
                      </Link>
                      {hideDeckBuyCta ? (
                        <span className={`${btnSecondary} pointer-events-none opacity-90`} role="status">
                          Exam Pass · active
                        </span>
                      ) : (
                        <TrackedCheckoutLink
                          aria-label={`${checkoutCtaLabel} on ${availableDeck!.checkoutProvider}`}
                          className={btnSecondary}
                          deckSlug={deck.slug}
                          href={availableDeck!.checkoutUrl}
                          source="deck_page_cta"
                        >
                          {checkoutCtaLabel}
                        </TrackedCheckoutLink>
                      )}
                    </>
                  ) : (
                    <>
                      {hideDeckBuyCta ? (
                        <span className={`${btnPrimary} pointer-events-none opacity-90`} role="status">
                          Exam Pass · active
                        </span>
                      ) : (
                        <TrackedCheckoutLink
                          aria-label={`${checkoutCtaLabel} on ${availableDeck!.checkoutProvider}`}
                          className={btnPrimary}
                          deckSlug={deck.slug}
                          href={availableDeck!.checkoutUrl}
                          source="deck_page_cta"
                        >
                          {checkoutCtaLabel}
                        </TrackedCheckoutLink>
                      )}
                      {practiceMock ? (
                        <Link
                          aria-label={`Try the ${freeMockStartLabel(practiceMock.questionCount, `${deck.shortName} practice test`)}`}
                          className={btnSecondary}
                          href={`/mock-exams/${practiceMock.slug}`}
                        >
                          Try the {freeMockStartLabel(practiceMock.questionCount)}
                        </Link>
                      ) : availableDeck?.checkoutProvider === "App Store" ? (
                        <Link
                          className={btnSecondary}
                          href={availableDeck.checkoutUrl}
                          rel="noopener noreferrer"
                          target="_blank"
                        >
                          View on App Store
                        </Link>
                      ) : (
                        <Link className={btnSecondary} href={secondaryCta.href}>
                          {secondaryCta.label}
                        </Link>
                      )}
                    </>
                  )}
                </div>
                {isPlanned ? (
                  <p className="mt-3 text-sm text-[#5f5749]">
                    The deck is not ready yet. The free practice test is.
                  </p>
                ) : null}
              </>
            )}
            {!isPlanned && deck.slug !== "cfa-level-1-anki-deck" ? (
              <DeckPurchaseCountNote slug={deck.slug} />
            ) : null}
        </div>


        {deck.slug === "cfa-level-2-formula-reference-2026" ? (
          <CfaLevel2FormulaPreviewSection />
        ) : null}


        {isPlanned ? (
          <DeckWaitlistCta
            deckSlug={deck.slug}
            deckTitle={deck.shortName}
            mockSlug={practiceMock?.slug}
          />
        ) : null}

        {availableDeck && examSkuHasDeck ? <DeckApkgPendingNotice deck={availableDeck} /> : null}

        {deck.sampleCards.length > 0 ? (
          <DeckSampleCardsSection
            dubaiLightSurface={dubaiChrome}
            format={deck.format}
            sampleCards={deck.sampleCards}
            textOnlyMcq={dubaiChrome}
          />
        ) : null}

        {deckCheckoutPath && practiceMock?.status === "live" ? (
          dubaiChrome ? (
            <DubaiReraPremiumPanel className="mt-10" id="certificate">
              <CertificateLandingSection config={practiceMock} />
            </DubaiReraPremiumPanel>
          ) : (
            <CertificateLandingSection config={practiceMock} />
          )
        ) : null}

        {!dubaiChrome &&
        !isPlanned &&
        availableDeck &&
        availableDeck.checkoutProvider !== "App Store" &&
        deck.sampleCards.length > 0 &&
        examSkuHasDeck ? (
          <section className="mt-10 rounded-3xl border border-[#1f3a5f]/20 bg-[#fffaf0] p-6 sm:p-8">
            <h2 className="text-xl font-semibold tracking-tight">
              {productNoun === "PDF"
                ? "Ready to download the full PDF?"
                : productNoun === "app"
                  ? "Ready to open the full app?"
                  : "Ready to drill with the full deck?"}
            </h2>
            <p className="mt-2 max-w-2xl text-sm leading-7 text-[#5f5749]">
              {isFlandersMoDeckSlug(deck.slug)
                ? FLANDERS_MO_DECK_POST_SAMPLES_LINE
                : `Instant ${deck.format === "PDF" ? "PDF" : ".apkg"} download after ${availableDeck.checkoutProvider} checkout.`}
            </p>
            {hideDeckBuyCta ? (
              <p className="mt-4 text-sm font-medium text-[#1f3a5f]" role="status">
                Exam Pass · active
              </p>
            ) : (
              <TrackedCheckoutLink
                className={`mt-4 ${btnPrimary}`}
                deckSlug={deck.slug}
                href={availableDeck.checkoutUrl}
                source="deck_page_post_samples"
              >
                {checkoutCtaLabel}
              </TrackedCheckoutLink>
            )}
          </section>
        ) : null}

        <CfaFormulaSheetLink slug={deck.slug} />

        {deck.topicCoverage.length > 0 ? (
          <section className="mt-12" id="repair">
            <div id="topic-matrix">
              <h2 className="text-2xl font-semibold tracking-tight">
                {deck.format === "PDF"
                  ? "What is inside the PDF"
                  : isFlandersMoDeckSlug(deck.slug)
                    ? "Coverage by MO theme"
                    : "Coverage by exam topic"}
              </h2>
              {repairTopicIds.length > 0 ? (
                <p className="mt-3 text-sm leading-7 text-[#4f493e]">
                  {isFlandersMoDeckSlug(deck.slug)
                    ? "Highlighted rows match weak topics from your practice test report. Start with those themes in browser study or the included .apkg."
                    : "Highlighted rows match weak topics from your practice test report. Start with those tags in Anki after import."}
                </p>
              ) : null}
              {dubaiChrome ? (
                <p className="mt-3 text-sm leading-7 text-[#4f493e]">
                  Each topic is 25% of our 60-question mock (four equal shares). DLD does not publish
                  official domain weights — treat these as readiness practice, not exam blueprint
                  percentages.
                </p>
              ) : null}
              <div
                className={
                  dubaiChrome
                    ? "dubai-topic-matrix mt-4 rounded-3xl border border-[#c9a962]/25 bg-[#fffaf0] p-1 max-sm:overflow-visible sm:overflow-x-auto"
                    : "mt-4 overflow-x-auto rounded-3xl border border-[#18140f]/15 bg-[#fffaf0]/70"
                }
                data-dubai-light-surface={dubaiChrome ? "" : undefined}
              >
                <table
                  className={
                    dubaiChrome
                      ? "w-full min-w-0 border-collapse text-left max-sm:block max-sm:min-w-0 sm:min-w-[640px]"
                      : "w-full min-w-[640px] border-collapse text-left"
                  }
                >
                  <thead>
                    <tr className="border-b border-[#18140f]/15 font-mono text-xs uppercase tracking-[0.18em] text-[#7a6e5a]">
                      <th className="px-5 py-4 font-medium">
                        {deck.format === "PDF" ? "Section" : "Topic"}
                      </th>
                      <th className="px-5 py-4 font-medium">
                        {deck.format === "PDF"
                          ? "Length"
                          : isFlandersMoDeckSlug(deck.slug)
                            ? "Share of this deck"
                            : "Exam weight"}
                      </th>
                      <th className="px-5 py-4 font-medium">
                        {deck.format === "PDF" ? "What you get" : "Cards"}
                      </th>
                    </tr>
                  </thead>
                  <tbody className="divide-y divide-[#18140f]/10">
                    {deck.topicCoverage.map((topic) => {
                      const focused = topicMatchesRepairFocus(topic.name, repairTopicIds);
                      return (
                        <tr
                          className={focused ? "bg-[#1f3a5f]/8" : undefined}
                          key={topic.name}
                        >
                          <td
                            className="px-5 py-4 font-medium"
                            {...(dubaiChrome
                              ? { "data-label": deck.format === "PDF" ? "Section" : "Topic" }
                              : {})}
                          >
                            {topic.name}
                            {focused ? (
                              <span className="ml-2 font-mono text-[10px] uppercase tracking-[0.14em] text-[#1f3a5f]">
                                Focus
                              </span>
                            ) : null}
                          </td>
                          <td
                            className="px-5 py-4 text-[#4f493e]"
                            {...(dubaiChrome
                              ? {
                                  "data-label":
                                    deck.format === "PDF"
                                      ? "Length"
                                      : isFlandersMoDeckSlug(deck.slug)
                                        ? "Share"
                                        : "Exam weight",
                                }
                              : {})}
                          >
                            {topic.examWeight}
                          </td>
                          <td
                            className="px-5 py-4 text-[#4f493e]"
                            {...(dubaiChrome
                              ? {
                                  "data-label":
                                    deck.format === "PDF" ? "What you get" : "Cards",
                                }
                              : {})}
                          >
                            {topic.cards}
                          </td>
                        </tr>
                      );
                    })}
                  </tbody>
                </table>
              </div>
            </div>
          </section>
        ) : null}

        <section id="facts" className="mt-12">
          <h2 className="text-2xl font-semibold tracking-tight">
            {isFrExamenCiviqueDeckSlug(deck.slug) ? "Fiche produit" : "Product facts"}
          </h2>
          <dl className="mt-4 grid gap-px overflow-hidden rounded-3xl border border-[#18140f]/15 bg-[#18140f]/10 sm:grid-cols-2">
            {(isFrExamenCiviqueDeckSlug(deck.slug)
              ? [
                  ["Cartes", deck.facts.cards],
                  ["Thèmes", deck.facts.topics],
                  ["Format", deck.format],
                  ["Prix", priceLabel],
                  ["Paiement", isPlanned ? "Liste d’attente" : "Paiement sécurisé"],
                  ["Format officiel", FR_EXAMEN_CIVIQUE_EXAM_CYCLE],
                  ["Livraison", "Deck .apkg + mocks sur uniprep2go.study"],
                ]
              : [
                  [deck.format === "PDF" ? "Contents" : "Cards", deck.facts.cards],
                  ["Coverage", deck.facts.topics],
                  [
                    "Format",
                    examSkuHasDeck
                      ? deck.format
                      : "Exam Pass (timed mocks + on-site review)",
                  ],
                  ["Price", priceLabel],
                  ["Checkout", isPlanned ? "Waitlist" : availableDeck?.checkoutProvider],
                  [
                    "Exam cycle",
                    isFlandersMoDeckSlug(deck.slug) ? FLANDERS_MO_DECK_EXAM_CYCLE : deck.facts.examYear,
                  ],
                  [
                    "Delivery",
                    isFlandersMoDeckSlug(deck.slug) ? FLANDERS_MO_DECK_FACTS_DELIVERY : deck.facts.delivery,
                  ],
                ]
            ).map(([label, value]) => (
              <div className="bg-[#fffaf0] px-5 py-4" key={label}>
                <dt className="font-mono text-xs uppercase tracking-[0.18em] text-[#7a6e5a]">
                  {label}
                </dt>
                <dd className="mt-2 font-medium">{value}</dd>
              </div>
            ))}
          </dl>
        </section>

        {practiceMock ? (
          <DeckHowItWorks
            deckShortName={deck.shortName}
            examPassStepBody={
              isFlandersMoDeckSlug(deck.slug) ? FLANDERS_MO_DECK_HOW_IT_WORKS_PASS : undefined
            }
            freeQuestionCount={freeQuestionCount}
            hasDeck={examSkuHasDeck}
            mockSlug={practiceMock.slug}
          >
            {deck.slug === "cfa-level-1-anki-deck" ? (
              <ReportLayoutPreview embedded freeQuestionCount={freeQuestionCount} />
            ) : null}
          </DeckHowItWorks>
        ) : null}

        {deckExamVersion ? <DeckExamVersionBlock model={deckExamVersion} /> : null}

        {/* Exam reference and editorial live behind one toggle so the buy path stays short. */}
        <CollapsibleDetails
          dubaiLightSurface={dubaiChrome}
          hint={dubaiChrome ? dubaiReraDeckMoreAboutHint() : deckMoreAboutHint(deck)}
          id="more-about"
          summary={`More about ${deck.shortName}`}
        >
          <div className="space-y-10 [&_section]:!mt-0">
            {examFactsProfile ? (
              <DeckExamFactsSection deck={deck} profile={examFactsProfile} />
            ) : null}
            {deckEditorial ? <DeckEditorialSection bundle={deckEditorial} /> : null}
            {deckEditorial ? null : (
              <>
                <DeckSeoSections deck={deck} />
                {!dubaiChrome ? <DeckPositioningSection deck={deck} /> : null}
              </>
            )}
            {!dubaiChrome ? <DeckUniqueContentSection deck={deck} /> : null}
            {dubaiChrome ? <DeckPositioningSection deck={deck} /> : null}
          </div>
        </CollapsibleDetails>

        {dedupedFaqs.length > 0 ? (
        <section id="faq" className="mt-12">
          <h2 className="text-xl font-semibold tracking-tight">
            {examFactsProfile
              ? `${examFactsProfile.exam_facts.exam_name} & product FAQ`
              : "FAQ"}
          </h2>
          <div
            className={
              dubaiChrome
                ? "mt-4 divide-y divide-[#18140f]/10 rounded-3xl border border-[#c9a962]/25 bg-[#fffaf0]"
                : "mt-4 divide-y divide-[#18140f]/10 rounded-3xl border border-[#18140f]/15 bg-[#fffaf0]/70"
            }
            data-dubai-light-surface={dubaiChrome ? "" : undefined}
          >
            {primaryFaqs.map((faq) => (
              <article className="p-5" key={faq.question}>
                <h3 className="font-semibold">{faq.question}</h3>
                <p className="mt-2 text-sm leading-7 text-[#5f5749]">{faq.answer}</p>
              </article>
            ))}
          </div>
          {extraFaqs.length > 0 ? (
            <CollapsibleDetails
              className="mt-4"
              dubaiLightSurface={dubaiChrome}
              summary={`More questions (${extraFaqs.length})`}
            >
              <div className="divide-y divide-[#18140f]/10">
                {extraFaqs.map((faq) => (
                  <article className="py-4 first:pt-0 last:pb-0" key={faq.question}>
                    <h3 className="font-semibold">{faq.question}</h3>
                    <p className="mt-2 text-sm leading-7 text-[#5f5749]">{faq.answer}</p>
                  </article>
                ))}
              </div>
            </CollapsibleDetails>
          ) : null}
        </section>
        ) : null}

        {availableDeck &&
        availableDeck.checkoutProvider !== "App Store" &&
        !(dubaiChrome && hideDeckBuyCta) ? (
          dubaiChrome && practiceMock ? (
            <DubaiDeckFinalCta
              checkoutCtaLabel={checkoutCtaLabel}
              checkoutPath={deckCheckoutPath ?? publicDeckCheckoutPath(availableDeck)}
              examAccess={examAccessUi}
              examSlugForAccess={practiceMock.slug}
              freeMockHref={`/mock-exams/${practiceMock.slug}`}
              freeQuestionCount={freeQuestionCount}
              shortName={deck.shortName}
            />
          ) : (
            <DeckFinalCta
              checkoutCtaLabel={checkoutCtaLabel}
              checkoutPath={deckCheckoutPath ?? publicDeckCheckoutPath(availableDeck)}
              examAccess={examAccessUi}
              freeMockHref={practiceMock ? `/mock-exams/${practiceMock.slug}` : undefined}
              freeQuestionCount={practiceMock ? freeQuestionCount : undefined}
              shortName={deck.shortName}
            />
          )
        ) : null}

        <section className="mt-12 space-y-4" id="also-available">
          <h2 className="text-2xl font-semibold tracking-tight">Also available</h2>
          {pricedPassPack && passPackMeta && availableDeck ? (
            <DeckPassPackUpgradeSection passPack={pricedPassPack} />
          ) : null}
        {pricedCompanionDeck && availableDeck ? (
          <DeckCompanionProductSection
            companion={pricedCompanionDeck}
            deck={availableDeck}
            sameBank={isSameBankCompanion(deck.slug)}
            note={getCompanionNote(deck.slug)}
          />
        ) : null}
        {relatedStudyPaths.length > 0 ? (
          <section className="rounded-3xl border border-[#18140f]/10 bg-[#fffaf0]/70 p-5">
            <h3 className="text-lg font-semibold tracking-tight">Related study paths</h3>
            <div className="mt-3 grid gap-3 sm:grid-cols-2">
              {relatedStudyPaths.map((path) => (
                <Link
                  className="rounded-2xl border border-[#18140f]/10 bg-[#f7f3ea] px-4 py-3 transition hover:border-[#1f3a5f]/30"
                  href={path.href}
                  key={`${path.href}-${path.label}`}
                >
                  <span className="block text-sm font-semibold text-[#18140f]">{path.label}</span>
                  <span className="mt-1 block text-xs leading-5 text-[#5f5749]">{path.note}</span>
                </Link>
              ))}
            </div>
          </section>
        ) : null}
        </section>

        <RelatedExamGuidesSection
          deckSlug={deck.slug}
          heading={`Guides for ${deck.shortName}`}
        />

        {deck.slug === "frm-part-1-anki-deck" ? (
          <p className="mt-10 max-w-3xl text-sm leading-6 text-[#4f493e]">
            {withCatalogProductPrices(
              "Compare this Part 1 Anki deck with AnkiWeb, Examius, Bionic Turtle, and AnalystPrep:",
              deck.slug,
            )}{" "}
            <Link
              className="font-medium text-[#1f3a5f] underline-offset-4 hover:underline"
              href="/frm-part-1-anki-compared"
            >
              FRM Part 1 Anki compared
            </Link>
            . Facts checked 13 November 2026.
          </p>
        ) : null}

        <DeckRelatedDecks deck={deck} />

        <section className="mt-10 flex flex-wrap gap-x-4 gap-y-2 text-sm text-[#7a6e5a]">
          {isBuildingCertDeckSlug(deck.slug) ? (
            <Link
              className="underline decoration-[#18140f]/20 underline-offset-4"
              href={`/${BUILDING_CERTIFICATION_HUB_SLUG}`}
            >
              Building certification hub
            </Link>
          ) : null}
          <Link className="underline decoration-[#18140f]/20 underline-offset-4" href={`/#catalog-${deck.category}`}>
            {categoryLabels[deck.category]} catalog
          </Link>
          <Link className="underline decoration-[#18140f]/20 underline-offset-4" href="/">
            Full catalog
          </Link>
        </section>

        {deckExamVersion ? null : (
          <p className="mt-10 text-xs text-[#8a7d68]">
            Last reviewed: {formatLastReviewed(deck.lastUpdated)}.
          </p>
        )}
      </article>

      {dubaiChrome && practiceMock && !hideDeckBuyCta ? (
        <DubaiDeckStickyCheckoutBar
          compactCheckoutLabel
          checkoutCtaLabel={
            isPlanned ? undefined : dubaiReraCompactExamPassCheckoutLabel()
          }
          checkoutPath={
            isPlanned || !availableDeck
              ? undefined
              : deckCheckoutPath ?? publicDeckCheckoutPath(availableDeck)
          }
          checkoutUrl={isPlanned ? undefined : availableDeck?.checkoutUrl}
          deckSlug={deck.slug}
          dismissNearFooter
          examAccess={examAccessUi}
          practiceMockHref={`/mock-exams/${practiceMock.slug}`}
          practiceMockLabel={`Free ${freeQuestionCount}-question diagnostic`}
          practiceMockSlug={practiceMock.slug}
          priceLabel={isPlanned ? "Planned · waitlist" : priceLabel}
          shortName={deck.shortName}
          variant={isPlanned ? "planned" : mockFirst ? "mock-first" : "buy"}
        />
      ) : !dubaiChrome ? (
        <DeckStickyCheckoutBar
          checkoutCtaLabel={isPlanned ? undefined : checkoutCtaLabel}
          checkoutPath={
            isPlanned || !availableDeck
              ? undefined
              : deckCheckoutPath ?? publicDeckCheckoutPath(availableDeck)
          }
          checkoutUrl={isPlanned ? undefined : availableDeck?.checkoutUrl}
          deckSlug={deck.slug}
          examAccess={examAccessUi}
          practiceMockHref={
            practiceMock ? `/mock-exams/${practiceMock.slug}` : undefined
          }
          practiceMockLabel={
            practiceMock ? `Free ${freeQuestionCount}-question diagnostic` : undefined
          }
          practiceMockSlug={practiceMock?.slug}
          priceLabel={isPlanned ? "Planned · waitlist" : priceLabel}
          shortName={deck.shortName}
          variant={isPlanned ? "planned" : mockFirst ? "mock-first" : "buy"}
        />
      ) : null}

      <SiteFooter
        checkoutFooterLine={deckCheckoutFooterLine}
        chromeLocale={deckChromeLocale}
      />
    </main>
  );
}
