import type { MockEditorialBundle } from "./types";
import {
  FREE_DIAGNOSTIC_QUESTIONS,
  MOCK_PASS_PRICE_USD,
  mockAccessLine,
  requireMockConfig,
  topicLabel,
} from "./config-copy";

const CHECKED = "29 Nov 2026";
const SLUG = "mblex-readiness-check";
const config = requireMockConfig(SLUG);

export const mblexEditorial: MockEditorialBundle = {
  slug: SLUG,
  howToPrepare: `The real MBLEx gives you 110 minutes for 100 questions, and if you do not finish all of them you fail. Pace matters as much as knowledge. Take the free ${FREE_DIAGNOSTIC_QUESTIONS}-question start, note which content areas slow you down, then work through the official outline area by area.`,
  sections: [
    {
      heading: "How is the MBLEx structured?",
      paragraphs: [
        "The Federation of State Massage Therapy Boards (FSMTB) says the MBLEx has **100 multiple-choice questions** and a **110-minute** time limit. The appointment is booked for 2 hours. If you do not complete all 100 questions within 110 minutes, you fail. There are no scheduled breaks unless an accommodation is approved.",
        "The exam is offered in English and Spanish. It is not available online, so you must test at a Pearson VUE professional centre. Centres are open year-round.",
      ],
    },
    {
      heading: "What does the content outline cover?",
      paragraphs: ["FSMTB publishes seven content areas, each with a share of the exam:"],
      bullets: [
        "Anatomy & Physiology: **11%**",
        "Kinesiology: **12%**",
        "Pathology, Contraindications, Areas of Caution, Special Populations: **14%**",
        "Benefits and Effects of Soft Tissue Manipulation: **15%**",
        "Client Assessment, Reassessment & Treatment Planning: **17%**",
        "Ethics, Boundaries, Laws, Regulations: **16%**",
        "Guidelines for Professional Practice: **15%**",
      ],
    },
    {
      heading: "Eligibility, fees and results",
      paragraphs: [
        "You need to have graduated from, or be enrolled in, a massage therapy programme approved or recognised by the state board or agency that regulates massage therapy. Your school verifies your education with FSMTB, and you apply through an FSMTB Examination Account. Once your application is accepted, FSMTB emails an Authorization to Test (ATT), which is valid for **120 days**.",
        "The fee is **$265**. Fees are not refundable or transferable. Results are reported as **PASS or FAIL**, and the official result goes to the state board you name. If you fail, you receive a diagnostic report by content area.",
        "Passing is not the same as being licensed. FSMTB does not issue licences; you apply to your state board for that.",
      ],
    },
    {
      heading: "Retakes",
      paragraphs: [
        "You may reapply immediately, because FSMTB sets no waiting period. FSMTB does not limit attempts, but your state may. Each retake needs a new application, and a retake costs the same **$265**. If you have passed, you cannot retake unless your state board approves a retest.",
      ],
    },
    {
      heading: "What this check covers",
      paragraphs: ["Our check groups questions into four topics, so they do not map one to one onto the seven official areas:"],
      bullets: [
        `**${topicLabel(config, "anatomy-physiology")}:** system structure and function, and tissue injury and repair.`,
        `**${topicLabel(config, "kinesiology")}:** skeletal muscle contractions, plus pathology and contraindications.`,
        `**${topicLabel(config, "assessment-treatment")}:** assessing the client and planning treatment, including the effects of soft tissue manipulation.`,
        `**${topicLabel(config, "ethics-business")}:** professional boundaries, dual relationships, hygiene, draping, body mechanics and business practices.`,
      ],
    },
    {
      heading: "A 4-week plan",
      paragraphs: [
        `**Week 1:** Free ${FREE_DIAGNOSTIC_QUESTIONS}-question start, then anatomy and physiology and kinesiology.`,
        "**Week 2:** Pathology, contraindications, areas of caution and special populations.",
        "**Week 3:** Client assessment and treatment planning, then the effects of soft tissue manipulation, including hot and cold applications.",
        `**Week 4:** Ethics, boundaries and professional practice, then sit the full ${config.questionCount}-question / ${config.durationMinutes}-minute check against the clock. Access: ${mockAccessLine(config)}.`,
      ],
    },
  ],
  faqs: [
    {
      question: "How many questions are on the MBLEx?",
      answer: `100 multiple-choice questions in 110 minutes. If you do not complete all 100 within the time limit, you fail (FSMTB, checked ${CHECKED}).`,
    },
    {
      question: "How much does the MBLEx cost?",
      answer: "$265. A retake costs the same, and fees are not refundable or transferable.",
    },
    {
      question: "Can I take the MBLEx online?",
      answer: "No. You must test at a Pearson VUE professional centre. The exam is offered in English and Spanish.",
    },
    {
      question: "How are MBLEx results reported?",
      answer: "As PASS or FAIL. Failing candidates receive a diagnostic report by content area, and official results go to the state board you name.",
    },
    {
      question: "How many times can I retake the MBLEx?",
      answer: "FSMTB sets no waiting period and does not limit attempts, but your state may. Each retake needs a new application and fee.",
    },
    {
      question: "How long is the UniPrep2Go MBLEx practice test?",
      answer: `The free start is ${FREE_DIAGNOSTIC_QUESTIONS} questions. The full check is ${config.questionCount} questions in ${config.durationMinutes} minutes, shorter than the real exam. Unlimited retakes are on UniPrep Mock Pass ($${MOCK_PASS_PRICE_USD}, unlimited mocks).`,
    },
  ],
  sources: [
    { label: "FSMTB — MBLEx process and requirements", url: "https://fsmtb.org/mblex-process-requirements-2/", checked: CHECKED },
    { label: "FSMTB — MBLEx FAQs", url: "https://fsmtb.org/mblex-faqs/", checked: CHECKED },
    { label: "FSMTB — MBLEx content outline (PDF)", url: "https://fsmtb.org/wp-content/uploads/2025/12/MBLEx-Content-Outline.pdf", checked: CHECKED },
    { label: "FSMTB — MBLEx candidate handbook (PDF)", url: "https://fsmtb.org/wp-content/uploads/2026/09/MBLEx-Candidate-Handbook-2026.pdf", checked: CHECKED },
  ],
};
