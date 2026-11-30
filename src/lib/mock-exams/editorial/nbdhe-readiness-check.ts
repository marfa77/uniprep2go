import type { MockEditorialBundle } from "./types";
import {
  FREE_DIAGNOSTIC_QUESTIONS,
  MOCK_PASS_PRICE_USD,
  mockAccessLine,
  requireMockConfig,
  topicLabel,
} from "./config-copy";

const CHECKED = "30 Nov 2026";
const SLUG = "nbdhe-readiness-check";
const config = requireMockConfig(SLUG);

export const nbdheEditorial: MockEditorialBundle = {
  slug: SLUG,
  howToPrepare: `The clinical services area is the largest block of the discipline-based items, so weight your study the same way. Take the free ${FREE_DIAGNOSTIC_QUESTIONS}-question start, then spend most of your time on assessment, planning and implementation before returning to the science foundations and community health.`,
  sections: [
    {
      heading: "What is the NBDHE?",
      paragraphs: [
        "The National Board Dental Hygiene Examination helps dental boards evaluate the qualifications of dental hygienists seeking licensure. It assesses your understanding of basic biomedical and dental hygiene sciences and your ability to apply that information to solve problems. It is governed by the **JCNDE** with the Department of Testing Services, and you take it at **Pearson VUE** test centres.",
        "It is intended to fulfil or partially fulfil the written exam requirement for licensure in all states, so check each state board. All jurisdictions accept graduation from a **CODA-accredited** dental hygiene programme; the candidate guide lists other routes. UniPrep2Go is not affiliated with JCNDE or the ADA.",
      ],
    },
    {
      heading: "How is the exam structured?",
      paragraphs: [
        "The exam has **350 multiple-choice items** in two components. Some questions are experimental and unscored, and they look the same as scored ones, so treat every item as real.",
      ],
      bullets: [
        "**Discipline-based component, 200 items:** under the test specifications implemented in November 2026, this is **56** Scientific Basis for Dental Hygiene Practice, **124** Provision of Clinical Dental Hygiene Services and **20** Research Principles and Community Health (which uses testlets).",
        "**Case-based component, 150 items:** 12 to 15 patient cases, adult and child, such as geriatric, periodontal, paediatric, special needs and medically compromised patients. Each comes with histories, dental charts, radiographs and clinical photographs.",
      ],
    },
    {
      heading: "Which specification applies to you?",
      paragraphs: [
        "Candidates should use the specifications for their own administration date. Before the update, the discipline-based split was 61, 115 and 24 items.",
      ],
    },
    {
      heading: "Timing and scoring",
      paragraphs: [
        "Session One is the 200 discipline-based questions in **3 hours 30 minutes**, with an optional 15-minute break inside the session. After an optional 30-minute break, Session Two covers the patient cases in **4 hours**. Answering time is 7 hours 30 minutes in total, and the total administration time is 9 hours including the tutorial, breaks and survey.",
        "Results are reported pass or fail. Scale scores run from 49 to 99, and **75** is the minimum passing score.",
      ],
    },
    {
      heading: "Fees and retakes",
      paragraphs: [
        "The examination fee is **$600** and is non-refundable. Rescheduling with Pearson VUE costs $25, and you should contact them at least 24 hours before. Schedule your appointment 60 to 90 days before your desired test date.",
        "After an unsuccessful attempt, wait at least **60 days**, with at most **4 attempts in any 12 months**. Under the Five Years/Five Attempts rule you must pass within 5 years of your first attempt or within 5 attempts, whichever comes first; after that you may test once every 6 months. Once you pass, you cannot retake unless a state board requires it.",
      ],
    },
    {
      heading: "What this check covers",
      paragraphs: ["Our groupings are our own, not JCNDE categories. This check samples four topics:"],
      bullets: [
        `**${topicLabel(config, "sci-foundations")}:** the biomedical and dental hygiene sciences behind clinical decisions.`,
        `**${topicLabel(config, "assessment")}:** collecting and interpreting patient information to reach a diagnosis.`,
        `**${topicLabel(config, "planning-impl")}:** choosing and delivering clinical dental hygiene services.`,
        `**${topicLabel(config, "eval-ethics")}:** evaluating outcomes, ethical practice, research principles and community health.`,
      ],
    },
    {
      heading: "A 4-week plan",
      paragraphs: [
        `**Week 1:** Free ${FREE_DIAGNOSTIC_QUESTIONS}-question start, then the science foundations, since they underpin every clinical question.`,
        "**Week 2:** Assessment and diagnosis. Practise reading charts and radiographs from your coursework.",
        "**Week 3:** Planning and implementation, then evaluation, ethics, research principles and community health.",
        `**Week 4:** Sit the full ${config.questionCount}-question / ${config.durationMinutes}-minute check on fresh draws, then try longer case sets from your coursework. Access: ${mockAccessLine(config)}. Studying for another dental exam? See the [DANB GC practice test](/mock-exams/danb-gc-readiness-check).`,
      ],
    },
  ],
  faqs: [
    {
      question: "How many questions are on the NBDHE?",
      answer: "350 multiple-choice items: 200 discipline-based and 150 case-based. Some are experimental and unscored, and they look the same as scored ones.",
    },
    {
      question: "How long is the NBDHE?",
      answer: "Answering time is 7 hours 30 minutes: 3 hours 30 minutes for the discipline-based session and 4 hours for the patient cases. Total administration time is 9 hours, including the tutorial, breaks and survey.",
    },
    {
      question: "What is the passing score for the NBDHE?",
      answer: "Results are reported pass or fail. Scale scores run from 49 to 99, and 75 is the minimum passing score.",
    },
    {
      question: "How much does the NBDHE cost?",
      answer: "The examination fee is $600 and is non-refundable. Rescheduling with Pearson VUE costs $25, and you should contact them at least 24 hours beforehand.",
    },
    {
      question: "How many times can I retake the NBDHE?",
      answer: "Wait at least 60 days between unsuccessful attempts, with at most 4 attempts in any 12 months. You must also pass within 5 years of your first attempt or within 5 attempts, whichever comes first.",
    },
    {
      question: "How long is the UniPrep2Go NBDHE practice test?",
      answer: `The free start is ${FREE_DIAGNOSTIC_QUESTIONS} questions. The full check is ${config.questionCount} questions in ${config.durationMinutes} minutes, much shorter than the real 350-item exam, and it has no patient-case images. Unlimited retakes are on UniPrep Mock Pass ($${MOCK_PASS_PRICE_USD}, unlimited mocks).`,
    },
  ],
  sources: [
    { label: "JCNDE — National Board Dental Hygiene Examination", url: "https://jcnde.ada.org/nbdhe", checked: CHECKED },
    {
      label: "JCNDE — NBDHE 2026 Candidate Guide (PDF)",
      url: "https://jcnde.ada.org/-/media/project/ada-organization/ada/jcnde/files/nbdhe_candidate_guide.pdf",
      checked: CHECKED,
    },
  ],
};
