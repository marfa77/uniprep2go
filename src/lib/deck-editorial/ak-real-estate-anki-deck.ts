import type { DeckEditorialBundle } from "./types";

const CHECKED = "29 Nov 2026";

export const akRealEstateDeckEditorial: DeckEditorialBundle = {
  slug: "ak-real-estate-anki-deck",
  mockSlug: "ak-real-estate-readiness-check",
  sections: [
    {
      heading: "What the Alaska cards are built for",
      paragraphs: [
        "**Alaska only.** The Alaska Real Estate Commission has five brokers or associate brokers and two public members. It approves education courses and instructors, makes final licensing decisions and takes disciplinary action. The cards cover what a new licensee has to do after the exam, because that is where a missed deadline costs you the licence.",
        "All real estate licences expire on 31 January of even-numbered years, whenever first issued, and new licences issued within 90 days of that date run to the next biennium. There is no grace period, and it is illegal to practise on a lapsed licence. Each card puts a date or duty on the front and the Alaska rule on the back.",
      ],
    },
    {
      heading: "Studying for the Alaska exam with spaced repetition",
      paragraphs: [
        "**Plan:** take the free start of the [Alaska real estate practice test](/mock-exams/ak-real-estate-readiness-check) to see which topics need work first. Add 15 to 20 new cards a day and review every day. Check the Commission's pages for pre-licensing hours and exam details, which these notes do not set out.",
        "New licensees must complete 30 hours of post-licensing education within one year of initial licensure (12 AAC 64.064) and submit the Affidavit of Post-Licensing Education with proof within 30 days after that year ends (AS 08.88.095(c)). If they do not, the licence lapses automatically 30 days after the year ends. Before each renewal you need 20 hours of continuing education: an 8-hour designated core curriculum (12 AAC 64.500(b)(1)) and 12 contact hours of elective topics. Reinstating a lapsed licence needs an Employing Broker Information page, verification of E&O insurance, and the reinstatement application and fees.",
      ],
    },
  ],
  sources: [
    {
      label: "Alaska Division of Corporations, Business and Professional Licensing — Real Estate Commission",
      url: "https://www.commerce.alaska.gov/web/cbpl/ProfessionalLicensing/RealEstateCommission.aspx",
      checked: CHECKED,
    },
    {
      label: "Alaska Division of Corporations, Business and Professional Licensing — Real Estate Commission education",
      url: "https://www.commerce.alaska.gov/web/cbpl/ProfessionalLicensing/RealEstateCommission/Education",
      checked: CHECKED,
    },
  ],
};
