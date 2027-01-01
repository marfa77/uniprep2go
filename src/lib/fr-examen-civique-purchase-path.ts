/** French Examen civique — Google Ads / Stripe Exam Pass copy (mock + deck). */

import type { MockExamConfig, MockTopic } from "@/lib/mock-exams/types";
import { civicExamPassListPriceLabel } from "@/lib/mock-exams/civic-exam-pass-price-label";

export const FR_EXAMEN_CIVIQUE_MOCK_SLUG = "naturalisation-francaise-readiness-check";
export const FR_EXAMEN_CIVIQUE_DECK_SLUG = "naturalisation-francaise-anki-deck";

export const FR_EXAMEN_CIVIQUE_OFFICIAL_VERIFY =
  "https://www.service-public.gouv.fr/particuliers/vosdroits/F39426";

export const FR_EXAMEN_CIVIQUE_RESIDENCE_VERIFY =
  "https://www.service-public.gouv.fr/particuliers/vosdroits/F39530";

export const FR_EXAMEN_CIVIQUE_FORMATION_SITE =
  "https://formation-civique.interieur.gouv.fr/";

export const FR_EXAMEN_CIVIQUE_MOCK_EYEBROW =
  "Examen civique · entraînement gratuit · format officiel 2026";

export const FR_EXAMEN_CIVIQUE_HERO_LINE =
  "Test d'entraînement examen civique : 25 questions gratuites en français, sans compte.";

function frExamenCiviqueExamPassPrice(): string {
  return civicExamPassListPriceLabel(FR_EXAMEN_CIVIQUE_MOCK_SLUG, "fr");
}

export const FR_EXAMEN_CIVIQUE_PASS_LINE = `Gratuit : 25 questions · rapport par thème. Exam Pass ${frExamenCiviqueExamPassPrice()} à vie : simulateur 40 questions / 45 min, cartes à retourner sur le site, deck Anki 200 cartes. Non officiel.`;

export const FR_EXAMEN_CIVIQUE_AUDIENCE_LINE =
  "Ce parcours couvre les thèmes du livret du citoyen pour la naturalisation par décret et le même examen civique (40 QCM / 32 bonnes réponses) exigé pour une première carte de séjour pluriannuelle ou une première carte de résident depuis le 1ᵉʳ janvier 2026 — programmes d'épreuve différents, format identique. Le français B1/B2 reste une preuve distincte.";

export const FR_EXAMEN_CIVIQUE_UNOFFICIAL_NOTE =
  "Entraînement indépendant — non affilié au ministère de l'Intérieur, à la préfecture ni aux centres agréés (CCI Paris Île-de-France, France Éducation international).";

export const FR_EXAMEN_CIVIQUE_TRUST_STRIP =
  "Questions originales UniPrep2Go, alignées sur le livret du citoyen. Format officiel : 40 QCM, 45 minutes maximum, 32 bonnes réponses (80 %).";

export const FR_EXAMEN_CIVIQUE_CHECKOUT_BUTTON = `Obtenir l'Exam Pass — ${frExamenCiviqueExamPassPrice()} à vie`;

export const FR_EXAMEN_CIVIQUE_EXAM_CYCLE =
  "Examen civique 2026 — format officiel 40 QCM / 45 min / 32 bonnes réponses";

/** Replace Stripe branding in French buyer/LLM copy. */
export function scrubFrExamenCiviquePublicCopy(text: string): string {
  if (!text?.trim()) return text;
  return text
    .replace(/Stripe checkout on uniprep2go\.study/gi, "paiement sécurisé sur uniprep2go.study")
    .replace(/\bStripe checkout\b/gi, "paiement sécurisé")
    .replace(/\bvia Stripe\b/gi, "via paiement sécurisé")
    .replace(/\bStripe\b/g, "paiement sécurisé");
}

export const FR_EXAMEN_CIVIQUE_HEADER_CTA = "Test gratuit";

export const FR_EXAMEN_CIVIQUE_START_DIAGNOSTIC = "Commencer le test gratuit (25 questions)";

