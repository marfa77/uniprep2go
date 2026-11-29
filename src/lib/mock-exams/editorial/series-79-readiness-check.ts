import type { MockEditorialBundle } from "./types";
import {
  FREE_DIAGNOSTIC_QUESTIONS,
  MOCK_PASS_PRICE_USD,
  mockAccessLine,
  requireMockConfig,
  topicLabel,
} from "./config-copy";

const CHECKED = "29 Nov 2026";
const SLUG = "series-79-readiness-check";
const config = requireMockConfig(SLUG);

export const series79Editorial: MockEditorialBundle = {
  slug: SLUG,
  howToPrepare: `Take the free ${FREE_DIAGNOSTIC_QUESTIONS}-question start and note whether valuation, M&A, products or regulations loses you the most marks. Valuation and analysis carry the biggest share of the real exam, so make that your first week.`,
  sections: [
    {
      heading: "Series 79 exam facts: length, passing score, fee and corequisite",
      paragraphs: [
        "The Series 79 is FINRA's Investment Banking Representative exam. It needs firm sponsorship, and the SIE is a corequisite.",
      ],
      bullets: [
        "**Items:** 75.",
        "**Time:** 2 hours 30 minutes.",
        "**Passing score:** 73.",
        "**Fee:** $395.",
        "**Corequisite:** the SIE. Start with the [SIE full mock](/mock-exams/sie-full-mock) if you have not passed it.",
      ],
    },
    {
      heading: "What a Series 79 registration covers",
      paragraphs: [
        "FINRA says the registration qualifies you to advise on or help carry out these deals:",
      ],
      bullets: [
        "Public or private debt and equity offerings.",
        "Mergers and acquisitions, and tender offers.",
        "Financial restructurings, asset sales and divestitures.",
        "Other corporate reorganisations and business combinations.",
      ],
    },
    {
      heading: "How FINRA splits the Series 79 items",
      paragraphs: [
        "The 75 items fall into three job functions. Function 1 has 37 items, which is just under half the exam.",
      ],
      bullets: [
        "**Function 1, collection, analysis and evaluation of data:** 37 items.",
        "**Function 2, underwriting, new financing, types of offerings and registration of securities:** 20 items.",
        "**Function 3, mergers and acquisitions, tender offers and financial restructuring:** 18 items.",
      ],
    },
    {
      heading: "What this Series 79 check covers",
      paragraphs: [
        "Our check groups practice into four study topics. They do not match FINRA's three functions one to one.",
        "After a run, read the topic scores before the total. A weak topic tells you where to spend the next study session, and a fresh retake shows whether that session worked. Treat the percentage as our own readiness guide, not a prediction of the FINRA scaled score.",
      ],
      bullets: [
        `**${topicLabel(config, "valuation")}:** financial statements, ratios and valuation methods.`,
        `**${topicLabel(config, "mna")}:** deal steps, tender offers and restructuring.`,
        `**${topicLabel(config, "products")}:** offering types, underwriting and the markets involved.`,
        `**${topicLabel(config, "regulations")}:** registration, exemptions, disclosure and professional conduct.`,
      ],
    },
    {
      heading: "Retaking the Series 79: current waits and the January 2027 change",
      paragraphs: [
        "FINRA now sets a 30-day wait after a first or second failed attempt and a 180-day wait after a third.",
        "On 19 January 2027 those waits drop to 15 days and 60 days. They apply to new enrolments and to open enrolments without an appointment.",
      ],
    },
    {
      heading: "A 4-week Series 79 study plan",
      paragraphs: [
        `**Week 1:** Take the free ${FREE_DIAGNOSTIC_QUESTIONS}-question start, then work through financial statements and valuation methods. Practise saying which method suits a given company and why.`,
        "**Week 2:** Offerings and underwriting. Learn the main offering types, how securities are registered and which exemptions apply.",
        "**Week 3:** Mergers, tender offers and restructurings. Put each deal in order, step by step, with the disclosure at each stage.",
        `**Week 4:** Review rules and conduct, then sit the full check: ${config.questionCount} questions in ${config.durationMinutes} minutes. Access: ${mockAccessLine(config)}. Read every explanation and retake.`,
      ],
    },
  ],
  faqs: [
    {
      question: "How many questions are on the Series 79 and what is the passing score?",
      answer:
        "The FINRA Series 79 has 75 items in 2 hours 30 minutes. The passing score is 73.",
    },
    {
      question: "How much does the Series 79 cost?",
      answer: "FINRA lists the Series 79 fee as $395.",
    },
    {
      question: "Do I need the SIE for the Series 79?",
      answer:
        "Yes, the SIE is a corequisite, and the Series 79 also requires firm sponsorship.",
    },
    {
      question: "What does the Series 79 qualify me to do?",
      answer:
        "It qualifies you to advise on or facilitate debt and equity offerings, mergers and acquisitions, tender offers, restructurings, asset sales, divestitures and other reorganisations or business combinations.",
    },
    {
      question: "How long do I wait to retake the Series 79?",
      answer:
        "Today it is 30 days after a first or second failure and 180 days after a third. From 19 January 2027 it is 15 days and 60 days.",
    },
    {
      question: "How long is the UniPrep2Go Series 79 practice test?",
      answer: `The free start is ${FREE_DIAGNOSTIC_QUESTIONS} questions. The full check is ${config.questionCount} questions in ${config.durationMinutes} minutes, a different length from the real 75-item exam, and its four topics are our own split. Unlimited retakes are on UniPrep Mock Pass ($${MOCK_PASS_PRICE_USD}, unlimited mocks).`,
    },
  ],
  sources: [
    {
      label: "FINRA — Series 79 Investment Banking Representative exam",
      url: "https://www.finra.org/registration-exams-ce/qualification-exams/series79",
      checked: CHECKED,
    },
    {
      label: "FINRA — Regulatory Notice 26-18",
      url: "https://www.finra.org/rules-guidance/notices/26-18",
      checked: CHECKED,
    },
  ],
};
