import type { MockEditorialBundle } from "./types";
import {
  FREE_DIAGNOSTIC_QUESTIONS,
  MOCK_PASS_PRICE_USD,
  mockAccessLine,
  requireMockConfig,
  topicLabel,
} from "./config-copy";

const CHECKED = "29 Nov 2026";
const SLUG = "aapc-ccs-readiness-check";
const config = requireMockConfig(SLUG);

export const aapcCcsEditorial: MockEditorialBundle = {
  slug: SLUG,
  howToPrepare: `The CCS is a coding exam, so the practice is in the code books. Take the free ${FREE_DIAGNOSTIC_QUESTIONS}-question start, then spend most of your time on code assignment and guidelines before moving to documentation, queries, compliance and health information technology.`,
  sections: [
    {
      heading: "What is the CCS-style check?",
      paragraphs: [
        "This check is modelled on AHIMA's Certified Coding Specialist (CCS) credential. UniPrep2Go is not affiliated with AHIMA. AHIMA's own pages are the final word on the real exam.",
        "AHIMA recommends, but does not require, a background before you test. That can be coursework in anatomy and physiology, pathophysiology, pharmacology, medical terminology, reimbursement methodology, and ICD and CPT/HCPCS coding, plus **1 year** of coding experience. It can also be **2 years** of coding experience, a CCA plus 1 year, another organisation's coding credential plus 1 year, or holding the CCS-P, RHIT or RHIA.",
      ],
    },
    {
      heading: "How is the real exam structured?",
      paragraphs: [
        "AHIMA lists **107 questions**: **97 are scored** and **10 are pretest**. You have **4 hours**. The passing score is **300** on a scale of **100 to 400**, and there is no penalty for guessing, so answer every question.",
        "Questions are multiple choice with four options, plus scenarios. Multiple-response questions appear only in the medical scenario sections. The exam is computer-based at a **Pearson VUE** testing centre, offered in the US and globally.",
        "From **1 May 2026**, AHIMA requires the code books on its 2026 code book list. Candidates without the correct books are not allowed to test and forfeit their fees. Check the list before you book.",
      ],
    },
    {
      heading: "What the content outline weights",
      paragraphs: ["The AHIMA content outline, effective 1 May 2024, splits the exam into five domains:"],
      bullets: [
        "**Coding Knowledge and Skills:** 39 to 41%.",
        "**Coding Documentation:** 18 to 22%.",
        "**Provider Queries:** 9 to 11%.",
        "**Regulatory Compliance:** 18 to 22%.",
        "**Information Technologies:** 9 to 11%.",
      ],
    },
    {
      heading: "Retakes and recertification",
      paragraphs: [
        "Plan your books early. Learn where the guidelines, tables and indexes are in each one, because the exam rewards candidates who can find the answer quickly.",
        "If you do not pass, you must wait at least **30 days** before your application can be approved again.",
        "Once certified, you recertify on a **2-year cycle** with continuing education units and a fee. AHIMA lists $100 for members and $249 for non-members for one credential. CEUs are awarded at 0.5 per 30 minutes.",
      ],
    },
    {
      heading: "What this check covers",
      paragraphs: ["This check samples the main areas of the outline in four topics:"],
      bullets: [
        `**${topicLabel(config, "icd")}:** assigning diagnosis codes from the record.`,
        `**${topicLabel(config, "pcs")}:** building procedure codes for inpatient scenarios.`,
        `**${topicLabel(config, "guidelines")}:** the official coding guidelines and how to apply them.`,
        `**${topicLabel(config, "compliance")}:** documentation, provider queries and regulatory compliance.`,
      ],
    },
    {
      heading: "A 4-week plan",
      paragraphs: [
        `**Week 1:** Free ${FREE_DIAGNOSTIC_QUESTIONS}-question start, then diagnosis coding and the guidelines, since coding skills carry the most weight.`,
        "**Week 2:** Procedure coding. Practise building codes step by step from the scenario.",
        "**Week 3:** Documentation, provider queries and regulatory compliance, then information technology basics.",
        `**Week 4:** Sit the full ${config.questionCount}-question / ${config.durationMinutes}-minute check on fresh draws, then work through your weak topics. Access: ${mockAccessLine(config)}. Also coding? See the [CPC practice test](/mock-exams/aapc-cpc-readiness-check).`,
      ],
    },
  ],
  faqs: [
    {
      question: "How many questions are on the CCS exam?",
      answer: "107 questions: 97 are scored and 10 are pretest. The exam lasts 4 hours.",
    },
    {
      question: "What is the passing score for the CCS exam?",
      answer: "AHIMA sets the passing score at 300 on a scale of 100 to 400. There is no penalty for guessing.",
    },
    {
      question: "Which code books do I need for the CCS exam?",
      answer: "From 1 May 2026, you need the books on AHIMA's 2026 code book list. Candidates without the correct books are not allowed to test and forfeit their fees.",
    },
    {
      question: "Are there eligibility requirements for the CCS exam?",
      answer: "AHIMA recommends, but does not require, coding coursework plus 1 year of experience, or 2 years of experience, or a CCA plus 1 year, or another coding credential plus 1 year, or holding the CCS-P, RHIT or RHIA.",
    },
    {
      question: "How long must I wait to retake the CCS exam?",
      answer: "At least 30 days before your application can be approved again.",
    },
    {
      question: "How long is the UniPrep2Go CCS-style practice test?",
      answer: `The free start is ${FREE_DIAGNOSTIC_QUESTIONS} questions. The full check is ${config.questionCount} questions in ${config.durationMinutes} minutes, which is shorter than the real exam. Unlimited retakes are on UniPrep Mock Pass ($${MOCK_PASS_PRICE_USD}, unlimited mocks).`,
    },
  ],
  sources: [
    { label: "AHIMA — CCS certification", url: "https://www.ahima.org/certification-careers/certifications-overview/ccs/", checked: CHECKED },
    { label: "AHIMA — About certification exams", url: "https://www.ahima.org/certification-careers/certifications-overview/about-certification-exams/", checked: CHECKED },
    { label: "AHIMA — CCS exam content outline (PDF)", url: "https://www.ahima.org/media/ecklaulp/css-exam-content-outline-1-1.pdf", checked: CHECKED },
    { label: "AHIMA — Recertify", url: "https://www.ahima.org/certification-careers/recertify/", checked: CHECKED },
  ],
};
