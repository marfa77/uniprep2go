import type { MockEditorialBundle } from "./types";
import {
  FREE_DIAGNOSTIC_QUESTIONS,
  MOCK_PASS_PRICE_USD,
  mockAccessLine,
  requireMockConfig,
  topicLabel,
} from "./config-copy";

const CHECKED = "29 Nov 2026";
const SLUG = "ny-real-estate-readiness-check";
const config = requireMockConfig(SLUG);

export const nyRealEstateEditorial: MockEditorialBundle = {
  slug: SLUG,
  howToPrepare: `Start with the free ${FREE_DIAGNOSTIC_QUESTIONS}-question start to see which of our four topics is weakest. Then work through them in the order of your 77-hour course, and keep the New York rules separate from general real estate ideas. The state exam follows its own curriculum, so New York wording matters.`,
  sections: [
    {
      heading: "Who is this check for?",
      paragraphs: [
        "**New York only.** This check is written for people preparing for the New York salesperson licence. Other states set their own rules, so a New York answer may be wrong elsewhere. If you are studying in another state, try the [New Jersey real estate practice test](/mock-exams/nj-real-estate-readiness-check) or the [Pennsylvania real estate practice test](/mock-exams/pa-real-estate-readiness-check) instead.",
        `UniPrep2Go is not affiliated with the New York Department of State. The facts below come from its public pages, checked on ${CHECKED}.`,
      ],
    },
    {
      heading: "How do you qualify and sit the New York exam?",
      paragraphs: [
        "The Department of State requires **77 hours** of approved qualifying education for salespeople. That course ends with an exam run by your school. You then take the state's written exam.",
      ],
      bullets: [
        "**Format:** multiple choice, based on the 77-hour curriculum.",
        "**Time:** 1 hour 30 minutes.",
        "**Fee:** $15.",
        "**Booking:** through your eAccessNY account, at one of the Department's exam sites.",
        "**On the day:** bring current photo ID. Only silent, non-printing battery or solar calculators are allowed.",
      ],
    },
    {
      heading: "Results and validity",
      paragraphs: [
        "New York reports the result as passed or failed. There is no numerical score, so there is no mark to aim for. Aim to know the material well instead.",
        "A passed exam result stays valid for **two years**. Apply for your licence inside that window.",
        "Because the state exam follows the 77-hour curriculum, your course notes are the best guide to what to revise. Use this check to find gaps, then go back to your notes. Keep a short list of every New York rule you miss, and read it again the night before the exam.",
      ],
    },
    {
      heading: "What this check covers",
      paragraphs: [
        "Our four topics are our own groupings of the course material. They are not the Department's official headings. Each topic has 15 questions in the full check, which makes 60 in total.",
      ],
      bullets: [
        `**${topicLabel(config, "license-law")}:** licensing rules, the Department's requirements and what a licensee may and may not do.`,
        `**${topicLabel(config, "contracts-agency")}:** agency relationships, contract basics, disclosure and fair housing.`,
        `**${topicLabel(config, "finance-valuation")}:** mortgages, valuation and the closing process.`,
        `**${topicLabel(config, "property-practice")}:** ownership, land use and day-to-day practice.`,
      ],
    },
    {
      heading: "A 4-week plan",
      paragraphs: [
        `**Week 1:** Free ${FREE_DIAGNOSTIC_QUESTIONS}-question start. Note your weakest topic, then review licence law and Department rules.`,
        "**Week 2:** Agency, contracts, disclosure and fair housing. Write each New York requirement in your own words.",
        "**Week 3:** Finance, valuation, closing, then ownership and land use.",
        `**Week 4:** Sit the full ${config.questionCount}-question / ${config.durationMinutes}-minute check twice. The real exam gives 1 hour 30 minutes, so compare your pace with that. Access: ${mockAccessLine(config)}.`,
      ],
    },
  ],
  faqs: [
    {
      question: "How many hours of education does a New York salesperson need?",
      answer: "The Department of State requires 77 hours of approved qualifying education, ending with a school-administered exam.",
    },
    {
      question: "How long is the New York real estate salesperson exam?",
      answer: "You have 1 hour 30 minutes. The exam is multiple choice and based on the 77-hour curriculum.",
    },
    {
      question: "How much does the New York salesperson exam cost?",
      answer: "The exam fee is $15. You schedule it through your eAccessNY account.",
    },
    {
      question: "Does New York give a score on the real estate exam?",
      answer: "No. Results are reported as passed or failed, without a numerical score.",
    },
    {
      question: "How long is a passed New York exam result valid?",
      answer: "Two years. Apply for your licence within that time.",
    },
    {
      question: "How long is the UniPrep2Go New York real estate practice test?",
      answer: `The free start is ${FREE_DIAGNOSTIC_QUESTIONS} questions. The full check is ${config.questionCount} questions in ${config.durationMinutes} minutes; the real exam allows 1 hour 30 minutes. It is our own question set and not the state's exam. Unlimited retakes are on UniPrep Mock Pass ($${MOCK_PASS_PRICE_USD}, unlimited mocks).`,
    },
  ],
  sources: [
    { label: "NY Department of State — Real estate agent", url: "https://dos.ny.gov/real-estate-agent", checked: CHECKED },
    { label: "NY Department of State — Salesperson FAQ", url: "https://dos.ny.gov/real-estate-salesperson-frequently-asked-questions", checked: CHECKED },
    { label: "NY Department of State — Exam sites", url: "https://dos.ny.gov/real-estate-salesperson-exam-sites", checked: CHECKED },
  ],
};
