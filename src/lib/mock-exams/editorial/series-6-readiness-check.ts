import type { MockEditorialBundle } from "./types";
import {
  FREE_DIAGNOSTIC_QUESTIONS,
  MOCK_PASS_PRICE_USD,
  mockAccessLine,
  requireMockConfig,
  topicLabel,
} from "./config-copy";

const CHECKED = "29 Nov 2026";
const SLUG = "series-6-readiness-check";
const config = requireMockConfig(SLUG);

export const series6Editorial: MockEditorialBundle = {
  slug: SLUG,
  howToPrepare: `Start with the free ${FREE_DIAGNOSTIC_QUESTIONS}-question set and see which of the four topics costs you the most points. Then spend your study time on product features, fees and suitability, because they match the largest block of the real exam.`,
  sections: [
    {
      heading: "Series 6 exam facts: length, passing score, fee and corequisite",
      paragraphs: [
        "The Series 6 is FINRA's Investment Company and Variable Contracts Products Representative exam. Passing it together with the SIE earns that registration. You must also be associated with and sponsored by a FINRA member firm (or another SRO member).",
      ],
      bullets: [
        "**Items:** 50 multiple-choice questions.",
        "**Time:** 1 hour 30 minutes.",
        "**Passing score:** 70.",
        "**Fee:** $100.",
        "**Corequisite:** the SIE. If you still need it, start with the [SIE full mock](/mock-exams/sie-full-mock).",
      ],
    },
    {
      heading: "What the Series 6 lets you sell",
      paragraphs: [
        "The registration is narrow on purpose. It covers a short list of products:",
      ],
      bullets: [
        "Mutual funds (closed-end funds only on the initial offering).",
        "Variable annuities.",
        "Variable life insurance.",
        "Unit investment trusts.",
        "Municipal fund securities, such as 529 plans and local government investment pools.",
        "For stocks, bonds or options, you need the [Series 7](/mock-exams/series-7-readiness-check) instead.",
      ],
    },
    {
      heading: "How FINRA splits the Series 6 items",
      paragraphs: [
        "FINRA groups the 50 items into four job functions. Function 3 has 25 items, which is half the exam.",
      ],
      bullets: [
        "**Function 1, seeking business:** 12 items.",
        "**Function 2, opening accounts:** 8 items.",
        "**Function 3, information, recommendations and records:** 25 items.",
        "**Function 4, processing transactions:** 5 items.",
      ],
    },
    {
      heading: "What this Series 6 check covers",
      paragraphs: [
        "Our check uses four study topics. They are a practice split, not FINRA's four functions, so use them to find weak spots rather than to predict your score.",
      ],
      bullets: [
        `**${topicLabel(config, "products")}:** fund structures, share classes, fees and how each product works.`,
        `**${topicLabel(config, "retirement")}:** variable contracts, retirement accounts and 529 plans.`,
        `**${topicLabel(config, "suitability")}:** matching a product to a customer's goals, time horizon and risk.`,
        `**${topicLabel(config, "regulations")}:** communications, disclosure and the rules that govern representatives.`,
      ],
    },
    {
      heading: "Retaking the Series 6: current waits and the January 2027 change",
      paragraphs: [
        "Today FINRA makes you wait 30 days after a first or second failed attempt and 180 days after a third.",
        "From 19 January 2027 the waits fall to 15 days and 60 days. The new waits apply to new enrolments and to open enrolments that have no appointment booked. Check FINRA's Series 6 page before you book.",
      ],
    },
    {
      heading: "A 4-week Series 6 study plan",
      paragraphs: [
        `**Week 1:** Take the free ${FREE_DIAGNOSTIC_QUESTIONS}-question start. Then learn mutual funds: share classes, sales charges, expenses and how investors buy and redeem.`,
        "**Week 2:** Variable annuities and variable life insurance. Learn the separate account, sub-accounts, surrender charges and death benefits, and how each differs from a fund.",
        "**Week 3:** Unit investment trusts and 529 plans, then suitability. Practise matching each product to a customer profile and saying why it fits.",
        `**Week 4:** Review communications and account rules, then sit the full check: ${config.questionCount} questions in ${config.durationMinutes} minutes. Access: ${mockAccessLine(config)}. Go through every explanation, then retake.`,
      ],
    },
  ],
  faqs: [
    {
      question: "How many questions are on the Series 6 and what is the passing score?",
      answer:
        "The FINRA Series 6 has 50 multiple-choice items in 1 hour 30 minutes. The passing score is 70.",
    },
    {
      question: "Do I need the SIE before the Series 6?",
      answer:
        "The SIE is a corequisite. You need to pass both to hold the Investment Company and Variable Contracts Products registration, and the Series 6 also needs firm sponsorship.",
    },
    {
      question: "What can I sell with a Series 6?",
      answer:
        "Mutual funds (closed-end funds only on the initial offering), variable annuities, variable life insurance, unit investment trusts and municipal fund securities such as 529 plans.",
    },
    {
      question: "How long do I wait to retake the Series 6?",
      answer:
        "Currently 30 days after a first or second failure and 180 days after a third. From 19 January 2027 it becomes 15 days and 60 days.",
    },
    {
      question: "How much does the Series 6 cost?",
      answer: "FINRA lists the Series 6 fee as $100.",
    },
    {
      question: "How long is the UniPrep2Go Series 6 practice test?",
      answer: `The free start is ${FREE_DIAGNOSTIC_QUESTIONS} questions. The full check is ${config.questionCount} questions in ${config.durationMinutes} minutes, which is longer than the real 50-item exam, and it uses four study topics rather than FINRA's job functions. Unlimited retakes are on UniPrep Mock Pass ($${MOCK_PASS_PRICE_USD}, unlimited mocks).`,
    },
  ],
  sources: [
    {
      label: "FINRA — Series 6 Investment Company and Variable Contracts Products Representative exam",
      url: "https://www.finra.org/registration-exams-ce/qualification-exams/series6",
      checked: CHECKED,
    },
    {
      label: "FINRA — Regulatory Notice 26-18",
      url: "https://www.finra.org/rules-guidance/notices/26-18",
      checked: CHECKED,
    },
  ],
};
