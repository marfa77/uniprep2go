import type { DeckExamVersionModel } from "@/lib/deck-exam-version";
import { formatLastReviewed } from "@/lib/deck-exam-version";
import type { ExamFactsProfile } from "@/lib/exam-facts";
import {
  freeDiagnosticMinutes,
  hasShortFreeDiagnostic,
  resolveFreeQuestionCount,
} from "./free-diagnostic";
import type { MockExamConfig } from "./types";
import type { MockRunnerUiLocale } from "./runner-ui-locale-types";
import { civicLocalizedAboutExamName } from "./civic-localized-about-exam-name";
import {
  civicExamFactsOverrideExamKey,
  getCivicExamFactsOverrides,
} from "./civic-locale-exam-facts-overrides";
import { getCivicLocaleAboutSeo } from "./civic-locale-about-seo";
import { civicMockPageUiLocale } from "./civic-mock-ui-slugs";

const VERSION_TEXT_BY_SLUG: Partial<
  Record<string, Partial<Record<MockRunnerUiLocale, string>>>
> = {
  "czech-citizenship-readiness-check": {
    cs: "Databanka NPI se pravidelně aktualizuje (ověřte aktuální PDF na cestina-pro-cizince.cz).",
  },
};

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
    kicker: "Eksamensversion og kilder",
    heading: (examName) => `${examName} — hvad dette produkt er (og ikke er)`,
    examVersion: "Eksamensversion",
    officialSource: "Officiel kilde",
    lastReviewed: "Sidst gennemgået",
    whatThisCovers: "Hvad det dækker",
    passRule: "Beståelseskrav",
    doesNotReplace: "Erstatter ikke",
    currentOutline: "Gældende officielt program",
    independentStudy: "Uafhængig studiehjælp — ikke officielt prøvemateriale.",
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

const VERIFY_BULLETIN_FALLBACK: Record<MockRunnerUiLocale, string> = {
  en: "verify current bulletin",
  fr: "voir le bulletin officiel en vigueur",
  es: "ver el boletín oficial vigente",
  de: "siehe aktuelles offizielles Merkblatt",
  nl: "zie het actuele officiële reglement",
  it: "vedere il bollettino ufficiale aggiornato",
  pt: "ver o boletim oficial atual",
  cs: "ověřte aktuální oficiální podklady",
  pl: "zob. aktualny oficjalny komunikat",
  da: "bekræft aktuelt officielt reglement",
  fi: "vahvista voimassa oleva virallinen ohje",
  nb: "bekreft gjeldende offisielt reglement",
  sv: "se aktuellt officiellt meddelande",
};

function resolveOfficialFormForCovers(
  slug: string,
  locale: MockRunnerUiLocale,
  profile: ExamFactsProfile | null,
): string {
  const fromProfile = profile?.exam_facts.question_count?.trim();
  if (fromProfile) return fromProfile;
  const about = getCivicLocaleAboutSeo(slug, locale);
  if (about?.officialFormat?.trim()) {
    const firstSentence = about.officialFormat.split(/(?<=\.)\s+/)[0]?.trim();
    return firstSentence && firstSentence.length < 200
      ? firstSentence
      : about.officialFormat.trim();
  }
  return VERIFY_BULLETIN_FALLBACK[locale] ?? VERIFY_BULLETIN_FALLBACK.en;
}

