import { describe, expect, it } from "vitest";
import { collectDeckPageVisibleText } from "@/lib/deck-faq";
import { dubaiReraDeckMoreAboutHint } from "@/lib/dubai-rera/deck-page-copy";
import { availableDecks } from "@/lib/decks";

const DUBAI_SLUG = "dubai-rera-broker-anki-deck";
const FORBIDDEN = ["items align", "| 25Q", "cards per day", "missed table rows", "Study tips and how this deck compares"];

describe("Dubai RERA deck page copy", () => {
  it("collapsible hint is clean prose", () => {
    const hint = dubaiReraDeckMoreAboutHint();
    expect(hint).toContain("DLD broker topics");
    expect(hint).not.toMatch(/items align/i);
  });

  it("visible text export has no Anki-template or SEO-title leakage", () => {
    const deck = availableDecks.find((d) => d.slug === DUBAI_SLUG);
    expect(deck).toBeDefined();
    const text = collectDeckPageVisibleText(deck!);
    for (const needle of FORBIDDEN) {
      expect(text, needle).not.toContain(needle);
    }
  });
});