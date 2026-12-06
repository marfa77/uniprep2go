import type { AvailableDeck } from "@/lib/decks";
import type { MockExamConfig } from "@/lib/mock-exams/types";
import { buildMockExamFaqs } from "@/lib/mock-exams/seo";
import { getMockOfficialResources } from "@/lib/mock-exams/official-resources";
import { getVerticalDefinition } from "@/lib/mock-exams/taxonomy";
import { freeSessionFacts, freeVersionLine } from "@/lib/mock-exams/free-diagnostic";
import { mockExamHubBreadcrumbLabel } from "@/lib/mock-exams/llm";
import { isMockPaywallEnabled } from "@/lib/mock-exams/mock-pass";
import {
  EXAM_PASS_PRICE_USD,
  EXAM_PASS_PRODUCT_NAME,
} from "@/lib/mock-exams/exam-pass-buyer";
import { examPassPublicCheckoutUrl } from "@/lib/payments-client-checkout";
import { buildDeckPageJsonLd } from "@/lib/product-jsonld";
import { buildMergedDeckFaqs } from "@/lib/deck-faq";
import { absoluteUrl, siteConfig } from "@/lib/site";
import { buildMockSeoDescription } from "@/lib/mock-exams/seo";
import {
  FR_EXAMEN_CIVIQUE_WHATS_INSIDE,
} from "@/lib/fr-examen-civique-purchase-path";
import { FR_EXAMEN_CIVIQUE_DECK_SEO } from "@/lib/fr-examen-civique-deck-surface";
import { FR_EXAMEN_CIVIQUE_SEO } from "@/lib/fr-examen-civique-mock-surface";

export function buildFrExamenCiviqueMockPageJsonLd(config: MockExamConfig) {
  const faqs = buildMockExamFaqs(config);
  const pageUrl = absoluteUrl(`/mock-exams/${config.slug}`);
  const { freeQuestionCount, freeDurationMinutes } = freeSessionFacts(config);
  const seoDescription = buildMockSeoDescription(config);
  const official = getMockOfficialResources(config);
  const vertical = getVerticalDefinition(config.verticalId);
  const verticalUrl = absoluteUrl(`/mock-exams/v/${config.verticalId}`);
  const clusterImage = absoluteUrl(
    `/images/mock-clusters/${vertical?.imageType ?? config.verticalId}.webp`,
  );
  const certifierOrg = {
    "@type": "Organization" as const,
    name: official.certifier,
    ...(official.verifyAtUrl ? { url: official.verifyAtUrl, sameAs: official.verifyAtUrl } : {}),
  };

  const mockOffers =
    config.status === "coming_soon"
      ? undefined
      : [
          {
            "@type": "Offer",
            name: `Diagnostic gratuit — ${freeQuestionCount} questions`,
            description: `Diagnostic gratuit — ${freeQuestionCount} questions (environ ${freeDurationMinutes} minutes), une tentative sans compte ; simulateur ${config.questionCount} questions sur Exam Pass. Rapport par thème inclus.`,
            price: 0,
            priceCurrency: "USD",
            availability: "https://schema.org/InStock",
            url: pageUrl,
          },
          ...(isMockPaywallEnabled()
            ? [
                {
                  "@type": "Offer",
                  name: `${EXAM_PASS_PRODUCT_NAME} — cet examen`,
                  description: `${FR_EXAMEN_CIVIQUE_WHATS_INSIDE.priceHeadline} : simulateur ${config.questionCount} questions, retakes illimités, cartes sur le site, deck Anki. Paiement sécurisé sur uniprep2go.study.`,
                  price: EXAM_PASS_PRICE_USD,
                  priceCurrency: "USD",
                  availability: "https://schema.org/InStock",
                  url: examPassPublicCheckoutUrl(config.slug) ?? pageUrl,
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
        "@type": "Quiz",
        "@id": `${pageUrl}#quiz`,
        name: FR_EXAMEN_CIVIQUE_SEO.headline,
        description: seoDescription,
        url: pageUrl,
        inLanguage: "fr-FR",
        educationalLevel: "Préparation examen civique",
        numberOfQuestions: config.questionCount,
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
            name: "Accueil",
            item: siteConfig.url,
          },
          {
            "@type": "ListItem",
            position: 2,
            name: mockExamHubBreadcrumbLabel(),
            item: absoluteUrl("/mock-exams"),
          },
          {
            "@type": "ListItem",
            position: 3,
            name: vertical?.label ?? config.verticalId,
            item: verticalUrl,
          },
          {
            "@type": "ListItem",
            position: 4,
            name: FR_EXAMEN_CIVIQUE_SEO.headline,
            item: pageUrl,
          },
        ],
      },
    ],
  };
}

export function buildFrExamenCiviqueDeckPageJsonLd(deck: AvailableDeck) {
  const base = buildDeckPageJsonLd(deck);
  const deckUrl = absoluteUrl(`/decks/${deck.slug}`);
  const faqs = buildMergedDeckFaqs(deck);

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
    if (node["@type"] === "Product" && typeof node.description === "string") {
      return {
        ...node,
        name: FR_EXAMEN_CIVIQUE_DECK_SEO.headline,
        description: FR_EXAMEN_CIVIQUE_DECK_SEO.description.replace(
          /\bStripe\b/gi,
          "paiement sécurisé",
        ),
      };
    }
    if (node["@type"] === "BreadcrumbList" && Array.isArray(node.itemListElement)) {
      return {
        ...node,
        itemListElement: node.itemListElement.map((item, index) =>
          index === 0 ? { ...item, name: "Accueil" } : item,
        ),
      };
    }
    return node;
  });

  return {
    "@context": "https://schema.org",
    "@graph": graph,
  };
}