import type { ExamFactsProfile } from "@/lib/exam-facts";
import type { MockExamConfig } from "./types";
import { civicDisplayExamBody, civicDisplayTopicLabel } from "./civic-mock-display-labels";
import { civicLocalizedAboutExamName } from "./civic-localized-about-exam-name";
import { getCivicLocaleAboutSeo } from "./civic-locale-about-seo";
import {
  civicExamFactsOverrideExamKey,
  getCivicExamFactsOverrides,
} from "./civic-locale-exam-facts-overrides";
import type { MockRunnerUiLocale } from "./runner-ui-locale-types";

export type CivicExamFactsChrome = {
  questions: string;
  time: string;
  passingScore: string;
  scoring: string;
  delivery: string;
  administeredBy: string;
  domainHeading: string;
  domainColumn: string;
  weightColumn: string;
  sessionColumn: string;
  highYieldHeading: string;
  whatChangedHeading: string;
  verifyFooterPrefix: string;
  verifyFooterSuffix: string;
  sessionQuestionsValue: (count: number) => string;
  sessionTimeValue: (minutes: number) => string;
  sessionPassValue: (percent: number) => string;
  sessionScoringValue: (percent: number) => string;
};

const EN: CivicExamFactsChrome = {
  questions: "Questions",
  time: "Time",
  passingScore: "Passing score",
  scoring: "Scoring",
  delivery: "Delivery",
  administeredBy: "Administered by",
  domainHeading: "Knowledge domains and weights",
  domainColumn: "Domain",
  weightColumn: "Official weight",
  sessionColumn: "Questions on this check",
  highYieldHeading: "High-yield facts (commonly tested)",
  whatChangedHeading: "What changed in the current exam cycle",
  verifyFooterPrefix: "Verify current exam fees, scheduling, and administrative details at",
  verifyFooterSuffix: "Independent study aid — not official exam material.",
  sessionQuestionsValue: (count) => `${count} on this timed practice check`,
  sessionTimeValue: (minutes) => `${minutes} minutes on this check`,
  sessionPassValue: (percent) => `${percent}% on this UniPrep2Go check`,
  sessionScoringValue: (percent) => `UniPrep2Go readiness target ${percent}%`,
};

const FR: CivicExamFactsChrome = {
  questions: "Questions",
  time: "Durée",
  passingScore: "Seuil de réussite",
  scoring: "Notation",
  delivery: "Modalité",
  administeredBy: "Organisé par",
  domainHeading: "Domaines et pondération officielle",
  domainColumn: "Domaine",
  weightColumn: "Poids officiel",
  sessionColumn: "Questions sur ce test",
  highYieldHeading: "Faits à retenir (souvent testés)",
  whatChangedHeading: "Changements du cycle d'examen en cours",
  verifyFooterPrefix: "Vérifiez frais, planning et détails administratifs sur",
  verifyFooterSuffix: "Aide d'étude indépendante — pas de matériel officiel d'examen.",
  sessionQuestionsValue: (count) => `${count} sur ce test chronométré`,
  sessionTimeValue: (minutes) => `${minutes} minutes sur ce test`,
  sessionPassValue: (percent) => `${percent} % sur ce contrôle UniPrep2Go`,
  sessionScoringValue: (percent) => `Objectif UniPrep2Go ${percent} %`,
};

const ES: CivicExamFactsChrome = {
  questions: "Preguntas",
  time: "Tiempo",
  passingScore: "Nota de aprobación",
  scoring: "Puntuación",
  delivery: "Modalidad",
  administeredBy: "Organiza",
  domainHeading: "Ámbitos y pesos oficiales",
  domainColumn: "Ámbito",
  weightColumn: "Peso oficial",
  sessionColumn: "Preguntas en este simulacro",
  highYieldHeading: "Datos clave (suelen caer)",
  whatChangedHeading: "Cambios del ciclo de examen actual",
  verifyFooterPrefix: "Verifique tasas, fechas y trámites en",
  verifyFooterSuffix: "Ayuda de estudio independiente — no es material oficial del examen.",
  sessionQuestionsValue: (count) => `${count} en este simulacro cronometrado`,
  sessionTimeValue: (minutes) => `${minutes} minutos en este simulacro`,
  sessionPassValue: (percent) => `${percent} % en este control UniPrep2Go`,
  sessionScoringValue: (percent) => `Objetivo UniPrep2Go ${percent} %`,
};

