import { FR_EXAMEN_CIVIQUE_SEO } from "@/lib/fr-examen-civique-mock-surface";
import { getAllMockExams } from "./configs";
import { civicLocalizedAboutExamName } from "./civic-localized-about-exam-name";
import { CIVIC_MOCK_RUNNER_UI_LOCALE_BY_SLUG, civicMockRunnerUiLocale } from "./civic-mock-ui-slugs";
import type { MockRunnerUiLocale } from "./runner-ui-locale-types";
import { civicRelatedExamLinkLabel } from "./civic-mock-landing-surface";

const ENGLISH_CITIZENSHIP_MOCKS: Record<
  string,
  Partial<Record<MockRunnerUiLocale, string>>
> = {
  "us-citizenship-readiness-check": {
    fr: "Test d'entraînement citoyenneté américaine",
    es: "Simulacro de ciudadanía estadounidense",
    de: "Übungstest US-Staatsbürgerschaft",
    nl: "Oefentest Amerikaans burgerschap",
    it: "Simulazione cittadinanza statunitense",
    pt: "Simulacro de cidadania americana",
    cs: "Tréninkový test amerického občanství",
    pl: "Test treningowy obywatelstwa USA",
    da: "Øvelsesprøve i amerikansk statsborgerskab",
    fi: "Harjoitustesti Yhdysvaltain kansalaisuuteen",
    nb: "Øvingstest for amerikansk statsborgerskap",
    sv: "Övningsprov för amerikanskt medborgarskap",
  },
  "canadian-citizenship-readiness-check": {
    fr: "Test d'entraînement citoyenneté canadienne",
    es: "Simulacro de ciudadanía canadiense",
    de: "Übungstest kanadische Staatsbürgerschaft",
    nl: "Oefentest Canadees burgerschap",
    it: "Simulazione cittadinanza canadese",
    pt: "Simulacro de cidadania canadiana",
    cs: "Tréninkový test kanadského občanství",
    pl: "Test treningowy obywatelstwa kanadyjskiego",
    da: "Øvelsesprøve i canadisk statsborgerskab",
    fi: "Harjoitustesti Kanadan kansalaisuuteen",
    nb: "Øvingstest for kanadisk statsborgerskap",
    sv: "Övningsprov för kanadensiskt medborgarskap",
  },
  "australian-citizenship-readiness-check": {
    fr: "Test d'entraînement citoyenneté australienne",
    es: "Simulacro de ciudadanía australiana",
    de: "Übungstest australische Staatsbürgerschaft",
    nl: "Oefentest Australisch burgerschap",
    it: "Simulazione cittadinanza australiana",
    pt: "Simulacro de cidadania australiana",
    cs: "Tréninkový test australského občanství",
    pl: "Test treningowy obywatelstwa Australii",
    da: "Øvelsesprøve i australsk statsborgerskab",
    fi: "Harjoitustesti Australian kansalaisuuteen",
    nb: "Øvingstest for australsk statsborgerskap",
    sv: "Övningsprov för australiskt medborgarskap",
  },
  "life-in-the-uk-readiness-check": {
    fr: "Test d'entraînement Life in the UK",
    es: "Simulacro Life in the UK",
    de: "Übungstest Life in the UK",
    nl: "Oefentest Life in the UK",
    it: "Simulazione Life in the UK",
    pt: "Simulacro Life in the UK",
    cs: "Tréninkový test Life in the UK",
    pl: "Test treningowy Life in the UK",
    da: "Øvelsesprøve Life in the UK",
    fi: "Harjoitustesti Life in the UK",
    nb: "Øvingstest Life in the UK",
    sv: "Övningsprov Life in the UK",
  },
};

/** Per viewer locale — how sibling mocks read in that language (not the target page language). */
const VIEWER_MOCK_LABEL_OVERRIDES: Partial<
  Record<MockRunnerUiLocale, Partial<Record<string, string>>>
