import type { DeckEditorialBundle } from "./types";

const CHECKED = "29 Nov 2026";

export const cfpsDeckEditorial: DeckEditorialBundle = {
  slug: "cfps-anki-deck",
  mockSlug: "cfps-readiness-check",
  sections: [
    {
      heading: "What the CFPS cards are built for",
      paragraphs: [
        "The Certified Fire Protection Specialist (CFPS) credential comes from NFPA, and its exam is based on the 21st edition of the Fire Protection Handbook. NFPA describes the exam as 100 multiple-choice questions in a three-hour maximum, taken at Prometric's in-person computer-based testing facilities. It is open book, but the handbook is the only reference allowed in the room.",
        "That makes recall of where an idea lives, and what it means, the useful skill. The cards pair a fire protection term, system or hazard on the front with a short answer on the back, grouped by the areas we sample in the mock: suppression, detection and alarm, the built environment, prevention programs, hazard management, rescue services and confining fires.",
      ],
    },
    {
      heading: "Studying for the CFPS with spaced repetition",
      paragraphs: [
        "Start with the free [CFPS practice test](/mock-exams/cfps-readiness-check) to find your weakest areas, then add a small batch of new cards a day for those areas and review every day. When a card exposes a gap, look up the topic in your tabbed handbook and write the page beside the card.",
        "In the final week, stop adding cards and rehearse looking things up at exam pace. NFPA lets you tab the handbook with permanent adhesive tabs, so decide your tab system early. NFPA also lists eligibility routes based on degree level and fire protection work experience, so confirm yours before you apply. After you apply and pay, NFPA emails your eligibility number and scheduling instructions, and the exam is also available in Spanish and Arabic.",
      ],
    },
  ],
  sources: [
    { label: "NFPA — CFPS certification", url: "https://www.nfpa.org/for-professionals/certification/cfps", checked: CHECKED },
    { label: "NFPA — Certification overview", url: "https://www.nfpa.org/for-professionals/certification", checked: CHECKED },
  ],
};
