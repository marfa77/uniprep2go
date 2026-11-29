import type { DeckEditorialBundle } from "./types";

const CHECKED = "29 Nov 2026";

export const flRealEstateDeckEditorial: DeckEditorialBundle = {
  slug: "fl-real-estate-anki-deck",
  mockSlug: "fl-real-estate-readiness-check",
  sections: [
    {
      heading: "What the Florida real estate cards are built for",
      paragraphs: [
        "Florida only: the Florida Department of Business and Professional Regulation (DBPR) sets the route to a sales associate licence. You complete a FREC-approved pre-licensing course of 63 classroom-hours, apply with fingerprints and the fee, and pass the Florida Real Estate Sales Associate Examination with at least 75, or the Florida Real Estate Law Exam with at least 30.",
        "Flashcards suit the parts of this material that are pure recall: the order of the licensing steps, which hour counts belong to which course, and the vocabulary of contracts, titles and finance. Each card puts a term, a number or a short scenario on the front and the rule or the reason on the back. UniPrep2Go is not affiliated with DBPR or FREC, and the deck is independent study help.",
      ],
    },
    {
      heading: "Studying for Florida licensing with spaced repetition",
      paragraphs: [
        "**Plan:** take the free start of the [Florida real estate practice test](/mock-exams/fl-real-estate-readiness-check) to see which area needs work. Add a small batch of new cards each day, begin with licence law, then contracts and finance, and review every day. Cards you miss twice are worth rewriting in your own words, and any card that mixes up two similar terms is worth splitting in two. In your last week, stop adding cards, review only what is due, and spend the saved time on timed practice questions so recall turns into answers under a clock.",
        "Florida only: the work does not end at the exam. DBPR requires a post-licensing course of at least 45 classroom-hours before the first licence expires, and then 14 hours of continuing education each 24-month renewal period. Keep the deck for those later requirements.",
      ],
    },
  ],
  sources: [
    { label: "DBPR — Real estate sales associate licence requirements (PDF)", url: "https://www2.myfloridalicense.com/re/documents/RESLRequirements.pdf", checked: CHECKED },
    { label: "DBPR — Real estate education requirements (PDF)", url: "https://www2.myfloridalicense.com/re/documents/real_estate_ed_requirements.pdf", checked: CHECKED },
  ],
};
