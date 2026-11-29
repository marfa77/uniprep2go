import type { MockEditorialBundle } from "./types";
import {
  FREE_DIAGNOSTIC_QUESTIONS,
  MOCK_PASS_PRICE_USD,
  mockAccessLine,
  requireMockConfig,
  topicLabel,
} from "./config-copy";

const CHECKED = "29 Nov 2026";
const SLUG = "nclex-pn-readiness-check";
const config = requireMockConfig(SLUG);

export const nclexPnEditorial: MockEditorialBundle = {
  slug: SLUG,
  howToPrepare: `The NCLEX-PN is adaptive, so there is no fixed set of questions to memorise. Take the free ${FREE_DIAGNOSTIC_QUESTIONS}-question start, then study by Client Needs category and practise the clinical judgment steps on case-style questions, because they are built into the exam.`,
  sections: [
    {
      heading: "How is the NCLEX-PN structured?",
      paragraphs: [
        "The National Council of State Boards of Nursing (NCSBN) says the NCLEX-PN has **at least 85 items and at most 150**, within **5 hours**. The 5-hour limit includes all breaks. The 2026 PN Test Plan is effective **1 April 2026 through 31 March 2029**, and test plans are updated every three years.",
        "A minimum-length exam of 85 items breaks down like this:",
      ],
      bullets: [
        "**52** items from the eight content areas.",
        "**18** items in three clinical judgment case studies of six items each.",
        "**15** unscored pretest items.",
      ],
    },
    {
      heading: "Adaptive testing and clinical judgment",
      paragraphs: [
        "The exam uses computerized adaptive testing (CAT). You cannot skip items or go back. Pass or fail is decided by the 95% Confidence Interval Rule, the Maximum-Length Exam Rule or the Run-Out-Of-Time rule.",
        "The Next Generation NCLEX launched on 1 April 2023 with new item types and real-world case studies. Each case study follows the NCSBN Clinical Judgment Measurement Model: recognize cues, analyze cues, prioritize hypotheses, generate solutions, take action, evaluate outcomes. About 10% of stand-alone items also measure clinical judgment. There is no set percentage of item formats.",
      ],
    },
    {
      heading: "What does the test plan cover?",
      paragraphs: ["The 2026 PN plan weights the Client Needs categories like this:"],
      bullets: [
        "Safe and Effective Care Environment: Coordinated Care **18–24%**; Safety and Infection Prevention and Control **10–16%**",
        "Health Promotion and Maintenance: **6–12%**",
        "Psychosocial Integrity: **9–15%**",
        "Physiological Integrity: Basic Care and Comfort **7–13%**; Pharmacological Therapies **10–16%**; Reduction of Risk Potential **9–15%**; Physiological Adaptation **7–13%**",
      ],
    },
    {
      heading: "Registration, fees and retakes",
      paragraphs: [
        "Registration takes two steps: apply to your nursing regulatory body (NRB), then register with Pearson VUE. Each NRB sets its own eligibility, and the Authorization to Test is issued only after the NRB makes you eligible. Testing is year-round at Pearson Professional Testing centres. There is no at-home option.",
        "The registration fee is **$200** (US). From 1 February 2027 it will be **$350** in the US. The fee depends on your registration date, not your test date, and it is the same for retakes. Your board's licensing fee is separate.",
        "You can retake **45 days** after the previous exam, up to eight times a year. Some NRBs are stricter. Official results come only from the NRB. Studying for the RN instead? See the [NCLEX-RN practice test](/mock-exams/nclex-rn-readiness-check).",
      ],
    },
    {
      heading: "What this check covers",
      paragraphs: ["Our check is not adaptive. It groups questions into four topics:"],
      bullets: [
        `**${topicLabel(config, "safe-care")}:** coordinated care, safety and infection prevention and control.`,
        `**${topicLabel(config, "health-promo")}:** health promotion and maintenance.`,
        `**${topicLabel(config, "psychosocial")}:** psychosocial integrity.`,
        `**${topicLabel(config, "physio")}:** basic care and comfort, pharmacological therapies, reduction of risk potential and physiological adaptation.`,
      ],
    },
    {
      heading: "A 4-week plan",
      paragraphs: [
        `**Week 1:** Free ${FREE_DIAGNOSTIC_QUESTIONS}-question start, then coordinated care and safety and infection control.`,
        "**Week 2:** Pharmacological therapies and basic care and comfort.",
        "**Week 3:** Reduction of risk potential, physiological adaptation, then psychosocial integrity and health promotion.",
        `**Week 4:** Practise the six clinical judgment steps on case questions, then sit the full ${config.questionCount}-question / ${config.durationMinutes}-minute check. Access: ${mockAccessLine(config)}.`,
      ],
    },
  ],
  faqs: [
    {
      question: "How many questions are on the NCLEX-PN?",
      answer: `At least 85 and at most 150 items, within 5 hours including breaks (NCSBN, checked ${CHECKED}).`,
    },
    {
      question: "Is the NCLEX-PN adaptive?",
      answer: "Yes. It uses computerized adaptive testing, and you cannot skip items or go back.",
    },
    {
      question: "How much does the NCLEX-PN cost?",
      answer: "The registration fee is $200 (US). From 1 February 2027 it will be $350 in the US. The fee depends on the registration date, not the test date. Your board's licensing fee is separate.",
    },
    {
      question: "How soon can I retake the NCLEX-PN?",
      answer: "45 days after the previous exam, up to eight times a year. Some nursing regulatory bodies are stricter.",
    },
    {
      question: "Can I take the NCLEX-PN at home?",
      answer: "No. Testing is at Pearson Professional Testing centres. NCSBN is only exploring an at-home option.",
    },
    {
      question: "How long is the UniPrep2Go NCLEX-PN practice test?",
      answer: `The free start is ${FREE_DIAGNOSTIC_QUESTIONS} questions. The full check is ${config.questionCount} questions in ${config.durationMinutes} minutes. It is not adaptive like the real exam, and it is shorter. Unlimited retakes are on UniPrep Mock Pass ($${MOCK_PASS_PRICE_USD}, unlimited mocks).`,
    },
  ],
  sources: [
    { label: "NCSBN — NCLEX test plans", url: "https://www.nclex.com/test-plans.page", checked: CHECKED },
    { label: "NCSBN — 2026 NCLEX-PN test plan (PDF)", url: "https://www.nclex.com/files/2026_pn_test-plan.pdf", checked: CHECKED },
    { label: "NCSBN — NCLEX fees and payment", url: "https://www.nclex.com/fees-payment.page", checked: CHECKED },
    { label: "NCSBN — NCLEX results", url: "https://www.nclex.com/results.page", checked: CHECKED },
    { label: "NCSBN — Computerized adaptive testing", url: "https://www.nclex.com/computerized-adaptive-testing.page", checked: CHECKED },
    { label: "NCSBN — Next Generation NCLEX", url: "https://www.nclex.com/next-generation-nclex.page", checked: CHECKED },
    { label: "NCSBN — NCLEX FAQs", url: "https://www.nclex.com/faqs.page", checked: CHECKED },
  ],
};
