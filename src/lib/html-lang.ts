import {
  FLANDERS_MO_DECK_SLUG,
  FLANDERS_MO_MOCK_SLUG,
} from "@/lib/flanders-mo-purchase-path";
import {
  FR_EXAMEN_CIVIQUE_DECK_SLUG,
  FR_EXAMEN_CIVIQUE_MOCK_SLUG,
} from "@/lib/fr-examen-civique-purchase-path";

export type DocumentHtmlLang = "en" | "fr" | "nl";

const FRENCH_EXACT_PATHS = new Set([
  `/mock-exams/${FR_EXAMEN_CIVIQUE_MOCK_SLUG}`,
  `/decks/${FR_EXAMEN_CIVIQUE_DECK_SLUG}`,
]);

const DUTCH_EXACT_PATHS = new Set([
  `/mock-exams/${FLANDERS_MO_MOCK_SLUG}`,
  `/decks/${FLANDERS_MO_DECK_SLUG}`,
]);

/** Document `<html lang>` for pathname (no query). */
export function htmlLangForPathname(pathname: string): DocumentHtmlLang {
  const path = pathname.split("?")[0]?.replace(/\/$/, "") || "/";
  if (FRENCH_EXACT_PATHS.has(path)) return "fr";
  if (DUTCH_EXACT_PATHS.has(path)) return "nl";
  return "en";
}