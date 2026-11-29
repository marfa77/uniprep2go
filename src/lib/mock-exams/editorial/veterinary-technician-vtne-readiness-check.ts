import type { MockEditorialBundle } from "./types";
import {
  FREE_DIAGNOSTIC_QUESTIONS,
  MOCK_PASS_PRICE_USD,
  mockAccessLine,
  requireMockConfig,
  topicLabel,
} from "./config-copy";

const CHECKED = "29 Nov 2026";
const SLUG = "veterinary-technician-vtne-readiness-check";
const config = requireMockConfig(SLUG);

export const vtneEditorial: MockEditorialBundle = {
  slug: SLUG,
  howToPrepare: `The VTNE is 3 hours long with 150 scored questions, so practise long timed sittings as well as content. Take the free ${FREE_DIAGNOSTIC_QUESTIONS}-question start, then work through pharmacology, nursing care, diagnostics and surgery in turn, and practise in long sessions as the exam date gets closer.`,
  sections: [
    {
      heading: "What is the VTNE?",
      paragraphs: [
        "The Veterinary Technician National Examination (VTNE) is run by the American Association of Veterinary State Boards (AAVSB). It has **170 multiple-choice questions**: **150 scored** and **20 unscored** pilot questions. You have **3 hours**, and the exam is offered in English or French.",
        "It is delivered by **PSI**, at a PSI test centre or at home with live remote proctoring. Because the unscored pilot questions are mixed in, treat every question as if it counts.",
      ],
    },
    {
      heading: "Who can apply?",
      paragraphs: [
        "There are three eligibility pathways. The first is graduating from a programme accredited by the AVMA-CVTEA or the CVMA, which most jurisdictions require. The second is On-the-Job Training, and the third is an Alternate pathway. The last two are open only in some jurisdictions and may limit where you can practise.",
        "Graduates from 2025 on must be on a roster uploaded by their programme director. The AAVSB does not license veterinary technicians. Your state or province does, so check its rules first.",
      ],
    },
    {
      heading: "Fees and testing windows",
      paragraphs: [
        "The application fee is **$375** and is non-refundable. You apply for a specific testing window.",
        "You can reschedule once, to the next window, for **$90**, up to 48 hours before the exam. If you do not test in your window, you forfeit the fee.",
      ],
    },
    {
      heading: "Results and retakes",
      paragraphs: [
        "Scores appear in the MyAAVSB portal within **3 days**. They are also sent to your jurisdiction. This page does not state a passing score, so check the AAVSB score pages listed below for the current rule.",
        "You can retake the VTNE once per **30 days**, up to **5 times**. More than that needs approval. Some jurisdictions set stricter limits, so check yours.",
      ],
    },
    {
      heading: "What this check covers",
      paragraphs: ["Our four topics are our own groupings. They are not the AAVSB's official domain list; check the AAVSB's study pages for that:"],
      bullets: [
        `**${topicLabel(config, "pharm")}:** drug classes, dosing and safe handling.`,
        `**${topicLabel(config, "nursing")}:** patient care, monitoring and common procedures.`,
        `**${topicLabel(config, "diagnostics")}:** laboratory work and imaging.`,
        `**${topicLabel(config, "surgery-dentistry")}:** anaesthesia, surgical assisting and dental care.`,
      ],
    },
    {
      heading: "A 4-week plan",
      paragraphs: [
        `**Week 1:** Free ${FREE_DIAGNOSTIC_QUESTIONS}-question start, then pharmacy and pharmacology. Make flash notes of drug classes and dose calculations.`,
        "**Week 2:** Nursing care. Walk through each patient scenario and say what you would monitor and why. Keep a list of the points you miss and revisit it at the end of the week.",
        "**Week 3:** Diagnostics, then surgery and dentistry. Review lab values, imaging terms, anaesthesia monitoring and dental care steps, and write a short summary of each.",
        `**Week 4:** Sit the full ${config.questionCount}-question / ${config.durationMinutes}-minute check on fresh draws, and then review every miss. Access: ${mockAccessLine(config)}. Not yet a technician? See the [veterinary assistant practice test](/mock-exams/veterinary-assistant-readiness-check).`,
      ],
    },
  ],
  faqs: [
    {
      question: "How many questions are on the VTNE?",
      answer: `170 multiple-choice questions: 150 scored and 20 unscored pilot questions (checked ${CHECKED}).`,
    },
    {
      question: "How long is the VTNE?",
      answer: "3 hours. It is offered in English or French, at a PSI test centre or at home with live remote proctoring.",
    },
    {
      question: "How much does the VTNE cost?",
      answer: "The application fee is $375 and is non-refundable. Rescheduling once to the next window costs $90, up to 48 hours before the exam.",
    },
    {
      question: "How many times can I retake the VTNE?",
      answer: "Once per 30 days, up to 5 times. Beyond that you need approval, and some jurisdictions set stricter limits.",
    },
    {
      question: "Who licenses veterinary technicians?",
      answer: "Your state or province does. The AAVSB runs the exam but does not license technicians.",
    },
    {
      question: "How long is the UniPrep2Go VTNE practice test?",
      answer: `The free start is ${FREE_DIAGNOSTIC_QUESTIONS} questions. The full check is ${config.questionCount} questions in ${config.durationMinutes} minutes, shorter than the real 170-question, 3-hour exam. It is practice, not the AAVSB's exam. Unlimited retakes are on UniPrep Mock Pass ($${MOCK_PASS_PRICE_USD}, unlimited mocks).`,
    },
  ],
  sources: [
    { label: "AAVSB — Veterinary Technician National Exam", url: "https://www.aavsb.org/students-exams/veterinary-technician-national-exam/", checked: CHECKED },
    { label: "AAVSB — Schedule and take the VTNE", url: "https://www.aavsb.org/students-exams/veterinary-technician-national-exam/schedule-and-take-the-vtne/", checked: CHECKED },
    { label: "AAVSB — Applying to take the VTNE", url: "https://www.aavsb.org/students-exams/veterinary-technician-national-exam/applying-to-take-the-vtne/", checked: CHECKED },
    { label: "AAVSB — Review your VTNE pathway", url: "https://www.aavsb.org/students-exams/veterinary-technician-national-exam/review-your-vtne-pathway/", checked: CHECKED },
    { label: "AAVSB — Getting your VTNE score", url: "https://www.aavsb.org/students-exams/veterinary-technician-national-exam/getting-your-vtne-score/", checked: CHECKED },
    { label: "AAVSB — Retake the VTNE", url: "https://www.aavsb.org/students-exams/veterinary-technician-national-exam/getting-your-vtne-score/retake-the-vtne/", checked: CHECKED },
  ],
};
