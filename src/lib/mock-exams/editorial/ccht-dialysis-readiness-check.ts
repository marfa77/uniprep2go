import type { MockEditorialBundle } from "./types";
import {
  FREE_DIAGNOSTIC_QUESTIONS,
  MOCK_PASS_PRICE_USD,
  mockAccessLine,
  requireMockConfig,
  topicLabel,
} from "./config-copy";

const CHECKED = "29 Nov 2026";
const SLUG = "ccht-dialysis-readiness-check";
const config = requireMockConfig(SLUG);

export const cchtDialysisEditorial: MockEditorialBundle = {
  slug: SLUG,
  howToPrepare: `Take the free ${FREE_DIAGNOSTIC_QUESTIONS}-question start first. Then study the machine and water-treatment topics until you can explain why each alarm and check exists. Practise tying every complication to its cause and the action you would take. The real exam is long, so build up to a full timed sitting.`,
  sections: [
    {
      heading: "What is the CCHT exam?",
      paragraphs: [
        "CCHT stands for Certified Clinical Hemodialysis Technician. The exam is run by the **Nephrology Nursing Certification Commission (NNCC)**. It is computer based and available year-round.",
        "The exam has **150 questions** and gives you **three hours**. That is **72 seconds per question** on average. The exam fee is **$225**.",
      ],
    },
    {
      heading: "Who can sit the exam?",
      paragraphs: [
        "NNCC asks for two things. You need a **high school diploma or GED**. You also need to have completed a **hemodialysis technician training programme** that includes classroom instruction and supervised clinical experience.",
        "Check the NNCC certification page before you apply, as the commission can update its rules.",
      ],
    },
    {
      heading: "How is the CCHT scored?",
      paragraphs: [
        "You need a **standard score of 95** to pass. NNCC says this means answering **74% of questions correctly**. Use 74% as a working target when you review your practice results.",
      ],
    },
    {
      heading: "Recertification",
      paragraphs: [
        "You recertify **every three years**. NNCC asks for **3,000 hours** of dialysis technician work and **30 hours** of nephrology continuing education. Start logging your hours as soon as you are certified.",
      ],
    },
    {
      heading: "How should I pace a three-hour exam?",
      paragraphs: [
        "With 150 questions in 180 minutes, you have about 72 seconds for each one. Practise at that speed. Read the whole question, decide what it is really asking, and then look at the options.",
        "If a question stops you, make your best choice, move on and come back if time allows. A long exam rewards steady work more than a perfect answer to one item.",
      ],
      bullets: [
        "**Machines and alarms:** learn the reason behind each check, not only the order of steps.",
        "**Complications:** link each one to its cause, the signs you would see and your response.",
        "**Water and infection control:** know what you monitor, why it matters and what you do when a reading is wrong.",
        "**Records and safety:** know what to document and when to report a concern.",
      ],
    },
    {
      heading: "What this check covers",
      paragraphs: ["Our check groups questions into four topics:"],
      bullets: [
        `**${topicLabel(config, "dialysis-principles")}:** diffusion and ultrafiltration, machine checks and pressure alarms.`,
        `**${topicLabel(config, "patient-care")}:** looking after the patient before, during and after treatment, and complications such as hypotension or cramping.`,
        `**${topicLabel(config, "water-infection")}:** monitoring water treatment and infection control practice.`,
        `**${topicLabel(config, "safety-docs")}:** safety, accurate records and working within your role.`,
      ],
    },
    {
      heading: "A 4-week plan",
      paragraphs: [
        `**Week 1:** Free ${FREE_DIAGNOSTIC_QUESTIONS}-question start. Then learn how diffusion and ultrafiltration work and why each machine check is done.`,
        "**Week 2:** Pressure alarms and what each one means. Practise your response to each alarm step by step.",
        "**Week 3:** Complications such as hypotension and cramping, then water treatment monitoring and infection control.",
        `**Week 4:** Sit the full ${config.questionCount}-question / ${config.durationMinutes}-minute check on fresh draws. Review every miss by topic. Access: ${mockAccessLine(config)}.`,
      ],
    },
  ],
  faqs: [
    {
      question: "How many questions are on the CCHT exam?",
      answer: "150 questions in three hours, delivered by computer.",
    },
    {
      question: "What score do I need to pass the CCHT exam?",
      answer: "A standard score of 95. NNCC says this means answering 74% of questions correctly.",
    },
    {
      question: "How much does the CCHT exam cost?",
      answer: "The exam fee is $225.",
    },
    {
      question: "Who is eligible for the CCHT exam?",
      answer: "You need a high school diploma or GED, and a completed hemodialysis technician training programme with classroom instruction and supervised clinical experience.",
    },
    {
      question: "How often do I recertify as a CCHT?",
      answer: "Every three years, with 3,000 hours of dialysis technician work and 30 hours of nephrology continuing education.",
    },
    {
      question: "How long is the UniPrep2Go CCHT practice test?",
      answer: `The free start is ${FREE_DIAGNOSTIC_QUESTIONS} questions. The full check is ${config.questionCount} questions in ${config.durationMinutes} minutes. It is shorter than the real test, so build up to a full-length sitting too. Unlimited retakes are on UniPrep Mock Pass ($${MOCK_PASS_PRICE_USD}, unlimited mocks).`,
    },
  ],
  sources: [
    { label: "NNCC — CCHT certification", url: "https://www.nncc-exam.org/certification/ccht", checked: CHECKED },
    { label: "NNCC — Recertification", url: "https://www.nncc-exam.org/recertification", checked: CHECKED },
  ],
};
