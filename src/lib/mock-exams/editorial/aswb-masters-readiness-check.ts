import type { MockEditorialBundle } from "./types";
import {
  FREE_DIAGNOSTIC_QUESTIONS,
  MOCK_PASS_PRICE_USD,
  mockAccessLine,
  requireMockConfig,
  topicLabel,
} from "./config-copy";

const CHECKED = "29 Nov 2026";
const SLUG = "aswb-masters-readiness-check";
const config = requireMockConfig(SLUG);

export const aswbMastersEditorial: MockEditorialBundle = {
  slug: SLUG,
  howToPrepare: `Start with the free ${FREE_DIAGNOSTIC_QUESTIONS}-question check to see which of our four topics is weakest. Then read the current ASWB Examination Guidebook, which sets out the blueprint the real exam follows, and study your weakest topic first. Ethics and values carry the largest share of the real Masters exam, so do not skip them.`,
  sections: [
    {
      heading: "How do I get approved to take the Masters exam?",
      paragraphs: [
        "Apply to your state or provincial social work board first. ASWB does not approve you itself. Once your board approves you, you register with ASWB and then book an appointment.",
        "Some boards limit how many times you may attempt the exam. If you need to retake, check whether you need your board's approval before you register again.",
      ],
    },
    {
      heading: "How is the real exam built?",
      paragraphs: [
        "The Masters exam has **122 questions**. **110 are scored** and **12 are unscored pretest questions**. You cannot tell which are which, so treat every question as if it counts. Questions are multiple choice with three or four options.",
        "You have **4 hours** to answer. The appointment lasts **4 hours 30 minutes** because it includes 30 minutes for check-in. The exam is delivered at Pearson test centres.",
        "It is split into two sections of 61 questions, with two hours for each. You may take one optional, scheduled 10-minute break between the sections, and the clock stops during it. You may also take unscheduled breaks, but the clock keeps running. Four hours for 122 questions works out to just under two minutes per question.",
      ],
    },
    {
      heading: "What are the content areas?",
      paragraphs: ["ASWB's Masters exam is based on the blueprint in the current guidebook. It has three content areas:"],
      bullets: [
        "**Values and Ethics:** 35%",
        "**Assessment and Planning:** 33%",
        "**Intervention and Practice:** 32%",
      ],
    },
    {
      heading: "Fee, scoring and retakes",
      paragraphs: [
        "The Masters exam fee is **US$230**. That is the same as the Bachelors exam. The Clinical exam costs US$260.",
        "The exam is pass or fail. ASWB sets the passing score for each exam form, and it is generally between **66 and 78 correct out of 110 scored questions**. Your score report is available about 24 hours after you finish.",
        "If you do not pass, you must wait **90 days** before you retake. A waiver is possible if your board allows it and your last score was within 10 correct answers of passing.",
      ],
    },
    {
      heading: "What this check covers",
      paragraphs: ["Our check is grouped into four topics. These are our own groupings for practice, not ASWB's content areas:"],
      bullets: [
        `**${topicLabel(config, "human-dev")}:** development across the lifespan, family systems and cultural competence.`,
        `**${topicLabel(config, "assessment")}:** gathering information, forming a view of the client's situation and choosing a fitting response.`,
        `**${topicLabel(config, "ethics")}:** boundaries, confidentiality, consent and the duties you owe clients and colleagues.`,
        `**${topicLabel(config, "practice")}:** supervision, programme work, policy and the wider system you practise in.`,
      ],
    },
    {
      heading: "A 4-week plan",
      paragraphs: [
        `**Week 1:** Free ${FREE_DIAGNOSTIC_QUESTIONS}-question start. Read the content outline in the guidebook and note your weakest topic.`,
        "**Week 2:** Ethics and professional relationships. Practise reading each scenario and naming the duty at stake before you look at the options.",
        "**Week 3:** Human development, assessment and intervention. Write short notes on the steps of working with a client, in order.",
        `**Week 4:** Sit the full ${config.questionCount}-question / ${config.durationMinutes}-minute check on fresh draws, then review every miss. Access: ${mockAccessLine(config)}. Taking a different level? See the [Bachelors check](/mock-exams/aswb-bachelors-readiness-check) or the [Clinical check](/mock-exams/aswb-clinical-readiness-check).`,
      ],
    },
  ],
  faqs: [
    {
      question: "How many questions are on the ASWB Masters exam?",
      answer: "122 questions: 110 scored and 12 unscored pretest questions. They are multiple choice with three or four options.",
    },
    {
      question: "How long is the ASWB Masters exam?",
      answer: "You have 4 hours. The appointment is 4 hours 30 minutes including 30 minutes of check-in. There are two sections of 61 questions, each with two hours, and one optional 10-minute scheduled break between them.",
    },
    {
      question: "What score do I need to pass the ASWB Masters exam?",
      answer: "ASWB sets the passing score for each form. It is generally between 66 and 78 correct out of 110 scored questions. You get a pass or fail result, and the score report arrives about 24 hours after the exam.",
    },
    {
      question: "How much does the ASWB Masters exam cost?",
      answer: "US$230. The Bachelors exam costs the same, and the Clinical exam costs US$260.",
    },
    {
      question: "How soon can I retake the ASWB Masters exam?",
      answer: "After a 90-day wait. A waiver is possible if your board allows it and your last score was within 10 correct answers of passing. Some boards also limit attempts, so check yours.",
    },
    {
      question: "How long is the UniPrep2Go ASWB Masters practice test?",
      answer: `The free start is ${FREE_DIAGNOSTIC_QUESTIONS} questions. The full check is ${config.questionCount} questions in ${config.durationMinutes} minutes. It is shorter than the real exam and its topics are our own, not ASWB's. Unlimited retakes are on UniPrep Mock Pass ($${MOCK_PASS_PRICE_USD}, unlimited mocks).`,
    },
  ],
  sources: [
    { label: "ASWB — Exam overview", url: "https://www.aswb.org/exam/", checked: CHECKED },
    { label: "ASWB — Exam scoring", url: "https://www.aswb.org/exam/exam-scoring/", checked: CHECKED },
    { label: "ASWB — If you fail the exam", url: "https://www.aswb.org/exam/exam-scoring/if-you-fail-the-exam/", checked: CHECKED },
    { label: "ASWB — Exam appointments", url: "https://www.aswb.org/exam/exam-appointments/", checked: CHECKED },
    {
      label: "ASWB — Social Work Licensing Exam Guidebook (PDF)",
      url: "https://www.aswb.org/wp-content/uploads/2026/05/2026-Social-Work-Licensing-Exam-Guidebook-5.4.2026.pdf",
      checked: CHECKED,
    },
  ],
};
