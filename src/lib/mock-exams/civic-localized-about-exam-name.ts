import { isNonEnglishCivicMockPage } from "./civic-mock-ui-slugs";

/** Native exam title for « about » collapsible (avoids English exam_facts names on localized landings). */
const ABOUT_EXAM_NAME_BY_SLUG: Readonly<Record<string, string>> = {
  "ccse-espana-readiness-check": "CCSE (nacionalidad española)",
  "leben-in-deutschland-readiness-check": "Einbürgerungstest Leben in Deutschland",
  "swiss-citizenship-readiness-check":
    "ordentliche Einbürgerung — eidgenössische Staatskunde (Kanton/Gemeinde zusätzlich)",
  "luxembourg-vivre-ensemble-readiness-check": "Vivre ensemble (certificat par examen ou cours)",
  "belgium-wallonie-citoyennete-readiness-check": "citoyenneté wallonne",
  "naturalisation-suisse-readiness-check":
    "naturalisation ordinaire — Staatskunde fédérale (canton et commune en sus)",
  "naturalizzazione-svizzera-readiness-check":
    "naturalizzazione ordinaria — Staatskunde federale (più cantone e comune)",
  "portugal-nacionalidade-readiness-check": "conhecimento cívico da nacionalidade portuguesa",
  "czech-citizenship-readiness-check": "zkouška z českých reálií",
  "polish-citizenship-readiness-check": "wiedza obywatelska",
  "denmark-indfoedsretsproeven-readiness-check": "Indfødsretsprøven",
  "finland-kansalaisuuskoe-readiness-check": "kansalaisuuskoe",
  "norway-statsborgerproven-readiness-check": "statsborgerprøven",
  "sweden-medborgarskapsprov-readiness-check": "medborgarskapsprov",
  "belgium-flanders-mo-readiness-check": "maatschappelijke oriëntatie in het inburgeringstraject (Vlaanderen)",
  "naturalisation-francaise-readiness-check": "civique de naturalisation",
};

export function civicLocalizedAboutExamName(mockSlug: string): string | null {
  if (!isNonEnglishCivicMockPage(mockSlug)) return null;
  return ABOUT_EXAM_NAME_BY_SLUG[mockSlug] ?? null;
}