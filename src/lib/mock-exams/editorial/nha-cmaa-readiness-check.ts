import type { MockEditorialBundle } from "./types";
import {
  FREE_DIAGNOSTIC_QUESTIONS,
  MOCK_PASS_PRICE_USD,
  mockAccessLine,
  requireMockConfig,
  topicLabel,
} from "./config-copy";

const CHECKED = "29 Nov 2026";
const SLUG = "nha-cmaa-readiness-check";
const config = requireMockConfig(SLUG);

export const nhaCmaaEditorial: MockEditorialBundle = {
  slug: SLUG,
  howToPrepare: `The CMAA spreads its scored items over seven domains, so no single area carries the exam. Take the free ${FREE_DIAGNOSTIC_QUESTIONS}-question start, rank your weak domains, and give extra time to Communication and Professionalism and to Patient Encounter, which are the two largest on the test plan.`,
  sections: [
    {
      heading: "The official CMAA domains and item counts",
      paragraphs: [
        "The NHA Certified Medical Administrative Assistant test plan lists **110 scored items plus 25 pretest items**, which is 135 questions in **2 hours 15 minutes**. Pretest items are unscored and unlabelled. The seven scored domains are:",
      ],
      bullets: [
        "**Communication and Professionalism:** 21 items",
        "**Patient Encounter:** 21 items",
        "**Medical Law, Ethics, and Compliance:** 17 items",
        "**Scheduling:** 16 items",
        "**Medical Practice Administrative Procedures and Logistics:** 14 items",
        "**Billing and Revenue Cycle:** 11 items",
        "**Foundational Knowledge:** 10 items",
      ],
    },
    {
      heading: "Retakes, renewal and the pass mark",
      paragraphs: [
        "Start with the number that matters: a scaled score of **390** on the 200 to 500 range passes. The same figure is used for every NHA exam in the Candidate Handbook.",
        "If your first attempt falls short, the earliest you can try again is 30 days later. You may sit up to 3 times with at least 30 days between attempts; further failures after that cost you a 1-year wait. Each retake means a new registration and the full exam price shown on the NHA website.",
        "A CMAA certificate stays valid for 2 years. To renew, collect 10 continuing education credits (every 2 hours of attendance earns 1). Credits above the requirement are not carried over, and NHA allows a one-month grace period.",
      ],
    },
    {
      heading: "Who qualifies to register",
      paragraphs: [
        "You need a high school diploma or equivalent. Then choose a route. Training: complete a recognised programme, apprenticeship, military medical training, employer programme or pre-externship in the past 5 years. Experience: show supervised work in the field for 1 year of the last 3, or 2 years of the last 5. No procedure counts are required for this exam.",
        "NHA offers testing at your school, at PSI centres, or through live remote proctoring.",
      ],
    },
    {
      heading: "What this check covers",
      paragraphs: [
        "These four topics are our own way of grouping the practice questions, and they are not copied from NHA's seven domains:",
      ],
      bullets: [
        `**${topicLabel(config, "scheduling-front")}:** booking, reception and keeping the day running.`,
        `**${topicLabel(config, "medical-records")}:** charts, documentation and patient privacy.`,
        `**${topicLabel(config, "billing-coding-basics")}:** insurance basics and the first steps of the revenue cycle.`,
        `**${topicLabel(config, "communication-ethics")}:** how you speak with patients and how you handle ethical questions.`,
      ],
    },
    {
      heading: "A 4-week plan",
      paragraphs: [
        `**Week 1:** Free ${FREE_DIAGNOSTIC_QUESTIONS}-question start, then scheduling and front-office routines.`,
        "**Week 2:** Records, privacy and legal duties. Write down what you can and cannot disclose, and to whom.",
        "**Week 3:** Billing basics and professional communication, using short role-play scripts.",
        `**Week 4:** Run the full ${config.questionCount}-question / ${config.durationMinutes}-minute check and revisit missed items. Access: ${mockAccessLine(config)}. For the clinical side of the same employer, try the [NHA CCMA practice test](/mock-exams/nha-ccma-readiness-check) or the [AAMA CMA practice test](/mock-exams/aama-cma-readiness-check).`,
      ],
    },
  ],
  faqs: [
    {
      question: "How many questions does the NHA CMAA exam have?",
      answer: "110 scored items and 25 unscored pretest items, 135 in total, based on the NHA test plan (checked 29 Nov 2026).",
    },
    {
      question: "How long is the NHA CMAA exam?",
      answer: "2 hours 15 minutes for the complete exam.",
    },
    {
      question: "What score do I need on the CMAA?",
      answer: "A scaled score of 390 or above, on a range of 200 to 500.",
    },
    {
      question: "Do I need clinical experience for the CMAA?",
      answer: "No clinical procedure count is required. You need a high school diploma or equivalent, plus recent training or supervised work experience in the field.",
    },
    {
      question: "What happens if I fail the CMAA?",
      answer: "You wait 30 days, then re-register and pay again. Three attempts are permitted at least 30 days apart, and after each additional failure you wait a year.",
    },
    {
      question: "What is in the UniPrep2Go CMAA practice test?",
      answer: `Start with ${FREE_DIAGNOSTIC_QUESTIONS} free questions. The full check is ${config.questionCount} questions in ${config.durationMinutes} minutes, shorter than the official form, with original items we wrote ourselves. UniPrep2Go is not affiliated with NHA. Unlimited retakes are on UniPrep Mock Pass ($${MOCK_PASS_PRICE_USD}, unlimited mocks).`,
    },
  ],
  sources: [
    {
      label: "NHA — Certified Medical Administrative Assistant (CMAA) test plan (PDF)",
      url: "https://info.nhanow.com/hubfs/Test%20Plans/NHA_CMAA_Test_Plan_2021.pdf",
      checked: CHECKED,
    },
    {
      label: "NHA — Candidate Handbook (PDF)",
      url: "https://www.nhanow.com/docs/default-source/test-plans/candidate_handbook.pdf",
      checked: CHECKED,
    },
  ],
};
