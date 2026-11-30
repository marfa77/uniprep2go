import type { MockEditorialBundle } from "./types";
import {
  FREE_DIAGNOSTIC_QUESTIONS,
  MOCK_PASS_PRICE_USD,
  mockAccessLine,
  requireMockConfig,
  topicLabel,
} from "./config-copy";

const CHECKED = "30 Nov 2026";
const SLUG = "praxis-special-education-readiness-check";
const config = requireMockConfig(SLUG);

export const praxisSpecialEducationEditorial: MockEditorialBundle = {
  slug: SLUG,
  howToPrepare: `Start with the Study Companion for Special Education: Foundational Knowledge (5355) on praxis.ets.org, because it gives the official timing, question count and content categories. Then take the free ${FREE_DIAGNOSTIC_QUESTIONS}-question start to see which of development, planning, assessment or professional practice needs the greatest attention.`,
  sections: [
    {
      heading: "What is Praxis Special Education?",
      paragraphs: [
        "**Special Education: Foundational Knowledge (5355)** is an ETS test with **120 selected-response questions** in **2 hours**, delivered on a computer.",
        "The Study Companion divides the content into four categories, each with its own share of the questions. Because every question is selected-response, you choose from the listed options rather than writing an answer, so practice should focus on reading each scenario carefully and weighing the options against each other.",
        "This is a foundational test: it covers the knowledge that sits underneath special education practice, so it helps to study the four categories as one connected picture of how teachers understand learners, plan for them, assess them and work with colleagues.",
      ],
    },
    {
      heading: "The four content categories",
      paragraphs: ["The official categories and question counts are:"],
      bullets: [
        "**I. Human Development and Individual Learning Differences:** 32 questions (26%).",
        "**II. Effective Planning and Instruction and Productive Learning Environments:** 38 questions (32%).",
        "**III. Assessment:** 27 questions (23%).",
        "**IV. Professional Learning, Practice, and Collaboration:** 23 questions (19%).",
      ],
    },
    {
      heading: "Location and passing score",
      paragraphs: [
        "You can take Praxis tests at home online or at a test centre. Some questions may not count toward your score.",
        "**Each state or licensing agency sets its own passing score**, not ETS. We do not state a fee for 5355 here, so check the current price on praxis.ets.org.",
      ],
    },
    {
      heading: "Retakes",
      paragraphs: [
        "You must wait at least **28 days** before retaking the same test. Plan your first sitting with that gap in mind if you have a licensing deadline.",
      ],
    },
    {
      heading: "What this check covers",
      paragraphs: ["Our four topics are our own groupings, not the ETS content categories:"],
      bullets: [
        `**${topicLabel(config, "development")}:** how learners grow and differ.`,
        `**${topicLabel(config, "planning")}:** lesson planning, teaching strategies and learning environments.`,
        `**${topicLabel(config, "assessment")}:** choosing and using assessments.`,
        `**${topicLabel(config, "foundations")}:** professional learning, practice and collaboration.`,
      ],
    },
    {
      heading: "A 3-week plan",
      paragraphs: [
        `**Week 1:** Read the Study Companion, take the free ${FREE_DIAGNOSTIC_QUESTIONS}-question start, then work on your weakest topic.`,
        "**Week 2:** Planning and instruction first, because it carries the largest share of the questions, then assessment. Redo every miss and write down why the right answer fits and why each of the other options does not. That habit trains you to compare options, which is the skill a selected-response test rewards.",
        `**Week 3:** Development and professional practice, then sit the full ${config.questionCount}-question / ${config.durationMinutes}-minute check on fresh draws. Access: ${mockAccessLine(config)}. Also preparing for another Praxis test? See the [Praxis Core practice test](/mock-exams/praxis-core-readiness-check) or the [Praxis Elementary Education practice test](/mock-exams/praxis-elementary-education-readiness-check).`,
      ],
    },
  ],
  faqs: [
    {
      question: "How long is Praxis Special Education 5355?",
      answer: "The test takes 2 hours and has 120 selected-response questions, delivered on a computer.",
    },
    {
      question: "What are the content categories?",
      answer: "Human Development and Individual Learning Differences (32 questions, 26%); Effective Planning and Instruction and Productive Learning Environments (38, 32%); Assessment (27, 23%); and Professional Learning, Practice, and Collaboration (23, 19%).",
    },
    {
      question: "What is a passing score on Praxis Special Education?",
      answer: "Each state or licensing agency sets its own passing score, not ETS. Check the requirement for your state.",
    },
    {
      question: "Can I take Praxis Special Education at home?",
      answer: "Praxis tests can be taken at home online or at a test centre. Pick the setting where you can concentrate for the full two hours.",
    },
    {
      question: "How soon can I retake the test?",
      answer: "You must wait at least 28 days before retaking the same test.",
    },
    {
      question: "How long is the UniPrep2Go Praxis Special Education practice test?",
      answer: `The free start is ${FREE_DIAGNOSTIC_QUESTIONS} questions. The full check is ${config.questionCount} questions in ${config.durationMinutes} minutes, shorter than the real 120 questions in 2 hours, and it scores you by our four topics rather than the ETS categories. It is our own practice, not an ETS test, and UniPrep2Go is not affiliated with ETS. Unlimited retakes are on UniPrep Mock Pass ($${MOCK_PASS_PRICE_USD}, unlimited mocks).`,
    },
  ],
  sources: [
    { label: "ETS Praxis — Study Companion 5355 (PDF)", url: "https://praxis.ets.org/on/demandware.static/-/Library-Sites-ets-praxisLibrary/default/pdfs/5355.pdf", checked: CHECKED },
    { label: "ETS Praxis — Information Bulletin 2026-2027 (PDF)", url: "https://praxis.ets.org/on/demandware.static/-/Library-Sites-ets-praxisLibrary/default/dwce037ad4/pdfs/praxis-information-bulletin.pdf", checked: CHECKED },
  ],
};