const DE: CivicExamFactsChrome = {
  questions: "Fragen",
  time: "Zeit",
  passingScore: "Bestehensgrenze",
  scoring: "Bewertung",
  delivery: "Durchführung",
  administeredBy: "Durchgeführt von",
  domainHeading: "Themenbereiche und Gewichte",
  domainColumn: "Bereich",
  weightColumn: "Offizielles Gewicht",
  sessionColumn: "Fragen in dieser Übung",
  highYieldHeading: "Häufig geprüfte Kernfakten",
  whatChangedHeading: "Änderungen im aktuellen Prüfungszyklus",
  verifyFooterPrefix: "Gebühren, Termine und Verwaltung prüfen unter",
  verifyFooterSuffix: "Unabhängige Lernhilfe — kein offizielles Prüfungsmaterial.",
  sessionQuestionsValue: (count) => `${count} in dieser zeitgesteuerten Übung`,
  sessionTimeValue: (minutes) => `${minutes} Minuten in dieser Übung`,
  sessionPassValue: (percent) => `${percent} % in diesem UniPrep2Go-Check`,
  sessionScoringValue: (percent) => `UniPrep2Go-Ziel ${percent} %`,
};

const NL: CivicExamFactsChrome = {
  questions: "Vragen",
  time: "Tijd",
  passingScore: "Slagingsdrempel",
  scoring: "Scoring",
  delivery: "Afname",
  administeredBy: "Uitgevoerd door",
  domainHeading: "Domeinen en officiële weging",
  domainColumn: "Domein",
  weightColumn: "Officieel gewicht",
  sessionColumn: "Vragen op deze test",
  highYieldHeading: "Kernfeiten (vaak getoetst)",
  whatChangedHeading: "Wijzigingen in het huidige examencyclus",
  verifyFooterPrefix: "Controleer kosten, planning en administratie op",
  verifyFooterSuffix: "Onafhankelijk studiehulpmiddel — geen officieel examenmateriaal.",
  sessionQuestionsValue: (count) => `${count} in deze getimede oefentest`,
  sessionTimeValue: (minutes) => `${minutes} minuten in deze test`,
  sessionPassValue: (percent) => `${percent} % op deze UniPrep2Go-test`,
  sessionScoringValue: (percent) => `UniPrep2Go-doel ${percent} %`,
};

const IT: CivicExamFactsChrome = {
  questions: "Domande",
  time: "Tempo",
  passingScore: "Soglia di superamento",
  scoring: "Punteggio",
  delivery: "Modalità",
  administeredBy: "Gestito da",
  domainHeading: "Ambiti e pesi ufficiali",
  domainColumn: "Ambito",
  weightColumn: "Peso ufficiale",
  sessionColumn: "Domande in questa simulazione",
  highYieldHeading: "Fatti chiave (spesso in prova)",
  whatChangedHeading: "Novità del ciclo d'esame attuale",
  verifyFooterPrefix: "Verifica costi, date e dettagli amministrativi su",
  verifyFooterSuffix: "Supporto di studio indipendente — non materiale ufficiale d'esame.",
  sessionQuestionsValue: (count) => `${count} in questa simulazione a tempo`,
  sessionTimeValue: (minutes) => `${minutes} minuti in questa simulazione`,
  sessionPassValue: (percent) => `${percent} % in questo controllo UniPrep2Go`,
  sessionScoringValue: (percent) => `Obiettivo UniPrep2Go ${percent} %`,
};

