/** Client-safe catalog row for the team quote exams autocomplete. */
export type TeamCatalogSuggestion = {
  slug: string;
  label: string;
  kind: "mock" | "deck";
};

export function formatTeamCatalogSuggestion(row: TeamCatalogSuggestion): string {
  return `${row.label} · ${row.slug}`;
}