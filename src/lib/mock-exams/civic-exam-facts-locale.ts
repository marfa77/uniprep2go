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