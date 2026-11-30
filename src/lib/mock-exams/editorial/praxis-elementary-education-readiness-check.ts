import type { MockEditorialBundle } from "./types";
import {
  FREE_DIAGNOSTIC_QUESTIONS,
  MOCK_PASS_PRICE_USD,
  mockAccessLine,
  requireMockConfig,
  topicLabel,
} from "./config-copy";

const CHECKED = "30 Nov 2026";
const SLUG = "praxis-elementary-education-readiness-check";
const config = requireMockConfig(SLUG);

export const praxisElementaryEducationEditorial: MockEditorialBundle = {
  slug: SLUG,
  howToPrepare: `Start with the Study Companion for Elementary Education: Multiple Subjects (5001) on praxis.ets.org, because it gives the official timing, question counts and content categories for each subtest. Then take the free ${FREE_DIAGNOSTIC_QUESTIONS}-question start to see whether reading, mathematics, social studies or science needs the greatest attention.`,
  sections: [
    {
      heading: "What is Praxis Elementary Education?",
      paragraphs: [
        "**Elementary Education: Multiple Subjects (5001)** is an ETS test that assesses whether an entry-level elementary teacher has the content knowledge needed to teach English, maths, social studies and science. It supports a generalist elementary school licence.",
        "The test is computer delivered and uses selected-response and numeric-entry questions. Total time is **4 hours 35 minutes**, split across four separately timed subtests.",
      ],
    },
    {
      heading: "The four subtests",
      paragraphs: ["Each subtest has its own code, timing and content categories:"],
      bullets: [
        "**5002 Reading and Language Arts:** 90 minutes, about 80 questions. Reading is 38 questions (47%) and Writing, Speaking and Listening is 42 (53%).",
        "**5003 Mathematics:** 65 minutes, about 50 questions, with an on-screen scientific calculator. Numbers and Operations is 20 questions (40%), Algebraic Thinking 15 (30%), and Geometry and Measurement, Data, Statistics and Probability 15 (30%).",
        "**5004 Social Studies:** 60 minutes, about 60 questions. US History, Government and Citizenship is 27 questions (45%), Geography, Anthropology and Sociology 18 (30%), and World History and Economics 15 (25%).",
        "**5005 Science:** 60 minutes, about 55 questions, with an on-screen scientific calculator. Earth Science, Life Science and Physical Science each make up about a third of the test.",
      ],
    },
    {
      heading: "Cost, location and passing score",
      paragraphs: [
        "The test page lists a fee of **$180** for the 5001 test. You can take it at home online or at a test centre. Some questions may not count toward your score.",
        "**Each state or licensing agency sets its own passing score**, not ETS. Check the requirement for the state where you want to teach before you plan your study time.",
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
      paragraphs: ["Our four topics are our own groupings, not the ETS subtests or content categories:"],
      bullets: [
        `**${topicLabel(config, "reading")}:** reading comprehension, writing conventions and language skills.`,
        `**${topicLabel(config, "math")}:** number, algebra, geometry and data questions.`,
        `**${topicLabel(config, "social")}:** history, government, geography and economics.`,
        `**${topicLabel(config, "science")}:** earth, life and physical science.`,
      ],
    },
    {
      heading: "A 4-week plan",
      paragraphs: [
        `**Week 1:** Read the Study Companion, take the free ${FREE_DIAGNOSTIC_QUESTIONS}-question start, then work on your weakest topic.`,
        "**Week 2:** Reading and language arts, then mathematics. Redo every miss on paper and write out your steps, so you can see where an error began.",
        "**Week 3:** Social studies and science. Practise the calculator-based questions in mathematics and science with a scientific calculator.",
        `**Week 4:** Sit the full ${config.questionCount}-question / ${config.durationMinutes}-minute check on fresh draws. Access: ${mockAccessLine(config)}. Also preparing for another Praxis test? See the [Praxis Core practice test](/mock-exams/praxis-core-readiness-check) or the [Praxis Special Education practice test](/mock-exams/praxis-special-education-readiness-check).`,
      ],
    },
  ],
  faqs: [
    {
      question: "How long is Praxis Elementary Education 5001?",
      answer: "The whole test takes 4 hours 35 minutes, as four separately timed subtests: 5002 Reading and Language Arts (90 minutes), 5003 Mathematics (65), 5004 Social Studies (60) and 5005 Science (60).",
    },
    {
      question: "What is the question count of each subtest?",
      answer: "About 80 in Reading and Language Arts, about 50 in Mathematics, about 60 in Social Studies and about 55 in Science, per the Study Companion.",
    },
    {
      question: "What is a passing score on Praxis Elementary Education?",
      answer: "Each state or licensing agency sets its own passing score, not ETS. Check the requirement for your state.",
    },
    {
      question: "How much does Praxis Elementary Education cost?",
      answer: "The test page lists a fee of $180 for the 5001 test.",
    },
    {
      question: "How soon can I retake the test?",
      answer: "You must wait at least 28 days before retaking the same test.",
    },
    {
      question: "How long is the UniPrep2Go Praxis Elementary Education practice test?",
      answer: `The free start is ${FREE_DIAGNOSTIC_QUESTIONS} questions. The full check is ${config.questionCount} questions in ${config.durationMinutes} minutes, much shorter than the real 4 hours 35 minutes, and it mixes all four areas in one sitting instead of four separately timed subtests. It is our own practice, not an ETS test, and UniPrep2Go is not affiliated with ETS. Unlimited retakes are on UniPrep Mock Pass ($${MOCK_PASS_PRICE_USD}, unlimited mocks).`,
    },
  ],
  sources: [
    { label: "ETS Praxis — Elementary Education: Multiple Subjects (5001) test page", url: "https://praxis.ets.org/test/elementary-education-multiple-subjects-subtests-5001.html", checked: CHECKED },
    { label: "ETS Praxis — Study Companion 5001 (PDF)", url: "https://praxis.ets.org/on/demandware.static/-/Library-Sites-ets-praxisLibrary/default/pdfs/5001.pdf", checked: CHECKED },
      { label: "ETS Praxis — Manage your test appointment (retake rule)", url: "https://praxis.ets.org/manage-praxis-test-appointment.html", checked: CHECKED },
  ],
};
