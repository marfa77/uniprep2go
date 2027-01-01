import type { AvailableDeck } from "@/lib/decks";
import type { MockExamConfig } from "@/lib/mock-exams/types";
import { buildCivicMockExamFaqs } from "@/lib/mock-exams/civic-mock-faq";
import { getMockOfficialResources } from "@/lib/mock-exams/official-resources";
import { getVerticalDefinition } from "@/lib/mock-exams/taxonomy";
import { freeSessionFacts } from "@/lib/mock-exams/free-diagnostic";
import { buildMockBreadcrumbList } from "@/lib/mock-exams/mock-breadcrumb";
import { inlineMarkdownToText } from "@/lib/inline-markdown-text";
import { isMockPaywallEnabled } from "@/lib/mock-exams/mock-pass";
import { EXAM_PASS_PRODUCT_NAME } from "@/lib/mock-exams/exam-pass-buyer";
import { examPassJsonLdPrice } from "@/lib/exam-pass-checkout-pricing";
import { buildDeckPageJsonLd } from "@/lib/product-jsonld";
import { visibleDeckFaqs } from "@/lib/deck-faq";
import { absoluteUrl, siteConfig } from "@/lib/site";
import { buildMockSeoDescription } from "@/lib/mock-exams/seo";
import {
  FR_EXAMEN_CIVIQUE_WHATS_INSIDE,
} from "@/lib/fr-examen-civique-purchase-path";
import { FR_EXAMEN_CIVIQUE_DECK_SEO } from "@/lib/fr-examen-civique-deck-surface";
import { FR_EXAMEN_CIVIQUE_SEO } from "@/lib/fr-examen-civique-mock-surface";

export function buildFrExamenCiviqueMockPageJsonLd(config: MockExamConfig) {
  // The builder the page itself uses.
  const faqs = buildCivicMockExamFaqs(config, "fr");
  const pageUrl = absoluteUrl(`/mock-exams/${config.slug}`);
  const { freeQuestionCount, freeDurationMinutes } = freeSessionFacts(config);
  const seoDescription = buildMockSeoDescription(config);
  const official = getMockOfficialResources(config);
  const vertical = getVerticalDefinition(config.verticalId);
  const clusterImage = absoluteUrl(
    `/images/mock-clusters/${vertical?.imageType ?? config.verticalId}.webp`,
  );
  const certifierOrg = {
    "@type": "Organization" as const,
    name: official.certifier,
    ...(official.verifyAtUrl ? { url: official.verifyAtUrl, sameAs: official.verifyAtUrl } : {}),
  };

  const examPassOffer = examPassJsonLdPrice({ examSlug: config.slug });
  const mockOffers =
    config.status === "coming_soon"
      ? undefined
      : [
          {
            "@type": "Offer",
            name: `Diagnostic gratuit — ${freeQuestionCount} questions`,
            description: `Diagnostic gratuit — ${freeQuestionCount} questions (environ ${freeDurationMinutes} minutes), une tentative sans compte ; simulateur ${config.questionCount} questions sur Exam Pass. Rapport par thème inclus.`,
            price: 0,
            priceCurrency: examPassOffer.priceCurrency,
            availability: "https://schema.org/InStock",
            url: pageUrl,
          },
          ...(isMockPaywallEnabled()
            ? [
                {
                  "@type": "Offer",
                  name: `${EXAM_PASS_PRODUCT_NAME} — cet examen`,
                  description: `${FR_EXAMEN_CIVIQUE_WHATS_INSIDE.priceHeadline} : simulateur ${config.questionCount} questions, retakes illimités, cartes sur le site, deck Anki. Paiement sécurisé sur uniprep2go.study.`,
                  price: examPassOffer.price,
                  priceCurrency: examPassOffer.priceCurrency,
                  availability: "https://schema.org/InStock",
                  url: pageUrl,
                },
              ]
            : []),
        ];

  return {
    "@context": "https://schema.org",
    "@graph": [
      {
        "@type": "WebPage",
        "@id": `${pageUrl}#webpage`,
        name: FR_EXAMEN_CIVIQUE_SEO.headline,
        description: seoDescription,
        url: pageUrl,
        inLanguage: "fr-FR",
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
        "@type": "LearningResource",
        "@id": `${pageUrl}#quiz`,
        name: FR_EXAMEN_CIVIQUE_SEO.headline,
        description: seoDescription,
        url: pageUrl,
        inLanguage: "fr-FR",
        educationalLevel: "Préparation examen civique",
        timeRequired: `PT${freeDurationMinutes}M`,
        about: certifierOrg,
        isAccessibleForFree: config.accessMode === "free_demand_test",
        offers: mockOffers,
      },
      {
        "@type": "FAQPage",
        "@id": `${pageUrl}#faq`,
        inLanguage: "fr-FR",
        mainEntity: faqs.map((faq) => ({
          "@type": "Question",
          name: faq.question,
          acceptedAnswer: {
            "@type": "Answer",
            text: inlineMarkdownToText(faq.answer),
          },
        })),
      },
      buildMockBreadcrumbList(config),
    ],
  };
}

export function buildFrExamenCiviqueDeckPageJsonLd(deck: AvailableDeck) {
  const base = buildDeckPageJsonLd(deck);
  const faqs = visibleDeckFaqs(deck);

  const graph = base["@graph"].map((node) => {
    if (node["@type"] === "WebPage") {
      return {
        ...node,
        name: FR_EXAMEN_CIVIQUE_DECK_SEO.headline,
        description: FR_EXAMEN_CIVIQUE_DECK_SEO.description,
        inLanguage: "fr-FR",
      };
    }
    if (node["@type"] === "FAQPage") {
      return {
        ...node,
        inLanguage: "fr-FR",
        mainEntity: faqs.map((faq) => ({
          "@type": "Question" as const,
          name: faq.question,
          acceptedAnswer: { "@type": "Answer" as const, text: faq.answer },
        })),
      };
    }
    if (node["@type"] === "Product") {
      return { ...node, name: FR_EXAMEN_CIVIQUE_DECK_SEO.headline };
    }
    return node;
  });

  return {
    "@context": "https://schema.org",
    "@graph": graph,
  };
}