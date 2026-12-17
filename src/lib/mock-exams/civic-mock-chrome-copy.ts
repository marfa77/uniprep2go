import type { MockRunnerUiLocale } from "./runner-ui-locale-types";
import { localeCopyOrEn } from "./locale-copy-fallback";

export type CivicChromeCopy = {
  menu: string;
  sessionLoading: string;
  topicBreakdownSummary: string;
  topicQuestionSuffix: (count: number) => string;
  topicWeightSuffix: (percent: number) => string;
  flipQuestionBank: string;
  topicFallback: string;
};

const EN: CivicChromeCopy = {
  menu: "Menu",
  sessionLoading: "Loading your session…",
  topicBreakdownSummary: "Topic breakdown ▾",
  topicQuestionSuffix: (count) => ` — ${count} questions`,
  topicWeightSuffix: (percent) => ` — ${percent}%`,
  flipQuestionBank: "Flip the question bank",
  topicFallback: "Topic",
};

const FR: CivicChromeCopy = {
  menu: "Menu",
  sessionLoading: "Chargement de votre session…",
  topicBreakdownSummary: "Répartition par thème ▾",
  topicQuestionSuffix: (count) => ` — ${count} questions`,
  topicWeightSuffix: (percent) => ` — ${percent} %`,
  flipQuestionBank: "Parcourir la banque de questions",
  topicFallback: "Thème",
};

const ES: CivicChromeCopy = {
  menu: "Menú",
  sessionLoading: "Cargando tu sesión…",
  topicBreakdownSummary: "Desglose por tema ▾",
  topicQuestionSuffix: (count) => ` — ${count} preguntas`,
  topicWeightSuffix: (percent) => ` — ${percent} %`,
  flipQuestionBank: "Ver el banco de preguntas",
  topicFallback: "Tema",
};

const DE: CivicChromeCopy = {
  menu: "Menü",
  sessionLoading: "Sitzung wird geladen…",
  topicBreakdownSummary: "Themenübersicht ▾",
  topicQuestionSuffix: (count) => ` — ${count} Fragen`,
  topicWeightSuffix: (percent) => ` — ${percent} %`,
  flipQuestionBank: "Fragenbank durchblättern",
  topicFallback: "Thema",
};

const NL: CivicChromeCopy = {
  menu: "Menu",
  sessionLoading: "Je sessie wordt geladen…",
  topicBreakdownSummary: "Verdeling per thema ▾",
  topicQuestionSuffix: (count) => ` — ${count} vragen`,
  topicWeightSuffix: (percent) => ` — ${percent} %`,
  flipQuestionBank: "Door de vragenbank bladeren",
  topicFallback: "Thema",
};

const IT: CivicChromeCopy = {
  menu: "Menu",
  sessionLoading: "Caricamento della sessione…",
  topicBreakdownSummary: "Ripartizione per tema ▾",
  topicQuestionSuffix: (count) => ` — ${count} domande`,
  topicWeightSuffix: (percent) => ` — ${percent} %`,
  flipQuestionBank: "Sfoglia il banco domande",
  topicFallback: "Tema",
};

const PT: CivicChromeCopy = {
  menu: "Menu",
  sessionLoading: "A carregar a sua sessão…",
  topicBreakdownSummary: "Repartição por tema ▾",
  topicQuestionSuffix: (count) => ` — ${count} perguntas`,
  topicWeightSuffix: (percent) => ` — ${percent} %`,
  flipQuestionBank: "Ver o banco de perguntas",
  topicFallback: "Tema",
};

const CS: CivicChromeCopy = {
  menu: "Nabídka",
  sessionLoading: "Načítání relace…",
  topicBreakdownSummary: "Rozdělení podle témat ▾",
  topicQuestionSuffix: (count) => ` — ${count} otázek`,
  topicWeightSuffix: (percent) => ` — ${percent} %`,
  flipQuestionBank: "Projít banku otázek",
  topicFallback: "Téma",
};

const PL: CivicChromeCopy = {
  menu: "Menu",
  sessionLoading: "Ładowanie sesji…",
  topicBreakdownSummary: "Podział na tematy ▾",
  topicQuestionSuffix: (count) => ` — ${count} pytań`,
  topicWeightSuffix: (percent) => ` — ${percent} %`,
  flipQuestionBank: "Przejrzyj bank pytań",
  topicFallback: "Temat",
};

const DA: CivicChromeCopy = {
  menu: "Menu",
  sessionLoading: "Indlæser din session…",
  topicBreakdownSummary: "Emneoversigt ▾",
  topicQuestionSuffix: (count) => ` — ${count} spørgsmål`,
  topicWeightSuffix: (percent) => ` — ${percent} %`,
  flipQuestionBank: "Gennemse spørgsmålsbanken",
  topicFallback: "Emne",
};

const FI: CivicChromeCopy = {
  menu: "Valikko",
  sessionLoading: "Ladataan istuntoa…",
  topicBreakdownSummary: "Aihejakauma ▾",
  topicQuestionSuffix: (count) => ` — ${count} kysymystä`,
  topicWeightSuffix: (percent) => ` — ${percent} %`,
  flipQuestionBank: "Selaa kysymuspankkia",
  topicFallback: "Aihe",
};

const NB: CivicChromeCopy = {
  menu: "Meny",
  sessionLoading: "Laster økten…",
  topicBreakdownSummary: "Temaoversikt ▾",
  topicQuestionSuffix: (count) => ` — ${count} spørsmål`,
  topicWeightSuffix: (percent) => ` — ${percent} %`,
  flipQuestionBank: "Bla i spørsmålsbanken",
  topicFallback: "Tema",
};

const SV: CivicChromeCopy = {
  menu: "Meny",
  sessionLoading: "Laddar din session…",
  topicBreakdownSummary: "Ämnesfördelning ▾",
  topicQuestionSuffix: (count) => ` — ${count} frågor`,
  topicWeightSuffix: (percent) => ` — ${percent} %`,
  flipQuestionBank: "Bläddra i frågebanken",
  topicFallback: "Ämne",
};

const TABLE: Partial<Record<MockRunnerUiLocale, CivicChromeCopy>> = {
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

export function getCivicChromeCopy(locale: MockRunnerUiLocale): CivicChromeCopy {
  return localeCopyOrEn(locale, TABLE, EN);
}