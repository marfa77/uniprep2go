import { isDroppedDeckSlug } from "../dropped-decks";
import { getCatalogDeckBySlug, getDeckBySlug } from "../decks";
import { getAllMockExams, getMockExamConfig } from "./configs";
import {
  buildMockExamFaqs,
  buildMockAnswerBlock,
  buildMockSeoDescription,
  buildMockSeoPageCopy,
  getMockSeoProfile,
} from "./seo";
import type { MockAccessMode, MockExamConfig, MockQuestion } from "./types";
import { freeSessionFacts, freeVersionLine } from "./free-diagnostic";
import { curatedCivicJsonLdFreeOffer, hasCuratedPreview } from "./free-preview";
import { getMockOfficialResources } from "./official-resources";
import { isMockExamRunnable } from "./question-bank";
import { getVerticalDefinition } from "./taxonomy";
import { shouldIndexMockExam } from "../seo";
import { deepScrubBuyerPayload } from "../public-buyer-wire";
import { mockFreeAccessPriceLabel, mockFunnelNoticeForLinkedDeck } from "./pricing";
import { isMockPaywallEnabled } from "./mock-pass";
import {
  EXAM_PASS_PRICE_USD,
  EXAM_PASS_PRODUCT_NAME,
  EXAM_PASS_SCOPE_LINE,
} from "./exam-pass-buyer";
import { scrubExamPassBuyerSurface } from "@/lib/public-buy-surfaces";
import {
  examPassPublicCheckoutUrl,
  mockPassLicenseScopeLine,
} from "@/lib/payments-client-checkout";
import { publicDeckCheckoutBySlug } from "@/lib/public-buy-surfaces";
import { absoluteUrl, siteConfig } from "../site";
import { isMockVerticalHubRoutable, mockVerticalHubHref } from "../mock-vertical-hub";
import { civicMockPageUiLocale } from "./civic-mock-ui-slugs";
import { getCivicPageEnrichmentCopy } from "./civic-mock-page-enrichment-copy";
import { buildCivicMockExamFaqs, civicJsonLdExamPassOfferDescription } from "./civic-mock-faq";
import { quizEducationalAlignment, stripMarkupForSchema } from "@/lib/product-jsonld";
import { examPassCheckoutLabelForLocale } from "./mock-result-copy";
import {
  buildExamFactsMarkdownSection,
  getExamFactsProfileForDeck,
} from "../exam-facts";
import { isFrExamenCiviqueMockSlug } from "@/lib/fr-examen-civique-purchase-path";
import { buildFrExamenCiviqueMockPageJsonLd } from "@/lib/fr-examen-civique-jsonld";

export { buildMockExamFaqs } from "./seo";

export function mockExamHubBreadcrumbLabel() {
  return "US exam practice tests";
}

/** Public access_mode for GEO/LLM — never expose internal demand-test naming. */
export function publicMockAccessMode(accessMode: MockAccessMode): string {
  switch (accessMode) {
    case "free_demand_test":
      return "free_timed_mock";
    case "gumroad_license":
      return "paid_activation_key";
    case "coming_soon":
      return "coming_soon";
  }
}

