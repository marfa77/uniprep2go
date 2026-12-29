import { buildBreadcrumbList } from "../breadcrumbs";
import { FR_EXAMEN_CIVIQUE_INTEGRATION_LABEL, isFrExamenCiviqueMockSlug } from "../fr-examen-civique-purchase-path";
import { isMockVerticalHubRoutable, mockVerticalHubHref } from "../mock-vertical-hub";
import { civicRelatedExamLinkLabel } from "./civic-mock-landing-surface";
import { getCivicPageEnrichmentCopy } from "./civic-mock-page-enrichment-copy";
import { civicMockPageUiLocale } from "./civic-mock-ui-slugs";
import { getVerticalDefinition } from "./taxonomy";
import type { MockExamConfig } from "./types";

export const PRACTICE_TESTS_CRUMB = "Practice tests";

export function buildMockBreadcrumbList(config: Pick<MockExamConfig, "slug" | "shortTitle" | "verticalId">) {
  const locale = civicMockPageUiLocale(config.slug);
  const copy = locale ? getCivicPageEnrichmentCopy(locale) : null;
  const vertical = isFrExamenCiviqueMockSlug(config.slug)
    ? FR_EXAMEN_CIVIQUE_INTEGRATION_LABEL
    : (copy?.breadcrumbVertical ?? getVerticalDefinition(config.verticalId)?.label);
  const path = `/mock-exams/${config.slug}`;
  return buildBreadcrumbList(path, [
    { name: copy?.breadcrumbHub ?? PRACTICE_TESTS_CRUMB, path: "/mock-exams" },
    ...(vertical && isMockVerticalHubRoutable(config.verticalId)
      ? [{ name: vertical, path: mockVerticalHubHref(config.verticalId) }]
      : []),
    { name: (locale && civicRelatedExamLinkLabel(config.slug)) || config.shortTitle, path },
  ]);
}
