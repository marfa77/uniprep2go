import { describe, expect, it } from "vitest";
import { citizenshipExamExplainers } from "@/lib/mock-exams/citizenship-explainers";
import { getCivicLocaleAboutSeo } from "@/lib/mock-exams/civic-locale-about-seo";
import {
  CIVIC_MOCK_RUNNER_UI_LOCALE_BY_SLUG,
  civicMockPageUiLocale,
} from "@/lib/mock-exams/civic-mock-ui-slugs";

const NON_ENGLISH_CIVIC_SLUGS = Object.keys(CIVIC_MOCK_RUNNER_UI_LOCALE_BY_SLUG).filter(
  (slug) => civicMockPageUiLocale(slug) !== "en",
);

function numberedSteps(text: string): number {
  return (text.match(/\d+\)/g) ?? []).length;
}

/** Facts that must survive translation (digits / official ratios). */
const LOCALIZED_INTRO_FACT_ANCHORS: Readonly<Record<string, readonly string[]>> = {
  "ccse-espana-readiness-check": ["343", "25", "DELE", "60"],
  "luxembourg-vivre-ensemble-readiness-check": ["168", "28/40", "40"],
  "belgium-wallonie-citoyennete-readiness-check": ["60", "400", "18", "36", "120"],
  "leben-in-deutschland-readiness-check": ["33", "17", "60"],
  "swiss-citizenship-readiness-check": ["207"],
  "naturalisation-suisse-readiness-check": ["207"],
  "naturalizzazione-svizzera-readiness-check": ["207"],
  "belgium-flanders-mo-readiness-check": ["300", "41", "120", "60"],
  "czech-citizenship-readiness-check": ["30", "60", "70"],
  "polish-citizenship-readiness-check": ["PaF B1", "MCQ"],
  "denmark-indfoedsretsproeven-readiness-check": ["45", "60", "80"],
  "finland-kansalaisuuskoe-readiness-check": ["1.3.2027", "120", "60"],
  "norway-statsborgerproven-readiness-check": ["36", "60", "24/32"],
  "sweden-medborgarskapsprov-readiness-check": ["60", "45", "70", "25"],
  "portugal-nacionalidade-readiness-check": ["2026", "A2", "IRN"],
  "naturalisation-francaise-readiness-check": ["40", "32", "25"],
  "sweden-medborgarskapsprov-readiness-check": ["UHR"],
};

const FR_CIVIQUE_HOWTO_ANCHORS = [
  "livret du citoyen",
  "formation-civique.interieur.gouv.fr",
  "200 cartes",
] as const;

const LOCALIZED_HOWTO_ANCHORS: Readonly<Record<string, readonly string[]>> = {
  "ccse-espana-readiness-check": ["DELE", "CCSE", "25", "Anki"],
  "luxembourg-vivre-ensemble-readiness-check": ["239", "32/40", "Sproochentest"],
  "belgium-wallonie-citoyennete-readiness-check": ["60", "165"],
  "czech-citizenship-readiness-check": ["NPI", "Czech POINT", "30"],
  "polish-citizenship-readiness-check": ["Scenariusz B", "Sejm", "B2"],
  "finland-kansalaisuuskoe-readiness-check": ["1995", "Kela", "linkitetyllä"],
  "belgium-flanders-mo-readiness-check": ["A2", "Anki", "300"],
  "naturalisation-francaise-readiness-check": [...FR_CIVIQUE_HOWTO_ANCHORS],
};

describe("civic locale about copy parity with English sources", () => {
  it.each(NON_ENGLISH_CIVIC_SLUGS)(
    "%s keeps how-to step count vs English explainer",
    (slug) => {
      const english = citizenshipExamExplainers[slug];
      const locale = civicMockPageUiLocale(slug)!;
      const localized = getCivicLocaleAboutSeo(slug, locale);
      if (!english?.howToPrepare || !localized?.howToPrepare) return;
      const englishSteps = numberedSteps(english.howToPrepare);
      const localizedSteps = numberedSteps(localized.howToPrepare);
      if (slug === "naturalisation-francaise-readiness-check") {
        expect(localizedSteps, slug).toBe(4);
        return;
      }
      expect(localizedSteps, slug).toBeGreaterThanOrEqual(englishSteps);
    },
  );

  it.each(NON_ENGLISH_CIVIC_SLUGS)(
    "%s mockAboutIntro retains key numeric facts",
    (slug) => {
      const locale = civicMockPageUiLocale(slug)!;
      const localized = getCivicLocaleAboutSeo(slug, locale);
      const anchors = LOCALIZED_INTRO_FACT_ANCHORS[slug];
      if (!localized?.mockAboutIntro || !anchors?.length) return;
      for (const needle of anchors) {
        expect(localized.mockAboutIntro, slug).toContain(needle);
      }
    },
  );

  it.each(Object.keys(LOCALIZED_HOWTO_ANCHORS))(
    "%s howToPrepare retains restored detail anchors",
    (slug) => {
      const locale = civicMockPageUiLocale(slug)!;
      const localized = getCivicLocaleAboutSeo(slug, locale);
      const anchors = LOCALIZED_HOWTO_ANCHORS[slug];
      if (!localized?.howToPrepare || !anchors) return;
      const blob = localized.howToPrepare;
      for (const needle of anchors) {
        expect(blob, slug).toContain(needle);
      }
    },
  );
});