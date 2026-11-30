import type { MockEditorialBundle } from "./types";
import {
  FREE_DIAGNOSTIC_QUESTIONS,
  MOCK_PASS_PRICE_USD,
  mockAccessLine,
  requireMockConfig,
  topicLabel,
} from "./config-copy";

const CHECKED = "29 Nov 2026";
const SLUG = "nsca-cpt-readiness-check";
const config = requireMockConfig(SLUG);

export const nscaCptEditorial: MockEditorialBundle = {
  slug: SLUG,
  howToPrepare: `Program Execution and Program Planning together make up 65% of the NSCA-CPT exam, so most of your study time belongs there. Take the free ${FREE_DIAGNOSTIC_QUESTIONS}-question start first, then work through exercise technique and programme design before you tighten up client assessment, safety and legal issues.`,
  sections: [
    {
      heading: "How is the NSCA-CPT exam structured?",
      paragraphs: [
        "The National Strength and Conditioning Association describes the exam as **155 multiple-choice questions** in **3 hours**. Of these, **140 are scored** and **15 are non-scored pretest questions** that NSCA is trialling for future exams. The pretest questions are scattered throughout the exam and do not affect whether you pass, but you cannot tell which they are, so treat every question as if it counts.",
        "Between **25 and 35** of the questions are **video and/or image items**. They are already included in the 155 total and assess competencies across the domains, so expect to interpret movement or equipment, not just read text.",
      ],
    },
    {
      heading: "What do the four domains cover?",
      paragraphs: ["NSCA lists four domains, with the share of the exam and the number of questions for each:"],
      bullets: [
        "**Client Consultation & Assessment, 23% (32 questions):** the initial interview, medical history and health appraisal, fitness evaluation, and a basic nutrition review.",
        "**Program Planning, 29% (41 questions):** goal setting, programme design, training adaptations and special populations.",
        "**Program Execution, 36% (50 questions):** machine resistance, free weight, flexibility, calisthenic and bodyweight, sport-specific, cardiovascular machine, non-machine cardiovascular and alternative training activities.",
        "**Safety, Emergency Procedures and Legal Issues, 12% (17 questions):** safety procedures, emergency response, and professional, legal and ethical responsibility.",
      ],
    },
    {
      heading: "Scoring and where to find the detail",
      paragraphs: [
        "To pass any NSCA certification exam you need a **scaled score of 70 or higher**. A scaled score is not the same as getting 70% of the questions right, so do not read your practice percentages as a prediction of it.",
        "The detailed content outline sits in the **NSCA Certification Handbook** (a PDF linked from the exam description page). Read it before you build a study plan, and check NSCA's pages for eligibility rules and fees, which we have not listed here.",
      ],
    },
    {
      heading: "What this check covers",
      paragraphs: [
        "Our four topics are our own groupings of the material, not NSCA's four domains, and this check is a text-only diagnostic with no video items:",
      ],
      bullets: [
        `**${topicLabel(config, "assessment")}:** the interview, health appraisal and fitness evaluation questions.`,
        `**${topicLabel(config, "program-design")}:** goals, programme structure, adaptations and special populations.`,
        `**${topicLabel(config, "technique")}:** how to perform and coach resistance, flexibility, bodyweight and cardiovascular exercises.`,
        `**${topicLabel(config, "safety")}:** safety procedures, emergency response, legal and ethical duties, and the consultation that opens a client relationship.`,
      ],
    },
    {
      heading: "A 4-week plan",
      paragraphs: [
        `**Week 1:** Free ${FREE_DIAGNOSTIC_QUESTIONS}-question start, then read the NSCA domain list and mark which of the four topics cost you the most marks.`,
        "**Week 2:** Exercise technique across machine, free weight, bodyweight and cardiovascular work, since Program Execution carries the largest share.",
        "**Week 3:** Programme design, goal setting and special populations, then client assessment and the basic nutrition review.",
        `**Week 4:** Revisit safety, emergency response and legal issues, then sit the full ${config.questionCount}-question / ${config.durationMinutes}-minute check on fresh draws. Access: ${mockAccessLine(config)}. Comparing certifications? See the [NASM CPT practice test](/mock-exams/nasm-cpt-readiness-check), the [ACE CPT practice test](/mock-exams/ace-cpt-readiness-check) or the [CSCS practice test](/mock-exams/cscs-nsca-readiness-check). UniPrep2Go is not affiliated with NSCA.`,
      ],
    },
  ],
  faqs: [
    {
      question: "How many questions are on the NSCA-CPT exam?",
      answer: "155 multiple-choice questions: 140 scored and 15 non-scored pretest questions that do not affect pass or fail.",
    },
    {
      question: "How long is the NSCA-CPT exam?",
      answer: "3 hours for the 155 questions. Between 25 and 35 of them are video or image items already counted in the total.",
    },
    {
      question: "What score do you need to pass the NSCA-CPT exam?",
      answer: "A scaled score of 70 or higher, as for any NSCA certification exam.",
    },
    {
      question: "What are the NSCA-CPT exam domains?",
      answer: "Client Consultation & Assessment (23%), Program Planning (29%), Program Execution (36%), and Safety, Emergency Procedures and Legal Issues (12%).",
    },
    {
      question: "Do the pretest questions count towards my score?",
      answer: "No. The 15 non-scored questions are pretest items for future exams. They are scattered through the exam and are not identified, so answer each one carefully.",
    },
    {
      question: "How long is the UniPrep2Go NSCA-CPT practice test?",
      answer: `The free start is ${FREE_DIAGNOSTIC_QUESTIONS} questions. The full check is ${config.questionCount} questions in ${config.durationMinutes} minutes, shorter than the real exam and text only, with no video items. Unlimited retakes are on UniPrep Mock Pass ($${MOCK_PASS_PRICE_USD}, unlimited mocks).`,
    },
  ],
  sources: [
    { label: "NSCA — NSCA-CPT exam description", url: "https://www.nsca.com/certification/nsca-cpt/nsca-cpt-exam-description/", checked: CHECKED },
    { label: "NSCA — NSCA-CPT certification page", url: "https://www.nsca.com/certification/cpt/", checked: CHECKED },
  ],
};
