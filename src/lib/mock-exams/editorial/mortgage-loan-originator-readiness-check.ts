import type { MockEditorialBundle } from "./types";
import {
  FREE_DIAGNOSTIC_QUESTIONS,
  MOCK_PASS_PRICE_USD,
  mockAccessLine,
  requireMockConfig,
  topicLabel,
} from "./config-copy";

const CHECKED = "29 Nov 2026";
const SLUG = "mortgage-loan-originator-readiness-check";
const config = requireMockConfig(SLUG);

export const mortgageLoanOriginatorEditorial: MockEditorialBundle = {
  slug: SLUG,
  howToPrepare: `The real SAFE MLO Test gives you 190 minutes for 120 items, and you need 75% or better. Take the free ${FREE_DIAGNOSTIC_QUESTIONS}-question start, then study federal law, mortgage products, the origination process and ethics, and practise at a pace of about a minute and a half per item.`,
  sections: [
    {
      heading: "What is the SAFE MLO Test?",
      paragraphs: [
        "Every state-licensed mortgage loan originator (MLO) must pass the NMLS SAFE MLO Test with Uniform State Test content. The SAFE Act sets the pass mark at **75% or better**.",
        "The test has **120 items**: **115 are scored** and **5 are unscored** pre-test items that you cannot identify. You get **190 minutes**, which works out at about a minute and a half per item. The cost is **$110**.",
      ],
    },
    {
      heading: "Retakes",
      paragraphs: [
        "If you fail, you must wait **30 days** after a first or second failed attempt, and **180 days** after every third failed attempt. You pay for a new enrolment each time. Candidates who pass cannot retake the test.",
      ],
      bullets: [
        "After attempts 1 and 2 failed: wait 30 days.",
        "After every third failed attempt: wait 180 days.",
        "Each attempt needs a new, paid enrolment.",
      ],
    },
    {
      heading: "What this check covers",
      paragraphs: ["Our check groups questions into four topics:"],
      bullets: [
        `**${topicLabel(config, "origination")}:** the steps of taking and processing a loan application.`,
        `**${topicLabel(config, "products")}:** loan types and their features.`,
        `**${topicLabel(config, "fed-law")}:** the federal rules that govern mortgage lending.`,
        `**${topicLabel(config, "ethics")}:** ethical conduct and the Uniform State content.`,
      ],
    },
    {
      heading: "If you need a second attempt",
      paragraphs: [
        "The 30-day wait after a first or second failed attempt is about the length of a four-week plan, so a retake can have a full study cycle behind it. After a third failed attempt the wait grows to 180 days, which is a good reason to be ready before you pay for each enrolment.",
        "Because every attempt costs a new enrolment, it is worth using practice tests to find weak areas before you book. Re-sit our check on fresh draws and compare the topics where you lost marks.",
      ],
    },
    {
      heading: "How to use the time",
      paragraphs: [
        "A test of 120 items in 190 minutes leaves room to think, but not to dwell. Check your pace at intervals, and keep a note of any item that is taking much longer than a minute and a half. Because 5 items are unscored and look like any other, treat every question as if it counts.",
        "Our check is shorter on time than the real test. It gives you the same number of questions in less time, so it is a good test of pace. If you finish it comfortably, the real test's extra time is a margin.",
      ],
    },
    {
      heading: "A 4-week plan",
      paragraphs: [
        `**Week 1:** Free ${FREE_DIAGNOSTIC_QUESTIONS}-question start, then the origination process from application to closing.`,
        "**Week 2:** Mortgage products and how their features differ.",
        "**Week 3:** Federal law, then ethics and Uniform State content.",
        `**Week 4:** Sit the full ${config.questionCount}-question / ${config.durationMinutes}-minute check and review every miss. Access: ${mockAccessLine(config)}.`,
      ],
    },
  ],
  faqs: [
    {
      question: "How many questions are on the SAFE MLO Test?",
      answer: `120 items: 115 scored and 5 unscored pre-test items you cannot identify, in 190 minutes (NMLS, checked ${CHECKED}).`,
    },
    {
      question: "What score do I need to pass the SAFE MLO Test?",
      answer: "75% or better, as set by the SAFE Act.",
    },
    {
      question: "How much does the SAFE MLO Test cost?",
      answer: "$110. You pay for a new enrolment each time you retake it.",
    },
    {
      question: "How long must I wait to retake the SAFE MLO Test?",
      answer: "30 days after a first or second failed attempt, and 180 days after every third failed attempt.",
    },
    {
      question: "Can I retake the test after I pass?",
      answer: "No. Candidates who pass cannot retake the test.",
    },
    {
      question: "How long is the UniPrep2Go MLO practice test?",
      answer: `The free start is ${FREE_DIAGNOSTIC_QUESTIONS} questions. The full check is ${config.questionCount} questions in ${config.durationMinutes} minutes, which is shorter on time than the real test. Unlimited retakes are on UniPrep Mock Pass ($${MOCK_PASS_PRICE_USD}, unlimited mocks).`,
    },
  ],
  sources: [
    { label: "NMLS — MLO testing handbook: introduction", url: "https://mortgage.nationwidelicensingsystem.org/knowledge/products/nmls/pubs/testingHbk/education/mlo_testing/mlo_test_guide/mlo_testing_hbk_intro-1.html", checked: CHECKED },
    { label: "NMLS — MLO testing handbook: retakes", url: "https://mortgage.nationwidelicensingsystem.org/knowledge/products/nmls/pubs/testingHbk/education/mlo_testing/mlo_test_guide/mlo_testing_hbk_retake.html", checked: CHECKED },
  ],
};
