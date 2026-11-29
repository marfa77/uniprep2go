import type { MockEditorialBundle } from "./types";
import {
  FREE_DIAGNOSTIC_QUESTIONS,
  MOCK_PASS_PRICE_USD,
  mockAccessLine,
  requireMockConfig,
  topicLabel,
} from "./config-copy";

const CHECKED = "29 Nov 2026";
const SLUG = "series-99-readiness-check";
const config = requireMockConfig(SLUG);

export const series99Editorial: MockEditorialBundle = {
  slug: SLUG,
  howToPrepare: `Take the free ${FREE_DIAGNOSTIC_QUESTIONS}-question start to see whether operations, regulations, books and records or risk and control is your weak spot. Operations questions test steps and records, so practise by walking through each process in order.`,
  sections: [
    {
      heading: "Series 99 exam facts: length, passing score, fee and corequisite",
      paragraphs: [
        "The Series 99 is FINRA's Operations Professional exam. It needs firm sponsorship, and the SIE is a corequisite.",
      ],
      bullets: [
        "**Items:** 50.",
        "**Time:** 1 hour 30 minutes.",
        "**Passing score:** 68.",
        "**Fee:** $100.",
        "**Corequisite:** the SIE. See the [SIE full mock](/mock-exams/sie-full-mock) if you have not taken it.",
      ],
    },
    {
      heading: "Who can skip the Series 99",
      paragraphs: [
        "FINRA exempts anyone who holds, or held within the prior two years, one of these: Series 4, 6, 7, 9/10, 14, 16, 17, 24, 26, 27, 28, 37/38, 51 or 53. Such a person can register as an Operations Professional without sitting the Series 99. If you hold a Series 6 or 7, check FINRA's page before you spend time on this exam.",
      ],
    },
    {
      heading: "How FINRA splits the Series 99 items",
      paragraphs: [
        "There are two job functions. Function 1 has 35 of the 50 items, which is 70% of the exam.",
      ],
      bullets: [
        "**Function 1, securities industry and broker-dealer operations:** 35 items. This includes customer onboarding and account data, funds movement, settlement and fails, possession and control, margin, stock loan, confirmations and statements, and books and records.",
        "**Function 2, professional conduct and ethical considerations:** 15 items.",
      ],
    },
    {
      heading: "What this Series 99 check covers",
      paragraphs: [
        "Our four study topics are a practice split. They are not FINRA's two functions.",
        "After a run, read the topic scores before the total. A weak topic shows where to spend the next study session, and a retake on a fresh draw shows whether it worked. Our percentage is a readiness guide of our own, not a prediction of the FINRA score.",
      ],
      bullets: [
        `**${topicLabel(config, "ops")}:** account opening, funds movement, settlement and transfers.`,
        `**${topicLabel(config, "regs")}:** the rules that shape operations work, plus conduct.`,
        `**${topicLabel(config, "books")}:** what must be recorded and what customers must receive.`,
        `**${topicLabel(config, "risk")}:** segregation, margin, stock loan and fail control.`,
      ],
    },
    {
      heading: "Retaking the Series 99: current waits and the January 2027 change",
      paragraphs: [
        "At the moment FINRA asks for 30 days after a first or second failed attempt and 180 days after a third.",
        "Those waits shorten to 15 days and 60 days from 19 January 2027, for new enrolments and open enrolments with no appointment.",
      ],
    },
    {
      heading: "A 3-week Series 99 study plan",
      paragraphs: [
        `**Week 1:** Take the free ${FREE_DIAGNOSTIC_QUESTIONS}-question start. Then follow a trade from account opening to settlement, noting every record created on the way.`,
        "**Week 2:** Transfers, fails, segregation, margin and stock loan. For each, write down what triggers it and what the firm must do next. Add the conduct rules from Function 2.",
        `**Week 3:** Sit the full check: ${config.questionCount} questions in ${config.durationMinutes} minutes. Access: ${mockAccessLine(config)}. Read every explanation and retake on a new draw.`,
      ],
    },
  ],
  faqs: [
    {
      question: "How many questions are on the Series 99 and what is the passing score?",
      answer:
        "The FINRA Series 99 has 50 items in 1 hour 30 minutes. The passing score is 68.",
    },
    {
      question: "How much does the Series 99 cost?",
      answer: "FINRA lists the Series 99 fee as $100.",
    },
    {
      question: "Do I need the SIE for the Series 99?",
      answer:
        "Yes, the SIE is a corequisite, and you also need a sponsoring firm.",
    },
    {
      question: "Can I register as an Operations Professional without the Series 99?",
      answer:
        "Yes, if you hold, or held within the prior two years, one of the exams FINRA lists as an exemption, such as the Series 6, 7 or 24. FINRA's Series 99 page has the full list.",
    },
    {
      question: "How long do I wait to retake the Series 99?",
      answer:
        "Currently 30 days after a first or second failure and 180 days after a third. From 19 January 2027 it is 15 days and 60 days.",
    },
    {
      question: "How long is the UniPrep2Go Series 99 practice test?",
      answer: `The free start is ${FREE_DIAGNOSTIC_QUESTIONS} questions. The full check is ${config.questionCount} questions in ${config.durationMinutes} minutes, which is longer than the real 50-item exam, and its topics are our own split. Unlimited retakes are on UniPrep Mock Pass ($${MOCK_PASS_PRICE_USD}, unlimited mocks).`,
    },
  ],
  sources: [
    {
      label: "FINRA — Series 99 Operations Professional exam",
      url: "https://www.finra.org/registration-exams-ce/qualification-exams/series99",
      checked: CHECKED,
    },
    {
      label: "FINRA — Regulatory Notice 26-18",
      url: "https://www.finra.org/rules-guidance/notices/26-18",
      checked: CHECKED,
    },
  ],
};
