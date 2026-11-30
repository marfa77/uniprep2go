import type { MockEditorialBundle } from "./types";
import {
  FREE_DIAGNOSTIC_QUESTIONS,
  MOCK_PASS_PRICE_USD,
  mockAccessLine,
  requireMockConfig,
  topicLabel,
} from "./config-copy";

const CHECKED = "30 Nov 2026";
const SLUG = "pharmacy-technician-excpt-readiness-check";
const config = requireMockConfig(SLUG);

export const pharmacyTechnicianExcptEditorial: MockEditorialBundle = {
  slug: SLUG,
  howToPrepare: `The ExCPT earns you the CPhT certification. NHA reports a scaled score that weights questions by difficulty, so prepare across every topic. Take the free ${FREE_DIAGNOSTIC_QUESTIONS}-question start first, then spend your study time on whichever of the five topics below scores lowest.`,
  sections: [
    {
      heading: "Who can sit the ExCPT exam?",
      paragraphs: [
        "The NHA Candidate Handbook sets two steps. First, you need a **high school diploma or equivalent**, such as a GED. Second, you must meet **one** of two pathways.",
        "**Pathway 1** is training within the past five years: a pharmacy technician programme from an accredited or state-approved provider, a DOL-registered apprenticeship, a US military pharmacy technician programme, or an employer-based or national-pharmacy-association programme recognised by the state Board of Pharmacy or verified by the employer. A pre-externship route also exists, where you have **90 days after the exam** to finish the externship.",
        "**Pathway 2** is work experience: at least **1,200 hours** of supervised pharmacy-related work during a one-year period within the last three years.",
      ],
    },
    {
      heading: "How the exam works",
      paragraphs: [
        "The ExCPT has **100 questions**. You take it at a PSI testing centre or by live remote proctoring. You apply through a free NHA account and pay the exam fee when you choose your date and location, online or in person.",
        "NHA scaled scores run from 200 to 500, and **390 or higher** passes. Unscored pretest questions are included and you cannot tell which ones they are, so treat every question as if it counts.",
      ],
    },
    {
      heading: "Retakes and renewal",
      paragraphs: [
        "Under the handbook's retake policy for all NHA exams, you wait **30 days** after a failed attempt. You get three attempts at least 30 days apart; after the third failure you wait **one year** for each further attempt. Each retake needs full payment.",
        "The certification is valid for **two years**. Each two-year cycle needs at least **20 CE hours** related to pharmacy technician practice, including at least **1 hour of pharmacy law** and **1 hour of patient safety**. On the NHA website, 2 CE hours equal 1 credit.",
      ],
    },
    {
      heading: "What this check covers",
      paragraphs: ["Our check groups the material into five topics, and you can review your result by topic:"],
      bullets: [
        `**${topicLabel(config, "role")}:** what a technician does and where the job's boundaries sit.`,
        `**${topicLabel(config, "law")}:** the rules that govern pharmacy practice and controlled substances.`,
        `**${topicLabel(config, "drugs")}:** drug names, classes and how therapies are used.`,
        `**${topicLabel(config, "dispensing")}:** receiving prescriptions, calculations, filling, labelling and handing over medicines. This is the largest topic in the check.`,
        `**${topicLabel(config, "safety")}:** error prevention, look-alike names and quality checks.`,
      ],
    },
    {
      heading: "A 4-week plan",
      paragraphs: [
        `**Week 1:** Free ${FREE_DIAGNOSTIC_QUESTIONS}-question start, then role and general duties plus pharmacy law.`,
        "**Week 2:** Drugs and drug therapy. Build your own list of brand and generic names and drug classes, and test yourself on it each day.",
        "**Week 3:** The dispensing process: work through calculations and prescription steps, then medication safety and quality.",
        `**Week 4:** Sit the full ${config.questionCount}-question / ${config.durationMinutes}-minute check on fresh draws, review every miss by topic, then repeat the weakest topic. Access: ${mockAccessLine(config)}. Comparing credentials? See the [PTCB pharmacy technician practice test](/mock-exams/ptcb-pharmacy-technician-mock).`,
      ],
    },
  ],
  faqs: [
    {
      question: "How many questions are on the ExCPT exam?",
      answer: "The ExCPT has 100 questions, delivered at a PSI testing centre or by live remote proctoring. Unscored pretest questions are included and not identified.",
    },
    {
      question: "What is the passing score for the ExCPT?",
      answer: "NHA reports scaled scores from 200 to 500, and a score of 390 or higher passes.",
    },
    {
      question: "What do I need to be eligible for the ExCPT?",
      answer: "A high school diploma or equivalent, plus either recent pharmacy technician training (within the past five years) or at least 1,200 hours of supervised pharmacy-related work in a one-year period within the last three years.",
    },
    {
      question: "How many times can I retake the ExCPT?",
      answer: "Wait 30 days after a failed attempt. You get three attempts at least 30 days apart, then wait one year for each further attempt. Each retake needs full payment.",
    },
    {
      question: "How long is the CPhT certification valid?",
      answer: "Two years. Each cycle needs at least 20 CE hours, including at least 1 hour of pharmacy law and 1 hour of patient safety.",
    },
    {
      question: "How long is the UniPrep2Go ExCPT practice test?",
      answer: `The free start is ${FREE_DIAGNOSTIC_QUESTIONS} questions. The full check is ${config.questionCount} questions in ${config.durationMinutes} minutes, drawn from our own question bank, so it is shorter than the real 100-question exam and is not written by NHA. UniPrep2Go is not affiliated with NHA. Unlimited retakes are on UniPrep Mock Pass ($${MOCK_PASS_PRICE_USD}, unlimited mocks).`,
    },
  ],
  sources: [
    { label: "NHA — Certified Pharmacy Technician (CPhT)", url: "https://www.nhanow.com/certification/nha-certifications/certified-pharmacy-technician-(cpht)", checked: CHECKED },
    { label: "NHA — Candidate Handbook (PDF)", url: "https://www.nhanow.com/docs/default-source/test-plans/candidate_handbook.pdf", checked: CHECKED },
  ],
};
