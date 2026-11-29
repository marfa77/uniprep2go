import type { DeckEditorialBundle } from "./types";

const CHECKED = "29 Nov 2026";

export const maRealEstateDeckEditorial: DeckEditorialBundle = {
  slug: "ma-real-estate-anki-deck",
  mockSlug: "ma-real-estate-readiness-check",
  sections: [
    {
      heading: "What the Massachusetts cards are built for",
      paragraphs: [
        "**Massachusetts only.** A salesperson must be at least 18, complete 40 hours of real estate education and hold a Massachusetts Board of Real Estate Educational Certificate of Completion from a Board-approved school. You also need 3 candidate endorsements, which cannot come from relatives or classmates from your real estate course, and you must pass the licensing exam.",
        "The exam is scheduled with PSI, and you need at least 70% correct to pass. Each card puts a rule or situation on the front and the Massachusetts answer on the back. The Board also says your licence is valid for at least two and at most three years, with the expiry date set to your date of birth. Read PSI's Candidate Information Bulletin alongside them for the exam format.",
      ],
    },
    {
      heading: "Studying for the Massachusetts exam with spaced repetition",
      paragraphs: [
        "**Plan:** take the free start of the [Massachusetts real estate practice test](/mock-exams/ma-real-estate-readiness-check) to find your weakest topics. Add 15 to 20 new cards a day, review every day, and keep the final week for timed practice rather than new cards.",
        "Plan the paperwork alongside the cards. The salesperson candidate fee is $85, which is non-refundable, non-transferable and valid for one year from payment. If you miss your exam, a $54 retake fee applies to reschedule. Applications, renewals and reinstatements go through the eLIPSE platform online, including a DOL CORI form, and incomplete applications are held for 180 days. A licence is valid for a minimum of 2 and a maximum of 3 years: the issue date is the day you pass the exam and the expiry date is your date of birth.",
      ],
    },
  ],
  sources: [
    {
      label: "Mass.gov — Prepare for and schedule your real estate license exam",
      url: "https://www.mass.gov/how-to/prepare-for-and-schedule-your-real-estate-license-exam",
      checked: CHECKED,
    },
    {
      label: "Mass.gov — Board of Registration of Real Estate Brokers and Salespersons",
      url: "https://www.mass.gov/orgs/board-of-registration-of-real-estate-brokers-and-salespersons",
      checked: CHECKED,
    },
  ],
};
