import {
  isFrExamenCiviqueMockSlug,
  FR_EXAMEN_CIVIQUE_MOCK_SLUG,
} from "@/lib/fr-examen-civique-purchase-path";
import { FR_EXAMEN_CIVIQUE_SEO } from "@/lib/fr-examen-civique-mock-surface";
import { getMockExamConfig } from "@/lib/mock-exams/configs";
import { EXAM_PASS_PRICE_USD } from "@/lib/mock-exams/exam-pass-buyer";
import { EUROZONE_EXAM_PASS_EXAM_SLUGS } from "@/lib/exam-pass-checkout-pricing";
import { civicExamPassListPriceLabel } from "@/lib/mock-exams/civic-exam-pass-price-label";
import { freeDiagnosticMinutes, resolveFreeQuestionCount } from "@/lib/mock-exams/free-diagnostic";
import { getMockLandingCopy } from "@/lib/mock-exams/landing-copy";
import type { MockExamConfig } from "@/lib/mock-exams/types";
import {
  CIVIC_MOCK_RUNNER_UI_LOCALE_BY_SLUG,
  civicMockRunnerUiLocale,
  isCivicMockRunnerUiSlug,
} from "./civic-mock-ui-slugs";
import { civicDisplayExamBody } from "./civic-mock-display-labels";
import type { MockRunnerUiLocale } from "./runner-ui-locale-types";

export type CivicLandingSurface = {
  headline: string;
  eyebrow: string;
  heroLine?: string;
  headerCta: string;
  unofficialNote: string;
};

type SurfaceRow = CivicLandingSurface & {
  heroPassLine: (
    config: Pick<MockExamConfig, "questionCount" | "durationMinutes">,
    deckCardCount: number,
  ) => string;
};

function civicHeroExamPassPrice(slug: string, locale: MockRunnerUiLocale): string {
  if (EUROZONE_EXAM_PASS_EXAM_SLUGS.has(slug)) {
    return civicExamPassListPriceLabel(slug, locale);
  }
  return `${EXAM_PASS_PRICE_USD} $`;
}

