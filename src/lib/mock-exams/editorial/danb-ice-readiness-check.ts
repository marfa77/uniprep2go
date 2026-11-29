import type { MockEditorialBundle } from "./types";
import {
  FREE_DIAGNOSTIC_QUESTIONS,
  MOCK_PASS_PRICE_USD,
  mockAccessLine,
  requireMockConfig,
  topicLabel,
} from "./config-copy";

const CHECKED = "29 Nov 2026";
const SLUG = "danb-ice-readiness-check";
const config = requireMockConfig(SLUG);

export const danbIceEditorial: MockEditorialBundle = {
  slug: SLUG,
  howToPrepare: `Cross-contamination and instrument processing carry the most weight on the ICE outline, so give them the most time. Take the free ${FREE_DIAGNOSTIC_QUESTIONS}-question start, then read the official ICE outline. UniPrep2Go is not affiliated with DANB.`,
  sections: [
    {
      heading: "What is the DANB ICE exam?",
      paragraphs: [
        "ICE is the Infection Control Exam. DANB gives it as **75 questions in 60 minutes**, at a test centre or as an online proctored exam. You get a **60-day test window**, and a Spanish version exists.",
        "ICE is a component of the NELDA, CDA and COA certifications, and many states recognise it. For the other chairside component of CDA, see our [DANB GC practice test](/mock-exams/danb-gc-readiness-check).",
      ],
    },
    {
      heading: "How is it scored?",
      paragraphs: [
        "DANB uses computer adaptive testing. You need a **scaled score of 400** on a scale of 100 to 900. A scaled score is not the number of questions you answered correctly or a percentage.",
      ],
    },
    {
      heading: "What are the four outline domains?",
      paragraphs: ["The official outline weights the domains like this:"],
      bullets: [
        "**Prevention of Cross-contamination:** 34%.",
        "**Process Instruments and Devices:** 26%.",
        "**Prevention of Disease Transmission:** 20%.",
        "**Occupational Safety and Administration Protocols:** 20%.",
      ],
    },
    {
      heading: "How should I use the outline?",
      paragraphs: [
        "The official outline is the best map of what DANB expects. Read it first, then turn each domain into a short list of things you can explain without notes. Cross-contamination is the largest domain, so spend your first days there.",
        "Our check does not copy the outline weights. Use it to find weak spots, then return to the outline and fix them one domain at a time.",
      ],
    },
    {
      heading: "What this check covers",
      paragraphs: ["Our check uses four study topics. They are not the four DANB domains."],
      bullets: [
        `**${topicLabel(config, "standard-precautions")}:** standard precautions and protective equipment.`,
        `**${topicLabel(config, "instrument-processing")}:** cleaning, packaging and sterilising instruments.`,
        `**${topicLabel(config, "environmental")}:** keeping surfaces and the treatment area safe.`,
        `**${topicLabel(config, "occupational")}:** protecting staff, and the rules that apply to the practice.`,
      ],
    },
    {
      heading: "Retakes, renewal and cost",
      paragraphs: [
        "Retakes are unlimited. Each one needs a new application and the full exam fee. Check the current fee on DANB's site.",
        "Renewal applies to the CDA certification, not to the component exam. Holding one DANB certification, you renew every year with **12 continuing dental education credits** and a **$75** annual fee. For CDA, 2 of those credits must be in infection control and 1 in bloodborne pathogens. They are part of the 12, not extra.",
      ],
    },
    {
      heading: "A 2-week plan",
      paragraphs: [
        `**Days 1–3:** Free ${FREE_DIAGNOSTIC_QUESTIONS}-question start. Read the official outline and note what you cannot yet explain.`,
        "**Days 4–10:** Study one topic a day. Spend extra time on instrument processing and on preventing cross-contamination. At the end of each day, close your notes and write down five points you remember, then check them.",
        `**Days 11–14:** Sit the full ${config.questionCount}-question, ${config.durationMinutes}-minute check on fresh draws and review each miss. Access: ${mockAccessLine(config)}.`,
      ],
    },
  ],
  faqs: [
    {
      question: "How many questions are on the DANB ICE exam?",
      answer: "DANB's ICE exam has 75 questions and a 60-minute time limit.",
    },
    {
      question: "What score do I need to pass ICE?",
      answer: "A scaled score of at least 400 on a scale of 100 to 900. A scaled score is not the number or percentage of questions answered correctly.",
    },
    {
      question: "Can I retake ICE?",
      answer: "Yes, as often as you need. Each attempt needs a new application and the full exam fee.",
    },
    {
      question: "Which certifications include ICE?",
      answer: "ICE is a component of the NELDA, CDA and COA certifications, and is recognised in many states.",
    },
    {
      question: "What infection control credits does CDA renewal need?",
      answer: "Of the 12 yearly continuing dental education credits, 2 must be in infection control and 1 in bloodborne pathogens.",
    },
    {
      question: "How long is the UniPrep2Go ICE practice test?",
      answer: `The free start is ${FREE_DIAGNOSTIC_QUESTIONS} questions. The full check is ${config.questionCount} questions in ${config.durationMinutes} minutes. Our check differs from the real DANB exam, which has 75 questions and adaptive scoring, and we are not affiliated with DANB. Unlimited retakes are on UniPrep Mock Pass ($${MOCK_PASS_PRICE_USD}, unlimited mocks).`,
    },
  ],
  sources: [
    { label: "DANB — ICE exam", url: "https://www.danb.org/exams/exam/ice-exam", checked: CHECKED },
    { label: "DANB — ICE exam outline (PDF)", url: "https://danbsfprodassets.azureedge.net/assets/docs/default-source/exam-outlines/ice-exam-outline.pdf", checked: CHECKED },
    { label: "DANB — Candidate handbook (PDF)", url: "https://danbsfprodassets.azureedge.net/assets/docs/default-source/candidate-handbooks/candidate-handbook.pdf", checked: CHECKED },
    { label: "DANB — Renew certification", url: "https://www.danb.org/certification/renew", checked: CHECKED },
    { label: "DANB — Recertification requirements (PDF)", url: "https://danbsfprodassets.azureedge.net/assets/docs/default-source/recertification-and-renewal/recertification-requirements.pdf", checked: CHECKED },
  ],
};
