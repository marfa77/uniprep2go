import {
  FR_EXAMEN_CIVIQUE_DECK_SLUG,
  FR_EXAMEN_CIVIQUE_MOCK_SLUG,
} from "@/lib/fr-examen-civique-purchase-path";

const FRENCH_EXACT_PATHS = new Set([
  `/mock-exams/${FR_EXAMEN_CIVIQUE_MOCK_SLUG}`,
  `/decks/${FR_EXAMEN_CIVIQUE_DECK_SLUG}`,
]);

/** Document `<html lang>` for pathname (no query). */
export function htmlLangForPathname(pathname: string): "fr" | "en" {
  const path = pathname.split("?")[0]?.replace(/\/$/, "") || "/";
  if (FRENCH_EXACT_PATHS.has(path)) return "fr";
  return "en";
}