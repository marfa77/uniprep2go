import { getCivicChromeCopy } from "./civic-mock-chrome-copy";
import {
  civicMockRunnerUiLocale,
  isCivicMockRunnerUiSlug,
  isNonEnglishCivicMockPage,
} from "./civic-mock-ui-slugs";

const EXAM_BODY_BY_SLUG: Readonly<Record<string, string>> = {
  "ccse-espana-readiness-check":
    "Instituto Cervantes — CCSE (25 preguntas oficial; DELE A2 aparte)",
  "leben-in-deutschland-readiness-check":
    "BAMF — Einbürgerungstest / Leben in Deutschland (33 Fragen offiziell; diese Seite ist ein längeres Training)",
  "swiss-citizenship-readiness-check":
    "Schweiz — Staatskunde DE (kein föderaler MCQ; Kanton/Gemeinde variiert)",
  "luxembourg-vivre-ensemble-readiness-check":
    "Luxembourg — Vivre ensemble (40 Q officiel ou cours ; Sproochentest séparé)",
  "belgium-wallonie-citoyennete-readiness-check":
    "Wallonie — citoyenneté / parcours (pas de QCM officiel ; test fédéral proposé à part)",
  "naturalisation-suisse-readiness-check":
    "Suisse — Staatskunde fédéral FR (pas de QCM fédéral unique ; canton/commune varie)",
  "naturalizzazione-svizzera-readiness-check":
    "Svizzera — Staatskunde federale IT (nessun MCQ federale unico; cantone/comune varia)",
  "portugal-nacionalidade-readiness-check":
    "Portugal — conhecimento cívico da nacionalidade (formato em regulamentação; diagnóstico independente)",
  "czech-citizenship-readiness-check":
    "Česká republika — zkouška z českých reálií (občanství); ne jazyková zkouška trvalého pobytu",
  "polish-citizenship-readiness-check":
    "Polska — proponowana wiedza obywatelska (brak oficjalnego testu); język przez PaF B1",
  "denmark-indfoedsretsproeven-readiness-check":
    "Danmark — Indfødsretsprøven (45 spørgsmål officielt + værdidelen; denne side er længere øvelse)",
  "finland-kansalaisuuskoe-readiness-check":
    "Suomi — kansalaisuuskoe (Migri; hakemukset 1.3.2027 alkaen; formaatti migri.fi:stä)",
  "norway-statsborgerproven-readiness-check":
    "Norge — statsborgerprøven (offisielt format på UDI; denne siden er lengre tematrening)",
  "sweden-medborgarskapsprov-readiness-check":
    "Sverige — medborgarskapsprov (nytt samhällskunskapstest; bekräfta format hos UHR)",
  "belgium-flanders-mo-readiness-check":
    "Vlaanderen — maatschappelijke oriëntatie (AgII; standaardtest MO 41 vragen na cursus — geen federale nationaliteits-MCQ)",
};

/** Topic id → display label for landing/report UI (SEO config labels may stay English). */
const TOPIC_LABELS_BY_SLUG: Readonly<Record<string, Readonly<Record<string, string>>>> = {
  "ccse-espana-readiness-check": {
    constitution: "Gobierno y constitución",
    "institutions-rights": "Instituciones, elecciones y derechos",
    "geography-culture": "Geografía, historia y cultura",
    "everyday-life": "Vida cotidiana y trámites",
  },
  "leben-in-deutschland-readiness-check": {
    "politics-rights": "Politik, Verfassung und Rechte",
    history: "Deutsche Geschichte",
    "society-law": "Gesellschaft, Religion und Recht",
    "federal-states": "Bundesländer und Alltag",
  },
  "belgium-wallonie-citoyennete-readiness-check": {
    "institutions-integration": "Institutions et intégration",
    "history-geo-eu": "Histoire, géographie et UE",
    "rights-nationality": "Droits et nationalité",
    "society-daily": "Société et vie quotidienne",
  },
  "portugal-nacionalidade-readiness-check": {
    "state-rights": "Estado e direitos",
    "nationality-civic": "Nacionalidade e participação cívica",
    "history-geo-eu": "História, geografia e UE",
    "society-services": "Sociedade e serviços públicos",
  },
  "czech-citizenship-readiness-check": {
    "state-rights": "Stát, ústava a práva",
    "history-geo-eu": "Historie, geografie a EU",
    "society-daily": "Společnost, kultura a každodenní život",
    "services-extras": "Vzdělávání, zdraví a další",
  },
  "polish-citizenship-readiness-check": {
    "state-rights": "Państwo, konstytucja i prawa",
    "history-geo-eu": "Historia, geografia i UE",
    "society-daily": "Społeczeństwo, kultura i codzienność",
    "services-extras": "Edukacja, zdrowie i inne",
  },
  "denmark-indfoedsretsproeven-readiness-check": {
    "constitution-democracy": "Grundlov og demokrati",
    "history-society": "Samfund, kultur og historie",
    "welfare-daily": "Velfærd og hverdagsliv",
    "geo-eu-extras": "Geografi, EU og mere",
  },
  "norway-statsborgerproven-readiness-check": {
    "state-democracy": "Stat og demokrati",
    "history-geo-eu": "Historie, geografi og EØS",
    "rights-society": "Rettigheter og samfunn",
    "services-extras": "Tjenester og mer",
  },
  "belgium-flanders-mo-readiness-check": {
    "institutions-orientation": "Instellingen en oriëntatie",
    "history-geo-eu": "Geschiedenis, geografie en EU",
    "rights-nationality": "Rechten en nationaliteit",
    "society-daily": "Samenleving en dagelijks leven",
  },
  "sweden-medborgarskapsprov-readiness-check": {
    "state-democracy": "Stat och demokrati",
    "history-geo-eu": "Historia, geografi och EU",
    "rights-society": "Rättigheter och samhälle",
    "services-extras": "Tjänster och mer",
  },
};

export function civicDisplayExamBody(mockSlug: string, fallback: string): string {
  if (!isCivicMockRunnerUiSlug(mockSlug)) return fallback;
  return EXAM_BODY_BY_SLUG[mockSlug] ?? fallback;
}

export function civicDisplayTopicLabel(
  mockSlug: string,
  topicId: string,
  fallback: string,
): string {
  if (!isNonEnglishCivicMockPage(mockSlug) && !isCivicMockRunnerUiSlug(mockSlug)) return fallback;
  return TOPIC_LABELS_BY_SLUG[mockSlug]?.[topicId] ?? fallback;
}

export function civicLocalizedTopicLabels(
  mockSlug: string,
  items: ReadonlyArray<{ topicId: string; topicLabel: string }>,
): string[] {
  return items.map((item) => resolveMockTopicDisplayLabel(mockSlug, item.topicId, item.topicLabel));
}

export function mockTopicFallbackLabel(mockSlug: string): string {
  const locale = civicMockRunnerUiLocale(mockSlug);
  if (!locale || locale === "en") return "Topic";
  return getCivicChromeCopy(locale).topicFallback;
}

export function resolveMockTopicDisplayLabel(
  mockSlug: string,
  topicId: string,
  fallbackLabel: string,
): string {
  return civicDisplayTopicLabel(mockSlug, topicId, fallbackLabel);
}