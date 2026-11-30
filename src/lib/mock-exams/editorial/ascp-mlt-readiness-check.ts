import type { MockEditorialBundle } from "./types";
import {
  FREE_DIAGNOSTIC_QUESTIONS,
  MOCK_PASS_PRICE_USD,
  mockAccessLine,
  requireMockConfig,
  topicLabel,
} from "./config-copy";

const CHECKED = "29 Nov 2026";
const SLUG = "ascp-mlt-readiness-check";
const config = requireMockConfig(SLUG);

export const ascpMltEditorial: MockEditorialBundle = {
  slug: SLUG,
  howToPrepare: `Treat the MLT(ASCP) exam as a one-way march through best-answer questions: you answer each one before the next appears and you cannot skip. Take the free ${FREE_DIAGNOSTIC_QUESTIONS}-question start, then drill the four benches until a single clear choice comes quickly.`,
  sections: [
    {
      heading: "Which exam is the MLT?",
      paragraphs: [
        "MLT is the Medical Laboratory Technician credential from the ASCP Board of Certification (BOC), separate from the Medical Laboratory Scientist (MLS) credential. UniPrep2Go is not affiliated with ASCP. Check ASCP's eligibility pathways for the MLT route that applies to you; we have not read them, and we have not listed fees or content-area percentages.",
        "The exam is delivered at Pearson testing centres. Each question has **four options and one best answer**.",
      ],
    },
    {
      heading: "Length and the California exception",
      paragraphs: [
        "ASCP says most of its certification exams are **100 questions in 2 hours 30 minutes**, with an onscreen calculator. The MLT exam for **California state licensure only** is shorter: **80 questions in 2 hours**. Make sure you know which sitting you are booked for.",
        "The MLT exam is **computerised adaptive (CAT)**, because the only non-adaptive exams ASCP lists are DMLI, MLA, SCYM and SMB. Our check uses a fixed question set instead.",
      ],
    },
    {
      heading: "Test-day rules and results",
      paragraphs: [
        "There is no skipping: **answer before you move on**. You may flag a question and return to it if time remains, so use flags for the ones you want a second look at rather than for ones you cannot answer.",
        "Your screen shows a **preliminary pass or fail** when you finish. An email follows within four business days with a log-in to view your score, once your official transcripts are received and processed.",
      ],
    },
    {
      heading: "Scoring and what the report tells you",
      paragraphs: [
        "ASCP scales scores from **100 to 999**; **400** is the minimum passing score. The report splits your overall score by subtest area, and a failing subtest does not stop you passing overall. ASCP writes questions at knowledge, comprehension and application or analysis levels.",
      ],
    },
    {
      heading: "What this check covers",
      paragraphs: ["The four benches below are our own groupings, not ASCP's content areas:"],
      bullets: [
        `**${topicLabel(config, "blood-bank")}:** donor and patient testing, antibody screening and transfusion safety.`,
        `**${topicLabel(config, "chemistry")}:** routine analytes, specimen handling and quality control.`,
        `**${topicLabel(config, "hematology")}:** blood counts, cell identification and coagulation basics.`,
        `**${topicLabel(config, "micro")}:** culture, staining and organism identification.`,
      ],
    },
    {
      heading: "A 4-week plan",
      paragraphs: [
        `**Week 1:** Free ${FREE_DIAGNOSTIC_QUESTIONS}-question start, then note which bench loses you the most points.`,
        "**Week 2:** Hematology and chemistry, including quality control and sample handling.",
        "**Week 3:** Blood bank and microbiology. Practise reading a short case and choosing one best answer.",
        `**Week 4:** Sit the full ${config.questionCount}-question / ${config.durationMinutes}-minute check on fresh draws, answering in order. Access: ${mockAccessLine(config)}. Aiming for the scientist credential? See the [ASCP MLS practice test](/mock-exams/ascp-mls-readiness-check).`,
      ],
    },
  ],
  faqs: [
    {
      question: "How many questions are on the MLT(ASCP) exam?",
      answer: "Most ASCP BOC certification exams have 100 questions in 2 hours 30 minutes. The MLT exam for California state licensure only has 80 questions in 2 hours.",
    },
    {
      question: "Is the MLT(ASCP) exam adaptive?",
      answer: "Yes. ASCP uses computerised adaptive testing for most exams, and the non-adaptive exams it lists are DMLI, MLA, SCYM and SMB.",
    },
    {
      question: "What score passes the MLT(ASCP) exam?",
      answer: "The minimum passing score is 400 on a scale of 100 to 999. The report shows subtest scores, and you can pass with a failing subtest.",
    },
    {
      question: "Can I go back to a question on the MLT(ASCP) exam?",
      answer: "You cannot skip a question, but you can flag questions and review them if time remains.",
    },
    {
      question: "How do I find out if I passed the MLT(ASCP) exam?",
      answer: "A preliminary result shows on screen at the end. Within four business days you get an email to log in and see your score, once transcripts are processed.",
    },
    {
      question: "How long is the UniPrep2Go MLT practice test?",
      answer: `The free start is ${FREE_DIAGNOSTIC_QUESTIONS} questions. The full check is ${config.questionCount} questions in ${config.durationMinutes} minutes, shorter than the real exam, and ours is not adaptive. Unlimited retakes are on UniPrep Mock Pass ($${MOCK_PASS_PRICE_USD}, unlimited mocks).`,
    },
  ],
  sources: [
    { label: "ASCP BOC — About the examination", url: "https://www.ascp.org/boc/earn-a-credential/examination-process/about-the-examination", checked: CHECKED },
    { label: "ASCP BOC — Medical Laboratory Technician (MLT)", url: "https://www.ascp.org/boc/explore-credentials/view-all-credentials/MLT", checked: CHECKED },
  ],
};
