import { catalogAvailableDecks, catalogPlannedDecks, type Deck } from "@/lib/decks";
import { getAllMockExams } from "@/lib/mock-exams/configs";
import {
  teamCatalogDisplayLabel,
  type TeamCatalogSuggestion,
} from "@/lib/teams/team-catalog-types";

export type { TeamCatalogSuggestion } from "@/lib/teams/team-catalog-types";
export { teamCatalogDisplayLabel } from "@/lib/teams/team-catalog-types";

function deckProductLabel(deck: Deck): string {
  const slug = deck.slug.toLowerCase();
  if (slug.includes("bundle") || slug.includes("-pack") || slug.endsWith("-pack")) {
    return "Bundle";
  }
  if (deck.format === "PDF") return "Study guide";
  if (deck.format === ".apkg + PDF") return "Flashcards and study guide";
  if (deck.format === "App") return "Mobile app";
  return "Flashcards";
}

export function buildTeamQuoteCatalogSuggestions(): TeamCatalogSuggestion[] {
  const rows: TeamCatalogSuggestion[] = [];

  for (const mock of getAllMockExams()) {
    rows.push({
      slug: mock.slug,
      label: mock.shortTitle?.trim() || mock.title.trim(),
      kind: "mock",
      productLabel: "Practice test",
    });
  }

  for (const deck of [...catalogAvailableDecks, ...catalogPlannedDecks]) {
    rows.push({
      slug: deck.slug,
      label: deck.shortName?.trim() || deck.title.trim(),
      kind: "deck",
      productLabel: deckProductLabel(deck),
    });
  }

  return rows.sort((a, b) => a.label.localeCompare(b.label, "en"));
}

export function findTeamCatalogSuggestion(slug: string): TeamCatalogSuggestion | undefined {
  return buildTeamQuoteCatalogSuggestions().find((row) => row.slug === slug);
}

export function prefillExamsFieldFromSlug(slug: string | null | undefined): string {
  if (!slug?.trim()) return "";
  const hit = findTeamCatalogSuggestion(slug.trim());
  return hit ? teamCatalogDisplayLabel(hit) : "";
}

export function firstCatalogSlugInExamsText(
  text: string,
  slugs: string[],
  catalog: TeamCatalogSuggestion[],
): string | null {
  if (slugs.length > 0) return slugs[0] ?? null;
  const lower = text.toLowerCase();
  for (const row of catalog) {
    if (lower.includes(row.label.toLowerCase())) return row.slug;
  }
  return null;
}