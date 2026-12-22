import { describe, expect, it } from "vitest";
import { getAllBlogPosts } from "./blog";
import { getCompanionDeck } from "./deck-funnel";
import { decks } from "./decks";
import { isRetiredLanguageDeckSlug } from "./retired-language-decks";
import { mockExamConfigs } from "./mock-exams/configs";

describe("buyer copy matches the one $25 Exam Pass", () => {
  it("keeps retired products and prices out of blog posts", () => {
    for (const post of getAllBlogPosts()) {
      expect(JSON.stringify(post), post.slug).not.toMatch(/Mock Pass \$|Bank Pass \$|deck — \$\d/);
    }
  });

  it("links blog posts straight to retired language decks' new home, not through a 301", () => {
    for (const post of getAllBlogPosts()) {
      const slugs = [...JSON.stringify(post).matchAll(/\(\/decks\/([a-z0-9-]+)\)/g)].map((m) => m[1]);
      expect(slugs.filter(isRetiredLanguageDeckSlug), post.slug).toEqual([]);
    }
  });

  it("never offers a file that redirects back to the same deck page as a second product", () => {
    for (const slug of [
      "cfa-level-1-anki-deck",
      "cfa-level-2-anki-deck",
      "ptcb-pharmacy-technician-anki-deck",
    ]) {
      expect(getCompanionDeck(slug), slug).toBeUndefined();
    }
  });

  it("does not send buyers to a Gumroad receipt", () => {
    expect(JSON.stringify(decks.map((deck) => [deck.faqs, deck.importSteps]))).not.toMatch(/Gumroad receipt/);
  });

  it("has no unfilled price placeholder in the visible source note", () => {
    for (const config of mockExamConfigs) {
      expect(config.officialSourceNote ?? "", config.slug).not.toContain("{PRICE}");
    }
  });
});
