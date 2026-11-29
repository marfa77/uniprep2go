import type { MockEditorialBundle } from "./types";
import {
  FREE_DIAGNOSTIC_QUESTIONS,
  MOCK_PASS_PRICE_USD,
  mockAccessLine,
  requireMockConfig,
  topicLabel,
} from "./config-copy";

const CHECKED = "29 Nov 2026";
const SLUG = "aapc-cpc-readiness-check";
const config = requireMockConfig(SLUG);

export const aapcCpcEditorial: MockEditorialBundle = {
  slug: SLUG,
  howToPrepare: `The CPC is an open-book coding exam, so speed with your code books matters as much as knowledge. Take the free ${FREE_DIAGNOSTIC_QUESTIONS}-question start, then practise finding codes quickly in coding guidelines, E/M and surgery before you work on compliance and billing.`,
  sections: [
    {
      heading: "What does the CPC exam test?",
      paragraphs: [
        "AAPC says the CPC exam tests the proper application of **CPT** procedure codes, **HCPCS Level II** codes and **ICD-10-CM** diagnosis codes. It covers outpatient and physician services, including evaluation and management (E/M), linking diagnoses to procedures, compliance and payer rules, modifiers, and fraud and abuse.",
        "The exam has **100 questions** and lasts **4 hours**. That is a little over two minutes a question, so you cannot afford to read every code section from the top.",
        "Most questions give a short scenario and ask you to pick the right code, the right modifier or the right diagnosis link. Practise finding the answer in your book, not just recalling it.",
      ],
    },
    {
      heading: "Which books can you bring?",
      paragraphs: [
        "AAPC lists the approved books. You need the **CPT** book in the AMA Professional edition only, and your choice of **ICD-10-CM** and **HCPCS Level II** books.",
        "In print, you may bring one copy of each, either the current year, the previous year, or a mix. eBooks must be the current year and are provided in the testing platform. Study guides and other references are prohibited. So are phones, calculators and smartwatches.",
      ],
    },
    {
      heading: "What is not allowed in the room?",
      paragraphs: [
        "Because the exam is open book, the rules about what you may bring are strict. Only the approved books are allowed. Study guides and other references are prohibited, and so are phones, calculators and smartwatches.",
        "Check your books against the AAPC list well before exam day. Mixing a current-year and a previous-year print book is allowed, but you should know which edition you are using.",
      ],
    },
    {
      heading: "How to book and sit the exam",
      paragraphs: [
        "You can test online at home with a live remote proctor, or at a testing centre. All AAPC exams have been electronic since 2024.",
        "AAPC lists the exam voucher as **starting at $425**. Register at least **three weeks** before your exam date.",
        "To keep the credential, you need an AAPC annual membership and **36 CEUs** every two years.",
      ],
    },
    {
      heading: "What this check covers",
      paragraphs: ["This check samples the main areas in four topics:"],
      bullets: [
        `**${topicLabel(config, "coding-guidelines")}:** applying guidelines to choose the right code and modifier.`,
        `**${topicLabel(config, "evaluation-management")}:** E/M levels and the documentation behind them.`,
        `**${topicLabel(config, "surgery-anesthesia")}:** procedure and anesthesia coding from the scenario.`,
        `**${topicLabel(config, "compliance-billing")}:** payer rules, billing, and fraud and abuse.`,
      ],
    },
    {
      heading: "A 4-week plan",
      paragraphs: [
        `**Week 1:** Free ${FREE_DIAGNOSTIC_QUESTIONS}-question start, then the coding guidelines. Tab your books the way you plan to use them.`,
        "**Week 2:** E/M coding. Practise reading a note and finding the supporting detail fast.",
        "**Week 3:** Surgery and anesthesia, then compliance and billing.",
        `**Week 4:** Sit the full ${config.questionCount}-question / ${config.durationMinutes}-minute check on fresh draws, then review misses against your books. Access: ${mockAccessLine(config)}. Also considering inpatient coding? See the [CCS-style check](/mock-exams/aapc-ccs-readiness-check).`,
      ],
    },
  ],
  faqs: [
    {
      question: "How many questions are on the CPC exam?",
      answer: "100 questions, in a 4-hour exam.",
    },
    {
      question: "Which books are allowed on the CPC exam?",
      answer: "CPT (AMA Professional edition only), plus your choice of ICD-10-CM and HCPCS Level II. Print books: one copy each, current year, previous year or a mix. eBooks: current year only. Study guides and other references are prohibited.",
    },
    {
      question: "Can I take the CPC exam at home?",
      answer: "Yes. AAPC offers online testing at home with a live remote proctor, or testing at a testing centre. Phones, calculators and smartwatches are prohibited.",
    },
    {
      question: "How much does the CPC exam cost?",
      answer: "AAPC lists the exam voucher as starting at $425. Register at least three weeks before the exam date.",
    },
    {
      question: "How do I keep the CPC credential?",
      answer: "Keep an AAPC annual membership and earn 36 CEUs every two years.",
    },
    {
      question: "How long is the UniPrep2Go CPC practice test?",
      answer: `The free start is ${FREE_DIAGNOSTIC_QUESTIONS} questions. The full check is ${config.questionCount} questions in ${config.durationMinutes} minutes, which is shorter than the real exam. Unlimited retakes are on UniPrep Mock Pass ($${MOCK_PASS_PRICE_USD}, unlimited mocks).`,
    },
  ],
  sources: [
    { label: "AAPC — CPC certification", url: "https://www.aapc.com/certifications/cpc", checked: CHECKED },
    { label: "AAPC — Certification exams", url: "https://www.aapc.com/certifications/exams", checked: CHECKED },
    { label: "AAPC — What to expect on exam day", url: "https://www.aapc.com/certifications/exams/what-to-expect-on-exam-day", checked: CHECKED },
    { label: "AAPC — Approved code books for AAPC exams", url: "https://www.aapc.com/certifications/exams/approved-code-books-for-aapc-exams", checked: CHECKED },
  ],
};
