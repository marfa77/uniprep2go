import type { MockExamConfig } from "./types";
import type { MockRunnerUiLocale } from "./runner-ui-locale-types";
import {
  getMockOfficialResources,
  type MockOfficialResources,
  type OfficialResourceLink,
} from "./official-resources";
import { civicDisplayExamBody } from "./civic-mock-display-labels";
import { getCivicLocaleAboutSeo } from "./civic-locale-about-seo";
import { civicMockPageUiLocale } from "./civic-mock-ui-slugs";
import { civicVerifyContactCertifier } from "./civic-mock-chrome-aria";

/** Localized trust-line template when slug map has no custom trustLine. */
export const LOCALIZED_TRUST_LINE: Readonly<
  Record<Exclude<MockRunnerUiLocale, "en">, (certifier: string) => string>
> = {
  fr: (c) =>
    `Vérifiez frais, format et inscription auprès ${c} — poids des thèmes selon les programmes officiels quand ils sont publiés.`,
  es: (c) =>
    `Confirme tasas, formato e inscripción con ${c}; los pesos temáticos siguen el programa oficial cuando está publicado.`,
  de: (c) =>
    `Gebühren, Format und Anmeldung bei ${c} prüfen — Themengewichte orientieren sich am veröffentlichten Rahmen.`,
  nl: (c) =>
    `Controleer kosten, format en inschrijving bij ${c}; domeingewichten volgen het officiële programma wanneer beschikbaar.`,
  it: (c) =>
    `Verifica costi, formato e iscrizione con ${c}; i pesi dei domini seguono il programma ufficiale quando è pubblicato.`,
  pt: (c) =>
    `Confirme taxas, formato e inscrição com ${c}; os pesos dos domínios seguem o programa oficial quando publicado.`,
  cs: (c) =>
    `Ověřte poplatky, formát a přihlášku u ${c}; váhy témat vycházejí z oficiálního programu, pokud je zveřejněn.`,
  pl: (c) =>
    `Potwierdź opłaty, format i zapis u ${c}; wagi dziedzin zgodne z programem urzędowym, gdy jest opublikowany.`,
  da: (c) =>
    `Bekræft gebyrer, format og tilmelding hos ${c}; emnevægte følger det officielle program, når det findes.`,
  fi: (c) =>
    `Varmista maksut, muoto ja ilmoittautuminen palveluntarjoajalta ${c}; aihepainot noudattavat virallista ohjelmaa, kun se on julkaistu.`,
  nb: (c) =>
    `Bekreft gebyrer, format og påmelding hos ${c}; temavekter følger offisielt program når det finnes.`,
  sv: (c) =>
    `Bekräfta avgifter, format och anmälan hos ${c}; ämnesvikter följer officiellt program när det finns.`,
};

/** English source labels → localized link text (key = exact English label from official-resources map). */
export const SOURCE_LABEL_OVERRIDES: Readonly<
  Record<Exclude<MockRunnerUiLocale, "en">, Readonly<Record<string, string>>>
