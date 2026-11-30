import type { DeckEditorialBundle } from "./types";

const CHECKED = "29 Nov 2026";

export const aboOpticianDeckEditorial: DeckEditorialBundle = {
  slug: "abo-optician-anki-deck",
  mockSlug: "abo-optician-readiness-check",
  sections: [
    {
      heading: "What the ABO Basic cards are built for",
      paragraphs: [
        "The American Board of Opticianry and National Contact Lens Examiners (ABO-NCLE) runs the Basic Certification exam for opticians. ABO describes it as a computer-based test of 125 multiple-choice questions in two hours, taken at Prometric test centres or by ProProctor remote testing, and says some items may be unscored pretest questions.",
        "ABO's blueprint spreads questions across six domains, from ophthalmic optics and ophthalmic products to instrumentation, dispensing procedures and laws and standards. ABO says the exam is based on a practice analysis conducted in 2019 and is updated about every three years, so the cards follow the domain names in the current blueprint. Each card tests one idea only, such as a single formula, a single instrument or a single dispensing step. The cards put a lens, measurement, instrument or dispensing situation on the front and the rule or calculation on the back.",
      ],
    },
    {
      heading: "Studying for the ABO exam with spaced repetition",
      paragraphs: [
        "Take the free [ABO optician practice test](/mock-exams/abo-optician-readiness-check) first to see which domain needs the most attention. Then add a few new cards a day, begin with the optics and dispensing cards, and review daily so formulas and definitions stay fresh. Keep a short list of cards you keep missing and rewrite them in your own words, because a card you phrased yourself is easier to recall. In the final week, stop adding cards and switch to timed practice, then confirm the ID you must show at check-in is approved by ABO.",
        "Testing windows run quarterly and registration is required in advance, so book early and work backwards from your window. Check abo-ncle.org and your state board for current requirements, since a state rule supersedes ABO-NCLE's.",
      ],
    },
  ],
  sources: [
    { label: "ABO-NCLE — Basic exams", url: "https://www.abo-ncle.org/ABONCLE/ABONCLE/ABO_NCLE/Basic-Exams.aspx", checked: CHECKED },
    { label: "ABO-NCLE — Candidate handbook (Basic)", url: "https://drive.google.com/file/d/12CIrGlca2sOn-kVKVTdXLHmXmF93HE2K/view", checked: CHECKED },
  ],
};
