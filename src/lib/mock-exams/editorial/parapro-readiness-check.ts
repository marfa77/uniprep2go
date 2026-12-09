import type { MockEditorialBundle } from "./types";
import {
  FREE_DIAGNOSTIC_QUESTIONS,
  EXAM_PASS_PRICE_USD,
  mockAccessLine,
  requireMockConfig,
  topicLabel,
} from "./config-copy";

const CHECKED = "30 Nov 2026";
const SLUG = "parapro-readiness-check";
const config = requireMockConfig(SLUG);

export const paraproEditorial: MockEditorialBundle = {
  slug: SLUG,
  howToPrepare: `About two-thirds of the ParaPro is basic skills and one-third is applying them in the classroom, so build the basics first. Take the free ${FREE_DIAGNOSTIC_QUESTIONS}-question start, then use ETS's free Study Companion alongside it to see how the official sample questions are worded.`,
  sections: [
    {
      heading: "What the ParaPro Assessment is",
      paragraphs: [
        "ETS describes the ParaPro Assessment as a test for **prospective and practicing paraprofessionals**. It measures skills and knowledge in **reading, math, and writing**, and your ability to apply them to assist in classroom instruction.",
      ],
    },
    {
      heading: "How the test is built",
      paragraphs: [
        "The test has **90 selected-response questions**. About **two-thirds** focus on basic skills and knowledge, and the remaining **one-third** focus on applying skills in the classroom. All questions are in English.",
        "It is computer delivered and takes about **2½ hours**. ETS offers it at test centers and, in many areas, as an at-home test. Check current delivery options at ets.org/parapro.",
      ],
    },
    {
      heading: "Passing scores and official materials",
      paragraphs: [
        "Passing scores are set by each state or district, so check your own state or district for the number you need. We do not quote one here.",
        "ETS publishes the ParaPro Information Bulletin and a Study Companion as free downloads. Both include content details and sample questions, so read them before you rely on any third-party practice.",
      ],
    },
    {
      heading: "Planning your test day",
      paragraphs: [
        "Because the ParaPro is computer delivered and offered year-round, you can choose a test-center appointment or, where offered, an at-home session that suits your schedule. Decide which format you prefer early, then read ETS's current instructions for that format so nothing about the setup surprises you.",
        "The test is all selected-response, so every question has answer options to choose from. Practise reading each question stem fully before looking at the options, and work through your reasoning before you commit to an answer. Because about one-third of the test asks you to apply skills in the classroom, picture the situation each question describes rather than treating it as an abstract exercise.",
      ],
    },
    {
      heading: "What this check covers",
      paragraphs: ["Our check follows four topics, and your result is broken down by each:"],
      bullets: [
        `**${topicLabel(config, "reading")}:** understanding passages, main ideas and what the text supports.`,
        `**${topicLabel(config, "writing")}:** grammar, usage and clear sentences.`,
        `**${topicLabel(config, "math")}:** arithmetic, fractions, ratios and basic algebra and geometry.`,
        `**${topicLabel(config, "application")}:** using those skills in realistic classroom situations, such as supporting a student or reading a worksheet.`,
      ],
    },
    {
      heading: "A 3-week plan",
      paragraphs: [
        `**Week 1:** Free ${FREE_DIAGNOSTIC_QUESTIONS}-question start. Then download the ETS Study Companion and work through its reading and writing samples.`,
        "**Week 2:** Maths. Redo every question you missed, write out the method for each one, and note which kinds of problem slow you down so you can return to them in week 3.",
        `**Week 3:** Classroom application questions, then sit the full ${config.questionCount}-question / ${config.durationMinutes}-minute check on fresh draws. Access: ${mockAccessLine(config)}. Also sitting a teacher exam? See the [Praxis Core practice test](/mock-exams/praxis-core-readiness-check).`,
      ],
    },
  ],
  faqs: [
    {
      question: "How many questions are on the ParaPro Assessment?",
      answer: "90 selected-response questions, all in English. About two-thirds cover basic skills and knowledge and one-third cover applying skills in the classroom.",
    },
    {
      question: "How long is the ParaPro test?",
      answer: "It is computer delivered and takes about 2½ hours, according to ETS.",
    },
    {
      question: "What subjects does the ParaPro cover?",
      answer: "Reading, math, and writing, plus the ability to apply them to assist in classroom instruction.",
    },
    {
      question: "What is the passing score for the ParaPro?",
      answer: "Passing scores are set by each state or district. Check with yours for the number that applies to you.",
    },
    {
      question: "Where can I take the ParaPro?",
      answer: "ETS offers it at test centers and, in many areas, as an at-home test. Check current delivery options at ets.org/parapro.",
    },
    {
      question: "How long is the UniPrep2Go ParaPro practice test?",
      answer: `The free start is ${FREE_DIAGNOSTIC_QUESTIONS} questions. The full check is ${config.questionCount} questions in ${config.durationMinutes} minutes, drawn from our own question bank, so it is shorter than the real 90-question test and is not written by ETS. UniPrep2Go is not affiliated with ETS. Unlimited retakes are on the $${EXAM_PASS_PRICE_USD} Exam Pass (lifetime, this exam).`,
    },
  ],
  sources: [
    { label: "ETS — ParaPro test overview", url: "https://parapro.ets.org/test-takers/test-overview.html", checked: CHECKED },
    { label: "ETS — ParaPro test content", url: "https://parapro.ets.org/test-content.html", checked: CHECKED },
  ],
};
