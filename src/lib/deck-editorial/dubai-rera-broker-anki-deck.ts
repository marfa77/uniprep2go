import { dubaiReraCuratedBankItemLabel } from "@/lib/dubai-rera-bank-meta";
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
        `Dubai only: Dubai Land Department (DLD) runs exam registration and the Real Estate Brokerage Exam after you complete training at a **DLD-accredited institute**. RERA rules govern brokerage advertising, Trakheesi permits, Ejari tenancy registration, escrow for off-plan sales, and the smart-contract forms (A, B, F and related workflows) that brokers see daily. The linked [Dubai broker practice test](/mock-exams/dubai-rera-broker-readiness-check) draws from a **${BANK_CARDS}-item** curated bank covering those themes in **DLD Real Estate Brokerage Practice Guide (2024)** sample style — **independent practice**, not official DLD or institute exam papers.`,
        "Purchase **Exam Pass** on this page for unlimited timed mocks and on-site review. A separate Anki .apkg is not sold on this SKU yet. UniPrep2Go is not affiliated with DLD, RERA or any accredited training centre.",
      ],
    },
    {
      heading: "How to study with the practice test and Exam Pass",
      paragraphs: [
        "Start with the fixed 25-question free preview on the mock page to see which of the four topics (licensing, property law, contracts/off-plan, tenancy and maths) feels weakest. Use Exam Pass for full 60-question, 75-minute timed runs and redo explanations on every miss until the rule sticks.",
        "The official exam bulletin may differ on sitting length and scored item count — treat our mock as readiness practice only. Pair repeats with DLD's published Practice Guide so you recognise Form A versus Form B, Ejari registration steps, and escrow marketing rules brokers quote daily.",
        "When an Anki export ships later, it will come from the same bank; until then, study through mocks, the on-site flip view, and your own notes on Trakheesi compliance and renewal fees for your first year in brokerage.",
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