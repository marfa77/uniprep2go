import type { MockEditorialBundle } from "./types";
import { requireMockConfig } from "./config-copy";

const CHECKED = "02 Jan 2027";
const SLUG = "scfhs-snle-readiness-check";
const config = requireMockConfig(SLUG);

export const scfhsSnleEditorial: MockEditorialBundle = {
  slug: SLUG,
  metaDescriptionOverride:
    "Free SCFHS SNLE practice sample: 25 original questions, 30-minute timed mock. Official SNLE is 200 MCQ in two parts — independent prep, not SCFHS or Prometric items.",
  howToPrepare:
    "Download the SNLE applicant guide on scfhs.org.sa, use the official SCFHS practice product if you purchase it, then run this free 25-question sample. Exam Pass for the full bank is shown but checkout is not open yet.",
  sections: [
    {
      heading: "SCFHS Saudi Nursing Licensure Examination (SNLE)",
      paragraphs: [
        "The Saudi Commission for Health Specialties (SCFHS) uses the SNLE as part of classification for nurses who want to practise in the Kingdom. The exam is computer-based and delivered through Prometric centers.",
        "SCFHS publishes an applicant guide with the current structure. It describes **200 multiple-choice questions** in **two parts of 100**, with **120 minutes** allowed for each part. Reporting is pass/fail — confirm details in the guide before you schedule.",
      ],
      bullets: [
        "SCFHS also sells an official practice test from its own item bank — separate from third-party dump sites.",
        "Reproducing live exam content violates SCFHS and Prometric rules. UniPrep2Go items are written from the guide’s competency areas.",
      ],
    },
    {
      heading: "This page today",
      paragraphs: [
        `${config.questionCount} free questions · ${config.durationMinutes} minutes · topic report. Exam Pass mirrors our live mocks for demand testing; payment is disabled until the full bank ships.`,
      ],
    },
    {
      heading: "Preparation alongside SCFHS resources",
      paragraphs: [
        "Use the applicant guide competency outline, your nursing pharmacology reference, and facility policies for Saudi practice. Third-party dumps are unreliable and violate exam confidentiality rules.",
      ],
    },
  ],
  faqs: [
    {
      question: "How long is the official SNLE?",
      answer:
        "SCFHS lists 200 MCQ split into two 100-question sections with 120 minutes per section. See the SNLE applicant guide on scfhs.org.sa.",
    },
    {
      question: "How many questions are on this practice test?",
      answer: `${config.questionCount} sample questions for ${config.durationMinutes} minutes while the full bank is built.`,
    },
    {
      question: "Does this page sell an Anki deck or Exam Pass?",
      answer:
        "Checkout is not open. You get the free sample plus an Exam Pass button that records demand; no Stripe session runs today.",
    },
  ],
  sources: [
    {
      label: "SCFHS — SNLE applicant guide (PDF)",
      url: "https://scfhs.org.sa/sites/default/files/2025-09/SNLE%20Applicant%20Guide%20_0.pdf",
      checked: CHECKED,
    },
    {
      label: "SCFHS — Classification examinations",
      url: "https://scfhs.org.sa/en/classification-exams",
      checked: CHECKED,
    },
  ],
};