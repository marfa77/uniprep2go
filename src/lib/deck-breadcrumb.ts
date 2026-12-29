import { buildBreadcrumbList } from "./breadcrumbs";
import { categoryLabels, type Deck, type DeckCategory } from "./decks";
import { FLANDERS_MO_INTEGRATION_LABEL, isFlandersMoDeckSlug } from "./flanders-mo-purchase-path";
import {
  FR_EXAMEN_CIVIQUE_INTEGRATION_LABEL,
  FR_EXAMEN_CIVIQUE_MOCK_SLUG,
  isFrExamenCiviqueDeckSlug,
} from "./fr-examen-civique-purchase-path";

export function buildDeckBreadcrumbList(deck: Pick<Deck, "slug" | "shortName" | "category">) {
  const french = isFrExamenCiviqueDeckSlug(deck.slug);
  const section = french
    ? { name: FR_EXAMEN_CIVIQUE_INTEGRATION_LABEL, path: `/mock-exams/${FR_EXAMEN_CIVIQUE_MOCK_SLUG}` }
    : isFlandersMoDeckSlug(deck.slug)
      ? { name: FLANDERS_MO_INTEGRATION_LABEL, path: "/mock-exams/v/citizenship" }
      : { name: categoryLabels[deck.category as DeckCategory], path: `/decks#catalog-${deck.category}` };
  const path = `/decks/${deck.slug}`;
  return buildBreadcrumbList(path, [
    { name: french ? "Accueil" : "Home", path: "/" },
    section,
    { name: deck.shortName, path },
  ]);
}
