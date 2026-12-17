import type { DeckExamVersionModel } from "@/lib/deck-exam-version";
import { formatLastReviewed } from "@/lib/deck-exam-version";
import type { MockExamConfig } from "./types";
import type { MockRunnerUiLocale } from "./runner-ui-locale-types";
import { civicLocalizedAboutExamName } from "./civic-localized-about-exam-name";
import { civicMockPageUiLocale } from "./civic-mock-ui-slugs";

export type CivicDeckExamVersionChrome = {
  kicker: string;
  heading: (examName: string) => string;
  examVersion: string;
  officialSource: string;
  lastReviewed: string;
  whatThisCovers: string;
  passRule: string;
  doesNotReplace: string;
  currentOutline: string;
  independentStudy: string;
};

const EN_CHROME: CivicDeckExamVersionChrome = {
  kicker: "Exam version & sources",
  heading: (examName) => `${examName} — what this product is (and isn't)`,
  examVersion: "Exam version",
  officialSource: "Official source",
  lastReviewed: "Last reviewed",
  whatThisCovers: "What this covers",
  passRule: "Pass rule",
  doesNotReplace: "Does not replace",
  currentOutline: "Current official outline",
  independentStudy: "Independent study aid — not official exam material.",
};

const BY_LOCALE: Record<MockRunnerUiLocale, CivicDeckExamVersionChrome> = {
  en: EN_CHROME,
  fr: {
    kicker: "Version d'examen et sources",
    heading: (examName) => `${examName} — ce que ce produit est (et n'est pas)`,
    examVersion: "Version / cadre d'examen",
    officialSource: "Source officielle",
    lastReviewed: "Dernière vérification",
    whatThisCovers: "Ce que cela couvre",
    passRule: "Règle de réussite",
    doesNotReplace: "Ne remplace pas",
    currentOutline: "Cadre officiel en vigueur",
    independentStudy: "Aide d'étude indépendante — pas de matériel officiel d'examen.",
  },
  es: {
    kicker: "Versión del examen y fuentes",
    heading: (examName) => `${examName}: qué es (y qué no es) este producto`,
    examVersion: "Versión / marco del examen",
    officialSource: "Fuente oficial",
    lastReviewed: "Última revisión",
    whatThisCovers: "Qué incluye",
    passRule: "Regla de aprobación",
    doesNotReplace: "No sustituye",
    currentOutline: "Marco oficial vigente",
    independentStudy: "Ayuda de estudio independiente — no es material oficial del examen.",
  },
  de: {
    kicker: "Prüfungsstand & Quellen",
    heading: (examName) => `${examName} — was dieses Produkt ist (und nicht ist)`,
    examVersion: "Prüfungsstand",
    officialSource: "Offizielle Quelle",
    lastReviewed: "Zuletzt geprüft",
    whatThisCovers: "Was enthalten ist",
    passRule: "Bestehensregel",
    doesNotReplace: "Ersetzt nicht",
    currentOutline: "Aktueller offizieller Rahmen",
    independentStudy: "Unabhängige Lernhilfe — kein offizielles Prüfungsmaterial.",
  },
  nl: {
    kicker: "Examenversie & bronnen",
    heading: (examName) => `${examName} — wat dit product is (en niet is)`,
    examVersion: "Examenversie",
    officialSource: "Officiële bron",
    lastReviewed: "Laatst gecontroleerd",
    whatThisCovers: "Wat dit dekt",
    passRule: "Slagingsregel",
    doesNotReplace: "Vervangt niet",
    currentOutline: "Huidig officieel kader",
    independentStudy: "Onafhankelijk studiehulpmiddel — geen officieel examenmateriaal.",
  },
  it: {
    kicker: "Versione d'esame e fonti",
    heading: (examName) => `${examName} — cos'è (e cosa non è) questo prodotto`,
    examVersion: "Versione d'esame",
    officialSource: "Fonte ufficiale",
    lastReviewed: "Ultima revisione",
    whatThisCovers: "Cosa copre",
    passRule: "Regola di superamento",
    doesNotReplace: "Non sostituisce",
    currentOutline: "Schema ufficiale vigente",
    independentStudy: "Supporto di studio indipendente — non materiale ufficiale d'esame.",
  },
  pt: {
    kicker: "Versão do exame e fontes",
    heading: (examName) => `${examName} — o que este produto é (e não é)`,
    examVersion: "Versão do exame",
    officialSource: "Fonte oficial",
    lastReviewed: "Última revisão",
    whatThisCovers: "O que cobre",
    passRule: "Regra de aprovação",
    doesNotReplace: "Não substitui",
    currentOutline: "Formato oficial atual",
    independentStudy: "Apoio de estudo independente — não é material oficial do exame.",
  },
  cs: {
    kicker: "Verze zkoušky a zdroje",
    heading: (examName) => `${examName} — co tento produkt je (a co není)`,
    examVersion: "Verze zkoušky",
    officialSource: "Oficiální zdroj",
    lastReviewed: "Naposledy ověřeno",
    whatThisCovers: "Co obsahuje",
    passRule: "Pravidlo úspěchu",
    doesNotReplace: "Nenahrazuje",
    currentOutline: "Aktuální oficiální rámec",
    independentStudy: "Nezávislá studijní pomůcka — neoficiální materiál zkoušky.",
  },
  pl: {
    kicker: "Wersja egzaminu i źródła",
    heading: (examName) => `${examName} — czym jest (i czym nie jest) ten produkt`,
    examVersion: "Wersja egzaminu",
    officialSource: "Źródło urzędowe",
    lastReviewed: "Ostatnia weryfikacja",
    whatThisCovers: "Zakres",
    passRule: "Próg zdania",
    doesNotReplace: "Nie zastępuje",
    currentOutline: "Aktualny program urzędowy",
    independentStudy: "Niezależna pomoc do nauki — nieoficjalny materiał egzaminacyjny.",
  },
  da: {
    kicker: "Eksamenversion og kilder",
    heading: (examName) => `${examName} — hvad dette produkt er (og ikke er)`,
    examVersion: "Eksamenversion",
    officialSource: "Officiel kilde",
    lastReviewed: "Sidst gennemgået",
    whatThisCovers: "Hvad det dækker",
    passRule: "Beståelseskrav",
    doesNotReplace: "Erstatter ikke",
    currentOutline: "Gældende officielt program",
    independentStudy: "Uafhængigt studiehjælp — ikke officielt prøvemateriale.",
  },
  fi: {
    kicker: "Koetta koskevat tiedot ja lähteet",
    heading: (examName) => `${examName} — mitä tämä tuote on (ja ei ole)`,
    examVersion: "Koeteemat / versio",
    officialSource: "Virallinen lähde",
    lastReviewed: "Viimeksi tarkistettu",
    whatThisCovers: "Mitä tämä kattaa",
    passRule: "Läpäisyvaatimus",
    doesNotReplace: "Ei korvaa",
    currentOutline: "Voimassa oleva virallinen ohjelma",
    independentStudy: "Riippumaton opintotuki — ei virallista koemateriaalia.",
  },
  nb: {
    kicker: "Eksamensversjon og kilder",
    heading: (examName) => `${examName} — hva dette produktet er (og ikke er)`,
    examVersion: "Eksamensversjon",
    officialSource: "Offisiell kilde",
    lastReviewed: "Sist gjennomgått",
    whatThisCovers: "Hva det dekker",
    passRule: "Beståelseskrav",
    doesNotReplace: "Erstatter ikke",
    currentOutline: "Gjeldende offisielt rammeverk",
    independentStudy: "Uavhengig studiestøtte — ikke offisielt prøvemateriale.",
  },
  sv: {
    kicker: "Provversion och källor",
    heading: (examName) => `${examName} — vad den här produkten är (och inte är)`,
    examVersion: "Provversion",
    officialSource: "Officiell källa",
    lastReviewed: "Senast granskad",
    whatThisCovers: "Vad det täcker",
    passRule: "Godkännandekrav",
    doesNotReplace: "Ersätter inte",
    currentOutline: "Gällande officiellt program",
    independentStudy: "Oberoende studiestöd — inte officiellt provmaterial.",
  },
};

