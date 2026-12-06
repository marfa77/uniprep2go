import type { Metadata } from "next";
import Link from "next/link";
import Image from "next/image";
import { notFound } from "next/navigation";
import { FunnelTracker, TrackedCheckoutLink } from "@/components/funnel-tracker";
import { LlmFactsStrip } from "@/components/llm/llm-facts-strip";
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
import { DeckPracticeMockSection } from "@/components/decks/deck-practice-mock-section";
import { DeckRelatedDecks } from "@/components/decks/deck-related-decks";
import { DeckSeoSections } from "@/components/decks/deck-seo-sections";
import { DeckUniqueContentSection } from "@/components/decks/deck-unique-content-section";
import { DeckStickyCheckoutBar } from "@/components/decks/deck-sticky-checkout-bar";
import { DeckPurchaseCountNote } from "@/components/decks/deck-purchase-count";
import { ReportLayoutPreview } from "@/components/mock-exams/report-layout-preview";
import { DeckWaitlistCta } from "@/components/decks/deck-waitlist-cta";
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
import { headerDeckCtaLabel } from "@/lib/mock-exams/checkout-cta-labels";
import {
  buildDeckSeoDescription,
  buildDeckSeoHeadline,
  buildDeckSeoKeywords,
  buildDeckSeoMetaDescription,
  buildDeckSeoTitle,
  getDeckLinkedMock,
} from "@/lib/deck-seo";
import { getDeckCoverUrl } from "@/lib/deck-media";
import { buildDeckPageJsonLd } from "@/lib/product-jsonld";
import { deepScrubBuyerPayload } from "@/lib/public-buyer-wire";
import { publicDeckCheckoutPath } from "@/lib/public-buy-surfaces";
import { snapshotExamSkuAccess } from "@/lib/exam-sku-access";
import {
  VISIBLE_FAQ_COUNT,
  VISIBLE_FAQ_COUNT_WITH_EXAM,
  deckMoreAboutHint,
  shouldShowDeckPracticeMockSection,
  splitFaqs,
} from "@/lib/page-layout";
import { deckRobots, finalize, leafPageTitle } from "@/lib/seo";
import { buildSocialMetadata } from "@/lib/social-metadata";
import { renderInlineMarkdown } from "@/lib/simple-markdown";
import {
  FREE_DIAGNOSTIC_QUESTIONS,
  freeMockLinkNote,
  freeMockStartLabel,
} from "@/lib/mock-exams/free-diagnostic";
import {
  feederDeckSlugForPassPack,
  passPackOfferForDeck,
} from "@/lib/mock-exams/pass-pack-for-deck";
import {
  FLANDERS_MO_DECK_EXAM_CYCLE,
  FLANDERS_MO_INTEGRATION_LABEL,
  isFlandersMoDeckSlug,
} from "@/lib/flanders-mo-purchase-path";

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

  return withAiMetadata(
    finalize({
      title,
      description,
      keywords,
      ...(robots ? { robots } : {}),
      alternates: {
        canonical: `/decks/${deck.slug}`,
      },
      ...buildSocialMetadata({
        title: seoTitle,
        description,
        path: `/decks/${deck.slug}`,
        image,
        imageAlt: `${deck.shortName} exam prep preview`,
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

  const isPlanned = deck.status === "planned";
  const availableDeck = !isPlanned ? (deck as AvailableDeck) : null;
  const priceLabel = availableDeck ? formatDeckPriceLabel(availableDeck) : "Coming soon";
  const checkoutCtaLabel = availableDeck
    ? getDeckCheckoutCtaLabel(
        { ...availableDeck, shortName: getDeckPageCheckoutName(availableDeck) },
        priceLabel,
      )
    : "Notify me when Anki launches";
  const linkedMock = getDeckLinkedMock(deck.slug);
  const practiceMock = getDeckPracticeMock(deck.slug);
  const examAccessSnap = practiceMock
    ? await snapshotExamSkuAccess(practiceMock.slug)
    : null;
  const examAccessUi = examAccessSnap ? { examPassActive: examAccessSnap.examPassActive } : null;
  const deckCheckoutPath =
    availableDeck && availableDeck.checkoutProvider !== "App Store"
      ? publicDeckCheckoutPath(availableDeck)
      : null;
  const hideDeckBuyCta = Boolean(examAccessUi?.examPassActive);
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
  const examFactsProfile = getExamFactsProfileForDeck(deck.slug);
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

  const sectionEvents = [
    ...(practiceMock
      ? [{ selector: "#practice-mock", name: "mock_landing_view" as const }]
      : []),
    { selector: "#facts", name: "product_facts_view" as const },
    { selector: "#topic-matrix", name: "topic_matrix_view" as const },
    { selector: "#sample-cards", name: "sample_cards_view" as const },
    { selector: "#how-this-compares", name: "positioning_view" as const },
    { selector: "#exam-facts", name: "exam_facts_view" as const },
    { selector: "#faq", name: "faq_view" as const },
  ];

  const mergedFaqs = buildMergedDeckFaqs(deck);
  const { primary: primaryFaqs, extra: extraFaqs } = splitFaqs(
    mergedFaqs,
    examFactsProfile ? VISIBLE_FAQ_COUNT_WITH_EXAM : VISIBLE_FAQ_COUNT,
  );
  const shortPitch = getDeckShortPitch(deck);
  const deckEditorial = getDeckEditorialBundle(deck.slug);
  const productNoun = formatProductNoun(deck);
  const showPracticeMockSection = practiceMock && shouldShowDeckPracticeMockSection(deck.slug);
  const deckExamVersion = buildDeckExamVersionModel(deck, examFactsProfile);

  const jsonLd = availableDeck ? deepScrubBuyerPayload(buildDeckPageJsonLd(availableDeck)) : null;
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
    <main className="min-h-screen bg-[#f7f3ea] text-[#18140f]">
      {jsonLd ? (
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }}
        />
      ) : null}
      <SiteHeader
        cta={
          availableDeck && !availableDeck.pricePending && availableDeck.price.amount > 0
            ? {
                href: isFlandersMoDeckSlug(deck.slug) ? `#buy` : `/decks/${deck.slug}`,
                label: headerDeckCtaLabel(formatCompactUsdAmount(availableDeck.price.amount)),
              }
            : { href: `/decks/${deck.slug}`, label: "View this deck" }
        }
      />
      <FunnelTracker deckSlug={deck.slug} sectionEvents={sectionEvents} source="deck_page" />

      <article
        className="mx-auto w-full max-w-4xl px-6 py-10 pb-28 sm:px-10 lg:px-12"
        id="main-content"
        tabIndex={-1}
      >
        <p className="text-sm text-[#1f3a5f]">
          {isFlandersMoDeckSlug(deck.slug)
            ? FLANDERS_MO_INTEGRATION_LABEL
            : categoryLabels[deck.category]}
        </p>
        <nav aria-label="Breadcrumb" className="mt-3 text-sm text-[#5f5749]">
          <ol className="flex flex-wrap items-center gap-2">
            <li>
              <Link className="hover:text-[#18140f] hover:underline" href="/">
                Home
              </Link>
            </li>
            <li aria-hidden="true">/</li>
            <li>
              <Link
                className="hover:text-[#18140f] hover:underline"
                href={
                  isFlandersMoDeckSlug(deck.slug)
                    ? "/mock-exams/v/citizenship"
                    : `/decks#catalog-${deck.category}`
                }
              >
                {isFlandersMoDeckSlug(deck.slug)
                  ? FLANDERS_MO_INTEGRATION_LABEL
                  : categoryLabels[deck.category]}
              </Link>
            </li>
            <li aria-hidden="true">/</li>
            <li className="text-[#18140f]">{deck.shortName}</li>
          </ol>
        </nav>
        <h1 className="mt-4 text-4xl font-semibold tracking-tight text-balance sm:text-5xl">
          {buildDeckSeoHeadline(deck)}
        </h1>

        {deck.slug === "nebosh-anki-deck" ? (
          <p className="mt-6 max-w-3xl text-base leading-7 text-[#4f493e]">
            <Link
              className="font-medium text-[#1f3a5f] underline-offset-4 hover:underline"
              href="/mock-exams/nebosh-readiness-check"
            >
              Free NEBOSH IGC mock test (25 questions)
            </Link>
            {" "}
            — knowledge-only MCQ diagnostic, not an official GIC1 open-book paper or GIC2 practical.
          </p>
        ) : null}
        {deck.slug === "cfa-level-1-anki-deck" ? (
          <p className="mt-6 max-w-3xl text-base leading-7 text-[#4f493e]">
            Start with the{" "}
            <Link
              className="font-medium text-[#1f3a5f] underline-offset-4 hover:underline"
              href="/mock-exams/cfa-level-1-readiness-check"
            >
              CFA Level 1 practice test
            </Link>{" "}
            (25 questions free, no signup) before you buy the deck. Bundle deck + formula PDF in the{" "}
            <Link
              className="font-medium text-[#1f3a5f] underline-offset-4 hover:underline"
              href="/decks/cfa-level-1-pass-pack"
            >
              CFA Level 1 Pass Pack
            </Link>
            .
          </p>
        ) : null}
        {deck.slug === "cfa-level-1-pass-pack" ? (
          <p className="mt-6 max-w-3xl text-base leading-7 text-[#4f493e]">
            Run the{" "}
            <Link
              className="font-medium text-[#1f3a5f] underline-offset-4 hover:underline"
              href="/mock-exams/cfa-level-1-readiness-check"
            >
              CFA Level 1 practice test
            </Link>{" "}
            first for topic scores, then download both files in this pack. Singles:{" "}
            <Link
              className="font-medium text-[#1f3a5f] underline-offset-4 hover:underline"
              href="/decks/cfa-level-1-anki-deck"
            >
              CFA L1 Anki deck
            </Link>
            .
          </p>
        ) : null}
        {deck.slug === "ptcb-2026-pass-pack" ? (
          <p className="mt-6 max-w-3xl text-base leading-7 text-[#4f493e]">
            Timed PTCE readiness:{" "}
            <Link
              className="font-medium text-[#1f3a5f] underline-offset-4 hover:underline"
              href="/mock-exams/ptcb-pharmacy-technician-mock"
            >
              PTCB practice test
            </Link>
            . Singles:{" "}
            <Link
              className="font-medium text-[#1f3a5f] underline-offset-4 hover:underline"
              href="/decks/ptcb-pharmacy-technician-anki-deck"
            >
              PTCB Anki deck
            </Link>
            .
          </p>
        ) : null}

        <div className="mt-6 max-w-3xl">
            <p className="text-xl leading-8 text-[#18140f]">{renderInlineMarkdown(shortPitch)}</p>
            {availableDeck && availableDeck.checkoutProvider !== "App Store" ? (
              <DeckHeroBuyBlock
                checkoutCtaLabel={checkoutCtaLabel}
                checkoutPath={deckCheckoutPath ?? publicDeckCheckoutPath(availableDeck)}
                deck={availableDeck}
                examAccess={examAccessUi}
                practiceMock={practiceMock}
                secondaryLink={practiceMock ? undefined : secondaryCta}
              />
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
                    Anki deck planned — free practice test is live now. Waitlist pings the founder in
                    Telegram.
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

        {deck.slug === "cfa-level-1-anki-deck" ? <ReportLayoutPreview /> : null}

        <LlmFactsStrip
          deck={deck}
          linkedMock={linkedMock}
          profile={examFactsProfile}
          variant="deck"
        />

        {pricedPassPack && passPackMeta && availableDeck ? (
          <DeckPassPackUpgradeSection passPack={pricedPassPack} savingsNote={passPackMeta.savingsNote} />
        ) : null}

        {isPlanned ? (
          <DeckWaitlistCta
            deckSlug={deck.slug}
            deckTitle={deck.shortName}
            mockSlug={practiceMock?.slug}
          />
        ) : null}

        {availableDeck ? <DeckApkgPendingNotice deck={availableDeck} /> : null}

        {deckExamVersion ? <DeckExamVersionBlock model={deckExamVersion} /> : null}

        {showPracticeMockSection ? (
          <div id="practice-mock">
            <DeckPracticeMockSection
              companionMock={mockFirst}
              deck={deck}
              mock={practiceMock}
            />
          </div>
        ) : null}

        {deck.sampleCards.length > 0 ? (
          <section id="sample-cards" className="mt-12">
            <h2 className="text-2xl tracking-tight">
              {deck.format === "PDF" ? "PDF previews" : "Card inspection"}
            </h2>
            {deck.format === "PDF" ? null : (
              <p className="mt-2 text-sm text-muted">{deck.sampleCards.length} of the shipped cards.</p>
            )}
            {deck.format === "PDF" ? (
              <p className="mt-2 max-w-2xl text-sm leading-7 text-[#5f5749]">
                Real excerpts from the PDF so you can judge layout and depth before checkout.
              </p>
            ) : null}
            <div className="mt-5 space-y-6">
              {deck.sampleCards.map((card) => (
                <article
                  className={
                    deck.format === "PDF"
                      ? "overflow-hidden rounded-3xl border border-[#18140f]/15 bg-[#fffaf0]"
                      : "overflow-hidden rounded-3xl border border-[#18140f]/15 bg-[#fffaf0]"
                  }
                  key={`${card.question}-${card.imageUrl}-${card.audioUrl ?? ""}`}
                >
                  {deck.format === "PDF" ? (
                    <div className="border-b border-[#18140f]/10 p-5 sm:p-6">
                      <h3 className="text-xl font-semibold leading-tight">{card.question}</h3>
                      <p className="mt-3 max-w-2xl text-sm leading-7 text-[#5f5749]">{card.answer}</p>
                    </div>
                  ) : null}
                  {card.imageUrl ? (
                    <div
                      className={
                        deck.format === "PDF"
                          ? "flex max-h-[700px] items-start justify-center overflow-hidden bg-[#f6efe8] p-3 sm:p-5"
                          : "bg-[#f6efe8] p-3 sm:p-4"
                      }
                    >
                      {deck.format === "PDF" ? (
                        <Image
                          alt={`PDF preview: ${card.question}`}
                          className="h-auto w-full rounded-2xl"
                          height={1780}
                          sizes="(max-width: 1024px) 100vw, 896px"
                          src={card.imageUrl}
                          width={2200}
                        />
                      ) : (
                        <img
                          alt={`Sample Anki card: ${card.question}`}
                          className="mx-auto h-auto w-full rounded-xl"
                          decoding="async"
                          loading="lazy"
                          src={card.imageUrl}
                        />
                      )}
                    </div>
                  ) : (
                    <div className="flex min-h-48 items-center justify-center bg-gradient-to-br from-[#f4dccf] via-[#fff8f0] to-[#f6efe8] px-6 py-10 text-center">
                      <p className="text-2xl font-semibold text-[#18140f]">{card.question}</p>
                    </div>
                  )}
                  {deck.format !== "PDF" ? (
                    <div className="space-y-4 p-5">
                      <p className="text-xs uppercase tracking-[0.14em] text-muted">Front</p>
                      <h3 className="text-lg">{card.question}</h3>
                      <p className="text-xs uppercase tracking-[0.14em] text-muted">Back</p>
                      <p className="text-sm leading-7 text-muted">{card.answer}</p>
                      {card.audioUrl ? (
                        <audio controls preload="metadata" src={card.audioUrl} className="mt-4 h-10 w-full">
                          Your browser does not support the audio element.
                        </audio>
                      ) : null}
                      {card.audioUrlEs ? (
                        <div className="mt-4 space-y-2">
                          <p className="text-xs font-medium uppercase tracking-[0.18em] text-[#8a7d68]">
                            Spanish audio
                          </p>
                          <audio controls preload="metadata" src={card.audioUrlEs} className="h-10 w-full">
                            Your browser does not support the audio element.
                          </audio>
                        </div>
                      ) : null}
                      {card.audioUrlIt ? (
                        <div className="mt-4 space-y-2">
                          <p className="text-xs font-medium uppercase tracking-[0.18em] text-[#8a7d68]">
                            Italian audio
                          </p>
                          <audio controls preload="metadata" src={card.audioUrlIt} className="h-10 w-full">
                            Your browser does not support the audio element.
                          </audio>
                        </div>
                      ) : null}
                    </div>
                  ) : null}
                </article>
              ))}
            </div>
          </section>
        ) : null}

        {!isPlanned &&
        availableDeck &&
        availableDeck.checkoutProvider !== "App Store" &&
        deck.sampleCards.length > 0 ? (
          <section className="mt-10 rounded-3xl border border-[#1f3a5f]/20 bg-[#fffaf0] p-6 sm:p-8">
            <h2 className="text-xl font-semibold tracking-tight">
              {productNoun === "PDF"
                ? "Ready to download the full PDF?"
                : productNoun === "app"
                  ? "Ready to open the full app?"
                  : "Ready to drill with the full deck?"}
            </h2>
            <p className="mt-2 max-w-2xl text-sm leading-7 text-[#5f5749]">
              Instant {deck.format === "PDF" ? "PDF" : ".apkg"} download after {availableDeck.checkoutProvider}{" "}
              checkout.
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

        {pricedCompanionDeck && availableDeck ? (
          <DeckCompanionProductSection
            companion={pricedCompanionDeck}
            deck={availableDeck}
            sameBank={isSameBankCompanion(deck.slug)}
            note={getCompanionNote(deck.slug)}
          />
        ) : null}

        <section id="facts" className="mt-12">
          <h2 className="text-2xl font-semibold tracking-tight">Product facts</h2>
          <dl className="mt-4 grid gap-px overflow-hidden rounded-3xl border border-[#18140f]/15 bg-[#18140f]/10 sm:grid-cols-2">
            {[
              [deck.format === "PDF" ? "Contents" : "Cards", deck.facts.cards],
              ["Coverage", deck.facts.topics],
              ["Format", deck.format],
              ["Price", priceLabel],
              ["Checkout", isPlanned ? "Waitlist" : availableDeck?.checkoutProvider],
              [
                "Exam cycle",
                isFlandersMoDeckSlug(deck.slug) ? FLANDERS_MO_DECK_EXAM_CYCLE : deck.facts.examYear,
              ],
              ["Delivery", deck.facts.delivery],
            ].map(([label, value]) => (
              <div className="bg-[#fffaf0] px-5 py-4" key={label}>
                <dt className="font-mono text-xs uppercase tracking-[0.18em] text-[#7a6e5a]">
                  {label}
                </dt>
                <dd className="mt-2 font-medium">{value}</dd>
              </div>
            ))}
          </dl>
        </section>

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
                  Highlighted rows match weak topics from your readiness-check repair plan — prioritize
                  those tags in Anki after import.
                </p>
              ) : null}
              <div className="mt-4 overflow-x-auto rounded-3xl border border-[#18140f]/15 bg-[#fffaf0]/70">
                <table className="w-full min-w-[640px] border-collapse text-left">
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
                          <td className="px-5 py-4 font-medium">
                            {topic.name}
                            {focused ? (
                              <span className="ml-2 font-mono text-[10px] uppercase tracking-[0.14em] text-[#1f3a5f]">
                                Focus
                              </span>
                            ) : null}
                          </td>
                          <td className="px-5 py-4 text-[#4f493e]">{topic.examWeight}</td>
                          <td className="px-5 py-4 text-[#4f493e]">{topic.cards}</td>
                        </tr>
                      );
                    })}
                  </tbody>
                </table>
              </div>
            </div>
          </section>
        ) : null}

        {examFactsProfile ? (
          <DeckExamFactsSection deck={deck} profile={examFactsProfile} />
        ) : null}

        {deckEditorial ? <DeckEditorialSection bundle={deckEditorial} /> : null}

        <CollapsibleDetails
          hint={deckMoreAboutHint(deck)}
          id="more-about"
          summary={`More about ${deck.shortName}`}
        >
          <div className="space-y-10 [&_section]:!mt-0">
            <DeckSeoSections deck={deck} />
            <DeckPositioningSection deck={deck} />
            <DeckUniqueContentSection deck={deck} />
          </div>
        </CollapsibleDetails>

        <section id="faq" className="mt-8">
          <h2 className="text-xl font-semibold tracking-tight">
            {examFactsProfile
              ? `${examFactsProfile.exam_facts.exam_name} & product FAQ`
              : "FAQ"}
          </h2>
          <div className="mt-4 divide-y divide-[#18140f]/10 rounded-3xl border border-[#18140f]/15 bg-[#fffaf0]/70">
            {primaryFaqs.map((faq) => (
              <article className="p-5" key={faq.question}>
                <h3 className="font-semibold">{faq.question}</h3>
                <p className="mt-2 text-sm leading-7 text-[#5f5749]">{faq.answer}</p>
              </article>
            ))}
          </div>
          {extraFaqs.length > 0 ? (
            <CollapsibleDetails className="mt-4" summary={`More questions (${extraFaqs.length})`}>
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

        {relatedStudyPaths.length > 0 ? (
          <section className="mt-8 rounded-3xl border border-[#18140f]/10 bg-[#fffaf0]/70 p-5">
            <h2 className="text-lg font-semibold tracking-tight">Also useful</h2>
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

        <RelatedExamGuidesSection
          deckSlug={deck.slug}
          heading={`Guides for ${deck.shortName}`}
        />

        {deck.slug === "frm-part-1-anki-deck" ? (
          <p className="mt-10 max-w-3xl text-sm leading-6 text-[#4f493e]">
            {withCatalogProductPrices(
              "Compare this $23 Part 1 Anki file with AnkiWeb, Examius, Bionic Turtle, and AnalystPrep:",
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

      <DeckStickyCheckoutBar
        checkoutCtaLabel={isPlanned ? undefined : checkoutCtaLabel}
        checkoutPath={
          isPlanned || !availableDeck ? undefined : deckCheckoutPath ?? publicDeckCheckoutPath(availableDeck)
        }
        checkoutUrl={isPlanned ? undefined : availableDeck?.checkoutUrl}
        deckSlug={deck.slug}
        examAccess={examAccessUi}
        practiceMockSlug={practiceMock?.slug}
        practiceMockHref={
          practiceMock ? `/mock-exams/${practiceMock.slug}` : undefined
        }
        practiceMockLabel={
          practiceMock
            ? practiceMock.questionCount > FREE_DIAGNOSTIC_QUESTIONS
              ? `Free ${FREE_DIAGNOSTIC_QUESTIONS}-q diagnostic`
              : `Free ${practiceMock.questionCount}-q test`
            : undefined
        }
        priceLabel={isPlanned ? "Planned · waitlist" : priceLabel}
        shortName={deck.shortName}
        variant={isPlanned ? "planned" : mockFirst ? "mock-first" : "buy"}
      />

      <SiteFooter />
    </main>
  );
}
