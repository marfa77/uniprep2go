import type { MockEditorialBundle } from "./types";
import {
  FREE_DIAGNOSTIC_QUESTIONS,
  MOCK_PASS_PRICE_USD,
  mockAccessLine,
  requireMockConfig,
  topicLabel,
} from "./config-copy";

const CHECKED = "29 Nov 2026";
const SLUG = "rbt-behavior-technician-readiness-check";
const config = requireMockConfig(SLUG);

export const rbtBehaviorTechnicianEditorial: MockEditorialBundle = {
  slug: SLUG,
  howToPrepare: `The exam is built on the BACB's Test Content Outline, and Behavior Acquisition is the largest of its six areas at 19 of 75 scored questions. Take the free ${FREE_DIAGNOSTIC_QUESTIONS}-question start, then split your time by area: measurement and graphing, assessment, skill acquisition, behaviour reduction, documentation and ethics.`,
  sections: [
    {
      heading: "What is the RBT credential?",
      paragraphs: [
        "The Registered Behavior Technician (RBT) is a paraprofessional certification in behaviour analysis from the Behavior Analyst Certification Board (BACB). RBTs practise under the close, ongoing supervision of an RBT Supervisor and/or an RBT Requirements Coordinator.",
        "The BACB's Ethics Code for Behavior Analysts (2.0) applies to RBTs, so ethics is more than one topic on the outline. It shapes how you collect data, report and handle client information.",
      ],
    },
    {
      heading: "What do you need to apply?",
      paragraphs: ["The BACB lists these requirements:"],
      bullets: [
        "Be at least **18** when you apply, with at least a high-school-level education.",
        "Pass a criminal background check and an abuse registry check, no more than **180 days** before you pay for the application.",
        "Complete a **40-hour training** that meets the BACB's RBT 40-Hour Training requirements.",
        "Complete the **RBT Initial Competency Assessment** (effective 1 January 2026) after the training, and no more than **90 days** before you apply.",
        "Apply through your BACB account, then take and pass the exam through **Pearson VUE**. You recertify every year.",
      ],
    },
    {
      heading: "How is the exam structured?",
      paragraphs: [
        "The exam has **75 scored** and **10 unscored** questions, so 85 in total. Each has four options and one correct answer, and the time limit is **90 minutes**. All questions are equally weighted, so no question is worth more than another.",
        "The BACB's Test Content Outline (3rd edition) has applied since 1 January 2026. It replaced the RBT Task List (2nd edition), which was used through 31 December 2025. Check that your study materials follow the 3rd edition.",
      ],
    },
    {
      heading: "How are the questions split by area?",
      paragraphs: ["The outline gives these counts of scored questions. Percentages are rounded."],
      bullets: [
        "**A. Data Collection and Graphing:** 13 questions (17%).",
        "**B. Behavior Assessment:** 8 questions (11%).",
        "**C. Behavior Acquisition:** 19 questions (25%).",
        "**D. Behavior Reduction:** 14 questions (19%).",
        "**E. Documentation and Reporting:** 10 questions (13%).",
        "**F. Ethics:** 11 questions (15%).",
      ],
    },
    {
      heading: "Fees, retakes and results",
      paragraphs: [
        "The BACB charges a **$65** application processing fee, and Pearson VUE charges **$45** for the exam appointment. Fees are non-refundable.",
        "If you do not pass, you can make up to **8 attempts within 12 months** of your initial application approval. You must wait **7 days** after an attempt. A retake application appears in your BACB account within 48 hours of a failed attempt.",
      ],
    },
    {
      heading: "What this check covers",
      paragraphs: ["Our four topics are our own groupings of the outline's six areas, not the BACB's list:"],
      bullets: [
        `**${topicLabel(config, "measurement")}:** collecting data and reading graphs.`,
        `**${topicLabel(config, "assessment")}:** supporting assessment under supervision.`,
        `**${topicLabel(config, "skill-acq")}:** teaching new skills and reducing challenging behaviour.`,
        `**${topicLabel(config, "ethics")}:** writing session notes, reporting and professional conduct.`,
      ],
    },
    {
      heading: "A 3-week plan",
      paragraphs: [
        `**Week 1:** Free ${FREE_DIAGNOSTIC_QUESTIONS}-question start, then data collection, graphing and assessment. Practise reading a graph aloud.`,
        "**Week 2:** Skill acquisition, then behaviour reduction. Together these two areas are 33 of the 75 scored questions.",
        `**Week 3:** Documentation, reporting and ethics. Then sit the full ${config.questionCount}-question / ${config.durationMinutes}-minute check on fresh draws. Access: ${mockAccessLine(config)}.`,
      ],
    },
  ],
  faqs: [
    {
      question: "How many questions are on the RBT exam?",
      answer: `85 questions: 75 scored and 10 unscored, each with four options and one correct answer (checked ${CHECKED}).`,
    },
    {
      question: "How long is the RBT exam?",
      answer: "90 minutes. All questions are equally weighted.",
    },
    {
      question: "How much does it cost to become an RBT?",
      answer: "The BACB application processing fee is $65 and the Pearson VUE exam appointment is $45. Fees are non-refundable.",
    },
    {
      question: "How many times can I retake the RBT exam?",
      answer: "Up to 8 attempts within 12 months of your initial application approval, with a 7-day wait after each attempt.",
    },
    {
      question: "Which content outline does the exam follow?",
      answer: "The RBT Test Content Outline (3rd edition), used from 1 January 2026. It replaced the Task List (2nd edition), used through 31 December 2025.",
    },
    {
      question: "How long is the UniPrep2Go RBT practice test?",
      answer: `The free start is ${FREE_DIAGNOSTIC_QUESTIONS} questions. The full check is ${config.questionCount} questions in ${config.durationMinutes} minutes, so it is shorter than the real 85-question exam and is not the BACB's exam or training. Unlimited retakes are on UniPrep Mock Pass ($${MOCK_PASS_PRICE_USD}, unlimited mocks).`,
    },
  ],
  sources: [
    { label: "BACB — RBT", url: "https://www.bacb.com/rbt/", checked: CHECKED },
    { label: "BACB — RBT Handbook (PDF)", url: "https://www.bacb.com/rbt-handbook", checked: CHECKED },
    { label: "BACB — RBT Test Content Outline, 3rd ed. (PDF)", url: "https://www.bacb.com/rbt-test-content-outline-3rd-ed", checked: CHECKED },
    { label: "BACB — Test content outlines", url: "https://www.bacb.com/test-content-outlines-for-bacb-certifications/", checked: CHECKED },
  ],
};