const PT: CivicExamFactsChrome = {
  questions: "Perguntas",
  time: "Tempo",
  passingScore: "Nota mínima",
  scoring: "Pontuação",
  delivery: "Modalidade",
  administeredBy: "Administrado por",
  domainHeading: "Domínios e pesos oficiais",
  domainColumn: "Domínio",
  weightColumn: "Peso oficial",
  sessionColumn: "Perguntas neste simulacro",
  highYieldHeading: "Factos essenciais (geralmente cobrados)",
  whatChangedHeading: "Alterações no ciclo de exame atual",
  verifyFooterPrefix: "Confirme taxas, datas e detalhes administrativos em",
  verifyFooterSuffix: "Apoio de estudo independente — não é material oficial do exame.",
  sessionQuestionsValue: (count) => `${count} neste simulacro cronometrado`,
  sessionTimeValue: (minutes) => `${minutes} minutos neste simulacro`,
  sessionPassValue: (percent) => `${percent} % neste controlo UniPrep2Go`,
  sessionScoringValue: (percent) => `Objetivo UniPrep2Go ${percent} %`,
};

const CS: CivicExamFactsChrome = {
  questions: "Otázky",
  time: "Čas",
  passingScore: "Hranice úspěchu",
  scoring: "Hodnocení",
  delivery: "Forma",
  administeredBy: "Spravuje",
  domainHeading: "Oblasti a oficiální váhy",
  domainColumn: "Oblast",
  weightColumn: "Oficiální váha",
  sessionColumn: "Otázek v tomto testu",
  highYieldHeading: "Klíčová fakta (často padají)",
  whatChangedHeading: "Změny v aktuálním zkouškovém cyklu",
  verifyFooterPrefix: "Poplatky, termíny a administrativu ověřte na",
  verifyFooterSuffix: "Nezávislá studijní pomůcka — neoficiální materiál zkoušky.",
  sessionQuestionsValue: (count) => `${count} v tomto časovaném testu`,
  sessionTimeValue: (minutes) => `${minutes} minut v tomto testu`,
  sessionPassValue: (percent) => `${percent} % v tomto UniPrep2Go testu`,
  sessionScoringValue: (percent) => `Cíl UniPrep2Go ${percent} %`,
};

const PL: CivicExamFactsChrome = {
  questions: "Pytania",
  time: "Czas",
  passingScore: "Próg zdania",
  scoring: "Punktacja",
  delivery: "Forma",
  administeredBy: "Organizuje",
  domainHeading: "Dziedziny i wagi urzędowe",
  domainColumn: "Dziedzina",
  weightColumn: "Waga urzędowa",
  sessionColumn: "Pytań w tym teście",
  highYieldHeading: "Kluczowe fakty (często na egzaminie)",
  whatChangedHeading: "Zmiany w bieżącym cyklu egzaminacyjnym",
  verifyFooterPrefix: "Opłaty, terminy i szczegóły administracyjne sprawdź na",
  verifyFooterSuffix: "Niezależna pomoc do nauki — nieoficjalny materiał egzaminacyjny.",
  sessionQuestionsValue: (count) => `${count} w tym testu na czas`,
  sessionTimeValue: (minutes) => `${minutes} minut w tym teście`,
  sessionPassValue: (percent) => `${percent} % w tym teście UniPrep2Go`,
  sessionScoringValue: (percent) => `Cel UniPrep2Go ${percent} %`,
};

const DA: CivicExamFactsChrome = {
  questions: "Spørgsmål",
  time: "Tid",
  passingScore: "Beståelsesgrænse",
  scoring: "Scoring",
  delivery: "Gennemførelse",
  administeredBy: "Arrangeres af",
  domainHeading: "Emner og officielle vægte",
  domainColumn: "Emne",
  weightColumn: "Officiel vægt",
  sessionColumn: "Spørgsmål i denne test",
  highYieldHeading: "Vigtige fakta (ofte i prøven)",
  whatChangedHeading: "Ændringer i den aktuelle prøvecyklus",
  verifyFooterPrefix: "Bekræft gebyrer, tidsplan og administration på",
  verifyFooterSuffix: "Uafhængigt studiehjælp — ikke officielt prøvemateriale.",
  sessionQuestionsValue: (count) => `${count} i denne timedetest`,
  sessionTimeValue: (minutes) => `${minutes} minutter i denne test`,
  sessionPassValue: (percent) => `${percent} % i denne UniPrep2Go-test`,
  sessionScoringValue: (percent) => `UniPrep2Go-mål ${percent} %`,
};

