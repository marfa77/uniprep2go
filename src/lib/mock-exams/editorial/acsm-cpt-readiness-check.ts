import type { MockEditorialBundle } from "./types";
import {
  FREE_DIAGNOSTIC_QUESTIONS,
  MOCK_PASS_PRICE_USD,
  mockAccessLine,
  requireMockConfig,
  topicLabel,
} from "./config-copy";

const CHECKED = "29 Nov 2026";
const SLUG = "acsm-cpt-readiness-check";
const config = requireMockConfig(SLUG);

export const acsmCptEditorial: MockEditorialBundle = {
  slug: SLUG,
  howToPrepare: `Programming is the largest domain on the ACSM outline, so give it the biggest share of your study time. Take the free ${FREE_DIAGNOSTIC_QUESTIONS}-question start first, then work through client consultation and assessment, exercise programming, exercise leadership and the legal and professional responsibilities in that order of weight. UniPrep2Go is not affiliated with ACSM.`,
  sections: [
    {
      heading: "Who can sit the ACSM-CPT exam?",
      paragraphs: [
        "The American College of Sports Medicine (ACSM) lists three requirements for the Certified Personal Trainer credential: you must be **18 years of age or older**, hold a **high school diploma or the equivalent**, and have a current **adult CPR/AED certification**.",
        "You can take the exam in person at a **Pearson** testing centre, or online from home, an office or another workplace. Choose the setting where you are least likely to be distracted, then rehearse in it. ACSM does not publish a passing score on the pages we checked, so use our check to find weak areas rather than to predict a result, and compare each miss with the matching domain and job task in the outline.",
      ],
    },
    {
      heading: "How is the exam structured?",
      paragraphs: [
        "According to the ACSM exam content outline, the exam has **135 items** and a seat time of **150 minutes**. Of those items, **120 are scored** and **15 are non-scored**. The non-scored pre-test items are mixed in and look the same as scored items, so treat every question as if it counts.",
        "That works out at a little over a minute per item, which is the pace to practise. Each performance domain in the outline is divided further into job tasks, and the outline is the document to keep beside you while you study.",
      ],
    },
    {
      heading: "What do the four domains cover?",
      paragraphs: ["The outline weights the exam across four performance domains:"],
      bullets: [
        "**Domain I, Initial Client Consultation and Assessment:** 25%.",
        "**Domain II, Exercise Programming and Implementation:** 43%.",
        "**Domain III, Exercise Leadership and Client Education:** 22%.",
        "**Domain IV, Legal and Professional Responsibilities:** 10%.",
      ],
    },
    {
      heading: "What this check covers",
      paragraphs: ["Our four topics are our own groupings of the official domains, not ACSM categories:"],
      bullets: [
        `**${topicLabel(config, "assessment")}:** the client consultation and the assessments that come before a programme.`,
        `**${topicLabel(config, "programming")}:** designing and implementing exercise programmes, the largest domain on the outline.`,
        `**${topicLabel(config, "science")}:** the exercise science that supports assessment and programming decisions.`,
        `**${topicLabel(config, "behavior")}:** leading sessions, educating clients and meeting legal and professional responsibilities.`,
      ],
    },
    {
      heading: "A 4-week plan",
      paragraphs: [
        `**Week 1:** Free ${FREE_DIAGNOSTIC_QUESTIONS}-question start, then Domain I: the initial consultation and how you assess a new client.`,
        "**Week 2:** Domain II, the biggest block. Practise turning a client profile into a programme and explaining each choice.",
        "**Week 3:** Domains III and IV: leading a session, educating clients, and the legal and professional side of the job.",
        `**Week 4:** Sit the full check of ${config.questionCount} questions in ${config.durationMinutes} minutes on fresh draws, review every miss against the outline, then repeat. Access: ${mockAccessLine(config)}.`,
      ],
    },
  ],
  faqs: [
    {
      question: "How many questions are on the ACSM-CPT exam?",
      answer: `135 items: 120 scored and 15 non-scored pre-test items that look the same as scored ones (checked ${CHECKED}).`,
    },
    {
      question: "How long is the ACSM-CPT exam?",
      answer: "The seat time is 150 minutes, according to the ACSM exam content outline.",
    },
    {
      question: "What are the ACSM-CPT eligibility requirements?",
      answer: "You must be 18 or older, have a high school diploma or the equivalent, and hold an adult CPR/AED certification.",
    },
    {
      question: "Which domain is weighted most heavily?",
      answer: "Domain II, Exercise Programming and Implementation, at 43%. Domain I is 25%, Domain III is 22% and Domain IV is 10%.",
    },
    {
      question: "Can I take the ACSM-CPT exam online?",
      answer: "Yes. ACSM says you can sit the exam in person at a Pearson testing centre, or online from home, an office or another workplace.",
    },
    {
      question: "How long is the UniPrep2Go ACSM-CPT practice test?",
      answer: `The free start is ${FREE_DIAGNOSTIC_QUESTIONS} questions. The full check is ${config.questionCount} questions in ${config.durationMinutes} minutes, shorter than the real 135-item exam, and it is not affiliated with ACSM. Unlimited retakes are on UniPrep Mock Pass ($${MOCK_PASS_PRICE_USD}, unlimited mocks).`,
    },
  ],
  sources: [
    { label: "ACSM — Certified Personal Trainer", url: "https://acsm.org/certification/get-certified/personal-trainer/", checked: CHECKED },
    {
      label: "ACSM — Certified Personal Trainer exam content outline (PDF)",
      url: "https://acsm.org/wp-content/uploads/2024/12/ACSM-Certified-Personal-Trainer-Exam-Content-Outline.pdf",
      checked: CHECKED,
    },
  ],
};
