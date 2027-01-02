/** Client-safe catalog row for the team quote exams autocomplete. */
export type TeamCatalogSuggestion = {
  /** Submitted when the user picks this row (not shown in the dropdown). */
  slug: string;
  /** Human exam / product name shown in the UI. */
  label: string;
  kind: "mock" | "deck";
  /** Plain-language product line, e.g. Practice test or Flashcards. */
  productLabel: string;
};

export function teamCatalogDisplayLabel(row: TeamCatalogSuggestion): string {
  return row.label;
}