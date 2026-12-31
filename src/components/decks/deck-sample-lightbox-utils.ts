import type { Deck } from "@/lib/decks";

export type DeckSampleLightboxSlide = {
  src: string;
  label: string;
};

type SampleCardLike = Deck["sampleCards"][number];

export function buildDeckSampleLightboxSlides(
  sampleCards: SampleCardLike[],
  format: Deck["format"],
): DeckSampleLightboxSlide[] {
  if (format === "PDF") return [];
  return sampleCards
    .filter((card) => Boolean(card.imageUrl))
    .map((card) => ({
      src: card.imageUrl as string,
      label: card.question,
    }));
}

export function deckSampleLightboxIndex(
  slides: DeckSampleLightboxSlide[],
  card: SampleCardLike,
): number | undefined {
  if (!card.imageUrl || slides.length === 0) return undefined;
  const index = slides.findIndex(
    (slide) => slide.src === card.imageUrl && slide.label === card.question,
  );
  return index >= 0 ? index : undefined;
}

/** Circular next/prev index for the lightbox carousel. */
export function wrapDeckSampleLightboxIndex(index: number, length: number): number {
  if (length <= 0) return 0;
  return ((index % length) + length) % length;
}

export function deckPagesWithSampleLightboxCount(
  decks: Pick<Deck, "format" | "sampleCards">[],
): number {
  return decks.filter(
    (deck) =>
      deck.format !== "PDF" &&
      deck.sampleCards.some((card) => Boolean(card.imageUrl)),
  ).length;
}