function localizedMockCovers(
  slug: string,
  locale: MockRunnerUiLocale,
  config: MockExamConfig,
  profile: ExamFactsProfile | null,
  chrome: CivicDeckExamVersionChrome,
): string {
  const freeCount = resolveFreeQuestionCount(config);
  const freeMin = freeDiagnosticMinutes(config);
  const freeEn = hasShortFreeDiagnostic(config)
    ? `; free ${freeCount}-question / ${freeMin}-min version`
    : "";
  const officialForm = resolveOfficialFormForCovers(slug, locale, profile).replace(
    /\.+$/,
    "",
  );
  const topicCount = config.topics.length;
  const q = config.questionCount;
  const m = config.durationMinutes;
  const suffix = chrome.independentStudy;

  const byLocale: Record<MockRunnerUiLocale, string> = {
    en: `${q}-question timed diagnostic (${m} min${freeEn}) across ${topicCount} topic areas, with topic scoring and answer review. Official form: ${officialForm}. ${suffix}`,
    fr: `Diagnostic chronométré de ${q} questions (${m} min${hasShortFreeDiagnostic(config) ? ` ; gratuit ${freeCount} questions / ${freeMin} min` : ""}) sur ${topicCount} domaines, avec scores par thème et correction. Format officiel : ${officialForm}. ${suffix}`,
    es: `Simulacro cronometrado de ${q} preguntas (${m} min${hasShortFreeDiagnostic(config) ? `; gratis ${freeCount} preguntas / ${freeMin} min` : ""}) en ${topicCount} áreas, con puntuación por tema y revisión. Formato oficial: ${officialForm}. ${suffix}`,
    de: `${q} Fragen zeitgesteuert (${m} Min.${hasShortFreeDiagnostic(config) ? `; kostenlos ${freeCount} Fragen / ${freeMin} Min.` : ""}) über ${topicCount} Themenbereiche mit Themenbewertung und Auswertung. Offizielle Form: ${officialForm}. ${suffix}`,
    nl: `Getimede oefentest van ${q} vragen (${m} min${hasShortFreeDiagnostic(config) ? `; gratis ${freeCount} vragen / ${freeMin} min` : ""}) over ${topicCount} domeinen, met topicscores en antwoordcontrole. Officieel format: ${officialForm}. ${suffix}`,
    it: `Simulazione cronometrata di ${q} domande (${m} min${hasShortFreeDiagnostic(config) ? `; gratuito ${freeCount} domande / ${freeMin} min` : ""}) su ${topicCount} ambiti, con punteggi per tema e revisione. Formato ufficiale: ${officialForm}. ${suffix}`,
    pt: `Simulacro cronometrado de ${q} perguntas (${m} min${hasShortFreeDiagnostic(config) ? `; gratuito ${freeCount} perguntas / ${freeMin} min` : ""}) em ${topicCount} áreas, com pontuação por tema e revisão. Formato oficial: ${officialForm}. ${suffix}`,
    cs: `Časovaný test ${q} otázek (${m} min${hasShortFreeDiagnostic(config) ? `; zdarma ${freeCount} otázek / ${freeMin} min` : ""}) ve ${topicCount} oblastech se skóre podle témat a kontrolou odpovědí. Oficiální formát: ${officialForm}. ${suffix}`,
    pl: `Symulacja na czas ${q} pytań (${m} min${hasShortFreeDiagnostic(config) ? `; bezpłatnie ${freeCount} pytań / ${freeMin} min` : ""}) w ${topicCount} działach, z oceną tematów i przeglądem odpowiedzi. Format urzędowy: ${officialForm}. ${suffix}`,
    da: `Tidsafgrænset test med ${q} spørgsmål (${m} min${hasShortFreeDiagnostic(config) ? `; gratis ${freeCount} spørgsmål / ${freeMin} min` : ""}) på ${topicCount} emneområder med point pr. emne og gennemgang. Officielt format: ${officialForm}. ${suffix}`,
    fi: `${q} kysymyksen aikarajattu harjoitus (${m} min${hasShortFreeDiagnostic(config) ? `; ilmainen ${freeCount} kysymystä / ${freeMin} min` : ""}) ${topicCount} aiheessa, teemakohtaiset pisteet ja vastauspalaute. Virallinen muoto: ${officialForm}. ${suffix}`,
    nb: `Tidsbegrenset test med ${q} spørsmål (${m} min${hasShortFreeDiagnostic(config) ? `; gratis ${freeCount} spørsmål / ${freeMin} min` : ""}) på ${topicCount} temaer, med poeng per tema og gjennomgang. Offisielt format: ${officialForm}. ${suffix}`,
    sv: `Tidsatt övning med ${q} frågor (${m} min${hasShortFreeDiagnostic(config) ? `; gratis ${freeCount} frågor / ${freeMin} min` : ""}) över ${topicCount} ämnesområden, med ämnespoäng och genomgång. Officiellt format: ${officialForm}. ${suffix}`,
  };
  return byLocale[locale] ?? byLocale.en;
}

