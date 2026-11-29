import type { DeckEditorialBundle } from "./types";

const CHECKED = "29 Nov 2026";

export const alRealEstateDeckEditorial: DeckEditorialBundle = {
  slug: "al-real-estate-anki-deck",
  mockSlug: "al-real-estate-readiness-check",
  sections: [
    {
      heading: "What the Alabama cards are built for",
      paragraphs: [
        "**Alabama only.** The Alabama Real Estate Commission sets the route to a salesperson licence. If you do not hold a current licence in another state, you must be a US citizen, permanent resident alien or legally present in the US, be at least 19, and show bona fide residency in any US state and proof of high school graduation or equivalent.",
        "You also need no conviction for a felony or a crime involving moral turpitude, and no real estate application or licence rejected or revoked in any state within the past two years. The cards turn each of these tests into a short question, so you can recall them quickly when a scenario asks who qualifies.",
      ],
    },
    {
      heading: "Studying for the Alabama exam with spaced repetition",
      paragraphs: [
        "**Plan:** take the free start of the [Alabama real estate practice test](/mock-exams/al-real-estate-readiness-check) to see where you stand. Add 15 to 20 new cards a day and review every day. Look at the Commission's published Blueprint and Deadlines for Obtaining a Real Estate License PDF and its exam scheduling information before you book.",
        "Two deadlines are worth a card each. Before the state exam you must complete an approved 60 clock-hour prelicense course, and you must pass the exam within 6 months of finishing it. If you miss either deadline, you must retake the course. After licensing, you complete a 30-hour post-licence course within the first twelve months to receive an original (permanent) licence. To keep the licence active, complete the course and have the original licence issued within the first six months.",
      ],
    },
  ],
  sources: [
    {
      label: "Alabama Real Estate Commission — Become a real estate professional",
      url: "https://arec.alabama.gov/pages/consumer/tools/becomerep.aspx",
      checked: CHECKED,
    },
    { label: "Alabama Real Estate Commission", url: "https://arec.alabama.gov/", checked: CHECKED },
  ],
};
