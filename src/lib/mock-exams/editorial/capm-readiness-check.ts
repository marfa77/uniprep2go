import type { MockEditorialBundle } from "./types";
import {
  FREE_DIAGNOSTIC_QUESTIONS,
  MOCK_PASS_PRICE_USD,
  mockAccessLine,
  requireMockConfig,
  topicLabel,
} from "./config-copy";

const CHECKED = "29 Nov 2026";
const SLUG = "capm-readiness-check";
const config = requireMockConfig(SLUG);

export const capmEditorial: MockEditorialBundle = {
  slug: SLUG,
  howToPrepare: `The CAPM covers predictive project management, agile principles and business analysis, so cover all three rather than specialising. Take the free ${FREE_DIAGNOSTIC_QUESTIONS}-question start, then download PMI's Exam Content Outline and use it as your checklist while you study.`,
  sections: [
    {
      heading: "What is the CAPM?",
      paragraphs: [
        "The Certified Associate in Project Management (CAPM) is PMI's entry-level certification. PMI states that **no project experience is required**, and the exam covers foundational knowledge, including predictive project management, agile principles and business analysis.",
        "UniPrep2Go is not affiliated with PMI. We have not listed domain weights or exam fees here because we could not confirm them, so check PMI's CAPM page and the Exam Content Outline, which PMI publishes for download on that page.",
      ],
    },
    {
      heading: "How is the exam structured?",
      paragraphs: [
        "PMI lists **150 questions** and **180 minutes** for the CAPM exam. The exam is offered in 11 languages: English, Arabic, Brazilian Portuguese, French, German, Italian, Japanese, Spanish, Korean, Chinese (Simplified) and Chinese (Traditional).",
        "That is roughly 72 seconds per question on average, so pacing matters. Practise reading a scenario, picking the best answer and moving on.",
        "Because the exam is long, build stamina as well as knowledge: a few sessions of sustained question practice will teach you more about your pacing than rereading notes will.",
      ],
    },
    {
      heading: "Who is eligible?",
      paragraphs: ["PMI sets three requirements before you sit the exam:"],
      bullets: [
        "A secondary degree: a high school diploma, GED or global equivalent.",
        "You must be at least 18 years old.",
        "At least **23 hours of project management education** completed before the exam. PMI's on-demand CAPM Exam Prep Course or an instructor-led CAPM course also meets this.",
      ],
    },
    {
      heading: "Path to certification and keeping it",
      paragraphs: [
        "PMI describes five steps: check eligibility, apply, pay and schedule, study, then take the exam.",
        "After you certify, you need **15 Professional Development Units (PDUs)** in each **3-year cycle**. One PDU is one hour of learning, teaching, presenting, reading, volunteering or content creating.",
      ],
    },
    {
      heading: "What this check covers",
      paragraphs: ["Our four topics are our own groupings of the material, not PMI's domains, and they are weighted equally here:"],
      bullets: [
        `**${topicLabel(config, "framework")}:** the vocabulary of projects, programmes, roles and the project life cycle.`,
        `**${topicLabel(config, "process")}:** gathering and analysing needs, requirements and stakeholder input.`,
        `**${topicLabel(config, "predictive")}:** planning-first approaches such as scope, schedule, cost and risk.`,
        `**${topicLabel(config, "agile")}:** agile principles, iterative delivery and team practices.`,
      ],
    },
    {
      heading: "A 4-week plan",
      paragraphs: [
        `**Week 1:** Free ${FREE_DIAGNOSTIC_QUESTIONS}-question start, then read PMI's Exam Content Outline and note your weakest topic.`,
        "**Week 2:** Project fundamentals and predictive methods. Draw the life cycle and the planning areas from memory.",
        "**Week 3:** Business analysis and agile frameworks. Explain in your own words how an agile team differs from a predictive one.",
        `**Week 4:** Sit the full ${config.questionCount}-question / ${config.durationMinutes}-minute check on fresh draws, then review misses by topic. Access: ${mockAccessLine(config)}. Thinking ahead to the next PMI credential? See the [PMP practice test](/mock-exams/pmp-readiness-check).`,
      ],
    },
  ],
  faqs: [
    {
      question: "How many questions are on the CAPM exam?",
      answer: "PMI lists 150 questions for the CAPM exam, with 180 minutes to complete it.",
    },
    {
      question: "Do I need project management experience for the CAPM?",
      answer: "No. PMI states that no experience is required. You do need a secondary degree, to be 18 or older, and 23 hours of project management education before the exam.",
    },
    {
      question: "What languages is the CAPM exam offered in?",
      answer: "English, Arabic, Brazilian Portuguese, French, German, Italian, Japanese, Spanish, Korean, Chinese (Simplified) and Chinese (Traditional).",
    },
    {
      question: "How do I keep my CAPM certification?",
      answer: "Earn 15 Professional Development Units in each 3-year cycle. Each PDU is one hour of learning, teaching, presenting, reading, volunteering or content creating.",
    },
    {
      question: "What does the CAPM cover?",
      answer: "Foundational knowledge, including predictive project management, agile principles and business analysis. PMI publishes the Exam Content Outline for download on its CAPM page.",
    },
    {
      question: "How long is the UniPrep2Go CAPM practice test?",
      answer: `The free start is ${FREE_DIAGNOSTIC_QUESTIONS} questions. The full check is ${config.questionCount} questions in ${config.durationMinutes} minutes, shorter than the real exam. Unlimited retakes are on UniPrep Mock Pass ($${MOCK_PASS_PRICE_USD}, unlimited mocks).`,
    },
  ],
  sources: [
    { label: "PMI — Certified Associate in Project Management (CAPM)", url: "https://www.pmi.org/certifications/certified-associate-capm", checked: CHECKED },
    { label: "PMI — Certifications", url: "https://www.pmi.org/certifications", checked: CHECKED },
  ],
};
