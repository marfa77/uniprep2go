import type { MockEditorialBundle } from "./types";
import {
  FREE_DIAGNOSTIC_QUESTIONS,
  MOCK_PASS_PRICE_USD,
  mockAccessLine,
  requireMockConfig,
  topicLabel,
} from "./config-copy";

const CHECKED = "29 Nov 2026";
const SLUG = "praxis-core-readiness-check";
const config = requireMockConfig(SLUG);

export const praxisCoreEditorial: MockEditorialBundle = {
  slug: SLUG,
  howToPrepare: `Start with the test page and Study Companion for your test on praxis.ets.org, because they give the official question counts, timing and content categories. Then take the free ${FREE_DIAGNOSTIC_QUESTIONS}-question start to find which of reading, writing and mathematics needs the most work.`,
  sections: [
    {
      heading: "What is Praxis Core?",
      paragraphs: [
        "Praxis Core Academic Skills for Educators is made up of three tests from ETS: **Reading (5713)**, **Writing (5723)** and **Mathematics (5733)**. A combined test, **Core Combined (5752)**, covers all three.",
        "We do not give question counts or timing here. Check the test page or Study Companion on praxis.ets.org for the current details of each test.",
      ],
    },
    {
      heading: "What does it cost?",
      paragraphs: [
        "The fees are **$90** for one test, **$180** for two registered together and **$270** for three registered together. Core Combined (5752) costs **$150**. For Core Combined, you must take all three on the same date and register under code 5752.",
        "Fee waivers cover up to three Core tests (issued under 5752) or one Subject test.",
      ],
    },
    {
      heading: "Where do you take it, and what is a passing score?",
      paragraphs: [
        "Praxis tests can be taken at a test centre, or at home on your own computer in a secure location.",
        "**Each state sets its own passing scores.** ETS publishes a \"Passing Scores By State\" list, so check the requirement for the state where you want to teach.",
      ],
    },
    {
      heading: "When do scores arrive?",
      paragraphs: [
        "Reading (5713) and Mathematics (5733) scores are available within **7 calendar days**. Writing (5723) scores take **20 business days**. Plan around that gap if you have an application deadline, and book Writing earlier than the other two tests if you can.",
      ],
    },
    {
      heading: "Retakes, rescheduling and cancelling",
      paragraphs: [
        "You must wait at least **28 days** before a new appointment for the same test, even if you cancelled your scores. The rule applies only to the same test, so you can still sit a different one.",
        "Rescheduling or cancelling needs at least **3 days' notice**, and there is a **$40** rescheduling fee.",
      ],
    },
    {
      heading: "What this check covers",
      paragraphs: ["Our four topics are our own groupings, not ETS's content categories:"],
      bullets: [
        `**${topicLabel(config, "reading")}:** understanding passages, main ideas and evidence.`,
        `**${topicLabel(config, "writing")}:** grammar, usage and organising an argument.`,
        `**${topicLabel(config, "math")}:** number, algebra, geometry and data questions.`,
        `**${topicLabel(config, "test-strat")}:** pacing, ruling out options and checking your work.`,
      ],
    },
    {
      heading: "A 3-week plan",
      paragraphs: [
        `**Week 1:** Read the Study Companion, take the free ${FREE_DIAGNOSTIC_QUESTIONS}-question start, then work on your weakest of reading and writing.`,
        "**Week 2:** Mathematics. Redo every miss on paper and write out your steps, so you can see where an error began.",
        `**Week 3:** Test strategy, then sit the full ${config.questionCount}-question / ${config.durationMinutes}-minute check on fresh draws. Access: ${mockAccessLine(config)}. Also heading toward a subject test? See the [Praxis Elementary Education practice test](/mock-exams/praxis-elementary-education-readiness-check) or the [Praxis Special Education practice test](/mock-exams/praxis-special-education-readiness-check).`,
      ],
    },
  ],
  faqs: [
    {
      question: "Which tests make up Praxis Core?",
      answer: `Reading (5713), Writing (5723) and Mathematics (5733). Core Combined (5752) covers all three (checked ${CHECKED}).`,
    },
    {
      question: "How much does Praxis Core cost?",
      answer: "$90 for one test, $180 for two registered together and $270 for three registered together. Core Combined (5752) is $150.",
    },
    {
      question: "What is a passing score on Praxis Core?",
      answer: "Each state sets its own passing scores. ETS publishes a Passing Scores By State list on praxis.ets.org.",
    },
    {
      question: "How soon do I get my scores?",
      answer: "Reading and Mathematics scores are available within 7 calendar days. Writing scores take 20 business days.",
    },
    {
      question: "How soon can I retake a Praxis Core test?",
      answer: "You must wait at least 28 days before a new appointment for the same test, even if you cancelled scores. Rescheduling or cancelling needs at least 3 days' notice, with a $40 rescheduling fee.",
    },
    {
      question: "How long is the UniPrep2Go Praxis Core practice test?",
      answer: `The free start is ${FREE_DIAGNOSTIC_QUESTIONS} questions. The full check is ${config.questionCount} questions in ${config.durationMinutes} minutes. It is our own practice, not an ETS test, so check the real test length and timing on the ETS test page. Unlimited retakes are on UniPrep Mock Pass ($${MOCK_PASS_PRICE_USD}, unlimited mocks).`,
    },
  ],
  sources: [
    { label: "ETS Praxis — Store", url: "https://praxis.ets.org/storehome.html", checked: CHECKED },
    { label: "ETS Praxis — Manage your test appointment", url: "https://praxis.ets.org/manage-praxis-test-appointment.html", checked: CHECKED },
    {
      label: "ETS Praxis — Information Bulletin 2026-2027 (PDF)",
      url: "https://praxis.ets.org/on/demandware.static/-/Library-Sites-ets-praxisLibrary/default/dwce037ad4/pdfs/praxis-information-bulletin.pdf",
      checked: CHECKED,
    },
  ],
};
