import type { MockEditorialBundle } from "./types";
import {
  FREE_DIAGNOSTIC_QUESTIONS,
  MOCK_PASS_PRICE_USD,
  mockAccessLine,
  requireMockConfig,
  topicLabel,
} from "./config-copy";

const CHECKED = "29 Nov 2026";
const SLUG = "nha-cbcs-readiness-check";
const config = requireMockConfig(SLUG);

export const nhaCbcsEditorial: MockEditorialBundle = {
  slug: SLUG,
  howToPrepare: `Billing and reimbursement plus coding together make up roughly two thirds of the NHA CBCS scored items, so start there. Use the free ${FREE_DIAGNOSTIC_QUESTIONS}-question start to find which side you are weaker on, then spend the remaining time on payer requirements, the revenue cycle and compliance.`,
  sections: [
    {
      heading: "What the NHA CBCS test plan contains",
      paragraphs: [
        "The test plan for the Certified Billing and Coding Specialist describes **100 scored items and 25 unscored pretest items**. You get **3 hours**. Pretest items are not flagged and do not change your result.",
        "Scored items fall into four domains:",
      ],
      bullets: [
        "**Billing and Reimbursement:** 33 items",
        "**Coding and Coding Guidelines:** 32 items",
        "**Insurance Eligibility and Other Payer Requirements:** 20 items",
        "**The Revenue Cycle and Regulatory Compliance:** 15 items",
      ],
    },
    {
      heading: "How the result is scored",
      paragraphs: [
        "NHA reports scaled scores between 200 and 500. A **390** or above is passing, and the Candidate Handbook applies that figure across all NHA exams it describes. Because the pretest items sit among the scored ones, treat every question as if it counts.",
        "Exams are delivered at your school, at a PSI testing centre, or by live remote proctoring, depending on how you apply.",
      ],
    },
    {
      heading: "Eligibility in brief",
      paragraphs: [
        "Everyone starts with a high school diploma or equivalent. After that, NHA wants either **recent training** (within 5 years: an accredited or state-recognised programme, a US Department of Labor registered apprenticeship, formal US military medical services training, an employer programme, or a pre-externship route) or **work experience** (1 year supervised within 3 years, or 2 years within 5). Unlike the CPT, the CBCS has no venipuncture requirement.",
      ],
    },
    {
      heading: "Retakes and keeping the credential",
      paragraphs: [
        "If you fail, a 30-day wait applies before the next attempt. The handbook allows 3 attempts at least 30 days apart, then a 1-year wait after each additional failure. Every retake requires you to register again and pay the full price; check the NHA website for the current amount.",
        "Once certified, the credential lasts 2 years. Renewal needs 10 continuing education credits (2 hours of attendance counts as 1 credit). Extra credits cannot be banked, and a one-month grace period applies.",
      ],
    },
    {
      heading: "What this check covers",
      paragraphs: [
        "We sort our questions into four groups of our own devising. They do not mirror NHA's domain titles one for one:",
      ],
      bullets: [
        `**${topicLabel(config, "coding-guidelines")}:** assigning codes and following the official guidelines.`,
        `**${topicLabel(config, "claims-reimbursement")}:** preparing claims, payment and denials.`,
        `**${topicLabel(config, "compliance-privacy")}:** privacy rules, fraud and abuse.`,
        `**${topicLabel(config, "revenue-cycle")}:** the path from scheduling a visit to final payment.`,
      ],
    },
    {
      heading: "A 4-week plan",
      paragraphs: [
        `**Week 1:** Free ${FREE_DIAGNOSTIC_QUESTIONS}-question start, then coding guidelines with worked examples.`,
        "**Week 2:** Claims, payer rules and reimbursement. Trace one claim from check-in to payment on paper.",
        "**Week 3:** Compliance, privacy and the revenue cycle as a whole.",
        `**Week 4:** Take the full ${config.questionCount}-question / ${config.durationMinutes}-minute check and review every miss. Access: ${mockAccessLine(config)}. If you are also considering the AAPC route, see the [AAPC CPC practice test](/mock-exams/aapc-cpc-readiness-check).`,
      ],
    },
  ],
  faqs: [
    {
      question: "How many scored questions does the NHA CBCS have?",
      answer: "100 scored items, with 25 unscored pretest items added on top, per the NHA test plan (checked 29 Nov 2026).",
    },
    {
      question: "How much time is allowed on the NHA CBCS?",
      answer: "3 hours for the whole exam, pretest items included.",
    },
    {
      question: "What is the passing score for the CBCS?",
      answer: "390 or higher on NHA's 200 to 500 scaled score range.",
    },
    {
      question: "Is the CBCS open to anyone with no schooling?",
      answer: "You need a high school diploma or equivalent plus either training in the past 5 years or supervised work experience (1 year in the last 3, or 2 in the last 5). Work experience is accepted in place of a programme.",
    },
    {
      question: "How many attempts do I get on the CBCS?",
      answer: "3 attempts, each at least 30 days after the last. After each failure past the third, you must wait a full year.",
    },
    {
      question: "How does the UniPrep2Go CBCS practice test work?",
      answer: `You can try the first ${FREE_DIAGNOSTIC_QUESTIONS} questions free. The full check is ${config.questionCount} questions in ${config.durationMinutes} minutes, which is shorter than the official exam, and every item is our own scenario writing. UniPrep2Go is not affiliated with NHA. Unlimited retakes are on UniPrep Mock Pass ($${MOCK_PASS_PRICE_USD}, unlimited mocks).`,
    },
  ],
  sources: [
    {
      label: "NHA — Certified Billing and Coding Specialist (CBCS) test plan (PDF)",
      url: "https://fs.hubspotusercontent00.net/hubfs/1430252/Test%20Plans/2021-nha-certified-billing-and-coding-specialist-(cbcs)-test-plan-10-08.pdf",
      checked: CHECKED,
    },
    {
      label: "NHA — Candidate Handbook (PDF)",
      url: "https://www.nhanow.com/docs/default-source/test-plans/candidate_handbook.pdf",
      checked: CHECKED,
    },
  ],
};