const SURFACE_BY_SLUG: Readonly<Record<string, SurfaceRow>> = {
  "ccse-espana-readiness-check": {
    headline: "Simulacro CCSE (España) gratuito — control de preparación",
    eyebrow:
      "Instituto Cervantes — CCSE (25 preguntas oficial; DELE A2 aparte) · prueba CCSE",
    heroLine:
      "Diagnóstico cronometrado sobre temas del CCSE para la nacionalidad española — luego refuerza con el mazo Anki enlazado.",
    headerCta: "Prueba gratuita",
    unofficialNote: "Entrenamiento independiente — no es material oficial del Instituto Cervantes.",
    heroPassLine: (config, cards) =>
      `Gratis: 25 preguntas · informe por tema. Exam Pass ${civicHeroExamPassPrice("ccse-espana-readiness-check", "es")} de por vida: simulacro ${config.questionCount} preguntas / ${config.durationMinutes} min, tarjetas en el sitio, mazo Anki ${cards} tarjetas. No oficial.`,
  },
  "leben-in-deutschland-readiness-check": {
    headline: "Leben in Deutschland — kostenlose Übungsprüfung",
    eyebrow:
      "BAMF — Einbürgerungstest / Leben in Deutschland (33 Fragen offiziell) · Übungstest",
    heroLine: "Üben Sie die LiD-Themen unter Zeit und wiederholen Sie, was noch nicht sitzt, mit dem passenden Anki-Deck.",
    headerCta: "Kostenlose Übung",
    unofficialNote: "Unabhängiges Training — kein offizielles BAMF-Material.",
    heroPassLine: (config, cards) =>
      `Kostenlos: 25 Fragen · Themenbericht. Exam Pass ${civicHeroExamPassPrice("leben-in-deutschland-readiness-check", "de")} lebenslang: Simulator ${config.questionCount} Fragen / ${config.durationMinutes} Min., Karten auf der Website, Anki-Deck ${cards} Karten. Nicht offiziell.`,
  },
  "swiss-citizenship-readiness-check": {
    headline: "Einbürgerung Schweiz — kostenlose Übungsprüfung",
    eyebrow: "Schweiz — Staatskunde · Übungstest",
    heroLine: "Trainingslauf zu Schweizer Staatskunde-Themen — ohne einheitliche eidgenössische MCQ-Prüfung.",
    headerCta: "Kostenlose Übung",
    unofficialNote: "Unabhängiges Training — nicht SEM oder kantonales Prüfungsmaterial.",
    heroPassLine: (config, cards) =>
      `Kostenlos: 25 Fragen · Themenbericht. Exam Pass ${EXAM_PASS_PRICE_USD} $ lebenslang: Simulator ${config.questionCount} Fragen / ${config.durationMinutes} Min., Anki-Deck ${cards} Karten. Nicht offiziell.`,
  },
  "luxembourg-vivre-ensemble-readiness-check": {
    headline: "Vivre ensemble — test d'entraînement gratuit",
    eyebrow: "Luxembourg — Vivre ensemble (40 Q officiel ; Sproochentest séparé) · entraînement",
    heroLine:
      "Simulation alignée sur les trois modules officiels — puis révision avec le deck Anki lié.",
    headerCta: "Test gratuit",
    unofficialNote: "Entraînement indépendant — pas de matériel officiel SFA.",
    heroPassLine: (config, cards) =>
      `Gratuit : 25 questions · rapport par thème. Exam Pass ${civicHeroExamPassPrice("luxembourg-vivre-ensemble-readiness-check", "fr")} à vie : simulateur ${config.questionCount} questions / ${config.durationMinutes} min, cartes sur le site, deck Anki ${cards} cartes. Non officiel.`,
  },
  "belgium-wallonie-citoyennete-readiness-check": {
    headline: "Citoyenneté wallonne — test d'entraînement gratuit",
    eyebrow: "Wallonie — citoyenneté / parcours (pas de QCM officiel) · entraînement",
    heroLine: "Diagnostic thématique en français — pas l'entretien du parcours d'intégration officiel.",
    headerCta: "Test gratuit",
    unofficialNote: "Entraînement indépendant — pas de matériel officiel du CRI.",
    heroPassLine: (config, cards) =>
      `Gratuit : 25 questions · rapport par thème. Exam Pass ${civicHeroExamPassPrice("belgium-wallonie-citoyennete-readiness-check", "fr")} à vie : simulateur ${config.questionCount} questions / ${config.durationMinutes} min, deck Anki ${cards} cartes. Non officiel.`,
  },
  "naturalisation-suisse-readiness-check": {
    headline: "Naturalisation suisse — test d'entraînement gratuit",
    eyebrow: "Suisse — Staatskunde fédéral FR · entraînement",
    heroLine: "Diagnostic fédéral en français — les examens cantonaux/communaux restent distincts.",
    headerCta: "Test gratuit",
    unofficialNote: "Entraînement indépendant — pas de matériel officiel SEM.",
    heroPassLine: (config, cards) =>
      `Gratuit : 25 questions · rapport par thème. Exam Pass ${EXAM_PASS_PRICE_USD} $ à vie : simulateur ${config.questionCount} questions / ${config.durationMinutes} min, deck Anki ${cards} cartes. Non officiel.`,
  },
  "naturalizzazione-svizzera-readiness-check": {
    headline: "Naturalizzazione svizzera — simulazione gratuita",
    eyebrow: "Svizzera — Staatskunde federale IT · simulazione",
    heroLine: "Diagnostico federale in italiano — gli esami cantonali/comunali restano separati.",
    headerCta: "Test gratuito",
    unofficialNote: "Preparazione indipendente — non materiale ufficiale SEM.",
    heroPassLine: (config, cards) =>
      `Gratis: 25 domande · rapporto per tema. Exam Pass ${EXAM_PASS_PRICE_USD} $ a vita: simulazione ${config.questionCount} domande / ${config.durationMinutes} min, mazzo Anki ${cards} carte. Non ufficiale.`,
  },
  "portugal-nacionalidade-readiness-check": {
    headline: "Nacionalidade portuguesa — simulacro gratuito",
    eyebrow: "Portugal — conhecimento cívico · simulacro",
    heroLine: "Diagnóstico cronometrado nos temas de conhecimento cívico — formato oficial ainda em regulamentação.",
    headerCta: "Teste gratuito",
    unofficialNote: "Preparação independente — não é material oficial do IRN.",
    heroPassLine: (config, cards) =>
      `Grátis: 25 perguntas · relatório por tema. Exam Pass ${civicHeroExamPassPrice("portugal-nacionalidade-readiness-check", "pt")} vitalício: simulacro ${config.questionCount} perguntas / ${config.durationMinutes} min, baralho Anki ${cards} cartões. Não oficial.`,
  },
  "czech-citizenship-readiness-check": {
    headline: "Občanství ČR — bezplatný tréninkový test",
    eyebrow: "Česká republika — zkouška z reálií · trénink",
    heroLine: "Časovaný diagnostický test témat občanství — ne jazyková zkouška trvalého pobytu.",
    headerCta: "Bezplatný test",
    unofficialNote: "Nezávislá příprava — není oficiální materiál MV ČR ani NPI.",
    heroPassLine: (config, cards) =>
      `Zdarma: 25 otázek · přehled podle témat. Exam Pass ${EXAM_PASS_PRICE_USD} $ navždy: simulátor ${config.questionCount} otázek / ${config.durationMinutes} min, balíček Anki ${cards} kartiček. Neoficiální.`,
  },
  "polish-citizenship-readiness-check": {
    headline: "Obywatelstwo polskie — bezpłatny test treningowy",
    eyebrow: "Polska — wiedza obywatelska · test treningowy",
    heroLine: "Diagnoza tematów obywatelskich — nie jest to obowiązkowy egzamin państwowy (jeszcze brak).",
    headerCta: "Bezpłatny test",
    unofficialNote: "Niezależne przygotowanie — nie materiał MSWiA ani NAWA.",
    heroPassLine: (config, cards) =>
      `Bezpłatnie: 25 pytań · raport wg tematów. Exam Pass ${EXAM_PASS_PRICE_USD} $ na zawsze: symulator ${config.questionCount} pytań / ${config.durationMinutes} min, talia Anki ${cards} fiszek. Nieoficjalne.`,
  },
  "denmark-indfoedsretsproeven-readiness-check": {
    headline: "Indfødsretsprøven — gratis øvelsesprøve",
    eyebrow: "Danmark — Indfødsretsprøven · øvelsesprøve",
    heroLine: "Tidsafgrænset tematræning — ikke den officielle værdidel.",
    headerCta: "Gratis prøve",
    unofficialNote: "Uafhængig forberedelse — ikke officielt dansk materiale.",
    heroPassLine: (config, cards) =>
      `Gratis: 25 spørgsmål · emnerapport. Exam Pass ${EXAM_PASS_PRICE_USD} $ livstid: fuld prøve ${config.questionCount} spørgsmål / ${config.durationMinutes} min, Anki ${cards} kort. Ikke officielt.`,
  },
  "finland-kansalaisuuskoe-readiness-check": {
    headline: "Kansalaisuuskoe — ilmainen harjoitustesti",
    eyebrow: "Suomi — kansalaisuuskoe · harjoitustesti",
    heroLine: "Ajastettu harjoitus ennen virallista Migri-koetta (hakemukset 1.3.2027 alkaen).",
    headerCta: "Ilmainen testi",
    unofficialNote: "Riippumaton valmistautuminen — ei Maahanmuuttoviraston virallista materiaalia.",
    heroPassLine: (config, cards) =>
      `Ilmaiseksi: 25 kysymystä · aiheraportti. Exam Pass ${civicHeroExamPassPrice("finland-kansalaisuuskoe-readiness-check", "fi")} elinikäinen: simulaattori ${config.questionCount} kysymystä / ${config.durationMinutes} min, Anki-paketti ${cards} korttia. Ei virallinen.`,
  },
  "norway-statsborgerproven-readiness-check": {
    headline: "Statsborgerprøven — gratis øvelsesprøve",
    eyebrow: "Norge — statsborgerprøven · øvelsesprøve",
    heroLine: "Tidsbegrenset tematrening — bekreft det offisielle formatet på UDI.",
    headerCta: "Gratis prøve",
    unofficialNote: "Uavhengig forberedelse — ikke offisielt UDI-materiale.",
    heroPassLine: (config, cards) =>
      `Gratis: 25 spørsmål · emnerapport. Exam Pass ${EXAM_PASS_PRICE_USD} $ livstid: full prøve ${config.questionCount} spørsmål / ${config.durationMinutes} min, Anki ${cards} kort. Ikke offisiell.`,
  },
  "belgium-flanders-mo-readiness-check": {
    headline: "Maatschappelijke oriëntatie (Vlaanderen) — gratis oefentest",
    eyebrow:
      "Vlaamse inburgering — MO (officieel 41 items na 60 u cursus) · onofficiële oefentest",
    heroLine:
      "Getimede oefening over MO-thema's — geen officiële AgII-computertest; bevestig reglement op integratie-inburgering.be.",
    headerCta: "Gratis oefentest",
    unofficialNote:
      "Onafhankelijke oefening — niet gelieerd aan Agentschap Integratie & Inburgering (AgII).",
    heroPassLine: (config, cards) =>
      `Gratis: 25 vragen · themarapport. Exam Pass ${civicHeroExamPassPrice("belgium-flanders-mo-readiness-check", "nl")} levenslang: simulator ${config.questionCount} vragen / ${config.durationMinutes} min, kaarten op de site, Anki-deck ${cards} kaarten. Niet officieel.`,
  },
  "sweden-medborgarskapsprov-readiness-check": {
    headline: "Medborgarskapsprov — gratis övningsprov",
    eyebrow: "Sverige — medborgarskapsprov · övningsprov",
    heroLine: "Tidsatt samhällskunskapsträning — bekräfta officiellt format hos UHR.",
    headerCta: "Gratis prov",
    unofficialNote: "Oberoende förberedelse — inte officiellt Migrationsverket-material.",
    heroPassLine: (config, cards) =>
      `Gratis: 25 frågor · ämnesrapport. Exam Pass ${EXAM_PASS_PRICE_USD} $ livstid: full simulering ${config.questionCount} frågor / ${config.durationMinutes} min, Anki ${cards} kort. Inte officiellt.`,
  },
};

