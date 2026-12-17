import ccseEspana from "@/data/civic-locale-faqs/ccse-espana-readiness-check.json";
import luxembourgVivreEnsemble from "@/data/civic-locale-faqs/luxembourg-vivre-ensemble-readiness-check.json";
import belgiumWallonie from "@/data/civic-locale-faqs/belgium-wallonie-citoyennete-readiness-check.json";
import naturalisationSuisse from "@/data/civic-locale-faqs/naturalisation-suisse-readiness-check.json";
import lebenInDeutschland from "@/data/civic-locale-faqs/leben-in-deutschland-readiness-check.json";
import swissCitizenship from "@/data/civic-locale-faqs/swiss-citizenship-readiness-check.json";
import belgiumFlandersMo from "@/data/civic-locale-faqs/belgium-flanders-mo-readiness-check.json";
import naturalizzazioneSvizzera from "@/data/civic-locale-faqs/naturalizzazione-svizzera-readiness-check.json";
import portugalNacionalidade from "@/data/civic-locale-faqs/portugal-nacionalidade-readiness-check.json";
import czechCitizenship from "@/data/civic-locale-faqs/czech-citizenship-readiness-check.json";
import polishCitizenship from "@/data/civic-locale-faqs/polish-citizenship-readiness-check.json";
import denmarkIndfoedsretsproeven from "@/data/civic-locale-faqs/denmark-indfoedsretsproeven-readiness-check.json";
import finlandKansalaisuuskoe from "@/data/civic-locale-faqs/finland-kansalaisuuskoe-readiness-check.json";
import norwayStatsborgerproven from "@/data/civic-locale-faqs/norway-statsborgerproven-readiness-check.json";
import swedenMedborgarskapsprov from "@/data/civic-locale-faqs/sweden-medborgarskapsprov-readiness-check.json";
import type { MockRunnerUiLocale } from "./runner-ui-locale-types";
import { CIVIC_MOCK_RUNNER_UI_LOCALE_BY_SLUG } from "./civic-mock-ui-slugs";

export type LocalizedCitizenshipExplainer = {
  locale: MockRunnerUiLocale;
  practiceTestLabel: string;
  /** When set, used in «denne/dieser/questa» FAQ headings (e.g. Norwegian definite form). */
  practiceTestLabelDefinite?: string;
  audience: string;
  disclaimer: string;
  questionSourceNote: string;
  examFaqs: ReadonlyArray<{ question: string; answer: string }>;
  topicBlurbs: ReadonlyArray<{ id: string; label: string; blurb: string }>;
};

const BY_SLUG: Readonly<Record<string, LocalizedCitizenshipExplainer>> = {
  "ccse-espana-readiness-check": ccseEspana as LocalizedCitizenshipExplainer,
  "luxembourg-vivre-ensemble-readiness-check":
    luxembourgVivreEnsemble as LocalizedCitizenshipExplainer,
  "belgium-wallonie-citoyennete-readiness-check":
    belgiumWallonie as LocalizedCitizenshipExplainer,
  "naturalisation-suisse-readiness-check":
    naturalisationSuisse as LocalizedCitizenshipExplainer,
  "leben-in-deutschland-readiness-check":
    lebenInDeutschland as LocalizedCitizenshipExplainer,
  "swiss-citizenship-readiness-check": swissCitizenship as LocalizedCitizenshipExplainer,
  "belgium-flanders-mo-readiness-check": belgiumFlandersMo as LocalizedCitizenshipExplainer,
  "naturalizzazione-svizzera-readiness-check":
    naturalizzazioneSvizzera as LocalizedCitizenshipExplainer,
  "portugal-nacionalidade-readiness-check":
    portugalNacionalidade as LocalizedCitizenshipExplainer,
  "czech-citizenship-readiness-check": czechCitizenship as LocalizedCitizenshipExplainer,
  "polish-citizenship-readiness-check": polishCitizenship as LocalizedCitizenshipExplainer,
  "denmark-indfoedsretsproeven-readiness-check":
    denmarkIndfoedsretsproeven as LocalizedCitizenshipExplainer,
  "finland-kansalaisuuskoe-readiness-check":
    finlandKansalaisuuskoe as LocalizedCitizenshipExplainer,
  "norway-statsborgerproven-readiness-check":
    norwayStatsborgerproven as LocalizedCitizenshipExplainer,
  "sweden-medborgarskapsprov-readiness-check":
    swedenMedborgarskapsprov as LocalizedCitizenshipExplainer,
};

export function getLocalizedCitizenshipExplainer(
  slug: string,
  locale: MockRunnerUiLocale,
): LocalizedCitizenshipExplainer | null {
  const mappedLocale = CIVIC_MOCK_RUNNER_UI_LOCALE_BY_SLUG[slug];
  if (mappedLocale !== locale) return null;
  return BY_SLUG[slug] ?? null;
}