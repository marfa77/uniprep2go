import type { MockEditorialBundle } from "./types";
import {
  FREE_DIAGNOSTIC_QUESTIONS,
  MOCK_PASS_PRICE_USD,
  mockAccessLine,
  requireMockConfig,
  topicLabel,
} from "./config-copy";

const CHECKED = "29 Nov 2026";
const SLUG = "six-sigma-green-belt-readiness-check";
const config = requireMockConfig(SLUG);

export const sixSigmaGreenBeltEditorial: MockEditorialBundle = {
  slug: SLUG,
  howToPrepare: `The ASQ exam is open book, so the skill being tested is finding and applying the right method fast, not recall alone. Take the free ${FREE_DIAGNOSTIC_QUESTIONS}-question start, then spend your time on the calculations and tool choices you slow down on. Build a bound reference you can navigate in seconds.`,
  sections: [
    {
      heading: "How is the ASQ Green Belt exam set up?",
      paragraphs: [
        "The **ASQ Certified Six Sigma Green Belt** exam is computer-based and has **110 questions**. Of these, **100 are scored** and **10 are unscored**. ASQ does not say which are which, so treat every question as if it counts.",
        "You get **4 hours 18 minutes** of exam time inside a **4.5-hour** appointment. The clock starts when Prometric staff launch the exam, not when you sit down. You can take it at a Prometric test centre or with a remote proctor. A paper version also exists: **100 questions in 4 hours**, offered in Mandarin in some locations.",
      ],
    },
    {
      heading: "What can you bring in?",
      paragraphs: [
        "All ASQ exams are **open book**. Your references must be **bound and stay bound**. Loose pages and hand-stapled notes are not allowed.",
        "The calculator must be **basic and silent**. Programmable calculators are not allowed. Practise on a simple one so that the exam is not the first time you use it.",
      ],
    },
    {
      heading: "Eligibility, fees and windows",
      paragraphs: [
        "ASQ asks for **3 years of full-time, paid, on-the-job experience** in one or more areas of the Body of Knowledge. There are no education waivers, so a degree does not shorten the three years.",
        "The exam fee is **$483** and a retake is **$283**. ASQ members save **$100** on the initial exam fee. ASQ tests in windows with application deadlines, so check the next window on the ASQ page before you plan a date. Other bodies, such as IASSC, run their own separate Green Belt exams; this page covers the ASQ exam only.",
      ],
    },
    {
      heading: "What this check covers",
      paragraphs: ["This check groups its questions into four topics:"],
      bullets: [
        `**${topicLabel(config, "dmaic")}:** the define phase, project selection, team roles and how the five phases fit together.`,
        `**${topicLabel(config, "measure")}:** data collection, measurement system analysis, and capability and process baselines.`,
        `**${topicLabel(config, "analyze")}:** root-cause tools, hypothesis tests and choosing the right statistic for the data.`,
        `**${topicLabel(config, "improve-control")}:** design of experiments, solution testing, control charts and control plans.`,
      ],
    },
    {
      heading: "A 4-week plan",
      paragraphs: [
        `**Week 1:** Free ${FREE_DIAGNOSTIC_QUESTIONS}-question start. Note which questions you could not answer quickly, and tab your reference at those topics.`,
        "**Week 2:** Measure and measurement system analysis. Work each calculation by hand with the basic calculator you will bring.",
        "**Week 3:** Analyze, then improve and control. For each hypothesis test or chart, write down when you would pick it and when you would not.",
        `**Week 4:** Sit the full ${config.questionCount}-question / ${config.durationMinutes}-minute check on fresh draws, using only your bound reference. Review every miss. Access: ${mockAccessLine(config)}. Comparing credentials? See the [PMP practice test](/mock-exams/pmp-readiness-check).`,
      ],
    },
  ],
  faqs: [
    {
      question: "How many questions are on the ASQ Six Sigma Green Belt exam?",
      answer: `The computer-based exam has 110 questions: 100 scored and 10 unscored (ASQ, checked ${CHECKED}). The paper version has 100 questions.`,
    },
    {
      question: "How long is the ASQ Green Belt exam?",
      answer: "Computer-based exam time is 4 hours 18 minutes within a 4.5-hour appointment. The paper version is 4 hours.",
    },
    {
      question: "Is the ASQ Green Belt exam open book?",
      answer: "Yes. References must be bound and stay bound, and loose or hand-stapled notes are not allowed. Only a basic, silent calculator is permitted.",
    },
    {
      question: "What experience do I need for the Green Belt exam?",
      answer: "Three years of full-time, paid on-the-job experience in one or more Body of Knowledge areas. ASQ offers no education waivers.",
    },
    {
      question: "How much does the ASQ Green Belt exam cost?",
      answer: "$483 for the exam, with $100 off the initial fee for ASQ members. A retake is $283.",
    },
    {
      question: "How long is the UniPrep2Go Six Sigma Green Belt practice test?",
      answer: `The free start is ${FREE_DIAGNOSTIC_QUESTIONS} questions. The full check is ${config.questionCount} questions in ${config.durationMinutes} minutes, shorter than the real exam, and it covers four topic groups of our own rather than ASQ's full outline. Unlimited retakes are on UniPrep Mock Pass ($${MOCK_PASS_PRICE_USD}, unlimited mocks).`,
    },
  ],
  sources: [
    { label: "ASQ — Certified Six Sigma Green Belt", url: "https://www.asq.org/cert/six-sigma-green-belt", checked: CHECKED },
    { label: "ASQ — Taking an exam FAQ", url: "https://www.asq.org/cert/faq/faq-taking-exam", checked: CHECKED },
  ],
};
