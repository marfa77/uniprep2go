import type { DeckEditorialBundle } from "./types";

const CHECKED = "30 Nov 2026";

export const ashraeCertificationsDeckEditorial: DeckEditorialBundle = {
  slug: "ashrae-certifications-anki-deck",
  mockSlug: "ashrae-certifications-readiness-check",
  sections: [
    {
      heading: "What the ASHRAE cards are built for",
      paragraphs: [
        "ASHRAE offers separate certifications for building design, performance, operations and decarbonisation, from BEMP and the Certified HVAC Designer to commissioning, energy assessment and operations management. UniPrep2Go is not affiliated with ASHRAE, and each credential has its own eligibility, fees and exam outline on its ASHRAE page.",
        "Spaced repetition works best here when each card holds one term, method or building situation, with the definition, reasoning or next step on the back. Our practice test covers five areas: energy modelling, energy assessment, commissioning, design and operations. Focus your reviews on the areas that match your credential and leave the rest until you need them. When a card describes a building situation, say what you would check first before you turn it, so you practise reasoning as well as recall. A design candidate and an operations candidate will spend their review time in different places, because the ASHRAE families differ in focus.",
      ],
    },
    {
      heading: "Studying ASHRAE topics with spaced repetition",
      paragraphs: [
        "**Plan:** pick your certification first and read its candidate guidebook, since the BEMP blueprint, for example, sits in Appendix A of that guidebook. Then take the free start of the [ASHRAE certifications practice test](/mock-exams/ashrae-certifications-readiness-check) to find your weakest area. Work through that area's cards first, adding 15 to 20 new cards a day and reviewing daily.",
        "In your final week, stop adding cards. Use ASHRAE's official practice exam where your credential has one, then run timed sets of our questions. Keep a short list of the terms you miss and rebuild those cards in your own words, because a definition you wrote yourself is easier to recall under time pressure. If your certification needs recertification later, ASHRAE sets the hours, so confirm them on its page.",
      ],
    },
  ],
  sources: [
    { label: "ASHRAE — Browse certifications", url: "https://www.ashrae.org/professional-development/ashrae-certification/browse-certifications", checked: CHECKED },
    {
      label: "ASHRAE — BEMP certification",
      url: "https://www.ashrae.org/professional-development/ashrae-certification/certification-types/bemp-building-energy-modeling-professional-certification",
      checked: CHECKED,
    },
  ],
};