const MONTHS: Record<MockRunnerUiLocale, readonly string[]> = {
  en: [
    "January",
    "February",
    "March",
    "April",
    "May",
    "June",
    "July",
    "August",
    "September",
    "October",
    "November",
    "December",
  ],
  fr: [
    "janvier",
    "février",
    "mars",
    "avril",
    "mai",
    "juin",
    "juillet",
    "août",
    "septembre",
    "octobre",
    "novembre",
    "décembre",
  ],
  es: [
    "enero",
    "febrero",
    "marzo",
    "abril",
    "mayo",
    "junio",
    "julio",
    "agosto",
    "septiembre",
    "octubre",
    "noviembre",
    "diciembre",
  ],
  de: [
    "Januar",
    "Februar",
    "März",
    "April",
    "Mai",
    "Juni",
    "Juli",
    "August",
    "September",
    "Oktober",
    "November",
    "Dezember",
  ],
  nl: [
    "januari",
    "februari",
    "maart",
    "april",
    "mei",
    "juni",
    "juli",
    "augustus",
    "september",
    "oktober",
    "november",
    "december",
  ],
  it: [
    "gennaio",
    "febbraio",
    "marzo",
    "aprile",
    "maggio",
    "giugno",
    "luglio",
    "agosto",
    "settembre",
    "ottobre",
    "novembre",
    "dicembre",
  ],
  pt: [
    "janeiro",
    "fevereiro",
    "março",
    "abril",
    "maio",
    "junho",
    "julho",
    "agosto",
    "setembro",
    "outubro",
    "novembro",
    "dezembro",
  ],
  cs: [
    "ledna",
    "února",
    "března",
    "dubna",
    "května",
    "června",
    "července",
    "srpna",
    "září",
    "října",
    "listopadu",
    "prosince",
  ],
  pl: [
    "stycznia",
    "lutego",
    "marca",
    "kwietnia",
    "maja",
    "czerwca",
    "lipca",
    "sierpnia",
    "września",
    "października",
    "listopada",
    "grudnia",
  ],
  da: [
    "januar",
    "februar",
    "marts",
    "april",
    "maj",
    "juni",
    "juli",
    "august",
    "september",
    "oktober",
    "november",
    "december",
  ],
  fi: [
    "tammikuuta",
    "helmikuuta",
    "maaliskuuta",
    "huhtikuuta",
    "toukokuuta",
    "kesäkuuta",
    "heinäkuuta",
    "elokuuta",
    "syyskuuta",
    "lokakuuta",
    "marraskuuta",
    "joulukuuta",
  ],
  nb: [
    "januar",
    "februar",
    "mars",
    "april",
    "mai",
    "juni",
    "juli",
    "august",
    "september",
    "oktober",
    "november",
    "desember",
  ],
  sv: [
    "januari",
    "februari",
    "mars",
    "april",
    "maj",
    "juni",
    "juli",
    "augusti",
    "september",
    "oktober",
    "november",
    "december",
  ],
};