/** Civic slugs that use localized landing chrome (excludes FR civique + Flanders bespoke blocks). */
export function usesGenericCivicLandingSurface(slug: string): boolean {
  return Boolean(SURFACE_BY_SLUG[slug]);
}

export function getCivicLandingSurface(slug: string): CivicLandingSurface | null {
  const row = SURFACE_BY_SLUG[slug];
  if (!row) return null;
  const { heroPassLine: _h, ...surface } = row;
  return surface;
}

export function buildCivicHeroPassLine(
  slug: string,
  config: Pick<MockExamConfig, "questionCount" | "durationMinutes">,
  deckCardCount: number,
): string | null {
  const row = SURFACE_BY_SLUG[slug];
  if (!row) return null;
  return row.heroPassLine(config, deckCardCount);
}

export function civicLandingDisplayHeadline(
  slug: string,
  seoHeadline: string,
): string {
  return getCivicLandingSurface(slug)?.headline ?? seoHeadline;
}

export function civicLandingEyebrow(
  slug: string,
  fallbackEyebrow: string,
): string {
  return getCivicLandingSurface(slug)?.eyebrow ?? fallbackEyebrow;
}

export function civicHeaderCtaLabel(slug: string, fallback: string): string {
  return getCivicLandingSurface(slug)?.headerCta ?? fallback;
}

