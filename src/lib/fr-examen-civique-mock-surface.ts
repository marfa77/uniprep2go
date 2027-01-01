import { civicExamPassListPriceLabel } from "@/lib/mock-exams/civic-exam-pass-price-label";
import type { MockExamConfig } from "@/lib/mock-exams/types";
import {
  FR_EXAMEN_CIVIQUE_AUDIENCE_LINE,
  FR_EXAMEN_CIVIQUE_FORMATION_SITE,
  FR_EXAMEN_CIVIQUE_MOCK_SLUG,
  FR_EXAMEN_CIVIQUE_OFFICIAL_VERIFY,
  FR_EXAMEN_CIVIQUE_RESIDENCE_VERIFY,
} from "@/lib/fr-examen-civique-purchase-path";
import { freeDiagnosticMinutes, resolveFreeQuestionCount } from "@/lib/mock-exams/free-diagnostic";
import { siteConfig } from "@/lib/site";

export const FR_EXAMEN_CIVIQUE_SEO = {
  title: "Examen civique — test gratuit 40 questions | Naturalisation 2026",
  description:
    `Test d'entraînement examen civique : 25 questions gratuites, puis simulateur 40 QCM / 45 min / 32 bonnes réponses. Deck Anki 200 cartes. Exam Pass ${civicExamPassListPriceLabel(FR_EXAMEN_CIVIQUE_MOCK_SLUG, "fr")} à vie. Non officiel.`,
  headline: "Examen civique — test d'entraînement gratuit",
  intro:
    "Simulateur aligné sur l'examen civique obligatoire depuis le 1ᵉʳ janvier 2026 : 40 questions à choix multiples, 45 minutes maximum, 32 bonnes réponses pour réussir. Commencez par 25 questions gratuites avec rapport par thème.",
  audience: FR_EXAMEN_CIVIQUE_AUDIENCE_LINE,
  practiceTestLabel: "test d'entraînement examen civique",
} as const;

export function buildFrExamenCiviqueMockFaqs(config: MockExamConfig) {
  const freeCount = resolveFreeQuestionCount(config);
  const freeMin = freeDiagnosticMinutes(config);
  const pageUrl = `https://uniprep2go.study/mock-exams/${config.slug}`;

  return [
    {
      question: "Quel est le format officiel de l'examen civique ?",
      answer:
        "40 questions à choix multiples en français, dont des questions de connaissance et de mise en situation, sur support numérique, durée maximale 45 minutes, 32 bonnes réponses sur 40 requises (80 %). Sources : service-public.gouv.fr (F39426 naturalisation, F39530 titre de séjour).",
    },
    {
      question: "Ce test est-il l'examen officiel ?",
      answer:
        "Non. UniPrep2Go propose un entraînement indépendant avec questions originales inspirées du livret du citoyen. L'inscription et la passation officielles se font dans un centre agréé.",
    },
    {
      question: "L'examen civique remplace-t-il le test de français ?",
      answer:
        "Non. La naturalisation exige aussi un niveau B2 oral et écrit (preuve distincte). Les premières cartes de séjour pluriannuelle et de résident demandent un examen civique et un niveau de français défini séparément (souvent A2 ou B1 selon le titre).",
    },
    {
      question: "Y a-t-il un test examen civique gratuit ?",
      answer: `Oui. Sur ${pageUrl} : ${freeCount} questions gratuites (environ ${freeMin} minutes) avec rapport par thème, puis simulateur complet ${config.questionCount} questions sur Exam Pass ${civicExamPassListPriceLabel(FR_EXAMEN_CIVIQUE_MOCK_SLUG, "fr")} à vie.`,
    },
    {
      question: "Qu'est-ce que l'Exam Pass ?",
      answer: `Un seul achat ${civicExamPassListPriceLabel(FR_EXAMEN_CIVIQUE_MOCK_SLUG, "fr")} à vie pour cet examen : simulateurs illimités ${config.questionCount} questions / ${config.durationMinutes} minutes, mode cartes sur le site, et deck Anki 200 cartes (.apkg) inclus.`,
    },
    {
      question: "Qui doit passer l'examen civique ?",
      answer:
        "Naturalisation par décret (hors déclaration de nationalité) : programme en 4 domaines sur service-public.gouv.fr/F39426. Première carte de séjour pluriannuelle ou première carte de résident (hors exemptions) depuis le 1ᵉʳ janvier 2026 : mêmes 40/32/45 avec 5 thèmes listés sur service-public.gouv.fr/F39530.",
    },
  ];
}

export function buildFrExamenCiviqueAnswerBlock(config: MockExamConfig) {
  const freeCount = resolveFreeQuestionCount(config);
  const priceLabel = civicExamPassListPriceLabel(FR_EXAMEN_CIVIQUE_MOCK_SLUG, "fr");
  return `${siteConfig.name} : ${freeCount} questions gratuites (${freeDiagnosticMinutes(config)} min) avec rapport par thème — sans compte. Exam Pass ${priceLabel} à vie : simulateur ${config.questionCount} questions / ${config.durationMinutes} min, cartes sur le site, deck Anki inclus.`;
}

export function buildFrExamenCiviquePageCopy(config: MockExamConfig) {
  return {
    headline: FR_EXAMEN_CIVIQUE_SEO.headline,
    intro: FR_EXAMEN_CIVIQUE_SEO.intro,
    audience: FR_EXAMEN_CIVIQUE_SEO.audience,
    whoFor: FR_EXAMEN_CIVIQUE_AUDIENCE_LINE,
    howToPrepare:
      "1) Lire le livret du citoyen et les fiches sur formation-civique.interieur.gouv.fr. 2) Passer les 25 questions gratuites ici pour repérer vos thèmes faibles. 3) Enchaîner des séries chronométrées 40 questions / 45 min. 4) Réviser avec le deck Anki 200 cartes sur le même Exam Pass.",
    topicSummary: config.topics.map((t) => t.label).join(" · "),
    topicBlurbs: config.topics.map((t) => ({
      id: t.id,
      label: t.label,
      blurb: `Questions d'entraînement sur : ${t.label}.`,
    })),
    practiceTestLabel: FR_EXAMEN_CIVIQUE_SEO.practiceTestLabel,
    whatIsExam:
      "L'examen civique est une épreuve obligatoire depuis 2026 pour certaines demandes de naturalisation et de premiers titres de séjour. Il vérifie vos connaissances sur l'histoire, les institutions, les droits et la vie en société en France.",
    administeredBy: "Centres agréés (CCI Paris Île-de-France, France Éducation international) sous cadre ministériel",
    officialFormat: "40 QCM · 45 min max · 32/40 · attestations sans date limite de validité (vérifiez votre centre).",
    verifyAtUrl: FR_EXAMEN_CIVIQUE_OFFICIAL_VERIFY,
    officialSources: [
      { label: "Service Public — examen civique naturalisation", url: FR_EXAMEN_CIVIQUE_OFFICIAL_VERIFY },
      { label: "Service Public — examen civique titre de séjour", url: FR_EXAMEN_CIVIQUE_RESIDENCE_VERIFY },
      { label: "Formation civique (ministère de l'Intérieur)", url: FR_EXAMEN_CIVIQUE_FORMATION_SITE },
    ],
    isWaitlist: false,
    whatIsHeading: "Qu'est-ce que l'examen civique ?",
  };
}