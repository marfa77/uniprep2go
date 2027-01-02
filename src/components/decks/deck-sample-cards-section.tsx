"use client";

import type { Deck } from "@/lib/decks";
import { CollapsibleDetails } from "@/components/ui/collapsible-details";
import { DeckSampleCard } from "./deck-sample-card";
import { DeckSampleLightboxProvider } from "./deck-sample-lightbox";
import {
  buildDeckSampleLightboxSlides,
  deckSampleLightboxIndex,
} from "./deck-sample-lightbox-utils";

type DeckSampleCardsSectionProps = {
  format: Deck["format"];
  sampleCards: Deck["sampleCards"];
  /** Text-only MCQ samples (no screenshot): hide duplicate hero question. */
  textOnlyMcq?: boolean;
  dubaiLightSurface?: boolean;
};

export function DeckSampleCardsSection({
  format,
  sampleCards,
  textOnlyMcq = false,
  dubaiLightSurface = false,
}: DeckSampleCardsSectionProps) {
  const lightboxSlides = buildDeckSampleLightboxSlides(sampleCards, format);

  return (
    <DeckSampleLightboxProvider slides={lightboxSlides}>
      <section
        id="sample-cards"
        className="mt-12"
        data-deck-sample={dubaiLightSurface ? "" : undefined}
        data-dubai-light-surface={dubaiLightSurface ? "" : undefined}
      >
        <h2 className="text-2xl tracking-tight">
          {format === "PDF" ? "PDF previews" : "Sample cards"}
        </h2>
        {format === "PDF" ? null : (
          <p className="mt-2 text-sm text-muted">{sampleCards.length} cards from this deck.</p>
        )}
        {format === "PDF" ? (
          <p className="mt-2 max-w-2xl text-sm leading-7 text-[#5f5749]">
            Real excerpts from the PDF so you can judge layout and depth before checkout.
          </p>
        ) : null}
        <div className="mt-5 space-y-6">
          {sampleCards.slice(0, 1).map((card) => (
            <DeckSampleCard
              card={card}
              format={format}
              key={`${card.question}-${card.imageUrl}-${card.audioUrl ?? ""}`}
              lightboxIndex={deckSampleLightboxIndex(lightboxSlides, card)}
              textOnlyMcq={textOnlyMcq}
            />
          ))}
        </div>
        {sampleCards.length > 1 ? (
          <CollapsibleDetails
            dubaiLightSurface={dubaiLightSurface}
            summary={`Show ${sampleCards.length - 1} more ${format === "PDF" ? "PDF previews" : "sample cards"}`}
          >
            <div className="space-y-6">
              {sampleCards.slice(1).map((card) => (
                <DeckSampleCard
                  card={card}
                  format={format}
                  key={`${card.question}-${card.imageUrl}-${card.audioUrl ?? ""}`}
                  lightboxIndex={deckSampleLightboxIndex(lightboxSlides, card)}
                  textOnlyMcq={textOnlyMcq}
                />
              ))}
            </div>
          </CollapsibleDetails>
        ) : null}
      </section>
    </DeckSampleLightboxProvider>
  );
}