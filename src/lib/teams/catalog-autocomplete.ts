import { catalogAvailableDecks, catalogPlannedDecks } from "@/lib/decks";
import { getAllMockExams } from "@/lib/mock-exams/configs";
import {
  formatTeamCatalogSuggestion,
  type TeamCatalogSuggestion,
} from "@/lib/teams/team-catalog-types";

export type { TeamCatalogSuggestion } from "@/lib/teams/team-catalog-types";
export { formatTeamCatalogSuggestion } from "@/lib/teams/team-catalog-types";

export function buildTeamQuoteCatalogSuggestions(): TeamCatalogSuggestion[] {
  const bySlug = new Map<string, TeamCatalogSuggestion>();

  for (const mock of getAllMockExams()) {
    bySlug.set(mock.slug, {
      slug: mock.slug,
      label: mock.shortTitle?.trim() || mock.title.trim(),
      kind: "mock",
    });
  }

  for (const deck of [...catalogAvailableDecks, ...catalogPlannedDecks]) {
    if (bySlug.has(deck.slug)) continue;
    bySlug.set(deck.slug, {
      slug: deck.slug,
      label: deck.shortName?.trim() || deck.title.trim(),
      kind: "deck",
    });
  }

  return [...bySlug.values()].sort((a, b) => a.label.localeCompare(b.label, "en"));
}

export function findTeamCatalogSuggestion(slug: string): TeamCatalogSuggestion | undefined {
  return buildTeamQuoteCatalogSuggestions().find((row) => row.slug === slug);
}

export function prefillExamsFieldFromSlug(slug: string | null | undefined): string {
  if (!slug?.trim()) return "";
  const hit = findTeamCatalogSuggestion(slug.trim());
  return hit ? formatTeamCatalogSuggestion(hit) : slug.trim();
}

/** First catalog slug mentioned in a free-text exams field (for funnel attribution). */
export function firstCatalogSlugInExamsText(text: string, catalog: TeamCatalogSuggestion[]): string | null {
  const lower = text.toLowerCase();
  for (const row of catalog) {
    if (lower.includes(row.slug.toLowerCase())) return row.slug;
  }
  return null;
}