export type CivicHeroAccessCopy = {
  valueLineFree: (freeCount: number) => string;
  valueLineUnlimited: string;
  valueLineActive: (activeLabel: string) => string;
  startFreeDiagnostic: (freeCount: number) => string;
  startFullMock: (questionCount: number) => string;
};

export function getCivicHeroAccessCopy(
  locale: MockRunnerUiLocale,
  config: Pick<MockExamConfig, "questionCount">,
): CivicHeroAccessCopy {
  const landing = getMockLandingCopy(locale);
  const freeCount = resolveFreeQuestionCount(config as MockExamConfig);

  const byLocale: Partial<Record<MockRunnerUiLocale, CivicHeroAccessCopy>> = {
    fr: {
      valueLineFree: (n) => `Diagnostic gratuit · ${n} questions · rapport par thème`,
      valueLineUnlimited: "Accès illimité actif",
      valueLineActive: (label) => `${label} — lancez un simulateur complet ou le mode cartes`,
      startFreeDiagnostic: (n) => `Démarrer le diagnostic gratuit (${n} questions)`,
      startFullMock: (n) => `Démarrer le simulateur (${n} questions)`,
    },
    es: {
      valueLineFree: (n) => `Diagnóstico gratuito · ${n} preguntas · informe por tema`,
      valueLineUnlimited: "Acceso ilimitado activo",
      valueLineActive: (label) => `${label} — inicia un simulacro completo o las tarjetas`,
      startFreeDiagnostic: landing.startFreeDiagnostic,
      startFullMock: landing.startFullMock,
    },
    de: {
      valueLineFree: (n) => `Kostenlose Diagnose · ${n} Fragen · Themenbericht`,
      valueLineUnlimited: "Unbegrenzter Zugang aktiv",
      valueLineActive: (label) => `${label} — vollen Simulator oder Karten starten`,
      startFreeDiagnostic: landing.startFreeDiagnostic,
      startFullMock: landing.startFullMock,
    },
    nl: {
      valueLineFree: (n) => `Gratis diagnostische toets · ${n} vragen · themarapport`,
      valueLineUnlimited: "Onbeperkte toegang actief",
      valueLineActive: (label) => `${label} — start volledige simulator of kaarten`,
      startFreeDiagnostic: landing.startFreeDiagnostic,
      startFullMock: landing.startFullMock,
    },
    it: {
      valueLineFree: (n) => `Diagnostico gratuito · ${n} domande · rapporto per tema`,
      valueLineUnlimited: "Accesso illimitato attivo",
      valueLineActive: (label) => `${label} — avvia simulazione completa o le card`,
      startFreeDiagnostic: landing.startFreeDiagnostic,
      startFullMock: landing.startFullMock,
    },
    pt: {
      valueLineFree: (n) => `Diagnóstico gratuito · ${n} perguntas · relatório por tema`,
      valueLineUnlimited: "Acesso ilimitado ativo",
      valueLineActive: (label) => `${label} — inicie simulacro completo ou cartões`,
      startFreeDiagnostic: landing.startFreeDiagnostic,
      startFullMock: landing.startFullMock,
    },
    cs: {
      valueLineFree: (n) => `Bezplatný diagnostický test · ${n} otázek · přehled podle témat`,
      valueLineUnlimited: "Neomezený přístup aktivní",
      valueLineActive: (label) => `${label} — spusťte plný simulátor nebo kartičky`,
      startFreeDiagnostic: landing.startFreeDiagnostic,
      startFullMock: landing.startFullMock,
    },
    pl: {
      valueLineFree: (n) => `Bezpłatna diagnoza · ${n} pytań · raport wg tematów`,
      valueLineUnlimited: "Nieograniczony dostęp aktywny",
      valueLineActive: (label) => `${label} — uruchom pełny symulator lub fiszki`,
      startFreeDiagnostic: landing.startFreeDiagnostic,
      startFullMock: landing.startFullMock,
    },
    da: {
      valueLineFree: (n) => `Gratis diagnostisk test · ${n} spørgsmål · emnerapport`,
      valueLineUnlimited: "Ubegrænset adgang aktiv",
      valueLineActive: (label) => `${label} — start fuld prøve eller kort`,
      startFreeDiagnostic: landing.startFreeDiagnostic,
      startFullMock: landing.startFullMock,
    },
    fi: {
      valueLineFree: (n) => `Ilmainen diagnoosi · ${n} kysymystä · aiheraportti`,
      valueLineUnlimited: "Rajoittamaton käyttö aktiivinen",
      valueLineActive: (label) => `${label} — käynnistä täysi simulaattori tai kortit`,
      startFreeDiagnostic: landing.startFreeDiagnostic,
      startFullMock: landing.startFullMock,
    },
    nb: {
      valueLineFree: (n) => `Gratis diagnostisk test · ${n} spørsmål · emnerapport`,
      valueLineUnlimited: "Ubegrenset tilgang aktiv",
      valueLineActive: (label) => `${label} — start full prøve eller kort`,
      startFreeDiagnostic: landing.startFreeDiagnostic,
      startFullMock: landing.startFullMock,
    },
    sv: {
      valueLineFree: (n) => `Gratis diagnostik · ${n} frågor · ämnesrapport`,
      valueLineUnlimited: "Obegränsad åtkomst aktiv",
      valueLineActive: (label) => `${label} — starta full simulering eller kort`,
      startFreeDiagnostic: landing.startFreeDiagnostic,
      startFullMock: landing.startFullMock,
    },
  };

  return (
    byLocale[locale] ?? {
      valueLineFree: (n) => `Free ${n}-question diagnostic · full topic report`,
      valueLineUnlimited: "Unlimited access active",
      valueLineActive: (label) => `${label} — start a full mock or flip the bank`,
      startFreeDiagnostic: (n) => `Start free ${n}-question diagnostic`,
      startFullMock: (n) => `Start full ${n}-question mock`,
    }
  );
}

