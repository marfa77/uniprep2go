import { dubaiReraCuratedBankItemLabel } from "@/lib/dubai-rera-broker-premium";
import type { DeckEditorialBundle } from "./types";

const BANK_CARDS = dubaiReraCuratedBankItemLabel();

const CHECKED = "2 Jan 2027";
const GUIDE_URL =
  "https://dubailand.gov.ae/en/about-dubai-land-department/real-estate-brokerage-practice-guide-2024/";

export const dubaiReraBrokerDeckEditorial: DeckEditorialBundle = {
  slug: "dubai-rera-broker-anki-deck",
  mockSlug: "dubai-rera-broker-readiness-check",
  sections: [
    {
      heading: "What these Dubai broker cards are built for",
      paragraphs: [
        `Dubai only: Dubai Land Department (DLD) runs exam registration and the Real Estate Brokerage Exam after you complete training at a **DLD-accredited institute**. RERA rules govern brokerage advertising, Trakheesi permits, Ejari tenancy registration, escrow for off-plan sales, and the smart-contract forms (A, B, F and related workflows) that brokers see daily. This deck exports **${BANK_CARDS}** flashcards from the same curated bank as the [Dubai broker practice test](/mock-exams/dubai-rera-broker-readiness-check). Cards mirror **DLD Real Estate Brokerage Practice Guide (2024)** sample style — commission and fee maths, Law No. 7 of 2006 registration themes, Law No. 26 of 2007 tenancy, Law No. 8 of 2007 escrow — as **independent practice**, not official DLD or institute exam papers.`,
        "Each note is one fact or one short scenario: a stem on the front and the rule, calculation step, or broker action on the back. UniPrep2Go is not affiliated with DLD, RERA or any accredited training centre.",
      ],
    },
    {
      heading: "How to study with the mock and Anki together",
      paragraphs: [
        "Start with the fixed **25-question** free preview on the mock page to see which of the four topics (licensing, property law, contracts/off-plan, tenancy and maths) feels weakest. Import the deck into Anki, add ten to fifteen new cards per day on that topic, and review due cards every day before you add more. When you confuse two similar rules — for example Form A versus Form B, or Ejari registration versus a private lease memo — split the card or rewrite the back in your own words.",
        "Pair the deck with timed full mocks on Exam Pass when you want pacing practice; the official exam bulletin may differ on sitting length and scored item count, so treat our **60-question / 75-minute** check as readiness practice only. Keep cards for your first year in brokerage: Trakheesi compliance, renewal fees and disclosure habits stay relevant after you sit the profession assessment.",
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