export function buildMockExamFacts(config: MockExamConfig) {
  const linkedDeck = getCatalogDeckBySlug(config.linkedDeckSlug);
  const catalogDeck = getDeckBySlug(config.linkedDeckSlug);
  const droppedDeck = isDroppedDeckSlug(config.linkedDeckSlug);
  const seoIndexed = shouldIndexMockExam(config.slug);
  const seo = getMockSeoProfile(config);
  const pageCopy = buildMockSeoPageCopy(config);
  const official = getMockOfficialResources(config);
  const pricingNote = mockFunnelNoticeForLinkedDeck(
    linkedDeck ??
      (catalogDeck
        ? { status: catalogDeck.status, checkoutUrl: catalogDeck.checkoutUrl }
        : null),
    config,
  );

  return {
    product: seo.headline,
    slug: config.slug,
    type: "practice_test",
    publisher: siteConfig.name,
    seller: linkedDeck?.checkoutSeller ?? "PixID Studio",
    linked_deck_slug: droppedDeck ? null : config.linkedDeckSlug,
    linked_deck_url: droppedDeck ? null : absoluteUrl(`/decks/${config.linkedDeckSlug}`),
    linked_deck_checkout_url: publicDeckCheckoutBySlug(config.linkedDeckSlug),
    linked_deck_status: droppedDeck ? "none" : catalogDeck?.status ?? (linkedDeck ? "available" : "planned"),
    status: config.status,
    index_status: seoIndexed ? "indexed" : "noindex",
    seo_indexed: seoIndexed,
    access_mode: publicMockAccessMode(config.accessMode),
    question_count: config.questionCount,
    duration_minutes: config.durationMinutes,
    pass_threshold_percent: config.passRule.passPercent,
    price: mockFreeAccessPriceLabel,
    pricing_note: pricingNote,
    free_attempts_per_visitor: "unlimited",
    free_questions_order: hasCuratedPreview(config.slug) ? "fixed_preview" : "fixed_all_topics",
    free_question_count: freeSessionFacts(config).freeQuestionCount,
    free_duration_minutes: freeSessionFacts(config).freeDurationMinutes,
    mock_pass: {
      name: EXAM_PASS_PRODUCT_NAME,
      price_usd: EXAM_PASS_PRICE_USD,
      attempts: "unlimited_per_exam",
      scope: mockPassLicenseScopeLine(),
      checkout_url: examPassPublicCheckoutUrl(config.slug) ?? absoluteUrl(`/mock-exams/${config.slug}`),
    },
    exam_body: config.examBody,
    certifier: official.certifier,
    verify_at_url: official.verifyAtUrl,
    official_resources: official.sources,
    vertical_id: config.verticalId,
    family_id: config.familyId,
    search_aliases: config.searchAliases ?? [],
    what_is_exam: pageCopy.whatIsExam,
    administered_by: pageCopy.administeredBy ?? official.certifier,
    official_format: pageCopy.officialFormat ?? null,
    topics: config.topics,
    funnel: {
      step_1: "free_timed_mock",
      step_2: "topic_readiness_report",
      step_3: droppedDeck ? "exam_pass" : "linked_deck_remediation",
      linked_deck_slug: droppedDeck ? null : config.linkedDeckSlug,
      linked_deck_product_url: droppedDeck ? null : absoluteUrl(`/decks/${config.linkedDeckSlug}`),
      linked_deck_checkout_url: publicDeckCheckoutBySlug(config.linkedDeckSlug),
      linked_deck_status: droppedDeck ? "none" : catalogDeck?.status ?? (linkedDeck ? "available" : "planned"),
    },
    report_features: [
      "pass/no-pass readiness verdict",
      "weighted topic diagnosis",
      "pacing analysis",
      "full answer review",
      "study plan for weak topics for no-pass or borderline results",
    ],
    question_source:
      config.questionSourceNote ??
      "Original UniPrep2Go practice items aligned to published topic outlines — not leaked official exam questions.",
    official_source_note: config.officialSourceNote,
    description: buildMockSeoDescription(config),
    disclaimer: config.disclaimer,
    runnable: isMockExamRunnable(config.slug),
    landing_page: absoluteUrl(`/mock-exams/${config.slug}`),
    vertical_page: absoluteUrl(mockVerticalHubHref(config.verticalId)),
    facts_json: absoluteUrl(`/api/facts/${config.slug}`),
    mock_exam_facts_json: absoluteUrl(`/api/mock-exams/${config.slug}`),
    markdown: absoluteUrl(`/mock-exams/${config.slug}/markdown`),
    not_official_exam_material: true,
    last_updated: config.lastUpdated,
  };
}

