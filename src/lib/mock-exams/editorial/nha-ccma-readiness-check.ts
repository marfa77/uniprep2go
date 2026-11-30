import type { MockEditorialBundle } from "./types";
import {
  FREE_DIAGNOSTIC_QUESTIONS,
  MOCK_PASS_PRICE_USD,
  mockAccessLine,
  requireMockConfig,
  topicLabel,
} from "./config-copy";

const CHECKED = "29 Nov 2026";
const SLUG = "nha-ccma-readiness-check";
const config = requireMockConfig(SLUG);

export const nhaCcmaEditorial: MockEditorialBundle = {
  slug: SLUG,
  howToPrepare: `NHA's own practice tests mimic the national CCMA exam, so use them for pacing and use ours for extra topic drills. Take the free ${FREE_DIAGNOSTIC_QUESTIONS}-question start, then work through clinical patient care and safety before phlebotomy, EKG and the administrative areas.`,
  sections: [
    {
      heading: "What NHA's guide tells us about the exam",
      paragraphs: [
        "The National Healthcareer Association (NHA) publishes a CCMA 3.0 implementation guide. It says NHA's practice tests mimic the national exam: **150 scored items** plus **30 pretest items**, timed at **3 hours (180 minutes)**, with no pause and restart.",
        "That is a long, continuous sitting, so stamina and pacing are part of preparation. Pretest items are not scored, so give each item your full attention.",
      ],
    },
    {
      heading: "NHA's own study tools",
      paragraphs: [
        "According to the same guide, NHA offers a Study Guide with modules, case studies, EHR simulations and quizzes, plus baseline and final practice tests. If you have access, use the baseline test early and the final test last, and treat our check as extra topic practice between them.",
      ],
    },
    {
      heading: "What we could not confirm",
      paragraphs: [
        "The guide we could read does not state the passing score, fee, eligibility, delivery method, retake rules or renewal terms, and NHA's site blocks automated access. We have therefore left those out. Check NHA's website directly for current eligibility requirements and fees before you book.",
        "UniPrep2Go is not affiliated with or endorsed by NHA.",
        "Because those rules can change, treat this page as study support rather than a registration guide, and keep a note of the date you last checked NHA's own pages.",
      ],
    },
    {
      heading: "What this check covers",
      paragraphs: ["These four topics are our own groupings, not NHA's published test plan, and they are tuned for revision rather than for matching the real exam's weighting."],
      bullets: [
        `**${topicLabel(config, "clinical-patient-care")}:** vital signs, patient preparation, procedures and medication basics.`,
        `**${topicLabel(config, "phlebotomy-ekg")}:** blood collection order and technique, and EKG basics, tested in text form.`,
        `**${topicLabel(config, "safety-infection")}:** standard precautions, hazards and infection control.`,
        `**${topicLabel(config, "admin-communication")}:** records, EHR use, scheduling and patient communication.`,
      ],
    },
    {
      heading: "Other medical assisting credentials",
      paragraphs: [
        "If you are weighing options, compare this with the [CMA (AAMA) readiness check](/mock-exams/aama-cma-readiness-check). For a different allied health route, see the [AMT RMA readiness check](/mock-exams/amt-rma-readiness-check).",
      ],
    },
    {
      heading: "A 4-week plan",
      paragraphs: [
        `**Week 1:** Free ${FREE_DIAGNOSTIC_QUESTIONS}-question start, then clinical patient care. Practise stating each procedure's steps aloud.`,
        "**Week 2:** Phlebotomy and EKG. Memorise the order of draw and lead placement, and why each rule exists.",
        "**Week 3:** Safety, infection control, then administrative and communication topics, including EHR case studies. Write down any term you hesitate on and review the list each evening.",
        `**Week 4:** Sit the full ${config.questionCount}-question, ${config.durationMinutes}-minute check on fresh draws, then take NHA's own timed practice test to rehearse a long sitting. Access: ${mockAccessLine(config)}.`,
      ],
    },
  ],
  faqs: [
    {
      question: "How many questions are on the NHA CCMA exam?",
      answer: "NHA's implementation guide describes its practice tests as mimicking the national exam with 150 scored items and 30 pretest items.",
    },
    {
      question: "How long is the NHA CCMA exam?",
      answer: "The guide says the practice tests are timed at 3 hours (180 minutes), with no pause and restart.",
    },
    {
      question: "What is the passing score for the CCMA?",
      answer: "We could not confirm it from the official sources we can read, so we do not quote one. Check NHA's website for the current figure.",
    },
    {
      question: "How much does the CCMA exam cost, and who can take it?",
      answer: "The documents we could read do not state fees or eligibility. NHA's site is the authority, so check it before you register.",
    },
    {
      question: "Is this practice test affiliated with NHA?",
      answer: "No. UniPrep2Go is independent and not affiliated with or endorsed by NHA. Use NHA's own materials for official information.",
    },
    {
      question: "How long is the UniPrep2Go CCMA practice test?",
      answer: `The free start is ${FREE_DIAGNOSTIC_QUESTIONS} questions. The full check is ${config.questionCount} questions in ${config.durationMinutes} minutes, much shorter than the real exam's 3-hour sitting, and its topics are our own groupings. Unlimited retakes are on UniPrep Mock Pass ($${MOCK_PASS_PRICE_USD}, unlimited mocks).`,
    },
  ],
  sources: [
    { label: "NHA — CCMA 3.0 implementation guide (PDF)", url: "https://info.nhanow.com/hubfs/CCMA%203.0%20toolkit/NHA-CCMA3.0-IG.pdf", checked: CHECKED },
    { label: "NHA — CCMA certification page (check current eligibility and fees)", url: "https://www.nhanow.com/certification/nha-certifications/certified-clinical-medical-assistant-(ccma)", checked: CHECKED },
  ],
};