function resolveCivicAdministeredByLong(
  slug: string,
  locale: MockRunnerUiLocale,
  profile: ExamFactsProfile | null,
): string {
  const about = getCivicLocaleAboutSeo(slug, locale);
  const overrideKey = civicExamFactsOverrideExamKey(
    slug,
    profile?.examKey ?? slug,
  );
  const overrides =
    getCivicExamFactsOverrides(overrideKey, locale) ??
    (profile?.examKey
      ? getCivicExamFactsOverrides(profile.examKey, locale)
      : null);
  return (
    overrides?.exam_facts?.administered_by?.trim() ??
    about?.administeredBy?.trim() ??
    profile?.exam_facts.administered_by?.trim() ??
    "the certifying body"
  );
}

function localizedPassRule(
  locale: MockRunnerUiLocale,
  model: DeckExamVersionModel,
  config: MockExamConfig,
  profile: ExamFactsProfile | null,
): string | undefined {
  if (!model.passRule?.trim()) return model.passRule;
  const officialPassFromProfile = profile?.exam_facts.passing_score?.trim();
  const officialMatch = model.passRule.match(/Official exam:\s*([^.]+)\./i);
  const officialPass = officialPassFromProfile ?? officialMatch?.[1]?.trim();
  const pct = config.passRule.passPercent;
  const templates: Record<MockRunnerUiLocale, (o: string | undefined, p: number) => string> = {
    en: (o, p) =>
      `${o ? `Official exam: ${o}. ` : ""}UniPrep2Go mock: ${p}% readiness target (not an official pass score).`,
    fr: (o, p) =>
      `${o ? `Examen officiel : ${o}. ` : ""}Simulateur UniPrep2Go : objectif ${p} % (pas une note officielle).`,
    es: (o, p) =>
      `${o ? `Examen oficial: ${o}. ` : ""}Simulacro UniPrep2Go: objetivo ${p} % (no es nota oficial).`,
    de: (o, p) =>
      `${o ? `Offizielle Prüfung: ${o}. ` : ""}UniPrep2Go-Übung: ${p} %-Ziel (keine offizielle Bestehensgrenze).`,
    nl: (o, p) =>
      `${o ? `Officieel examen: ${o}. ` : ""}UniPrep2Go-oefentest: ${p} % streefdoel (geen officiële norm).`,
    it: (o, p) =>
      `${o ? `Esame ufficiale: ${o}. ` : ""}Simulazione UniPrep2Go: obiettivo ${p} % (non voto ufficiale).`,
    pt: (o, p) =>
      `${o ? `Exame oficial: ${o}. ` : ""}Simulacro UniPrep2Go: meta ${p} % (não é nota oficial).`,
    cs: (o, p) =>
      `${o ? `Oficiální zkouška: ${o}. ` : ""}Simulace UniPrep2Go: cíl ${p} % (není úřední hranice).`,
    pl: (o, p) =>
      `${o ? `Egzamin urzędowy: ${o}. ` : ""}Symulacja UniPrep2Go: cel ${p} % (nie próg urzędowy).`,
    da: (o, p) =>
      `${o ? `Officiel prøve: ${o}. ` : ""}UniPrep2Go-test: mål ${p} % (ikke officiel beståelsesgrænse).`,
    fi: (o, p) =>
      `${o ? `Virallinen koe: ${o}. ` : ""}UniPrep2Go-harjoitus: tavoite ${p} % (ei virallinen rajapiste).`,
    nb: (o, p) =>
      `${o ? `Offisiell prøve: ${o}. ` : ""}UniPrep2Go-test: mål ${p} % (ikke offisiell grense).`,
    sv: (o, p) =>
      `${o ? `Officiellt prov: ${o}. ` : ""}UniPrep2Go-övning: mål ${p} % (inte officiell gräns).`,
  };
  const build = templates[locale] ?? templates.en;
  return build(officialPass, pct);
}

