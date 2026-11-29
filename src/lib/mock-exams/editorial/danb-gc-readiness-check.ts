import type { MockEditorialBundle } from "./types";
import {
  FREE_DIAGNOSTIC_QUESTIONS,
  MOCK_PASS_PRICE_USD,
  mockAccessLine,
  requireMockConfig,
  topicLabel,
} from "./config-copy";

const CHECKED = "29 Nov 2026";
const SLUG = "danb-gc-readiness-check";
const config = requireMockConfig(SLUG);

export const danbGcEditorial: MockEditorialBundle = {
  slug: SLUG,
  howToPrepare: `Chairside dentistry is half of the DANB outline, so start there. Take the free ${FREE_DIAGNOSTIC_QUESTIONS}-question start, then read the official GC outline and plan your study around its four domains. UniPrep2Go is not affiliated with DANB.`,
  sections: [
    {
      heading: "What is the DANB GC exam?",
      paragraphs: [
        "GC is General Chairside Assisting. DANB gives it as **95 questions in 75 minutes**, at a test centre or as an online proctored exam. You get a **60-day test window** after approval.",
        "GC is one component of the **CDA** certification. CDA is made up of Radiation Health and Safety (RHS), Infection Control (ICE) and GC. You can take the exams separately or together: RHS/ICE, RHS/GC, ICE/GC or the full CDA. Our [DANB ICE practice test](/mock-exams/danb-ice-readiness-check) covers the infection control part.",
      ],
    },
    {
      heading: "How is it scored?",
      paragraphs: [
        "DANB uses computer adaptive testing, scored on question difficulty. Every candidate gets the same percentage of questions from each domain. You need a **minimum scaled score of 400** on a scale of 100 to 900.",
        "A scaled score is neither the number of questions you got right nor a percentage correct. Some small pretest questions may appear, and they are not counted.",
      ],
    },
    {
      heading: "What are the four outline domains?",
      paragraphs: ["The official outline weights the domains like this:"],
      bullets: [
        "**Chairside Dentistry:** 50%.",
        "**Evaluation:** 17%.",
        "**Patient Management and Administration:** 17%.",
        "**Dental Materials:** 16%.",
      ],
    },
    {
      heading: "Who can sit the exam?",
      paragraphs: [
        "CDA/GC has three eligibility pathways. Each also needs current hands-on CPR, BLS or ACLS.",
      ],
      bullets: [
        "**Pathway I:** graduation from a CODA-accredited dental assisting or dental hygiene programme.",
        "**Pathway II:** high school graduation or equivalent, plus at least 3,500 hours of approved work experience.",
        "**Pathway III:** former DANB CDA status, or a qualifying dental degree or programme.",
      ],
    },
    {
      heading: "What this check covers",
      paragraphs: ["Our check uses four study topics. They are not the four DANB domains."],
      bullets: [
        `**${topicLabel(config, "chairside")}:** the work at the chair, from set-up to instrument transfer.`,
        `**${topicLabel(config, "materials")}:** materials used chairside and in the dental lab.`,
        `**${topicLabel(config, "patient-care")}:** looking after patients and prevention.`,
        `**${topicLabel(config, "office")}:** running the office and professional conduct.`,
      ],
    },
    {
      heading: "Retakes, renewal and cost",
      paragraphs: [
        "There is no limit on retakes of a failed exam. You must reapply and pay the full exam fee each time. State laws may require extra education after failed attempts. Check the current fee on DANB's site.",
        "Renewal applies to the CDA certification, not to the component exam. Holding one DANB certification, you renew every year with **12 continuing dental education credits** and a **$75** annual fee. For CDA, 2 of those credits must be in infection control and 1 in bloodborne pathogens. They are part of the 12, not extra. You must also keep a CPR certificate current.",
      ],
    },
    {
      heading: "A 3-week plan",
      paragraphs: [
        `**Week 1:** Free ${FREE_DIAGNOSTIC_QUESTIONS}-question start. Read the official outline and list the topics you cannot explain.`,
        "**Week 2:** Spend most of your time on chairside dentistry, then materials, patient management and evaluation.",
        `**Week 3:** Sit the full ${config.questionCount}-question, ${config.durationMinutes}-minute check on fresh draws and review each miss. Access: ${mockAccessLine(config)}.`,
      ],
    },
  ],
  faqs: [
    {
      question: "How many questions are on the DANB GC exam?",
      answer: "DANB's GC exam has 95 questions and a 75-minute time limit.",
    },
    {
      question: "What score do I need to pass GC?",
      answer: "A scaled score of at least 400 on a scale of 100 to 900. A scaled score is not the number or percentage of questions answered correctly.",
    },
    {
      question: "Can I retake GC if I fail?",
      answer: "Yes. There is no limit on retakes. You must reapply and pay the full exam fee, and state laws may require extra education after failed attempts.",
    },
    {
      question: "Is GC part of the CDA?",
      answer: "Yes. CDA is made up of RHS, ICE and GC. You can take them separately or together.",
    },
    {
      question: "How do I renew my CDA?",
      answer: "Every year, with 12 continuing dental education credits (including 2 in infection control and 1 in bloodborne pathogens), a current CPR certificate and a $75 annual fee.",
    },
    {
      question: "How long is the UniPrep2Go GC practice test?",
      answer: `The free start is ${FREE_DIAGNOSTIC_QUESTIONS} questions. The full check is ${config.questionCount} questions in ${config.durationMinutes} minutes. Our check differs from the real DANB exam, which has 95 questions and adaptive scoring, and we are not affiliated with DANB. Unlimited retakes are on UniPrep Mock Pass ($${MOCK_PASS_PRICE_USD}, unlimited mocks).`,
    },
  ],
  sources: [
    { label: "DANB — GC exam", url: "https://www.danb.org/exams/exam/gc-exam", checked: CHECKED },
    { label: "DANB — Exams", url: "https://www.danb.org/exams", checked: CHECKED },
    { label: "DANB — GC exam outline (PDF)", url: "https://danbsfprodassets.azureedge.net/assets/docs/default-source/exam-outlines/gc-exam-outline.pdf", checked: CHECKED },
    { label: "DANB — Candidate handbook (PDF)", url: "https://danbsfprodassets.azureedge.net/assets/docs/default-source/candidate-handbooks/candidate-handbook.pdf", checked: CHECKED },
    { label: "DANB — Renew certification", url: "https://www.danb.org/certification/renew", checked: CHECKED },
    { label: "DANB — Recertification requirements (PDF)", url: "https://danbsfprodassets.azureedge.net/assets/docs/default-source/recertification-and-renewal/recertification-requirements.pdf", checked: CHECKED },
  ],
};