function formatLastReviewedLocale(isoDate: string, locale: MockRunnerUiLocale): string {
  const match = /^(\d{4})-(\d{2})-(\d{2})$/.exec(isoDate.trim());
  if (!match) return isoDate;
  const year = match[1];
  const month = Number.parseInt(match[2], 10);
  const day = Number.parseInt(match[3], 10);
  if (month < 1 || month > 12 || day < 1 || day > 31) return isoDate;
  const months = MONTHS[locale] ?? MONTHS.en;
  if (locale === "en") {
    return formatLastReviewed(isoDate);
  }
  return `${day}. ${months[month - 1]} ${year}`;
}

export function getCivicDeckExamVersionChrome(
  locale: MockRunnerUiLocale,
): CivicDeckExamVersionChrome {
  return BY_LOCALE[locale] ?? EN_CHROME;
}

export function localizeCivicMockExamVersionModel(
  slug: string,
  locale: MockRunnerUiLocale,
  model: DeckExamVersionModel,
  config: MockExamConfig,
  options?: { sourceLabel?: string },
): DeckExamVersionModel {
  if (civicMockPageUiLocale(slug) !== locale || locale === "en") {
    return model;
  }
  const chrome = getCivicDeckExamVersionChrome(locale);

  const version =
    model.version === "Current official outline"
      ? chrome.currentOutline
      : model.version;

  const coversSuffix = chrome.independentStudy;
  let covers = model.covers;
  if (locale === "de") {
    covers = `${config.questionCount} Fragen zeitgesteuert (${config.durationMinutes} Min.) über ${config.topics.length} Themenbereiche mit Themenbewertung. Offizielle Form: siehe Faktenblock oben. ${coversSuffix}`;
  } else if (locale === "fr") {
    covers = `Diagnostic chronométré de ${config.questionCount} questions (${config.durationMinutes} min) sur ${config.topics.length} domaines, avec scores par thème. Format officiel : voir les faits ci-dessus. ${coversSuffix}`;
  } else if (locale === "nl") {
    covers = `Getimede oefentest van ${config.questionCount} vragen (${config.durationMinutes} min) over ${config.topics.length} domeinen, met topicscores. Officieel format: zie feitenblok hierboven. ${coversSuffix}`;
  } else if (locale === "fi") {
    covers = `${config.questionCount} kysymyksen aikarajattu harjoitus (${config.durationMinutes} min) ${config.topics.length} aiheessa, teemakohtaiset pisteet. Virallinen muoto: katso tiedot yllä. ${coversSuffix}`;
  } else if (locale === "cs") {
    covers = `Časovaný test ${config.questionCount} otázek (${config.durationMinutes} min) v ${config.topics.length} oblastech se skóre podle témat. Oficiální formát: viz blok faktů výše. ${coversSuffix}`;
  } else {
    covers = `${config.questionCount}-question timed diagnostic (${config.durationMinutes} min) across ${config.topics.length} topic areas. Official form: see exam facts above. ${coversSuffix}`;
  }

  const passRule = `${config.passRule.passPercent} % — ${coversSuffix}`;

  const sourceLabel = options?.sourceLabel ?? model.sourceLabel;

  return {
    ...model,
    examName: civicLocalizedAboutExamName(slug) ?? model.examName,
    sourceLabel,
    version,
    lastReviewed: formatLastReviewedLocale(config.lastUpdated, locale),
    covers,
    passRule,
    doesNotReplace: coversSuffix,
  };
}