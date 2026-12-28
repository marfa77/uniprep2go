import { expect, it } from "vitest";
import { getExamFactsProfileForDeck } from "./exam-facts";
import { getDeckBySlug } from "./decks";
import { getDeckUniqueContent } from "./deck-money-page-content";
import { mockExamConfigs } from "./mock-exams/configs";
import { getNicheExamExplainer } from "./mock-exams/niche-exam-explainers";

const SAYS_NOT_FOR_SALE = /no Anki deck for this exam|not a live|Anki (deck )?is planned|join the waitlist/i;

it("never tells buyers that a deck on sale is unavailable", () => {
  const wrong = mockExamConfigs
    .filter((mock) => mock.linkedDeckSlug && getDeckBySlug(mock.linkedDeckSlug)?.status === "available")
    .filter((mock) =>
      SAYS_NOT_FOR_SALE.test(
        JSON.stringify([
          mock,
          getDeckBySlug(mock.linkedDeckSlug!),
          getNicheExamExplainer(mock.slug),
          getExamFactsProfileForDeck(mock.linkedDeckSlug!),
          getDeckUniqueContent(getDeckBySlug(mock.linkedDeckSlug!)!),
        ]),
      ),
    )
    .map((mock) => mock.slug);
  expect(wrong).toEqual([]);
});
