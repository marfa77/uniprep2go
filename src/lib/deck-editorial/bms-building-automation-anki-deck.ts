import type { DeckEditorialBundle } from "./types";

const CHECKED = "29 Nov 2026";

export const bmsBuildingAutomationDeckEditorial: DeckEditorialBundle = {
  slug: "bms-building-automation-anki-deck",
  mockSlug: "bms-bas-readiness-check",
  sections: [
    {
      heading: "What the building automation cards are built for",
      paragraphs: [
        "There is no single national BMS or BAS licence or exam, so this deck is not tied to one syllabus. The Bureau of Labor Statistics notes that modern HVACR systems contain computerised components and networking features that technicians must be able to install or repair, and the cards follow that idea: networking terms, control logic, alarm handling and commissioning checks.",
        "Each card pairs a term, a symptom or a short sequence with its meaning and the next step. That suits vocabulary and reasoning patterns you need to recall quickly on site. UniPrep2Go is not affiliated with any vendor or standards body, and the deck is independent study help.",
      ],
    },
    {
      heading: "Studying building automation with spaced repetition",
      paragraphs: [
        "**Plan:** take the free start of the [BMS / BAS practice test](/mock-exams/bms-bas-readiness-check) to find your weakest area. Add a few new cards a day, tie each to equipment you have seen, and review daily. Rewrite any card you miss twice using your own site's wording, and split any card that tries to hold two ideas. A good habit is to add one card each time a fault on site teaches you something, so the deck grows from real work. In your last week, stop adding cards and spend the time on timed practice questions, so recall turns into answers under a clock.",
        "Check what your employer or state requires. BLS says some states and localities require HVAC technicians to be licensed, and some employers prefer or require specific manufacturer or industry certifications. The deck supports that learning but does not replace it.",
      ],
    },
  ],
  sources: [
    {
      label: "BLS — HVACR mechanics and installers",
      url: "https://www.bls.gov/ooh/installation-maintenance-and-repair/heating-air-conditioning-and-refrigeration-mechanics-and-installers.htm",
      checked: CHECKED,
    },
    { label: "BLS — Occupational Outlook Handbook", url: "https://www.bls.gov/ooh/", checked: CHECKED },
  ],
};
