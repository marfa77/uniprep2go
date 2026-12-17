import type { MockExamConfig } from "./types";
import type { MockRunnerUiLocale } from "./runner-ui-locale-types";
import type { LocalizedCitizenshipExplainer } from "./citizenship-explainer-locale-data";
import type { CivicAboutBlockLabels } from "./civic-mock-about-block-labels";
import { civicLocalizedAboutExamName } from "./civic-localized-about-exam-name";
import { getMockOfficialResources } from "./official-resources";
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

const WHAT_IS_FAQ =
  /^(what is|qu'est-ce|qué es|¿qué es|was ist|wat is|che cos|o que é|co je|czym jest|hvad er|mikä on|hva er|vad är)/i;

const COVERAGE_FAQ =
  /couvre|copre|covers|abdeckt|o que cobre|czym jest ten|hvad dækker|mitä tämä|hva dekker|vad täcker|co pokrývá|o czym jest|que couvre ce|cosa copre|was deckt/i;

const FORMAT_FAQ =
  /format|formato|formát|formaat|muoto|formátu|format oficial|officielt format|offisielt format/i;

const ADMIN_FAQ =
  /administr|organis|organiza|gestito|beminde|verwaltet|quem admin|who admin|wer organis|qui organis|kdo spravuje/i;

function pickWhatIsAnswer(
  explainer: LocalizedCitizenshipExplainer | null,
): string | undefined {
  if (!explainer) return undefined;
  const whatFaq = explainer.examFaqs.find((faq) => WHAT_IS_FAQ.test(faq.question.trim()));
  if (whatFaq?.answer) return whatFaq.answer;
  const coverageFaq = explainer.examFaqs.find((faq) => COVERAGE_FAQ.test(faq.question));
  if (coverageFaq?.answer) return coverageFaq.answer;
  const combined = explainer.examFaqs
    .slice(0, 2)
    .map((faq) => faq.answer)
    .filter(Boolean)
    .join(" ");
  return combined || explainer.questionSourceNote;
}

function pickAdministeredBy(
  explainer: LocalizedCitizenshipExplainer | null,
): string | undefined {
  if (!explainer) return undefined;
  return explainer.examFaqs.find((faq) => ADMIN_FAQ.test(faq.question))?.answer;
}

export function buildCivicAboutSeoOverrides(
  slug: string,
  locale: MockRunnerUiLocale,
  config: MockExamConfig,
  explainer: LocalizedCitizenshipExplainer | null,
  labels: CivicAboutBlockLabels,
): CivicAboutSeoOverrides {
  const examName = civicLocalizedAboutExamName(slug) ?? config.shortTitle;
  const official = getMockOfficialResources(config);
  const practiceLabel = explainer?.practiceTestLabel ?? getMockSeoProfile(config).practiceTestLabel;
  const formatFaq = explainer?.examFaqs.find((faq) => FORMAT_FAQ.test(faq.question));
  const administeredBy = pickAdministeredBy(explainer);
  const verifyCertifier =
    administeredBy?.split(/[.;]/)[0]?.trim() ?? config.examBody ?? official.certifier;

  return {
    whatIsHeading: labels.whatIsHeading(examName),
    whatIsExam: pickWhatIsAnswer(explainer),
    whoFor: explainer?.audience,
    audience: explainer?.audience,
    howToPrepare: labels.howToPrepareLive(verifyCertifier, practiceLabel),
    officialFormat: formatFaq?.answer,
    administeredBy,
    practiceTestLabel: practiceLabel,
    mockAboutIntro: explainer?.questionSourceNote,
    verifyCertifier,
  };
}