import type { MockEditorialBundle } from "./types";
import {
  FREE_DIAGNOSTIC_QUESTIONS,
  EXAM_PASS_PRICE_USD,
  mockAccessLine,
  requireMockConfig,
  topicLabel,
} from "./config-copy";

const CHECKED = "27 Dec 2026";
const SLUG = "aapc-cpc-readiness-check";
const config = requireMockConfig(SLUG);

export const aapcCpcEditorial: MockEditorialBundle = {
  slug: SLUG,
  howToPrepare: `The CPC is an open-book exam, so finding a code quickly matters as much as knowing the rules. Start with the ${FREE_DIAGNOSTIC_QUESTIONS} free questions to see which topic is weakest. Then practise with your code books open, because that is how you will sit the real exam.`,
  sections: [
    {
      heading: "What is on the CPC exam?",
      paragraphs: [
        "You get **100 multiple-choice questions** and **4 hours**, in one sitting. That is about 2.4 minutes a question. To pass, you need **70%**, which means at least 70 correct answers.",
        "AAPC publishes how many questions come from each area:",
      ],
      bullets: [
        "**Surgery, 36 questions:** six from each CPT series, from 10000 (skin) to 60000 (nervous system).",
        "**Other CPT sections, 28 questions:** six each on E/M, radiology, pathology and laboratory, and medicine, plus four on anesthesia.",
        "**Codes and rules, 18 questions:** coding guidelines 7, ICD-10-CM 5, HCPCS Level II 3, compliance 3.",
        "**Medical terminology and anatomy, 8 questions:** four each.",
        "**Cases, 10 questions:** you read a medical record and choose the right codes.",
      ],
    },
    {
      heading: "Which books can you bring?",
      paragraphs: [
        "Three: the **CPT Professional Edition** from the AMA, and any publisher's **ICD-10-CM** and **HCPCS Level II** books. No other CPT book is accepted.",
        "Print books can be from the current or the previous year, one copy of each. AAPC recommends the current year, because the codes change annually. If you choose eBooks, you use the current-year versions inside the exam software, with a search function.",
        "You can add tabs and short handwritten notes about everyday coding. You cannot paste in reference pages or write in practice questions. Study guides, scratch paper, phones and smartwatches are not allowed. You cannot bring a calculator either, but there is one on the screen.",
      ],
    },
    {
      heading: "How much does it cost, and how do you book?",
      paragraphs: [
        "One attempt costs **$425** and two attempts cost **$499**. If you are not sure you will pass first time, the second attempt adds $74.",
        "You buy a voucher from AAPC, choose print books or eBooks, and then pick a date. You can sit the exam at a testing center or at home with a live proctor. At home you need an external webcam, because a built-in one is not accepted. AAPC says to register three weeks before your exam date.",
        "Results usually arrive in 7 to 10 business days. If you do not pass, AAPC shows you the areas where you scored 65% or less.",
      ],
    },
    {
      heading: "What does CPC-A mean?",
      paragraphs: [
        "If you pass without two years of coding experience, your credential has an A for apprentice: **CPC-A**. You can remove the A with two years of coding work, or with one year of work plus AAPC's Practicode program or an 80-hour coding course. You can also do it without a job, by completing both Practicode and the course.",
        "To keep the credential, you pay for AAPC membership every year and earn **36 CEUs** every two years.",
      ],
    },
    {
      heading: "What this practice test does and does not cover",
      paragraphs: [
        "Our questions check whether you know the rules. They do not ask you to look up codes, so you do not need your books. The four topics have equal weight, which is not how AAPC weights the real exam:",
      ],
      bullets: [
        `**${topicLabel(config, "coding-guidelines")}:** choosing and ordering diagnosis codes, and reading the notes in the books.`,
        `**${topicLabel(config, "evaluation-management")}:** visit types, levels and the notes that support them.`,
        `**${topicLabel(config, "surgery-anesthesia")}:** global periods, modifiers and anesthesia time.`,
        `**${topicLabel(config, "compliance-billing")}:** payer rules, supplies, billing and fraud.`,
      ],
    },
    {
      heading: "A 4-week plan",
      paragraphs: [
        `**Week 1:** Take the ${FREE_DIAGNOSTIC_QUESTIONS} free questions. Study the coding guidelines and tab your books.`,
        "**Week 2:** Work through surgery, one CPT series at a time. It is the largest part of the exam.",
        "**Week 3:** Cover E/M, anesthesia, radiology, laboratory and medicine. Practise looking up codes against the clock.",
        `**Week 4:** Code full medical records from your books, and check the rules with a timed test. ${mockAccessLine(config)}. If you want to work in a hospital, look at the [inpatient coding test](/mock-exams/aapc-ccs-readiness-check) too.`,
      ],
    },
  ],
  faqs: [
    {
      question: "What score do you need to pass the CPC exam?",
      answer: "70%. The exam has 100 questions, so you need at least 70 correct answers.",
    },
    {
      question: "How many questions are on the CPC exam?",
      answer: "100 multiple-choice questions in 4 hours. The last 10 are cases based on medical records.",
    },
    {
      question: "Is the CPC exam open book?",
      answer: "Yes. You can use the AMA's CPT Professional Edition and any publisher's ICD-10-CM and HCPCS Level II books, in print or as eBooks.",
    },
    {
      question: "Can I take the CPC exam at home?",
      answer: "Yes, with a live remote proctor. You need a quiet private room and an external webcam. You can also go to a testing center.",
    },
    {
      question: "How much does the CPC exam cost?",
      answer: "AAPC charges $425 for one attempt or $499 for two.",
    },
    {
      question: "How long is the UniPrep2Go CPC practice test?",
      answer: `The free part is ${FREE_DIAGNOSTIC_QUESTIONS} questions. The full test is ${config.questionCount} questions in ${config.durationMinutes} minutes, shorter than the real exam. The $${EXAM_PASS_PRICE_USD} Exam Pass opens it with unlimited retakes.`,
    },
  ],
  sources: [
    { label: "AAPC — CPC certification", url: "https://www.aapc.com/certifications/cpc", checked: CHECKED },
    { label: "AAPC — Taking the CPC exam", url: "https://www.aapc.com/certifications/cpc/taking-the-cpc-exam", checked: CHECKED },
    { label: "AAPC — CPC exam FAQs", url: "https://www.aapc.com/resources/cpc-exam-faqs", checked: CHECKED },
    { label: "AAPC — How to remove the A from CPC-A", url: "https://www.aapc.com/certifications/cpc-a/how-to-remove-your-a", checked: CHECKED },
    { label: "AAPC — Certification exams", url: "https://www.aapc.com/certifications/exams", checked: CHECKED },
    { label: "AAPC — What to expect on exam day", url: "https://www.aapc.com/certifications/exams/what-to-expect-on-exam-day", checked: CHECKED },
    { label: "AAPC — Approved code books for AAPC exams", url: "https://www.aapc.com/certifications/exams/approved-code-books-for-aapc-exams", checked: CHECKED },
  ],
};
