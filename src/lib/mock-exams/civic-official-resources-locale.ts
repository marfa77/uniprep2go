import type { MockExamConfig } from "./types";
import type { MockRunnerUiLocale } from "./runner-ui-locale-types";
import {
  getMockOfficialResources,
  type MockOfficialResources,
  type OfficialResourceLink,
} from "./official-resources";
import { civicMockPageUiLocale } from "./civic-mock-ui-slugs";

/** Localized trust-line template when slug map has no custom trustLine. */
export const LOCALIZED_TRUST_LINE: Readonly<Record<MockRunnerUiLocale, (certifier: string) => string>> = {
  fr: (c) =>
    `Vérifiez frais, format et inscription auprès de ${c} — poids des thèmes selon les programmes officiels quand ils sont publiés.`,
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
    `Varmista maksut, muoto ja ilmoittautuminen ${c}lta; aihepainot noudattavat virallista ohjelmaa, kun se on julkaistu.`,
  nb: (c) =>
    `Bekreft gebyrer, format og påmelding hos ${c}; temavekter følger offisielt program når det finnes.`,
  sv: (c) =>
    `Bekräfta avgifter, format och anmälan hos ${c}; ämnestvikter följer officiellt program när det finns.`,
};

/** English source labels → localized link text (key = exact English label from official-resources map). */
export const SOURCE_LABEL_OVERRIDES: Readonly<
  Record<MockRunnerUiLocale, Readonly<Record<string, string>>>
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
  return SOURCE_LABEL_OVERRIDES[locale]?.[label] ?? label;
}

function localizeSources(
  sources: OfficialResourceLink[],
  locale: MockRunnerUiLocale,
): OfficialResourceLink[] {
  return sources.map((s) => ({
    url: s.url,
    label: localizeSourceLabel(s.label, locale),
  }));
}

export function resolveCivicOfficialResources(
  config: MockExamConfig,
  locale?: MockRunnerUiLocale | null,
): MockOfficialResources {
  const base = getMockOfficialResources(config);
  const pageLocale = locale ?? civicMockPageUiLocale(config.slug);
  if (!pageLocale || pageLocale === "en") return base;

  const trustLine = base.trustLine.includes("Topic weights and timing follow published")
    ? LOCALIZED_TRUST_LINE[pageLocale](base.certifier)
    : base.trustLine;

  return {
    ...base,
    trustLine,
    sources: localizeSources(base.sources, pageLocale),
  };
}