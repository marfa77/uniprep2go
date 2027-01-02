// The runner imports this list. Questions and answer keys stay on the server.
export const curatedPreviewSlugs = [
  "naturalisation-francaise-readiness-check",
  "belgium-flanders-mo-readiness-check",
  "cfa-level-1-readiness-check",
  "cfa-level-2-readiness-check",
  "frm-part-1-readiness-check",
  "cdcp-readiness-check",
  "parapro-readiness-check",
  "mrics-quantity-surveying-readiness-check",
  "veterinary-assistant-readiness-check",
  "leed-ap-bd-c-readiness-check",
  "unarmed-security-officer-readiness-check",
  "dubai-rera-broker-readiness-check",
] as const;

export type CuratedPreviewSlug = (typeof curatedPreviewSlugs)[number];

export function hasCuratedPreview(slug: string): slug is CuratedPreviewSlug {
  return curatedPreviewSlugs.some((candidate) => candidate === slug);
}

/** Drafts persist this version so that resuming, revealing and grading agree. */
export function freePreviewAttemptSeed(examSlug: string, curated = hasCuratedPreview(examSlug)): string {
  return `uniprep-free-first25:${curated ? "v2:" : ""}${examSlug}`;
}

export function curatedCivicFreeAccessClause(locale: string, freeCount: number): string {
  if (locale === "fr") {
    return `${freeCount} questions gratuites sur tous les thèmes, répétitions illimitées`;
  }
  if (locale === "nl") {
    return `${freeCount} oefenvragen over alle thema's gratis, onbeperkt herhalen`;
  }
  return `same ${freeCount} practice questions free, unlimited retakes`;
}

export function curatedCivicJsonLdFreeOffer(locale: string, freeCount: number, freeMin: number): string {
  if (locale === "fr") {
    return `${freeCount} questions gratuites sur tous les thèmes · ${freeMin} min · répétitions illimitées. Rapport par thème et revue des réponses inclus.`;
  }
  if (locale === "nl") {
    return `${freeCount} oefenvragen over alle thema's gratis · ${freeMin} min · onbeperkt herhalen. Themarapport en antwoordreview inbegrepen.`;
  }
  return `Same ${freeCount} practice questions free / ${freeMin}-minute sample (unlimited retakes). Topic scores and a short answer preview included.`;
}
