import type { DeckEditorialBundle } from "./types";

const CHECKED = "30 Nov 2026";

export const miRealEstateDeckEditorial: DeckEditorialBundle = {
  slug: "mi-real-estate-anki-deck",
  mockSlug: "mi-real-estate-readiness-check",
  sections: [
    {
      heading: "What the Michigan cards are built for",
      paragraphs: [
        "**Michigan only.** To be licensed as a salesperson by examination you must be at least 18 years old and complete **40 hours** of approved prelicensure courses, including at least **4 hours** on civil rights law and equal opportunity in housing. You then pass the Real Estate Salesperson exam, which is administered by PSI, and a licensed individual broker or broker company must sponsor you.",
        "The cards follow that path. Each one puts a rule or situation on the front and the Michigan requirement on the back. The licensing order matters too: the Exam Candidate ID arrives by email only after you submit your application.",
        "Renewal cards cover the **3-year** cycle: a **$78** renewal application fee and at least **18 clock hours** of continuing education completed before you renew. In each year of the cycle, at least 2 hours must cover laws, rules and court cases on real estate, and at least 1 hour must cover fair housing law compliance. If a licence expired under 3 years ago, relicensure needs 6 hours of CE for each year or partial year missed.",
      ],
    },
    {
      heading: "Studying Michigan real estate with spaced repetition",
      paragraphs: [
        "**Plan:** take the free start of the [Michigan real estate practice test](/mock-exams/mi-real-estate-readiness-check) to see which topics need work. Add 15 to 20 new cards a day, starting with the licensing steps and civil rights cards, and review every day. In the final week, stop adding cards and take timed runs.",
        "After you pass, the result is posted to your application. You then enter your employing broker's 10-digit licence number in MiPLUS under \"Modification\", and once the broker approves, the licence is issued and you are notified by email. Non-Michigan residents also submit a Consent to Service of Process form. Keep proof of your CE for at least 4 years, because the Department does not keep a record.",
      ],
    },
  ],
  sources: [
    {
      label: "Michigan LARA — Michigan Real Estate Salesperson Licensing Guide",
      url: "https://www.michigan.gov/lara/-/media/Project/Websites/lara/bpl/Real-Estate-Brokers-and-Salespersons/Licensing-Information/Real-Estate-Salesperson-Licensing-Guide-and-FAQ.pdf",
      checked: CHECKED,
    },
    {
      label: "Michigan LARA",
      url: "https://www.michigan.gov/lara",
      checked: CHECKED,
    },
  ],
};
