import type { DeckEditorialBundle } from "./types";

const CHECKED = "2 Jan 2026";
const GUIDE_URL =
  "https://dubailand.gov.ae/en/about-dubai-land-department/real-estate-brokerage-practice-guide-2024/";

export const dubaiReraBrokerDeckEditorial: DeckEditorialBundle = {
  slug: "dubai-rera-broker-anki-deck",
  mockSlug: "dubai-rera-broker-readiness-check",
  sections: [
    {
      heading: "Anki deck built from the same bank as the mock",
      paragraphs: [
        `These **300** flashcards export from the same original item bank as the [Dubai Real Estate Broker Exam (DLD / RERA) practice test](/mock-exams/dubai-rera-broker-readiness-check). Card fronts and backs follow **DLD Real Estate Brokerage Practice Guide (2024)** sample style — service-charge maths with sqm→sqft, smart contract roles, Trakheesi permits, Green List ethics — as **independent practice**, not official exam material.`,
        "Use the deck after the free diagnostic highlights weak topics. DLD runs the brokerage exam; accredited institutes deliver training.",
      ],
    },
  ],
  sources: [
    {
      label: "DLD — Real Estate Brokerage Practice Guide 2024",
      url: GUIDE_URL,
      checked: CHECKED,
    },
  ],
};