const FI: CivicExamFactsChrome = {
  questions: "Kysymykset",
  time: "Aika",
  passingScore: "Läpäisyraja",
  scoring: "Pisteytys",
  delivery: "Toteutus",
  administeredBy: "Järjestää",
  domainHeading: "Aiheet ja viralliset painot",
  domainColumn: "Aihe",
  weightColumn: "Virallinen paino",
  sessionColumn: "Kysymyksiä tässä testissä",
  highYieldHeading: "Tärkeät faktat (usein kokeessa)",
  whatChangedHeading: "Muutokset tämän kierroksen kokeessa",
  verifyFooterPrefix: "Tarkista maksut, aikataulu ja hallinto osoitteessa",
  verifyFooterSuffix: "Riippumaton opintotuki — ei virallista koemateriaalia.",
  sessionQuestionsValue: (count) => `${count} tässä aikarajatussa harjoituksessa`,
  sessionTimeValue: (minutes) => `${minutes} minuuttia tässä testissä`,
  sessionPassValue: (percent) => `${percent} % tässä UniPrep2Go-testissä`,
  sessionScoringValue: (percent) => `UniPrep2Go-tavoite ${percent} %`,
};

const NB: CivicExamFactsChrome = {
  questions: "Spørsmål",
  time: "Tid",
  passingScore: "Beståelsesgrense",
  scoring: "Scoring",
  delivery: "Gjennomføring",
  administeredBy: "Arrangert av",
  domainHeading: "Temaer og offisielle vekter",
  domainColumn: "Tema",
  weightColumn: "Offisiell vekt",
  sessionColumn: "Spørsmål i denne testen",
  highYieldHeading: "Viktige fakta (ofte i prøven)",
  whatChangedHeading: "Endringer i gjeldende prøvesyklus",
  verifyFooterPrefix: "Bekreft gebyrer, planlegging og administrasjon på",
  verifyFooterSuffix: "Uavhengig studiestøtte — ikke offisielt prøvemateriale.",
  sessionQuestionsValue: (count) => `${count} i denne tidsbegrensede testen`,
  sessionTimeValue: (minutes) => `${minutes} minutter i denne testen`,
  sessionPassValue: (percent) => `${percent} % i denne UniPrep2Go-testen`,
  sessionScoringValue: (percent) => `UniPrep2Go-mål ${percent} %`,
};

const SV: CivicExamFactsChrome = {
  questions: "Frågor",
  time: "Tid",
  passingScore: "Godkäntgräns",
  scoring: "Poängsättning",
  delivery: "Genomförande",
  administeredBy: "Anordnas av",
  domainHeading: "Ämnen och officiella vikter",
  domainColumn: "Ämne",
  weightColumn: "Officiell vikt",
  sessionColumn: "Frågor i detta prov",
  highYieldHeading: "Viktiga fakta (testas ofta)",
  whatChangedHeading: "Ändringar i nuvarande provcykel",
  verifyFooterPrefix: "Verifiera avgifter, schema och administration på",
  verifyFooterSuffix: "Oberoende studiestöd — inte officiellt provmaterial.",
  sessionQuestionsValue: (count) => `${count} i detta tidsatta prov`,
  sessionTimeValue: (minutes) => `${minutes} minuter i detta prov`,
  sessionPassValue: (percent) => `${percent} % i detta UniPrep2Go-prov`,
  sessionScoringValue: (percent) => `UniPrep2Go-mål ${percent} %`,
};

const BY_LOCALE: Record<MockRunnerUiLocale, CivicExamFactsChrome> = {
  en: EN,
  fr: FR,
  es: ES,
  de: DE,
  nl: NL,
  it: IT,
  pt: PT,
  cs: CS,
  pl: PL,
  da: DA,
  fi: FI,
  nb: NB,
  sv: SV,
};

export function getCivicExamFactsChrome(
  locale: MockRunnerUiLocale,
): CivicExamFactsChrome {
  return BY_LOCALE[locale] ?? EN;
}

const DOMAIN_WEIGHT_BY_LOCALE: Partial<
  Record<MockRunnerUiLocale, Readonly<Record<string, string>>>