> = {
  fr: {
    "Migri — Citizenship": "Migri — nationalité",
    "Migri — Kansalaisuuskoe (FI)": "Migri — test de citoyenneté (FI)",
    "University of Helsinki — citizenship test learning materials":
      "Université d'Helsinki — matériel d'apprentissage du test",
    "FINRA qualification exams": "Examens de qualification FINRA",
    "AgII — Maatschappelijke oriëntatie": "AgII — orientation citoyenne (MO)",
    "AgII — Documenten inburgering (reglement cursus en test MO)":
      "AgII — documents d'intégration (règlement MO)",
    "Vlaams Parlement — standaardtest MO 41 vragen / 11 sokkelvragen":
      "Parlement flamand — test standard MO (41 questions)",
  },
  es: {
    "Migri — Citizenship": "Migri — ciudadanía",
    "Migri — Kansalaisuuskoe (FI)": "Migri — test de ciudadanía (FI)",
  },
  de: {
    "Migri — Citizenship": "Migri — Staatsbürgerschaft",
    "Migri — Kansalaisuuskoe (FI)": "Migri — Staatsbürgerschaftstest (FI)",
    "AgII — Maatschappelijke oriëntatie": "AgII — gesellschaftliche Orientierung (MO)",
  },
  nl: {
    "Migri — Citizenship": "Migri — nationaliteit",
    "Flanders — Agentschap Integratie & Inburgering": "Vlaanderen — Agentschap Integratie & Inburgering",
    "AgII — Maatschappelijke oriëntatie": "AgII — maatschappelijke oriëntatie",
    "AgII — Documenten inburgering (reglement cursus en test MO)":
      "AgII — inburgeringsdocumenten (reglement MO)",
    "Vlaams Parlement — standaardtest MO 41 vragen / 11 sokkelvragen":
      "Vlaams Parlement — standaardtest MO (41 vragen)",
  },
  it: {
    "Migri — Citizenship": "Migri — cittadinanza",
    "Migri — Kansalaisuuskoe (FI)": "Migri — test di cittadinanza (FI)",
  },
  pt: {
    "Migri — Citizenship": "Migri — nacionalidade",
  },
  cs: {
    "Migri — Citizenship": "Migri — státní občanství",
  },
  pl: {
    "Migri — Citizenship": "Migri — obywatelstwo",
  },
  da: {
    "Migri — Citizenship": "Migri — statsborgerskab",
  },
  fi: {
    "Migri — Citizenship": "Migri — kansalaisuus",
    "Migri — Kansalaisuuskoe (FI)": "Migri — kansalaisuuskoe",
    "University of Helsinki — citizenship test learning materials":
      "Helsingin yliopisto — kansalaisuuskokeen oppimateriaalit",
  },
  nb: {
    "Migri — Citizenship": "Migri — statsborgerskap",
  },
  sv: {
    "Migri — Citizenship": "Migri — medborgarskap",
  },
};

function localizeSourceLabel(label: string, locale: MockRunnerUiLocale): string {
  if (locale === "en") return label;
  return SOURCE_LABEL_OVERRIDES[locale]?.[label] ?? label;
}

/** Per-slug outbound link labels (locale → url → text). */
export const CIVIC_SOURCE_LABEL_BY_SLUG_URL: Readonly<
  Record<string, Partial<Record<MockRunnerUiLocale, Readonly<Record<string, string>>>>>