> = {
  fr: {
    "naturalisation-francaise-readiness-check": FR_EXAMEN_CIVIQUE_SEO.headline,
    "ccse-espana-readiness-check": "Simulacro CCSE (España) — entraînement gratuit",
    "leben-in-deutschland-readiness-check": "Leben in Deutschland — test d'entraînement gratuit",
    "swiss-citizenship-readiness-check": "Naturalisation suisse — test d'entraînement (allemand)",
    "naturalisation-suisse-readiness-check": "Naturalisation suisse — test d'entraînement",
    "naturalizzazione-svizzera-readiness-check": "Naturalisation suisse — test d'entraînement (italien)",
    "luxembourg-vivre-ensemble-readiness-check": "Vivre ensemble — test d'entraînement gratuit",
    "belgium-wallonie-citoyennete-readiness-check": "Citoyenneté wallonne — test d'entraînement",
    "belgium-flanders-mo-readiness-check": "Maatschappelijke oriëntatie (Flandre) — entraînement",
    "portugal-nacionalidade-readiness-check": "Nationalité portugaise — test d'entraînement",
    "czech-citizenship-readiness-check": "Citoyenneté tchèque — test d'entraînement",
    "polish-citizenship-readiness-check": "Citoyenneté polonaise — test d'entraînement",
    "denmark-indfoedsretsproeven-readiness-check": "Indfødsretsprøven — entraînement",
    "finland-kansalaisuuskoe-readiness-check": "Test de citoyenneté finlandais — entraînement",
    "norway-statsborgerproven-readiness-check": "Statsborgerprøven — entraînement",
    "sweden-medborgarskapsprov-readiness-check": "Medborgarskapsprov — entraînement",
    ...Object.fromEntries(
      Object.entries(ENGLISH_CITIZENSHIP_MOCKS).map(([slug, row]) => [slug, row.fr]),
    ),
  },
  es: {
    "ccse-espana-readiness-check":
      "Simulacro CCSE (España) gratuito — control de preparación",
    "naturalisation-francaise-readiness-check": "Examen civique francés — simulacro gratuito",
    "leben-in-deutschland-readiness-check": "Leben in Deutschland — simulacro de práctica gratuito",
    "swiss-citizenship-readiness-check": "Ciudadanía suiza — simulacro de práctica (alemán)",
    "naturalisation-suisse-readiness-check": "Naturalización suiza — simulacro en francés",
    "naturalizzazione-svizzera-readiness-check": "Naturalización suiza — simulacro en italiano",
    "luxembourg-vivre-ensemble-readiness-check": "Vivre ensemble — simulacro gratuito",
    "belgium-wallonie-citoyennete-readiness-check": "Ciudadanía valona — simulacro gratuito",
    "belgium-flanders-mo-readiness-check": "Orientación social (Flandes) — simulacro",
    "portugal-nacionalidade-readiness-check": "Nacionalidad portuguesa — simulacro gratuito",
    "czech-citizenship-readiness-check": "Ciudadanía checa — simulacro gratuito",
    "polish-citizenship-readiness-check": "Ciudadanía polaca — simulacro gratuito",
    "denmark-indfoedsretsproeven-readiness-check": "Indfødsretsprøven — simulacro",
    "finland-kansalaisuuskoe-readiness-check": "Examen de ciudadanía finlandés — simulacro",
    "norway-statsborgerproven-readiness-check": "Statsborgerprøven — simulacro",
    "sweden-medborgarskapsprov-readiness-check": "Medborgarskapsprov — simulacro",
    ...Object.fromEntries(
      Object.entries(ENGLISH_CITIZENSHIP_MOCKS).map(([slug, row]) => [slug, row.es]),
    ),
  },
  de: {
    "leben-in-deutschland-readiness-check": "Leben in Deutschland — kostenlose Übungsprüfung",
    "naturalisation-francaise-readiness-check": "Französischer Civique-Test — Übungsprüfung",
    "ccse-espana-readiness-check": "CCSE Spanien — kostenlose Übungsprüfung",
    "swiss-citizenship-readiness-check": "Einbürgerung Schweiz — kostenlose Übungsprüfung",
    "naturalisation-suisse-readiness-check": "Einbürgerung Schweiz — Übung (Französisch)",
    "naturalizzazione-svizzera-readiness-check": "Einbürgerung Schweiz — Übung (Italienisch)",
    "luxembourg-vivre-ensemble-readiness-check": "Vivre ensemble — Übungstest",
    "belgium-wallonie-citoyennete-readiness-check": "Wallonische Staatsbürgerschaft — Übung",
    "belgium-flanders-mo-readiness-check": "Gesellschaftliche Orientierung (Flandern)",
    "portugal-nacionalidade-readiness-check": "Portugiesische Staatsbürgerschaft — Übung",
    "czech-citizenship-readiness-check": "Tschechische Staatsbürgerschaft — Übung",
    "polish-citizenship-readiness-check": "Polnische Staatsbürgerschaft — Übung",
    "denmark-indfoedsretsproeven-readiness-check": "Indfødsretsprøven — Übung",
    "finland-kansalaisuuskoe-readiness-check": "Finnischer Staatsbürgerschaftstest — Übung",
    "norway-statsborgerproven-readiness-check": "Statsborgerprøven — Übung",
    "sweden-medborgarskapsprov-readiness-check": "Medborgarskapsprov — Übung",
    ...Object.fromEntries(
      Object.entries(ENGLISH_CITIZENSHIP_MOCKS).map(([slug, row]) => [slug, row.de]),
    ),
  },
  nl: {
    "belgium-flanders-mo-readiness-check": "Oefentest maatschappelijke oriëntatie (Vlaanderen)",
    "belgium-wallonie-citoyennete-readiness-check": "Wallonisch burgerschap — oefentest",
    "ccse-espana-readiness-check": "CCSE Spanje — gratis oefentest",
    "leben-in-deutschland-readiness-check": "Leben in Deutschland — gratis oefentest",
    "naturalisation-francaise-readiness-check": "Franse civique — gratis oefentest",
    "swiss-citizenship-readiness-check": "Zwitserse naturalisatie — oefentest (Duits)",
    "naturalisation-suisse-readiness-check": "Zwitserse naturalisatie — oefentest (Frans)",
    "naturalizzazione-svizzera-readiness-check": "Zwitserse naturalisatie — oefentest (Italiaans)",
    "luxembourg-vivre-ensemble-readiness-check": "Vivre ensemble — gratis oefentest",
    "portugal-nacionalidade-readiness-check": "Portugees burgerschap — oefentest",
    "czech-citizenship-readiness-check": "Tsjechisch burgerschap — oefentest",
    "polish-citizenship-readiness-check": "Pools burgerschap — oefentest",
    "denmark-indfoedsretsproeven-readiness-check": "Indfødsretsprøven — oefentest",
    "finland-kansalaisuuskoe-readiness-check": "Fins burgerschapsexamen — oefentest",
    "norway-statsborgerproven-readiness-check": "Statsborgerprøven — oefentest",
    "sweden-medborgarskapsprov-readiness-check": "Medborgarskapsprov — oefentest",
    ...Object.fromEntries(
      Object.entries(ENGLISH_CITIZENSHIP_MOCKS).map(([slug, row]) => [slug, row.nl]),
    ),
  },
  it: {
    "naturalizzazione-svizzera-readiness-check": "Naturalizzazione svizzera — simulazione gratuita",
    "naturalisation-suisse-readiness-check": "Naturalizzazione svizzera — simulazione (francese)",
    "swiss-citizenship-readiness-check": "Cittadinanza svizzera — simulazione (tedesco)",
    "ccse-espana-readiness-check": "CCSE Spagna — simulazione gratuita",
    "leben-in-deutschland-readiness-check": "Leben in Deutschland — simulazione gratuita",
    "naturalisation-francaise-readiness-check": "Esame civico francese — simulazione",
    "luxembourg-vivre-ensemble-readiness-check": "Vivre ensemble — simulazione gratuita",
    "belgium-wallonie-citoyennete-readiness-check": "Cittadinanza vallone — simulazione",
    "belgium-flanders-mo-readiness-check": "Orientamento sociale (Fiandre)",
    "portugal-nacionalidade-readiness-check": "Nazionalità portoghese — simulazione",
    "czech-citizenship-readiness-check": "Cittadinanza ceca — simulazione",
    "polish-citizenship-readiness-check": "Cittadinanza polacca — simulazione",
    "denmark-indfoedsretsproeven-readiness-check": "Indfødsretsprøven — simulazione",
    "finland-kansalaisuuskoe-readiness-check": "Test cittadinanza finlandese",
    "norway-statsborgerproven-readiness-check": "Statsborgerprøven — simulazione",
    "sweden-medborgarskapsprov-readiness-check": "Medborgarskapsprov — simulazione",
    ...Object.fromEntries(
      Object.entries(ENGLISH_CITIZENSHIP_MOCKS).map(([slug, row]) => [slug, row.it]),
    ),
  },
  pt: {
    "portugal-nacionalidade-readiness-check": "Nacionalidade portuguesa — simulacro gratuito",
    "ccse-espana-readiness-check": "CCSE Espanha — simulacro gratuito",
    "leben-in-deutschland-readiness-check": "Leben in Deutschland — simulacro gratuito",
    "naturalisation-francaise-readiness-check": "Exame cívico francês — simulacro",
    "swiss-citizenship-readiness-check": "Naturalização suíça — simulacro (alemão)",
    "naturalisation-suisse-readiness-check": "Naturalização suíça — simulacro (francês)",
    "naturalizzazione-svizzera-readiness-check": "Naturalização suíça — simulacro (italiano)",
    "luxembourg-vivre-ensemble-readiness-check": "Vivre ensemble — simulacro gratuito",
    "belgium-wallonie-citoyennete-readiness-check": "Cidadania valã — simulacro",
    "belgium-flanders-mo-readiness-check": "Orientação social (Flandres)",
    "czech-citizenship-readiness-check": "Cidadania checa — simulacro",
    "polish-citizenship-readiness-check": "Cidadania polaca — simulacro",
    "denmark-indfoedsretsproeven-readiness-check": "Indfødsretsprøven — simulacro",
    "finland-kansalaisuuskoe-readiness-check": "Teste de cidadania finlandês",
    "norway-statsborgerproven-readiness-check": "Statsborgerprøven — simulacro",
    "sweden-medborgarskapsprov-readiness-check": "Medborgarskapsprov — simulacro",
    ...Object.fromEntries(
      Object.entries(ENGLISH_CITIZENSHIP_MOCKS).map(([slug, row]) => [slug, row.pt]),
    ),
  },
  cs: {
    "czech-citizenship-readiness-check": "Občanství ČR — bezplatný tréninkový test",
    "ccse-espana-readiness-check": "CCSE Španělsko — tréninkový test",
    "leben-in-deutschland-readiness-check": "Leben in Deutschland — tréninkový test",
    "naturalisation-francaise-readiness-check": "Francouzský civique — trénink",
    "swiss-citizenship-readiness-check": "Švýcarské občanství — trénink (němčina)",
    "naturalisation-suisse-readiness-check": "Švýcarské občanství — trénink (francouzština)",
    "naturalizzazione-svizzera-readiness-check": "Švýcarské občanství — trénink (italština)",
    "luxembourg-vivre-ensemble-readiness-check": "Vivre ensemble — tréninkový test",
    "belgium-wallonie-citoyennete-readiness-check": "Vallonské občanství — trénink",
    "belgium-flanders-mo-readiness-check": "Společenská orientace (Flandry)",
    "portugal-nacionalidade-readiness-check": "Portugalské občanství — trénink",
    "polish-citizenship-readiness-check": "Polské občanství — trénink",
    "denmark-indfoedsretsproeven-readiness-check": "Indfødsretsprøven — trénink",
    "finland-kansalaisuuskoe-readiness-check": "Finský test občanství — trénink",
    "norway-statsborgerproven-readiness-check": "Statsborgerprøven — trénink",
    "sweden-medborgarskapsprov-readiness-check": "Medborgarskapsprov — trénink",
    ...Object.fromEntries(
      Object.entries(ENGLISH_CITIZENSHIP_MOCKS).map(([slug, row]) => [slug, row.cs]),
    ),
  },
  pl: {
    "polish-citizenship-readiness-check": "Obywatelstwo polskie — bezpłatny test treningowy",
    "ccse-espana-readiness-check": "CCSE Hiszpania — test treningowy",
    "leben-in-deutschland-readiness-check": "Leben in Deutschland — test treningowy",
    "naturalisation-francaise-readiness-check": "Francuski egzamin cívique — trening",
    "swiss-citizenship-readiness-check": "Obywatelstwo szwajcarskie — trening (niemiecki)",
    "naturalisation-suisse-readiness-check": "Obywatelstwo szwajcarskie — trening (francuski)",
    "naturalizzazione-svizzera-readiness-check": "Obywatelstwo szwajcarskie — trening (włoski)",
    "luxembourg-vivre-ensemble-readiness-check": "Vivre ensemble — test treningowy",
    "belgium-wallonie-citoyennete-readiness-check": "Obywatelstwo Walonii — trening",
    "belgium-flanders-mo-readiness-check": "Orientacja społeczna (Flandria)",
    "portugal-nacionalidade-readiness-check": "Obywatelstwo portugalskie — trening",
    "czech-citizenship-readiness-check": "Obywatelstwo czeskie — trening",
    "denmark-indfoedsretsproeven-readiness-check": "Indfødsretsprøven — trening",
    "finland-kansalaisuuskoe-readiness-check": "Fiński test obywatelstwa — trening",
    "norway-statsborgerproven-readiness-check": "Statsborgerprøven — trening",
    "sweden-medborgarskapsprov-readiness-check": "Medborgarskapsprov — trening",
    ...Object.fromEntries(
      Object.entries(ENGLISH_CITIZENSHIP_MOCKS).map(([slug, row]) => [slug, row.pl]),
    ),
  },
  da: {
    "denmark-indfoedsretsproeven-readiness-check": "Indfødsretsprøven — gratis øvelsesprøve",
    "ccse-espana-readiness-check": "CCSE Spanien — øvelsesprøve",
    "leben-in-deutschland-readiness-check": "Leben in Deutschland — øvelsesprøve",
    "naturalisation-francaise-readiness-check": "Fransk civique — øvelsesprøve",
    "swiss-citizenship-readiness-check": "Schweizisk naturalisation — øvelse (tysk)",
    "naturalisation-suisse-readiness-check": "Schweizisk naturalisation — øvelse (fransk)",
    "naturalizzazione-svizzera-readiness-check": "Schweizisk naturalisation — øvelse (italiensk)",
    "luxembourg-vivre-ensemble-readiness-check": "Vivre ensemble — øvelsesprøve",
    "belgium-wallonie-citoyennete-readiness-check": "Valonsk statsborgerskab — øvelse",
    "belgium-flanders-mo-readiness-check": "Samfundsorientering (Flandern)",
    "portugal-nacionalidade-readiness-check": "Portugisisk statsborgerskab — øvelse",
    "czech-citizenship-readiness-check": "Tjekkisk statsborgerskab — øvelse",
    "polish-citizenship-readiness-check": "Polsk statsborgerskab — øvelse",
    "finland-kansalaisuuskoe-readiness-check": "Finsk statsborgerskabsprøve — øvelse",
    "norway-statsborgerproven-readiness-check": "Statsborgerprøven — øvelsesprøve",
    "sweden-medborgarskapsprov-readiness-check": "Medborgarskapsprov — øvelse",
    ...Object.fromEntries(
      Object.entries(ENGLISH_CITIZENSHIP_MOCKS).map(([slug, row]) => [slug, row.da]),
    ),
  },
  fi: {
    "finland-kansalaisuuskoe-readiness-check": "Kansalaisuuskoe — ilmainen harjoitustesti",
    "ccse-espana-readiness-check": "CCSE Espanja — harjoitustesti",
    "leben-in-deutschland-readiness-check": "Leben in Deutschland — harjoitustesti",
    "naturalisation-francaise-readiness-check": "Ranskan civique — harjoitus",
    "swiss-citizenship-readiness-check": "Sveitsin kansalaisuus — harjoitus (saksa)",
    "naturalisation-suisse-readiness-check": "Sveitsin kansalaisuus — harjoitus (ranska)",
    "naturalizzazione-svizzera-readiness-check": "Sveitsin kansalaisuus — harjoitus (italia)",
    "luxembourg-vivre-ensemble-readiness-check": "Vivre ensemble — harjoitustesti",
    "belgium-wallonie-citoyennete-readiness-check": "Vallonian kansalaisuus — harjoitus",
    "belgium-flanders-mo-readiness-check": "Yhteiskuntaorientaatio (Flanderi)",
    "portugal-nacionalidade-readiness-check": "Portugalin kansalaisuus — harjoitus",
    "czech-citizenship-readiness-check": "Tšekin kansalaisuus — harjoitus",
    "polish-citizenship-readiness-check": "Puolan kansalaisuus — harjoitus",
    "denmark-indfoedsretsproeven-readiness-check": "Indfødsretsprøven — harjoitus",
    "norway-statsborgerproven-readiness-check": "Statsborgerprøven — harjoitus",
    "sweden-medborgarskapsprov-readiness-check": "Medborgarskapsprov — harjoitus",
    ...Object.fromEntries(
      Object.entries(ENGLISH_CITIZENSHIP_MOCKS).map(([slug, row]) => [slug, row.fi]),
    ),
  },
  nb: {
    "norway-statsborgerproven-readiness-check": "Statsborgerprøven — gratis øvelsesprøve",
    "ccse-espana-readiness-check": "CCSE Spania — øvelsesprøve",
    "leben-in-deutschland-readiness-check": "Leben in Deutschland — øvelsesprøve",
    "naturalisation-francaise-readiness-check": "Fransk sivikkprøve — øvelse",
    "swiss-citizenship-readiness-check": "Sveitsisk statsborgerskap — øvelse (tysk)",
    "naturalisation-suisse-readiness-check": "Sveitsisk statsborgerskap — øvelse (fransk)",
    "naturalizzazione-svizzera-readiness-check": "Sveitsisk statsborgerskap — øvelse (italiensk)",
    "luxembourg-vivre-ensemble-readiness-check": "Vivre ensemble — øvelsesprøve",
    "belgium-wallonie-citoyennete-readiness-check": "Vallonsk statsborgerskap — øvelse",
    "belgium-flanders-mo-readiness-check": "Samfunnsorientering (Flandern)",
    "portugal-nacionalidade-readiness-check": "Portugisisk statsborgerskap — øvelse",
    "czech-citizenship-readiness-check": "Tsjekkisk statsborgerskap — øvelse",
    "polish-citizenship-readiness-check": "Polsk statsborgerskap — øvelse",
    "denmark-indfoedsretsproeven-readiness-check": "Indfødsretsprøven — øvelsesprøve",
    "finland-kansalaisuuskoe-readiness-check": "Finsk statsborgerskapsprøve — øvelse",
    "sweden-medborgarskapsprov-readiness-check": "Medborgarskapsprov — øvelse",
    ...Object.fromEntries(
      Object.entries(ENGLISH_CITIZENSHIP_MOCKS).map(([slug, row]) => [slug, row.nb]),
    ),
  },
  sv: {
    "sweden-medborgarskapsprov-readiness-check": "Medborgarskapsprov — gratis övningsprov",
    "ccse-espana-readiness-check": "CCSE Spanien — övningsprov",
    "leben-in-deutschland-readiness-check": "Leben in Deutschland — övningsprov",
    "naturalisation-francaise-readiness-check": "Franskt medborgarskapsprov — övning",
    "swiss-citizenship-readiness-check": "Schweiziskt medborgarskap — övning (tyska)",
    "naturalisation-suisse-readiness-check": "Schweiziskt medborgarskap — övning (franska)",
    "naturalizzazione-svizzera-readiness-check": "Schweiziskt medborgarskap — övning (italienska)",
    "luxembourg-vivre-ensemble-readiness-check": "Vivre ensemble — övningsprov",
    "belgium-wallonie-citoyennete-readiness-check": "Vallonskt medborgarskap — övning",
    "belgium-flanders-mo-readiness-check": "Samhällsorientering (Flandern)",
    "portugal-nacionalidade-readiness-check": "Portugisiskt medborgarskap — övning",
    "czech-citizenship-readiness-check": "Tjeckiskt medborgarskap — övning",
    "polish-citizenship-readiness-check": "Polskt medborgarskap — övning",
    "denmark-indfoedsretsproeven-readiness-check": "Indfødsretsprøven — övningsprov",
    "finland-kansalaisuuskoe-readiness-check": "Finskt medborgarskapsprov — övning",
    "norway-statsborgerproven-readiness-check": "Statsborgerprøven — övningsprov",
    ...Object.fromEntries(
      Object.entries(ENGLISH_CITIZENSHIP_MOCKS).map(([slug, row]) => [slug, row.sv]),
    ),
  },
};

