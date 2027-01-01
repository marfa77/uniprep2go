import type { Deck } from "@/lib/decks";
import { civicExamPassListPriceLabel } from "@/lib/mock-exams/civic-exam-pass-price-label";
import { getDeckLinkedMock } from "@/lib/deck-seo";
import { absoluteUrl, siteConfig } from "@/lib/site";
import { buildMockSeoTitle } from "@/lib/mock-exams/seo";
import {
  FR_EXAMEN_CIVIQUE_AUDIENCE_LINE,
  FR_EXAMEN_CIVIQUE_DECK_DELIVERY_LINE,
  FR_EXAMEN_CIVIQUE_FORMATION_SITE,
  FR_EXAMEN_CIVIQUE_MOCK_SLUG,
  FR_EXAMEN_CIVIQUE_OFFICIAL_VERIFY,
  FR_EXAMEN_CIVIQUE_RESIDENCE_VERIFY,
  FR_EXAMEN_CIVIQUE_UNOFFICIAL_NOTE,
} from "@/lib/fr-examen-civique-purchase-path";

export const FR_EXAMEN_CIVIQUE_DECK_SEO = {
  title: "Examen civique Anki — 200 cartes + test gratuit 40 Q",
  description: `Deck Anki examen civique : 200 cartes, test gratuit 25 questions, simulateur 40 QCM / 45 min sur le même Exam Pass ${civicExamPassListPriceLabel(FR_EXAMEN_CIVIQUE_MOCK_SLUG, "fr")} à vie. Non officiel.`,
  headline: "Examen civique — deck Anki 200 cartes",
  intro:
    "Révisez les thèmes du livret du citoyen avec 200 cartes question/réponse en français, puis entraînez-vous sur le simulateur chronométré (40 questions, 45 minutes) et le mode cartes sur le site — un seul Exam Pass à vie pour cet examen.",
  audience: FR_EXAMEN_CIVIQUE_AUDIENCE_LINE,
  studyLabel: "cartes Anki examen civique",
} as const;

export function buildFrExamenCiviqueDeckFaqs(deck: Pick<Deck, "slug" | "shortName" | "facts">) {
  const mock = getDeckLinkedMock(deck.slug);
  const mockUrl = absoluteUrl(`/mock-exams/${FR_EXAMEN_CIVIQUE_MOCK_SLUG}`);
  const pageUrl = absoluteUrl(`/decks/${deck.slug}`);
  const cardCount = deck.facts.cards.match(/^\d+/)?.[0] ?? "200";

  return [
    {
      question: "Qu'est-ce que l'Exam Pass pour l'examen civique ?",
      answer: `Un seul achat ${civicExamPassListPriceLabel(FR_EXAMEN_CIVIQUE_MOCK_SLUG, "fr")} à vie sur ${siteConfig.name} : simulateurs illimités 40 questions / 45 minutes, mode cartes sur le site, et deck Anki ${cardCount} cartes (.apkg) pour cet examen. Pas d'abonnement.`,
    },
    {
      question: "Y a-t-il un test examen civique gratuit ?",
      answer: mock
        ? `Oui — ${buildMockSeoTitle(mock)} sur ${mockUrl} : 25 questions gratuites avec rapport par thème, puis le simulateur complet sur l'Exam Pass.`
        : `Oui — test gratuit 25 questions sur ${mockUrl}.`,
    },
    {
      question: "Ce deck remplace-t-il l'examen officiel ?",
      answer:
        "Non. Cartes et simulateur sont un entraînement indépendant inspiré du livret du citoyen. L'inscription officielle se fait dans un centre agréé.",
    },
    {
      question: "Naturalisation ou carte de séjour : ce deck couvre-t-il les deux ?",
      answer: FR_EXAMEN_CIVIQUE_AUDIENCE_LINE,
    },
    {
      question: "Où vérifier le format officiel ?",
      answer: `Service Public — naturalisation (F39426) et titre de séjour (F39530) : 40 QCM, 45 min, 32 bonnes réponses. Formation : ${FR_EXAMEN_CIVIQUE_FORMATION_SITE}`,
    },
  ];
}

export function buildFrExamenCiviqueDeckPageCopy(deck: Deck) {
  return {
    headline: FR_EXAMEN_CIVIQUE_DECK_SEO.headline,
    intro: FR_EXAMEN_CIVIQUE_DECK_SEO.intro,
    audience: FR_EXAMEN_CIVIQUE_DECK_SEO.audience,
    studyLabel: FR_EXAMEN_CIVIQUE_DECK_SEO.studyLabel,
    unofficialNote: FR_EXAMEN_CIVIQUE_UNOFFICIAL_NOTE,
    deliveryLine: FR_EXAMEN_CIVIQUE_DECK_DELIVERY_LINE,
    officialSources: [
      { label: "Service Public — examen civique (naturalisation)", url: FR_EXAMEN_CIVIQUE_OFFICIAL_VERIFY },
      { label: "Service Public — examen civique (titre de séjour)", url: FR_EXAMEN_CIVIQUE_RESIDENCE_VERIFY },
      { label: "Formation civique", url: FR_EXAMEN_CIVIQUE_FORMATION_SITE },
    ],
    faqs: buildFrExamenCiviqueDeckFaqs(deck),
  };
}