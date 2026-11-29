import type { MockEditorialBundle } from "./types";
import {
  FREE_DIAGNOSTIC_QUESTIONS,
  MOCK_PASS_PRICE_USD,
  mockAccessLine,
  requireMockConfig,
  topicLabel,
} from "./config-copy";

const CHECKED = "29 Nov 2026";
const SLUG = "ascp-mls-readiness-check";
const config = requireMockConfig(SLUG);

export const ascpMlsEditorial: MockEditorialBundle = {
  slug: SLUG,
  howToPrepare: `The MLS(ASCP) exam is computerised adaptive, so the questions you see respond to your answers and you cannot skip any. Take the free ${FREE_DIAGNOSTIC_QUESTIONS}-question start, find your weakest bench, then practise committing to one best answer per question, because there is no coming back later.`,
  sections: [
    {
      heading: "What is the MLS(ASCP) exam?",
      paragraphs: [
        "MLS is the Medical Laboratory Scientist credential from the ASCP Board of Certification (BOC). UniPrep2Go is not affiliated with ASCP. This page uses only what ASCP publishes about its exams; eligibility routes differ by credential, so check ASCP's eligibility pages for the MLS route that fits you. We have not listed fees or content-area percentages here because we could not confirm them.",
        "ASCP BOC exams are given at **Pearson testing centres**. Every question is multiple choice with **four options and one best answer**.",
      ],
    },
    {
      heading: "How long is it, and what does adaptive mean?",
      paragraphs: [
        "Most ASCP BOC certification exams run **2 hours 30 minutes with 100 questions**, and an onscreen calculator is available. The only exam with a different length that ASCP lists for this family is the MLT exam for California state licensure, which is 2 hours and 80 questions.",
        "ASCP uses **criterion-referenced computerised adaptive testing (CAT)** for most certification exams. The non-adaptive exams it lists are DMLI, MLA, SCYM and SMB, so the MLS exam is adaptive. Our check is not adaptive: it is a fixed set of questions.",
      ],
    },
    {
      heading: "How are the answers and results handled?",
      paragraphs: [
        "You must answer each question before moving on, and you **cannot skip**. You can flag questions and review them if time remains. ASCP describes questions at three taxonomy levels: **knowledge**, **comprehension** and **application or analysis**, so expect some questions to ask you to interpret a result, not only recall a fact.",
        "At the end you see a **preliminary pass or fail** on screen. Within four business days you receive an email to log in and view your score, provided your official transcripts have been received and processed.",
      ],
    },
    {
      heading: "Scoring",
      paragraphs: [
        "Scores are scaled from **100 to 999**, and the minimum passing score is **400**. The score report breaks your overall score down by subtest area. You can still pass with failing subtest scores, but the breakdown shows where to focus if you retake.",
      ],
    },
    {
      heading: "What this check covers",
      paragraphs: ["Our four benches are our own groupings of laboratory content, not ASCP's content areas:"],
      bullets: [
        `**${topicLabel(config, "blood-bank")}:** blood typing, compatibility testing and transfusion reactions.`,
        `**${topicLabel(config, "chemistry")}:** analytes, methods and interpreting laboratory results.`,
        `**${topicLabel(config, "hematology")}:** cell counts, morphology and coagulation.`,
        `**${topicLabel(config, "micro-immuno")}:** organism identification, susceptibility testing and serology.`,
      ],
    },
    {
      heading: "A 4-week plan",
      paragraphs: [
        `**Week 1:** Free ${FREE_DIAGNOSTIC_QUESTIONS}-question start, then rank the four benches by your score.`,
        "**Week 2:** Blood bank and chemistry. Work through result-interpretation questions, not just definitions.",
        "**Week 3:** Hematology and hemostasis, then microbiology and immunology.",
        `**Week 4:** Sit the full ${config.questionCount}-question / ${config.durationMinutes}-minute check on fresh draws, answering every question in order with no skipping. Access: ${mockAccessLine(config)}. Preparing for the technician credential instead? See the [ASCP MLT practice test](/mock-exams/ascp-mlt-readiness-check).`,
      ],
    },
  ],
  faqs: [
    {
      question: "How many questions are on the MLS(ASCP) exam?",
      answer: "Most ASCP BOC certification exams have 100 questions in 2 hours 30 minutes, with an onscreen calculator available.",
    },
    {
      question: "Is the MLS(ASCP) exam adaptive?",
      answer: "Yes. ASCP uses computerised adaptive testing for most certification exams. The non-adaptive exams it lists are DMLI, MLA, SCYM and SMB.",
    },
    {
      question: "What is the passing score for the MLS(ASCP) exam?",
      answer: "Scores are scaled from 100 to 999 and the minimum passing score is 400. You can pass with failing subtest scores.",
    },
    {
      question: "Can I skip questions on the MLS(ASCP) exam?",
      answer: "No. You must answer each question before moving on. You can flag questions and review them if time remains.",
    },
    {
      question: "When do I get my MLS(ASCP) result?",
      answer: "A preliminary pass or fail appears on screen. Within four business days you get an email to view your score, provided your official transcripts have been received and processed.",
    },
    {
      question: "How long is the UniPrep2Go MLS practice test?",
      answer: `The free start is ${FREE_DIAGNOSTIC_QUESTIONS} questions. The full check is ${config.questionCount} questions in ${config.durationMinutes} minutes, shorter than the real exam, and ours is not adaptive. Unlimited retakes are on UniPrep Mock Pass ($${MOCK_PASS_PRICE_USD}, unlimited mocks).`,
    },
  ],
  sources: [
    { label: "ASCP BOC — About the examination", url: "https://www.ascp.org/boc/earn-a-credential/examination-process/about-the-examination", checked: CHECKED },
    { label: "ASCP BOC — Medical Laboratory Scientist (MLS)", url: "https://www.ascp.org/boc/explore-credentials/view-all-credentials/MLS", checked: CHECKED },
  ],
};