> = {
  "ccse-espana-readiness-check": {
    es: {
      "https://examenes.cervantes.es/es/ccse/que-es":
        "Panorama del examen CCSE (Instituto Cervantes)",
    },
  },
  "czech-citizenship-readiness-check": {
    cs: {
      "https://cestina-pro-cizince.cz/obcanstvi/": "Portál zkoušky občanství",
      "https://cestina-pro-cizince.cz/obcanstvi/interaktivni-modelovy-test/":
        "Interaktivní modelový test reálií",
      "https://cestina-pro-cizince.cz/obcanstvi/databanka-uloh/": "Databanka úloh NPI",
    },
  },
  "belgium-wallonie-citoyennete-readiness-check": {
    fr: {
      "https://www.wallonie.be/fr/demarches/beneficier-dun-parcours-dintegration-en-tant-que-primo-arrivant":
        "Parcours d'intégration — Wallonie",
    },
  },
  "belgium-flanders-mo-readiness-check": {
    nl: {
      "https://www.integratie-inburgering.be/nl/inburgering/maatschappelijke-orientatie":
        "AgII — maatschappelijke oriëntatie",
      "https://www.integratie-inburgering.be/nl/documenten":
        "AgII — reglement cursus en test MO (PDF-overzicht)",
      "https://www.vlaamsparlement.be/nl/parlementair-werk/commissies/commissievergaderingen/1714645/verslag/1717724":
        "Vlaams Parlement — standaardtest MO (14 mrt 2023)",
      "https://www.integratie-inburgering.be/nl/wat-kunnen-we-voor-jou-doen/ondersteuning-voor-je-organisatie-of-lokaal-bestuur/juridische-dienstverlening/inburgering/documenten-in-het-kader-van-inburgering":
        "AgII — reglement MO (PDF-overzicht)",
      "https://www.vrt.be/vrtnws/nl/2025/05/07/quiz-inburgering-maatschappelijke-orientatie/":
        "VRT NWS — voorbeeldquiz MO (stijl Online Leren)",
    },
  },
  "leben-in-deutschland-readiness-check": {
    de: {
      "https://www.bamf.de": "BAMF — Einbürgerung / Leben in Deutschland",
      "https://www.bamf.de/DE/Themen/Integration/Zugewanderte/Einbuergerung/einbuergerung-node.html":
        "BAMF — Einbürgerung / Leben in Deutschland",
    },
  },
  "naturalisation-suisse-readiness-check": {
    fr: {
      "https://www.sem.admin.ch": "SEM — migration et naturalisation (CH)",
      "https://www.sem.admin.ch/": "SEM — migration et naturalisation (CH)",
    },
  },
  "naturalizzazione-svizzera-readiness-check": {
    it: {
      "https://www.sem.admin.ch": "SEM — migrazione e naturalizzazione (CH)",
      "https://www.sem.admin.ch/": "SEM — migrazione e naturalizzazione (CH)",
    },
  },
  "swiss-citizenship-readiness-check": {
    de: {
      "https://www.sem.admin.ch": "SEM — Migration und Einbürgerung (CH)",
      "https://www.sem.admin.ch/": "SEM — Migration und Einbürgerung (CH)",
    },
  },
  "luxembourg-vivre-ensemble-readiness-check": {
    fr: {
      "https://guichet.public.lu/en.html": "Guichet.lu — Vivre ensemble au Grand-Duché",
      "https://men.public.lu/fr/systeme-educatif/formation-adultes/integration-nationalite/cours-examen.html":
        "MEN — Cours et examens pour l'acquisition de la nationalité",
      "https://www.lifelong-learning.lu/formations-continues-reglementees/acquisition-de-la-nationalite-luxembourgeoise/en":
        "lifelong-learning.lu — Acquisition de la nationalité luxembourgeoise",
    },
  },
  "finland-kansalaisuuskoe-readiness-check": {
    fi: {
      "https://migri.fi/en/citizenship": "Migri — kansalaisuus",
      "https://migri.fi/kansalaisuuskoe": "Migri — kansalaisuuskoe",
      "https://helsinki.fi/en/news/education/helsinki-university-prepares-learning-materials-finlands-citizenship-test":
        "Helsingin yliopisto — kansalaisuuskokeen oppimateriaalit",
    },
  },
  "denmark-indfoedsretsproeven-readiness-check": {
    da: {
      "https://www.nyidanmark.dk/en-GB": "Ny i Danmark — Indfødsretsprøven",
    },
  },
  "norway-statsborgerproven-readiness-check": {
    nb: {
      "https://hkdir.no/": "HK-dir — Statsborgerprøven",
    },
  },
  "polish-citizenship-readiness-check": {
    pl: {
      "https://www.gov.pl/web/mswia": "Polska — MSWiA (naturalizacja)",
    },
  },
  "portugal-nacionalidade-readiness-check": {
    pt: {
      "https://justica.gov.pt/Servicos/Pedir-a-nacionalidade-portuguesa":
        "Justiça — pedir nacionalidade portuguesa",
    },
  },
  "sweden-medborgarskapsprov-readiness-check": {
    sv: {
      "https://www.migrationsverket.se/English.html": "Migrationsverket — medborgarskap",
    },
  },
};

function localizeSources(
  sources: OfficialResourceLink[],
  locale: MockRunnerUiLocale,
  slug: string,
): OfficialResourceLink[] {
  const slugMap = CIVIC_SOURCE_LABEL_BY_SLUG_URL[slug]?.[locale];
  return sources.map((s) => ({
    url: s.url,
    label: slugMap?.[s.url] ?? localizeSourceLabel(s.label, locale),
  }));
}

export function resolveCivicOfficialResources(
  config: MockExamConfig,
  locale?: MockRunnerUiLocale | null,
): MockOfficialResources {
  const base = getMockOfficialResources(config);
  const pageLocale = locale ?? civicMockPageUiLocale(config.slug);
  if (!pageLocale || pageLocale === "en") return base;

  const aboutSeo = getCivicLocaleAboutSeo(config.slug, pageLocale);
  const certifier = civicDisplayExamBody(
    config.slug,
    aboutSeo?.verifyCertifier ?? base.certifier,
  );
  const trustCertifierRaw = aboutSeo?.verifyCertifier ?? certifier;
  const trustCertifier = civicVerifyContactCertifier(pageLocale, trustCertifierRaw);
  const trustLine = base.trustLine.includes("Topic weights and timing follow published")
    ? LOCALIZED_TRUST_LINE[pageLocale](trustCertifier)
    : base.trustLine.includes("Verify fees and scheduling")
      ? LOCALIZED_TRUST_LINE[pageLocale](trustCertifier)
      : base.trustLine;

  return {
    ...base,
    certifier,
    trustLine,
    sources: localizeSources(base.sources, pageLocale, config.slug),
  };
}