function mockSlugFromHref(href: string): string | null {
  const m = href.match(/^\/mock-exams\/([^/?#]+)/);
  return m?.[1] ?? null;
}

function deckSlugFromHref(href: string): string | null {
  const m = href.match(/^\/decks\/([^/?#]+)/);
  return m?.[1] ?? null;
}

let deckSlugToMockSlugCache: Map<string, string> | null = null;

function mockSlugForDeckSlug(deckSlug: string): string | null {
  if (!deckSlugToMockSlugCache) {
    deckSlugToMockSlugCache = new Map();
    for (const config of getAllMockExams()) {
      if (config.linkedDeckSlug) {
        deckSlugToMockSlugCache.set(config.linkedDeckSlug, config.slug);
      }
    }
  }
  return deckSlugToMockSlugCache.get(deckSlug) ?? null;
}

/** Localized exam/deck title for related links and about-block deck CTAs. */
export function civicLocalizedDeckTitle(
  viewerLocale: MockRunnerUiLocale,
  deckSlug: string,
  fallbackEnglishName: string,
): string {
  const mockSlug = mockSlugForDeckSlug(deckSlug);
  if (!mockSlug) {
    const parsed = /^(.+?)\s+Anki deck/i.exec(fallbackEnglishName.trim());
    return parsed ? parsed[1].trim() : fallbackEnglishName;
  }
  const nativeAbout = civicLocalizedAboutExamName(mockSlug);
  const nativeLocale = civicMockRunnerUiLocale(mockSlug);
  if (nativeAbout && viewerLocale === nativeLocale) {
    return nativeAbout;
  }
  const mockLabel = labelForMock(viewerLocale, mockSlug, fallbackEnglishName);
  const dash = mockLabel.indexOf(" — ");
  if (dash > 0) return mockLabel.slice(0, dash).trim();
  if (nativeAbout) return nativeAbout;
  const parsed = /^(.+?)\s+Anki deck/i.exec(fallbackEnglishName.trim());
  return parsed ? parsed[1].trim() : fallbackEnglishName;
}

function localizeDeckAnchor(
  viewerLocale: MockRunnerUiLocale,
  deckSlug: string,
  anchor: string,
): string {
  const parenMatch = /\s+(\([^)]+\))\s*$/i.exec(anchor.trim());
  const paren = parenMatch?.[1] ?? "";
  const name = civicLocalizedDeckTitle(viewerLocale, deckSlug, anchor.replace(/\s+\([^)]+\)\s*$/, ""));
  const suffix: Record<MockRunnerUiLocale, string> = {
    en: "Anki deck",
    fr: "paquet Anki",
    es: "mazo Anki",
    de: "Anki-Deck",
    nl: "Anki-deck",
    it: "mazzo Anki",
    pt: "baralho Anki",
    cs: "balíček Anki",
    pl: "talia Anki",
    da: "Anki-kort",
    fi: "Anki-paketti",
    nb: "Anki-kort",
    sv: "Anki-kortlek",
  };
  return `${name} — ${suffix[viewerLocale]}${paren ? ` ${paren}` : ""}`;
}

function labelForMock(viewerLocale: MockRunnerUiLocale, mockSlug: string, fallback: string): string {
  const overrides = VIEWER_MOCK_LABEL_OVERRIDES[viewerLocale];
  if (overrides?.[mockSlug]) return overrides[mockSlug]!;
  const native = civicMockRunnerUiLocale(mockSlug);
  if (native && viewerLocale === native) {
    const nativeHeadline = civicRelatedExamLinkLabel(mockSlug);
    if (nativeHeadline) return nativeHeadline;
  }
  if (ENGLISH_CITIZENSHIP_MOCKS[mockSlug]?.[viewerLocale]) {
    return ENGLISH_CITIZENSHIP_MOCKS[mockSlug][viewerLocale]!;
  }
  if (CIVIC_MOCK_RUNNER_UI_LOCALE_BY_SLUG[mockSlug] && overrides?.[mockSlug]) {
    return overrides[mockSlug]!;
  }
  return fallback;
}

/** Related mock/deck anchor in the current page locale (English pages: use catalog fallback only). */
export function civicRelatedLinkLabelForViewer(
  viewerLocale: MockRunnerUiLocale,
  href: string,
  fallbackAnchor: string,
): string {
  if (viewerLocale === "en") return fallbackAnchor;
  const mockSlug = mockSlugFromHref(href);
  if (mockSlug) return labelForMock(viewerLocale, mockSlug, fallbackAnchor);
  const deckSlug = deckSlugFromHref(href);
  if (deckSlug) return localizeDeckAnchor(viewerLocale, deckSlug, fallbackAnchor);
  return fallbackAnchor;
}