export function buildMockExamCatalogFacts() {
  const mocks = getAllMockExams();

  return {
    publisher: siteConfig.name,
    catalog_type: "us_exam_practice_tests",
    count: mocks.length,
    mocks: mocks.map((mock) => buildMockExamFacts(mock)),
    catalog_json: absoluteUrl("/api/mock-exams"),
  };
}

export function buildMockExamMarkdown(config: MockExamConfig) {
  const pageUrl = absoluteUrl(`/mock-exams/${config.slug}`);
  const faqs = buildMockExamFaqs(config);
  const facts = buildMockExamFacts(config);
  const seo = getMockSeoProfile(config);
  const pageCopy = buildMockSeoPageCopy(config);
  const official = getMockOfficialResources(config);
  const examFactsProfile = getExamFactsProfileForDeck(config.linkedDeckSlug);
  const examFactsSection = examFactsProfile
    ? `\n${buildExamFactsMarkdownSection(examFactsProfile)}\n`
    : "";
  const officialLinks =
    official.sources.length > 0
      ? official.sources.map((source) => `- [${source.label}](${source.url})`).join("\n")
      : official.verifyAtUrl
        ? `- [Official resources](${official.verifyAtUrl})`
        : "- See the certifying body’s published candidate handbook for current fees and scheduling.";

  const answerBlock = buildMockAnswerBlock(config);

  return `# ${seo.headline}

> ${buildMockSeoDescription(config)}
${answerBlock ? `\n${answerBlock}\n` : ""}
## ${pageCopy.whatIsHeading}

${pageCopy.whatIsExam}

- Administered by: ${pageCopy.administeredBy ?? official.certifier}
${pageCopy.officialFormat ? `- Official format: ${pageCopy.officialFormat}\n` : ""}
## Official certification resources

${official.trustLine}

${officialLinks}

## Product facts

- Slug: ${config.slug}
- Practice test label: ${pageCopy.practiceTestLabel}
- Vertical: ${config.verticalId} (${absoluteUrl(mockVerticalHubHref(config.verticalId))})
- Family: ${config.familyId}
${
    isDroppedDeckSlug(config.linkedDeckSlug)
      ? "- Downloadable deck: none for this exam"
      : `- Linked deck: ${config.linkedDeckSlug}
- Linked deck status: ${facts.linked_deck_status}
- Linked deck checkout: ${facts.linked_deck_checkout_url ?? "waitlist / not on sale yet"}`
  }
- Status: ${config.status}
- Access mode: ${facts.access_mode}
- Questions: ${config.questionCount}
- Duration: ${config.durationMinutes} minutes
- Free version: ${freeVersionLine(config)}
- Free question count: ${facts.free_question_count}
- Free duration: ${facts.free_duration_minutes} minutes
- Pass threshold: ${config.passRule.passPercent}%
- Price: ${mockFreeAccessPriceLabel}
- Pricing note: ${facts.pricing_note}
- Exam Pass: $${EXAM_PASS_PRICE_USD} lifetime for this exam — ${examPassPublicCheckoutUrl(config.slug) ?? pageUrl}
- Exam body: ${config.examBody}
- Search aliases: ${(config.searchAliases ?? []).join(", ") || "n/a"}
- Landing page: ${absoluteUrl(`/mock-exams/${config.slug}`)}
- Facts JSON: ${absoluteUrl(`/api/facts/${config.slug}`)}
- Mock exam facts JSON: ${facts.mock_exam_facts_json}

## About this free practice test

${pageCopy.intro}

- Built for: ${pageCopy.audience}
- Topics: ${pageCopy.topicSummary}

## Report features

- Pass/no-pass readiness verdict
- Weighted topic diagnosis
- Pacing analysis
- Full answer review with explanations
- Linked Anki deck repair plan for no-pass or borderline results

## Question source

${config.questionSourceNote ?? "Original UniPrep2Go practice items aligned to published topic outlines — not leaked official exam questions."}

## Structure

${config.topics
  .map((topic) => {
    const detail =
      typeof topic.questionCount === "number"
        ? `${topic.questionCount} questions`
        : `${topic.weightPercent}% weight`;
    return `- ${topic.label}: ${detail}, target ${topic.targetPercent}%`;
  })
  .join("\n")}

## Official source note

${config.officialSourceNote}
${examFactsSection}
## FAQ

${faqs.map((faq) => `### ${faq.question}\n\n${faq.answer}`).join("\n\n")}

## Disclaimer

${config.disclaimer}
`;
}

export function buildMockExamItemListJsonLd(options?: { indexedOnly?: boolean }) {
  const indexedOnly = options?.indexedOnly ?? false;
  const mocks = getAllMockExams().filter(
    (mock) => !indexedOnly || shouldIndexMockExam(mock.slug),
  );

  return {
    "@type": "ItemList" as const,
    name: "UniPrep2Go free practice tests",
    numberOfItems: mocks.length,
    itemListElement: mocks.map((mock, index) => ({
      "@type": "ListItem" as const,
      position: index + 1,
      name: mock.title,
      url: absoluteUrl(`/mock-exams/${mock.slug}`),
    })),
  };
}

export function buildFeaturedMockItemListJsonLd(slugs: string[]) {
  const bySlug = new Map(getAllMockExams().map((mock) => [mock.slug, mock]));
  const indexedSlugs = slugs.filter((slug) => shouldIndexMockExam(slug));

  return {
    "@type": "ItemList" as const,
    name: "UniPrep2Go featured US licensing practice tests",
    numberOfItems: indexedSlugs.length,
    itemListElement: indexedSlugs.flatMap((slug, index) => {
      const mock = bySlug.get(slug);
      if (!mock) return [];
      return [
        {
          "@type": "ListItem" as const,
          position: index + 1,
          name: mock.title,
          url: absoluteUrl(`/mock-exams/${mock.slug}`),
        },
      ];
    }),
  };
}

/** `workedSamples`: the sample questions whose answers the page shows. Google asks that marked-up answers be visible. */
export function buildMockExamPageJsonLd(config: MockExamConfig, workedSamples: MockQuestion[] = []) {
  if (isFrExamenCiviqueMockSlug(config.slug)) {
    return buildFrExamenCiviqueMockPageJsonLd(config);
  }
  const civicLocale = civicMockPageUiLocale(config.slug);
  const civicEnrichment = civicLocale ? getCivicPageEnrichmentCopy(civicLocale) : null;
  const faqs =
    civicLocale !== null
      ? buildCivicMockExamFaqs(config, civicLocale)
      : buildMockExamFaqs(config);
  const pageUrl = absoluteUrl(`/mock-exams/${config.slug}`);
  const { freeQuestionCount, freeDurationMinutes } = freeSessionFacts(config);
  const mockOffers =
    config.status === "coming_soon"
      ? undefined
      : [
          {
            "@type": "Offer",
            name:
              civicEnrichment?.jsonLdFreeOfferName(freeQuestionCount) ??
              `Free ${freeQuestionCount}-question diagnostic`,
            description:
              hasCuratedPreview(config.slug) && civicLocale
                ? curatedCivicJsonLdFreeOffer(civicLocale, freeQuestionCount, freeDurationMinutes)
                : civicEnrichment?.jsonLdFreeOfferDescription(freeQuestionCount, freeDurationMinutes) ??
                  `${freeVersionLine(config).replace(/^free/, "Free")}. Topic scores and a short answer preview included, Exam or Learn mode.`,
            price: 0,
            priceCurrency: "USD",
            availability: "https://schema.org/InStock",
            url: pageUrl,
          },
          ...(isMockPaywallEnabled()
            ? [
                {
                  "@type": "Offer",
                  name: civicLocale
                    ? examPassCheckoutLabelForLocale(civicLocale, config.slug)
                    : `${EXAM_PASS_PRODUCT_NAME} — this exam`,
                  description: civicLocale
                    ? civicJsonLdExamPassOfferDescription(config, civicLocale)
                    : scrubExamPassBuyerSurface(
                        `${EXAM_PASS_SCOPE_LINE} Stripe checkout on uniprep2go.study.`,
                      ),
                  price: EXAM_PASS_PRICE_USD,
                  priceCurrency: "USD",
                  availability: "https://schema.org/InStock",
                  url: examPassPublicCheckoutUrl(config.slug) ?? pageUrl,
                },
              ]
            : []),
        ];
  const seoDescription = buildMockSeoDescription(config);
  const official = getMockOfficialResources(config);
  const vertical = getVerticalDefinition(config.verticalId);
  const verticalHubPath = mockVerticalHubHref(config.verticalId);
  const verticalUrl = absoluteUrl(verticalHubPath);
  const clusterImage = absoluteUrl(
    `/images/mock-clusters/${vertical?.imageType ?? config.verticalId}.webp`,
  );
  const certifierOrg = {
    "@type": "Organization" as const,
    name: official.certifier,
    ...(official.verifyAtUrl ? { url: official.verifyAtUrl, sameAs: official.verifyAtUrl } : {}),
  };

  return deepScrubBuyerPayload({
    "@context": "https://schema.org",
    "@graph": [
      {
        "@type": "WebPage",
        "@id": `${pageUrl}#webpage`,
        name: config.title,
        description: seoDescription,
        url: pageUrl,
        dateModified: config.lastUpdated,
        primaryImageOfPage: {
          "@type": "ImageObject",
          url: clusterImage,
        },
        isPartOf: {
          "@id": `${siteConfig.url}/#website`,
        },
        about: certifierOrg,
        significantLink: official.sources.map((source) => source.url),
      },
      {
        "@type": "Quiz",
        "@id": `${pageUrl}#quiz`,
        name: config.title,
        description: seoDescription,
        url: pageUrl,
        educationalLevel: "Professional certification prep",
        numberOfQuestions: config.questionCount,
        timeRequired: `PT${freeDurationMinutes}M`,
        about: certifierOrg,
        isAccessibleForFree: config.accessMode === "free_demand_test",
        offers: mockOffers,
        ...(workedSamples.length > 0
          ? {
              educationalAlignment: quizEducationalAlignment(vertical?.label ?? config.title),
              hasPart: workedSamples.map((question) => ({
                "@type": "Question" as const,
                eduQuestionType: "Flashcard",
                text: stripMarkupForSchema(question.prompt),
                acceptedAnswer: {
                  "@type": "Answer" as const,
                  text: stripMarkupForSchema(
                    [
                      question.options.find((option) => option.id === question.correctOptionId)?.text,
                      question.explanation,
                    ]
                      .filter(Boolean)
                      .join(" — "),
                  ),
                },
              })),
            }
          : {}),
      },
      {
        "@type": "FAQPage",
        "@id": `${pageUrl}#faq`,
        mainEntity: faqs.map((faq) => ({
          "@type": "Question",
          name: faq.question,
          acceptedAnswer: {
            "@type": "Answer",
            text: faq.answer,
          },
        })),
      },
      {
        "@type": "BreadcrumbList",
        "@id": `${pageUrl}#breadcrumb`,
        itemListElement: [
          {
            "@type": "ListItem",
            position: 1,
            name: "Home",
            item: siteConfig.url,
          },
          {
            "@type": "ListItem",
            position: 2,
            name: mockExamHubBreadcrumbLabel(),
            item: absoluteUrl("/mock-exams"),
          },
          ...(isMockVerticalHubRoutable(config.verticalId)
            ? [
                {
                  "@type": "ListItem" as const,
                  position: 3,
                  name: vertical?.label ?? config.verticalId,
                  item: verticalUrl,
                },
              ]
            : []),
          {
            "@type": "ListItem",
            position: isMockVerticalHubRoutable(config.verticalId) ? 4 : 3,
            name: config.title,
            item: pageUrl,
          },
        ],
      },
    ],
  });
}

export function getMockExamBySlug(slug: string) {
  return getMockExamConfig(slug);
}