> = {
  de: {
    "Staatskunde theme": "Staatskunde-Thema",
    "Local requirement": "Lokale Anforderung",
    "Exam domain": "Prüfungsthema",
  },
  fr: {
    "Staatskunde theme": "Thème Staatskunde",
    "Local requirement": "Exigence locale",
    "Exam domain": "Domaine d'examen",
  },
  it: {
    "Staatskunde theme": "Tema Staatskunde",
    "Local requirement": "Requisito locale",
    "Exam domain": "Ambito d'esame",
  },
  nl: {
    "Staatskunde theme": "Staatskunde-thema",
    "Local requirement": "Lokale eis",
    "Exam domain": "Examenonderdeel",
  },
  es: {
    "Staatskunde theme": "Tema de Staatskunde",
    "Local requirement": "Requisito local",
    "Exam domain": "Ámbito del examen",
  },
  pt: {
    "Staatskunde theme": "Tema Staatskunde",
    "Local requirement": "Requisito local",
    "Exam domain": "Domínio do exame",
  },
  cs: {
    "Staatskunde theme": "Téma Staatskunde",
    "Local requirement": "Místní požadavek",
    "Exam domain": "Oblast zkoušky",
  },
  pl: {
    "Staatskunde theme": "Temat Staatskunde",
    "Local requirement": "Wymóg lokalny",
    "Exam domain": "Obszar egzaminu",
  },
  da: {
    "Staatskunde theme": "Staatskunde-tema",
    "Local requirement": "Lokalt krav",
    "Exam domain": "Eksamensemne",
  },
  fi: {
    "Staatskunde theme": "Staatskunde-teema",
    "Local requirement": "Paikallinen vaatimus",
    "Exam domain": "Tutkintoalue",
  },
  nb: {
    "Staatskunde theme": "Staatskunde-tema",
    "Local requirement": "Lokalt krav",
    "Exam domain": "Eksamensområde",
  },
  sv: {
    "Staatskunde theme": "Staatskunde-tema",
    "Local requirement": "Lokalt krav",
    "Exam domain": "Provområde",
  },
};

function localizeCivicDomainWeight(
  locale: MockRunnerUiLocale,
  weight: string,
): string {
  if (weight.includes("Migri-published")) {
    return getCivicExamFactsChrome(locale).weightColumn;
  }
  return DOMAIN_WEIGHT_BY_LOCALE[locale]?.[weight] ?? weight;
}

/** Localized exam-facts block on non-English civic mock landings (compact section). */
export function localizeCivicExamFactsProfile(
  mockSlug: string,
  locale: MockRunnerUiLocale,
  profile: ExamFactsProfile,
  config: MockExamConfig,
): ExamFactsProfile {
  const about = getCivicLocaleAboutSeo(mockSlug, locale);
  if (!about) return profile;

  const overrideKey = civicExamFactsOverrideExamKey(mockSlug, profile.examKey);
  const overrides =
    getCivicExamFactsOverrides(overrideKey, locale) ??
    getCivicExamFactsOverrides(profile.examKey, locale);

  const domainWeights = profile.domain_weights.map((row, index) => {
    const overrideRow = overrides?.domain_weights?.[index];
    const topic = config.topics[index];
    return {
      ...row,
      domain:
        overrideRow?.domain ??
        (topic
          ? civicDisplayTopicLabel(mockSlug, topic.id, topic.label)
          : row.domain),
      weight: overrideRow?.weight ?? localizeCivicDomainWeight(locale, row.weight),
    };
  });

  const administeredByText =
    overrides?.exam_facts?.administered_by ??
    about.administeredBy ??
    profile.exam_facts.administered_by;

  return {
    ...profile,
    intro: about.whatIs,
    exam_facts: {
      ...profile.exam_facts,
      ...overrides?.exam_facts,
      exam_name:
        civicLocalizedAboutExamName(mockSlug) ??
        overrides?.exam_facts?.exam_name ??
        profile.exam_facts.exam_name,
      administered_by: civicDisplayExamBody(mockSlug, administeredByText),
    },
    domain_weights: domainWeights,
    whats_changed: overrides?.whats_changed ?? profile.whats_changed ?? [],
    high_yield_facts: overrides?.high_yield_facts ?? profile.high_yield_facts,
    candidate_qa: overrides?.candidate_qa ?? profile.candidate_qa,
  };
}