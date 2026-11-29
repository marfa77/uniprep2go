import type { MockEditorialBundle } from "./types";
import {
  FREE_DIAGNOSTIC_QUESTIONS,
  MOCK_PASS_PRICE_USD,
  mockAccessLine,
  requireMockConfig,
  topicLabel,
} from "./config-copy";

const CHECKED = "29 Nov 2026";
const SLUG = "aswb-clinical-readiness-check";
const config = requireMockConfig(SLUG);

export const aswbClinicalEditorial: MockEditorialBundle = {
  slug: SLUG,
  howToPrepare: `Ethics carries the biggest share of the Clinical exam, so weight your study the same way. Take the free ${FREE_DIAGNOSTIC_QUESTIONS}-question start, then practise reading each scenario for what the question really asks before you look at the options.`,
  sections: [
    {
      heading: "How do you get approved to sit the exam?",
      paragraphs: [
        "ASWB says you apply to your state or provincial board first. Once the board approves you, you register with ASWB. Your board may need to approve retakes, and some boards limit the number of attempts.",
        "The fee for the Clinical exam is **US$260**. Appointments are at **Pearson** test centres.",
      ],
    },
    {
      heading: "How is the exam structured?",
      paragraphs: [
        "Every ASWB exam has **122 questions**: **110 are scored** and **12 are unscored pretest**. Questions are multiple choice with three or four options. The time limit is **4 hours**, and the appointment is **4 hours 30 minutes** including a 30-minute check-in.",
        "The exam is two sections of **61 questions**, two hours each. You may take an optional scheduled **10-minute break** between sections, and the clock stops. Unscheduled breaks are allowed, but the clock keeps running. The exam follows the current blueprint in the ASWB Examination Guidebook.",
      ],
    },
    {
      heading: "What are the content areas?",
      paragraphs: ["The guidebook weights the Clinical exam as follows:"],
      bullets: [
        "**Values and Ethics:** 36%.",
        "**Assessment and Planning:** 32%, about 36 scored questions in the guidebook example.",
        "**Intervention and Practice:** 32%, also about 36 scored questions.",
      ],
    },
    {
      heading: "How to use your time",
      paragraphs: [
        "With 61 questions in each two-hour section, you have about two minutes a question. That is enough to read carefully, so do not rush the stem.",
        "Pretest questions are mixed in and not identified, so treat every question as if it counts.",
      ],
    },
    {
      heading: "Scoring and retakes",
      paragraphs: [
        "The exam is pass or fail. ASWB sets the passing score for each exam form, generally **66 to 78** correct out of the 110 scored questions. You receive your score report about **24 hours** after the exam.",
        "If you do not pass, you wait **90 days** before retaking. A waiver is possible if your board allows it and your last score was within **10 correct answers** of passing.",
      ],
    },
    {
      heading: "What this check covers",
      paragraphs: ["This check samples the exam in four topics:"],
      bullets: [
        `**${topicLabel(config, "assessment")}:** assessment and planning with clients.`,
        `**${topicLabel(config, "diagnosis")}:** diagnosis and the clinical picture behind it.`,
        `**${topicLabel(config, "psychotherapy")}:** psychotherapy approaches and intervention.`,
        `**${topicLabel(config, "ethics")}:** values and ethics, the largest content area.`,
      ],
    },
    {
      heading: "A 4-week plan",
      paragraphs: [
        `**Week 1:** Free ${FREE_DIAGNOSTIC_QUESTIONS}-question start, then values and ethics, the largest area. Practise applying a code of ethics to a scenario.`,
        "**Week 2:** Assessment and diagnosis. Practise linking symptoms to the clinical picture.",
        "**Week 3:** Psychotherapy and intervention. Work out what the first or best step is.",
        `**Week 4:** Sit the full ${config.questionCount}-question / ${config.durationMinutes}-minute check on fresh draws, then review misses. Access: ${mockAccessLine(config)}. Also licensing at another level? See the [Bachelors](/mock-exams/aswb-bachelors-readiness-check) and [Masters](/mock-exams/aswb-masters-readiness-check) checks.`,
      ],
    },
  ],
  faqs: [
    {
      question: "How many questions are on the ASWB Clinical exam?",
      answer: "122 questions: 110 scored and 12 unscored pretest. You have 4 hours, in two sections of 61 questions.",
    },
    {
      question: "What is the passing score for the ASWB Clinical exam?",
      answer: "ASWB reports pass or fail. The passing score is set for each exam form and is generally 66 to 78 correct out of the 110 scored questions.",
    },
    {
      question: "How much does the ASWB Clinical exam cost?",
      answer: "The fee is US$260.",
    },
    {
      question: "How soon can I retake the ASWB Clinical exam?",
      answer: "After a 90-day wait. A waiver is possible if your board allows it and your last score was within 10 correct answers of passing. Some boards limit attempts.",
    },
    {
      question: "Can I take a break during the ASWB exam?",
      answer: "Yes. There is an optional scheduled 10-minute break between the two sections, and the clock stops. Unscheduled breaks are allowed, but the clock keeps running.",
    },
    {
      question: "How long is the UniPrep2Go ASWB Clinical practice test?",
      answer: `The free start is ${FREE_DIAGNOSTIC_QUESTIONS} questions. The full check is ${config.questionCount} questions in ${config.durationMinutes} minutes, which is shorter than the real exam. Unlimited retakes are on UniPrep Mock Pass ($${MOCK_PASS_PRICE_USD}, unlimited mocks).`,
    },
  ],
  sources: [
    { label: "ASWB — Exam overview", url: "https://www.aswb.org/exam/", checked: CHECKED },
    { label: "ASWB — Exam scoring", url: "https://www.aswb.org/exam/exam-scoring/", checked: CHECKED },
    { label: "ASWB — If you fail the exam", url: "https://www.aswb.org/exam/exam-scoring/if-you-fail-the-exam/", checked: CHECKED },
    { label: "ASWB — Exam appointments", url: "https://www.aswb.org/exam/exam-appointments/", checked: CHECKED },
    { label: "ASWB — Examination Guidebook (PDF)", url: "https://www.aswb.org/wp-content/uploads/2026/05/2026-Social-Work-Licensing-Exam-Guidebook-5.4.2026.pdf", checked: CHECKED },
  ],
};
