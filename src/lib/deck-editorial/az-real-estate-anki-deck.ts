import type { DeckEditorialBundle } from "./types";

const CHECKED = "29 Nov 2026";

export const azRealEstateDeckEditorial: DeckEditorialBundle = {
  slug: "az-real-estate-anki-deck",
  mockSlug: "az-real-estate-readiness-check",
  sections: [
    {
      heading: "What the Arizona cards are built for",
      paragraphs: [
        "**Arizona only.** Before you apply for a salesperson licence, you take the exam with the Arizona Department of Real Estate's third-party testing vendor, Pearson. An original licence needs two exam score reports, one General and one State-Specific, and you must apply within one year of passing. These cards are written for that split, so a card on a general principle sits apart from a card on an Arizona rule.",
        "The application is built around paperwork, and the cards turn each item into a recall prompt. You need a 90-hour salesperson pre-licensing course certificate completed within 10 years of applying, a 6-hour Contract Writing course certificate completed within 2 years, a Fingerprint Clearance Card from the Arizona Department of Public Safety, proof of authorised legal presence in the US, and the application and disciplinary action disclosure forms.",
      ],
    },
    {
      heading: "Studying for the Arizona exams with spaced repetition",
      paragraphs: [
        "**Plan:** take the free start of the [Arizona real estate practice test](/mock-exams/az-real-estate-readiness-check) to see whether the General or the State-Specific side is weaker. Add 15 to 20 new cards a day and review every day. Give the State-Specific cards extra review time, because they cover rules that do not carry over from other states.",
        "Use the cards on the licence term as a last check. Original salesperson licences are issued for two years, and renewal is due by the last day of the month the licence was issued, for a further two-year period. Detailed requirements sit in A.R.S. §32-2124, so read the statute once after the cards and check the dates on your certificates before you book.",
      ],
    },
  ],
  sources: [
    {
      label: "Arizona Department of Real Estate — Salesperson license",
      url: "https://azre.gov/about/services/salesperson-license",
      checked: CHECKED,
    },
    {
      label: "Arizona Department of Real Estate — How to obtain a license",
      url: "https://azre.gov/divisions/licensing/how-obtain-license",
      checked: CHECKED,
    },
  ],
};
