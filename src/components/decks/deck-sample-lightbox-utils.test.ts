import { describe, expect, it } from "vitest";
import {
  catalogAvailableDecks,
  catalogPlannedDecks,
} from "@/lib/decks";
import {
  buildDeckSampleLightboxSlides,
  deckPagesWithSampleLightboxCount,
  deckSampleLightboxIndex,
  wrapDeckSampleLightboxIndex,
} from "./deck-sample-lightbox-utils";

describe("deck sample lightbox utils", () => {
  it("wraps indices for next/prev", () => {
    expect(wrapDeckSampleLightboxIndex(0, 3)).toBe(0);
    expect(wrapDeckSampleLightboxIndex(2, 3)).toBe(2);
    expect(wrapDeckSampleLightboxIndex(3, 3)).toBe(0);
    expect(wrapDeckSampleLightboxIndex(-1, 3)).toBe(2);
  });

  it("builds slides only for non-PDF cards with images", () => {
    const slides = buildDeckSampleLightboxSlides(
      [
        { question: "Q1", answer: "A1", imageUrl: "/samples/a.webp" },
        { question: "Q2", answer: "A2" },
      ],
      "Anki",
    );
    expect(slides).toEqual([
      { src: "/samples/a.webp", label: "Q1" },
    ]);
    expect(buildDeckSampleLightboxSlides([], "PDF")).toEqual([]);
  });

  it("resolves lightbox index by image URL and question", () => {
    const slides = [
      { src: "/samples/1.webp", label: "First" },
      { src: "/samples/2.webp", label: "Second" },
    ];
    expect(
      deckSampleLightboxIndex(slides, {
        question: "Second",
        answer: "x",
        imageUrl: "/samples/2.webp",
      }),
    ).toBe(1);
    expect(
      deckSampleLightboxIndex(slides, {
        question: "Missing",
        answer: "x",
        imageUrl: "/samples/none.webp",
      }),
    ).toBeUndefined();
  });

  it("reports deck pages that use the Anki sample lightbox", () => {
    const all = [...catalogAvailableDecks, ...catalogPlannedDecks];
    const count = deckPagesWithSampleLightboxCount(all);
    expect(count).toBeGreaterThan(50);
    const cfa = all.find((deck) => deck.slug === "cfa-level-1-anki-deck");
    expect(cfa).toBeTruthy();
    expect(
      deckPagesWithSampleLightboxCount([cfa!]),
    ).toBe(1);
  });
});