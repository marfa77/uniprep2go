import type { MockEditorialBundle } from "./types";
import {
  FREE_DIAGNOSTIC_QUESTIONS,
  MOCK_PASS_PRICE_USD,
  mockAccessLine,
  requireMockConfig,
  topicLabel,
} from "./config-copy";

const CHECKED = "29 Nov 2026";
const SLUG = "amt-rma-readiness-check";
const config = requireMockConfig(SLUG);

export const amtRmaEditorial: MockEditorialBundle = {
  slug: SLUG,
  howToPrepare: `Clinical questions are more than half of the AMT RMA exam, so weight your study the same way. Take the free ${FREE_DIAGNOSTIC_QUESTIONS}-question start, then spend most of your time on clinical procedures and anatomy before the administrative and legal areas.`,
  sections: [
    {
      heading: "Who can sit the RMA exam?",
      paragraphs: [
        "American Medical Technologists (AMT) lists five routes. **Education:** graduate of an accredited medical assisting programme within the past 4 years, or about to graduate, with **720 hours** of instruction including at least **160 hours** of externship. **Work experience:** employed as a medical assistant for at least **3 years** within the past 7. **Military:** a formal US Armed Forces medical services programme, graduated within the last 4 years.",
        "There is also a **Competency and Work-Based Learning** route, with a hybrid programme or at least 500 hours plus 160 hours of externship, a competency evaluation and a valid CPR card. Instructors have their own route: 5 years of full-time teaching, or an alternative with 3 years of clinical work.",
      ],
    },
    {
      heading: "Fees and how to test",
      paragraphs: [
        "The fee is **$150** and is non-refundable. It includes the application, the exam and your first annual fee. Your application is valid for **1 year**.",
        "Choose your route before you pay, because the fee is not refunded. Keep your proof of education, work experience or military training ready for the application.",
        "You test at your school, where your instructor arranges it, or at a **Pearson VUE** testing centre. Results are sent to AMT within 48 hours.",
      ],
    },
    {
      heading: "How is the exam structured?",
      paragraphs: [
        "The content outline lists **210 questions**. The handbook gives **2.0 hours** for the Medical Assistant exam. A scaled score of **70 or greater** on a 0 to 100 scale passes.",
      ],
      bullets: [
        "**General Medical Assisting:** 65 questions (31%).",
        "**Administrative:** 30 questions (14%).",
        "**Clinical:** 115 questions (55%).",
      ],
    },
    {
      heading: "Where to put your study time",
      paragraphs: [
        "Clinical is **55%** of the outline and General Medical Assisting is **31%**. Together they are most of the exam, so start there. Administrative is the smallest area at **14%**, so cover it once the larger two are solid.",
      ],
    },
    {
      heading: "Retakes and renewal",
      paragraphs: [
        "You may retake no sooner than **45 days** after a sitting, up to **4 attempts** per certification. The retest fee is $150.",
        "The annual renewal fee is **$75**, rising to $85 for dues on or after 1 Feb 2027. The Certification Continuation Program needs **10 points per year**, **30 over the 3-year cycle**. AMT audits annually, and non-compliance means decertification.",
      ],
    },
    {
      heading: "What this check covers",
      paragraphs: ["This check samples the outline in four topics:"],
      bullets: [
        `**${topicLabel(config, "clinical")}:** procedures, specimens, examinations and patient care.`,
        `**${topicLabel(config, "admin")}:** scheduling, records, billing and insurance.`,
        `**${topicLabel(config, "anatomy")}:** body systems and the terms behind them.`,
        `**${topicLabel(config, "law-ethics")}:** legal and ethical issues, and communication.`,
      ],
    },
    {
      heading: "A 4-week plan",
      paragraphs: [
        `**Week 1:** Free ${FREE_DIAGNOSTIC_QUESTIONS}-question start, then clinical procedures, the largest area.`,
        "**Week 2:** Anatomy and medical terminology. Write out body systems from memory.",
        "**Week 3:** Administrative tasks, then legal and ethical issues.",
        `**Week 4:** Sit the full ${config.questionCount}-question / ${config.durationMinutes}-minute check on fresh draws, then review misses. Access: ${mockAccessLine(config)}. Comparing credentials? See the [CMA (AAMA) check](/mock-exams/aama-cma-readiness-check) or the [NHA CCMA check](/mock-exams/nha-ccma-readiness-check).`,
      ],
    },
  ],
  faqs: [
    {
      question: "How many questions are on the RMA exam?",
      answer: "AMT's content outline lists 210 questions: 65 general medical assisting, 30 administrative and 115 clinical.",
    },
    {
      question: "What is the passing score for the RMA exam?",
      answer: "A scaled score of 70 or greater on a 0 to 100 scale.",
    },
    {
      question: "How much does the RMA exam cost?",
      answer: "$150, non-refundable. It includes the application, the exam and your first annual fee. A retest also costs $150.",
    },
    {
      question: "How many times can I retake the RMA exam?",
      answer: "No sooner than 45 days after a sitting, with a maximum of 4 attempts per certification.",
    },
    {
      question: "How do I renew the RMA credential?",
      answer: "Pay the annual fee ($75, rising to $85 for dues on or after 1 Feb 2027) and earn 10 CCP points a year, 30 over the 3-year cycle. AMT audits annually.",
    },
    {
      question: "How long is the UniPrep2Go RMA practice test?",
      answer: `The free start is ${FREE_DIAGNOSTIC_QUESTIONS} questions. The full check is ${config.questionCount} questions in ${config.durationMinutes} minutes, which is shorter than the real exam. Unlimited retakes are on UniPrep Mock Pass ($${MOCK_PASS_PRICE_USD}, unlimited mocks).`,
    },
  ],
  sources: [
    { label: "AMT — Medical assistant (RMA)", url: "https://americanmedtech.org/medical-assistant", checked: CHECKED },
    { label: "AMT — Get certified", url: "https://americanmedtech.org/certification/get-certified", checked: CHECKED },
    { label: "AMT — Maintain certification", url: "https://americanmedtech.org/maintain-certification", checked: CHECKED },
    { label: "AMT — CCP compliance", url: "https://americanmedtech.org/ccp-compliance", checked: CHECKED },
    { label: "AMT — RMA content outline (PDF)", url: "https://americanmedtech.org/Portals/0/PDF/Get%20Cert/Prepare%20for%20Exam/RMA-Content.pdf", checked: CHECKED },
    { label: "AMT — Candidate handbook (PDF)", url: "https://americanmedtech.org/Portals/0/PDF/ResourceCenter/ApplicationProcess/AMTCandidateHandbook.pdf", checked: CHECKED },
  ],
};
