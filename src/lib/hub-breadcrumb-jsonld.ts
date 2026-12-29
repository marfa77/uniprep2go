import type { HubPath } from "./hub-intros";
import { isMockVerticalHubRoutable, mockVerticalHubHref } from "./mock-vertical-hub";
import { PRACTICE_TESTS_CRUMB } from "./mock-exams/mock-breadcrumb";
import { getVerticalDefinition } from "./mock-exams/taxonomy";
import type { MockVerticalId } from "./mock-exams/types";
import { buildBreadcrumbList, type BreadcrumbList, type Crumb } from "./breadcrumbs";

const HOME: Crumb = { name: "Home", path: "/" };

export function buildMockExamsIndexBreadcrumbJsonLd(): BreadcrumbList {
  const path = "/mock-exams";
  return buildBreadcrumbList(path, [
    HOME,
    { name: PRACTICE_TESTS_CRUMB, path: path },
  ]);
}

export function buildMockVerticalHubBreadcrumbJsonLd(verticalId: MockVerticalId): BreadcrumbList {
  const vertical = getVerticalDefinition(verticalId);
  const hubPath = mockVerticalHubHref(verticalId);
  return buildBreadcrumbList(hubPath, [
    HOME,
    { name: PRACTICE_TESTS_CRUMB, path: "/mock-exams" },
    ...(isMockVerticalHubRoutable(verticalId)
      ? [{ name: vertical?.label ?? verticalId, path: hubPath }]
      : []),
  ]);
}

export function buildDecksIndexBreadcrumbJsonLd(): BreadcrumbList {
  const path = "/decks";
  return buildBreadcrumbList(path, [
    HOME,
    { name: "Anki decks", path: path },
  ]);
}

export function buildFinanceDecksHubBreadcrumbJsonLd(): BreadcrumbList {
  const path = "/finance-anki-decks";
  return buildBreadcrumbList(path, [
    HOME,
    { name: "Anki decks", path: "/decks" },
    { name: "Finance Anki decks", path: path },
  ]);
}

export function buildBuildingDecksHubBreadcrumbJsonLd(): BreadcrumbList {
  const path = "/building-certification-anki-decks";
  return buildBreadcrumbList(path, [
    HOME,
    { name: "Anki decks", path: "/decks" },
    { name: "Building certification Anki decks", path: path },
  ]);
}

export function buildLanguageDecksHubBreadcrumbJsonLd(): BreadcrumbList {
  const path = "/language-certification-decks";
  return buildBreadcrumbList(path, [
    HOME,
    { name: "Anki decks", path: "/decks" },
    { name: "Language certification decks", path: path },
  ]);
}

export function buildHubBreadcrumbJsonLd(hubPath: HubPath): BreadcrumbList {
  if (hubPath === "/mock-exams") {
    return buildMockExamsIndexBreadcrumbJsonLd();
  }
  if (hubPath === "/decks") {
    return buildDecksIndexBreadcrumbJsonLd();
  }
  if (hubPath === "/finance-anki-decks") {
    return buildFinanceDecksHubBreadcrumbJsonLd();
  }
  if (hubPath === "/building-certification-anki-decks") {
    return buildBuildingDecksHubBreadcrumbJsonLd();
  }
  if (hubPath === "/language-certification-decks") {
    return buildLanguageDecksHubBreadcrumbJsonLd();
  }
  const verticalPrefix = "/mock-exams/v/";
  if (hubPath.startsWith(verticalPrefix)) {
    const verticalId = hubPath.slice(verticalPrefix.length) as MockVerticalId;
    if (!isMockVerticalHubRoutable(verticalId)) {
      return buildMockExamsIndexBreadcrumbJsonLd();
    }
    return buildMockVerticalHubBreadcrumbJsonLd(verticalId);
  }
  throw new Error(`Unknown hub path for breadcrumb: ${hubPath}`);
}