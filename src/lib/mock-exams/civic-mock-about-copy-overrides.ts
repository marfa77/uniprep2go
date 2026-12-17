import type { MockExamConfig } from "./types";
import type { MockRunnerUiLocale } from "./runner-ui-locale-types";
import type { LocalizedCitizenshipExplainer } from "./citizenship-explainer-locale-data";
import type { CivicAboutBlockLabels } from "./civic-mock-about-block-labels";
import { civicLocalizedAboutExamName } from "./civic-localized-about-exam-name";
import { getCivicLocaleAboutSeo } from "./civic-locale-about-seo";
import { getMockSeoProfile } from "./seo";

export type CivicAboutSeoOverrides = {
  whatIsHeading?: string;
  whatIsExam?: string;
  whoFor?: string;
  audience?: string;
  howToPrepare?: string;
  officialFormat?: string;
  administeredBy?: string;
  practiceTestLabel?: string;
  mockAboutIntro?: string;
  verifyCertifier?: string;
};

export function buildCivicAboutSeoOverrides(
  slug: string,
  locale: MockRunnerUiLocale,
  config: MockExamConfig,
  explainer: LocalizedCitizenshipExplainer | null,
  labels: CivicAboutBlockLabels,
): CivicAboutSeoOverrides {
  const examName = civicLocalizedAboutExamName(slug) ?? config.shortTitle;
  const practiceLabel =
    explainer?.practiceTestLabelDefinite ??
    explainer?.practiceTestLabel ??
    getMockSeoProfile(config).practiceTestLabel;
  const aboutSeo = getCivicLocaleAboutSeo(slug, locale);

  if (!aboutSeo) {
    return {
      whatIsHeading: labels.whatIsHeading(examName),
      practiceTestLabel: practiceLabel,
    };
  }

  return {
    whatIsHeading: labels.whatIsHeading(examName),
    whatIsExam: aboutSeo.whatIs,
    whoFor: explainer?.audience,
    audience: explainer?.audience,
    howToPrepare: aboutSeo.howToPrepare,
    officialFormat: aboutSeo.officialFormat,
    administeredBy: aboutSeo.administeredBy,
    practiceTestLabel: practiceLabel,
    mockAboutIntro: aboutSeo.mockAboutIntro,
    verifyCertifier: aboutSeo.verifyCertifier,
  };
}