export const FR_EXAMEN_CIVIQUE_START_FULL_MOCK = (questionCount: number) =>
  `Démarrer le simulateur (${questionCount} questions)`;

export const FR_EXAMEN_CIVIQUE_HERO_ACCESS_LINE = (freeCount: number) =>
  `Gratuit : ${freeCount} questions · rapport par thème`;

export const FR_EXAMEN_CIVIQUE_SAMPLE_SECTION_HEADING = "Exemples de questions — examen civique";

export const FR_EXAMEN_CIVIQUE_SAMPLE_SECTION_LEAD =
  "Cinq questions d'entraînement tirées de la banque UniPrep2Go. Les explications détaillées s'affichent dans la session chronométrée.";

export const FR_EXAMEN_CIVIQUE_WHATS_INSIDE = {
  heading: "Contenu de l'Exam Pass",
  priceHeadline: `Exam Pass — ${frExamenCiviqueExamPassPrice()} à vie`,
  mocks: (n: number) =>
    `Simulateurs chronométrés (${n} questions) — tentatives illimitées pour cet examen`,
  flips: "Mode cartes sur le site pour la banque de cet examen",
  anki: (cards: number) => `Deck Anki .apkg (${cards.toLocaleString("fr-FR")} cartes)`,
  refund:
    "Paiement unique, accès à vie pour cet examen. Remboursement possible dans les 14 jours suivant l'achat si vous n'avez pas téléchargé le paquet Anki et n'avez pas commencé de simulation complète (payante).",
} as const;

export const FR_EXAMEN_CIVIQUE_DECK_DELIVERY_LINE = `Exam Pass ${frExamenCiviqueExamPassPrice()} à vie · simulateur complet + cartes sur le site + deck .apkg 200 cartes`;

export const FR_EXAMEN_CIVIQUE_INTEGRATION_LABEL = "Naturalisation & examen civique";

/** Pinned landing samples (coherent stems + options). */
export const FR_EXAMEN_CIVIQUE_SAMPLE_QUESTION_IDS = [
  "naturalisation-francaise-readiness-check-institutions-008",
  "naturalisation-francaise-readiness-check-institutions-017",
  "naturalisation-francaise-readiness-check-history-003",
  "naturalisation-francaise-readiness-check-rights-duties-005",
  "naturalisation-francaise-readiness-check-history-010",
] as const;

export const FR_EXAMEN_CIVIQUE_TOPICS: MockTopic[] = [
  {
    id: "principes-valeurs",
    label: "Principes et valeurs de la République",
    questionCount: 8,
    weightPercent: 20,
    targetPercent: 80,
  },
  {
    id: "systeme-institutionnel",
    label: "Système institutionnel et politique",
    questionCount: 8,
    weightPercent: 20,
    targetPercent: 80,
  },
  {
    id: "droits-devoirs",
    label: "Droits et devoirs liés à la vie en France",
    questionCount: 8,
    weightPercent: 20,
    targetPercent: 80,
  },
  {
    id: "histoire-culture",
    label: "Histoire, géographie et culture",
    questionCount: 8,
    weightPercent: 20,
    targetPercent: 80,
  },
  {
    id: "vivre-societe",
    label: "Vivre dans la société française",
    questionCount: 8,
    weightPercent: 20,
    targetPercent: 80,
  },
];

export function isFrExamenCiviqueMockSlug(slug: string): boolean {
  return slug === FR_EXAMEN_CIVIQUE_MOCK_SLUG;
}

export function isFrExamenCiviqueDeckSlug(slug: string): boolean {
  return slug === FR_EXAMEN_CIVIQUE_DECK_SLUG;
}

export function frExamenCiviqueHeroPassLine(config: Pick<MockExamConfig, "questionCount" | "durationMinutes">): string {
  return `Gratuit : 25 questions · rapport par thème. Exam Pass ${frExamenCiviqueExamPassPrice()} à vie : simulateur ${config.questionCount} questions / ${config.durationMinutes} min, cartes sur le site, deck Anki 200 cartes. Non officiel.`;
}