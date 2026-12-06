import { describe, expect, it } from "vitest";
import {
  feederDeckSlugForPassPack,
  passPackOfferForDeck,
} from "./pass-pack-for-deck";

describe("pass-pack-for-deck", () => {
  it("does not merchandise Pass Pack offers on the storefront", () => {
    expect(passPackOfferForDeck("cfa-level-1-anki-deck")).toBeUndefined();
    expect(passPackOfferForDeck("ptcb-pharmacy-technician-anki-deck")).toBeUndefined();
  });

  it("maps Pass Pack back to feeder Anki deck", () => {
    expect(feederDeckSlugForPassPack("cfa-level-1-pass-pack")).toBe("cfa-level-1-anki-deck");
    expect(feederDeckSlugForPassPack("ptcb-2026-pass-pack")).toBe(
      "ptcb-pharmacy-technician-anki-deck",
    );
  });
});