function localizedDoesNotReplace(
  slug: string,
  locale: MockRunnerUiLocale,
  profile: ExamFactsProfile | null,
): string {
  const body = resolveCivicAdministeredByLong(slug, locale, profile);
  const byLocale: Record<MockRunnerUiLocale, string> = {
    en: `Independent study aid — it does not replace official ${body} materials, practice exams, or required training.`,
    fr: `Aide d'étude indépendante — ne remplace pas les supports officiels, examens blancs ou formations obligatoires de ${body}.`,
    es: `Ayuda de estudio independiente: no sustituye materiales oficiales, simulacros ni formación obligatoria de ${body}.`,
    de: `Unabhängige Lernhilfe — ersetzt keine offiziellen Materialien, Übungsprüfungen oder Pflichtkurse von ${body}.`,
    nl: `Onafhankelijk studiehulpmiddel — vervangt geen officiële materialen, proefexamens of verplichte opleiding van ${body}.`,
    it: `Supporto di studio indipendente — non sostituisce materiali ufficiali, simulazioni o corsi obbligatori di ${body}.`,
    pt: `Apoio de estudo independente — não substitui materiais oficiais, simulacros ou formação obrigatória de ${body}.`,
    cs: `Nezávislá studijní pomůcka — nenahrazuje oficiální materiály, zkoušky ani povinná školení ${body}.`,
    pl: `Niezależna pomoc naukowa — nie zastępuje oficjalnych materiałów, egzaminów próbnych ani szkoleń ${body}.`,
    da: `Uafhængig studiehjælp — erstatter ikke officielle materialer, prøver eller obligatorisk træning hos ${body}.`,
    fi: `Riippumaton opiskelutuki — ei korvaa virallisia materiaaleja, koetilaisuuksia tai pakollisia kursseja (${body}).`,
    nb: `Uavhengig studiehjelp — erstatter ikke offisielt materiell, prøveeksamener eller obligatorisk opplæring hos ${body}.`,
    sv: `Oberoende studiestöd — ersätter inte officiellt material, övningsprov eller obligatorisk utbildning hos ${body}.`,
  };
  return byLocale[locale] ?? byLocale.en;
}

export function localizeCivicMockExamVersionModel(
  slug: string,
  locale: MockRunnerUiLocale,
  model: DeckExamVersionModel,
  config: MockExamConfig,
  options?: { sourceLabel?: string; profile?: ExamFactsProfile | null },
): DeckExamVersionModel {
  if (civicMockPageUiLocale(slug) !== locale || locale === "en") {
    return model;
  }
  const chrome = getCivicDeckExamVersionChrome(locale);
  const profile = options?.profile ?? null;

  const slugVersion = VERSION_TEXT_BY_SLUG[slug]?.[locale];
  const version =
    slugVersion ??
    (model.version === "Current official outline" ? chrome.currentOutline : model.version);

  const sourceLabel = options?.sourceLabel ?? model.sourceLabel;

  return {
    ...model,
    examName: civicLocalizedAboutExamName(slug) ?? model.examName,
    sourceLabel,
    version,
    lastReviewed: formatLastReviewedLocale(config.lastUpdated, locale),
    covers: localizedMockCovers(slug, locale, config, profile, chrome),
    passRule: localizedPassRule(locale, model, config, profile),
    doesNotReplace: localizedDoesNotReplace(slug, locale, profile),
  };
}