export function civicMockPracticeTestLabel(slug: string): string | null {
  const locale = civicMockRunnerUiLocale(slug);
  if (!locale || locale === "en") return null;
  const surface = getCivicLandingSurface(slug);
  if (!surface) return null;
  const parts = surface.eyebrow.split("·");
  return parts[parts.length - 1]?.trim() ?? null;
}

export function civicUnofficialNote(slug: string): string | null {
  return getCivicLandingSurface(slug)?.unofficialNote ?? null;
}

export function civicHeroLine(slug: string): string | null {
  return getCivicLandingSurface(slug)?.heroLine ?? null;
}

/** Document lang for civic mock pages not covered by FR civique / Flanders only paths. */
export function civicLandingArticleLang(slug: string): string | undefined {
  if (!isCivicMockRunnerUiSlug(slug) || isFrExamenCiviqueMockSlug(slug)) {
    return undefined;
  }
  const locale = CIVIC_MOCK_RUNNER_UI_LOCALE_BY_SLUG[slug];
  if (!locale) return undefined;
  if (locale === "pt") return "pt";
  if (locale === "nl") return "nl-BE";
  return locale;
}

export function localizedCivicExamBodyForRunner(slug: string, examBody: string): string {
  return civicDisplayExamBody(slug, examBody);
}

/** Localized mock title for related-exam links (falls back to catalog shortTitle). */
export function civicRelatedExamLinkLabel(mockSlug: string): string | null {
  if (mockSlug === FR_EXAMEN_CIVIQUE_MOCK_SLUG) {
    return FR_EXAMEN_CIVIQUE_SEO.headline;
  }
  const surface = getCivicLandingSurface(mockSlug);
  if (surface?.headline) {
    return surface.headline;
  }
  const config = getMockExamConfig(mockSlug);
  if (!config || !isCivicMockRunnerUiSlug(mockSlug)) {
    return null;
  }
  return config.shortTitle;
}