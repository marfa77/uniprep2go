import type { MockEditorialBundle } from "./types";
import {
  FREE_DIAGNOSTIC_QUESTIONS,
  MOCK_PASS_PRICE_USD,
  mockAccessLine,
  requireMockConfig,
  topicLabel,
} from "./config-copy";

const CHECKED = "29 Nov 2026";
const SLUG = "nremt-emt-readiness-check";
const config = requireMockConfig(SLUG);

export const nremtEmtEditorial: MockEditorialBundle = {
  slug: SLUG,
  howToPrepare: `Updated NREMT EMT exams launched on 7 April 2025, so start from the current domains. Take the free ${FREE_DIAGNOSTIC_QUESTIONS}-question start, then give most of your study time to primary assessment, which carries the largest weight, before treatment and transport.`,
  sections: [
    {
      heading: "What does the EMT exam look like?",
      paragraphs: ["The National Registry of Emergency Medical Technicians (NREMT) describes the Emergency Medical Technician (EMT) exam like this:"],
      bullets: [
        "**Length:** **70–120 items** plus **10 pilot** (unscored) items, in **2 hours**.",
        "**Format:** computer adaptive. Pearson is the exclusive test provider.",
        "**Where:** a Pearson VUE test centre, or remotely through OnVUE.",
        "**Fee:** **$104** per attempt.",
        "**Version:** the updated EMR and EMT exams launched on **7 April 2025**.",
      ],
    },
    {
      heading: "What are the current EMT domains?",
      paragraphs: ["The 2025 EMT exam weights five domains. Pediatric items are integrated throughout. Primary Assessment and Patient Treatment and Transport together make up between 59% and 67% of the exam, so they deserve the bulk of your practice time. Secondary Assessment is the smallest domain at 5–9%."],
      bullets: [
        "Scene Size-Up and Safety: **15–19%**",
        "Primary Assessment: **39–43%**",
        "Secondary Assessment: **5–9%**",
        "Patient Treatment and Transport: **20–24%**",
        "Operations: **10–14%**",
      ],
    },
    {
      heading: "Eligibility, scheduling and skills",
      paragraphs: [
        "You need a state-approved EMT course completed within the past 2 years. Your Authorization to Test is valid for **90 days**. After that you must reapply and pay again, with no extensions, and there are no refunds for no-shows. Passed portions of the exam and skills verification stay valid for **24 months**, if the other requirements are met.",
        "The BLS psychomotor exam process is set and approved by each state. NREMT calls it a State EMS Office approved BLS skills competency requirement, so check your state's rules.",
      ],
    },
    {
      heading: "Recertification",
      paragraphs: [
        "Your first certification expires on 31 March, 2 years out if your course finished January to June, or 3 years out if it finished July to December. After that you renew every 2 years. The EMT National Continued Competency Program is **40 credits**: 20 national, 10 local or state, and 10 individual. The alternative is one attempt at recertifying by exam within the window. Aiming higher? See the [NREMT AEMT practice test](/mock-exams/nremt-aemt-readiness-check) or the [NREMT Paramedic practice test](/mock-exams/nremt-paramedic-readiness-check).",
      ],
    },
    {
      heading: "What this check covers",
      paragraphs: [
        "Our check uses older topic labels than the 2025 domains above. They are our own groupings, not NREMT's current domains, so use them to organise practice rather than as a map of the real exam:",
      ],
      bullets: [
        `**${topicLabel(config, "airway-respiration")}:** airway management, oxygen and ventilation.`,
        `**${topicLabel(config, "cardiology-resuscitation")}:** cardiac emergencies and resuscitation.`,
        `**${topicLabel(config, "trauma")}:** trauma assessment and care.`,
        `**${topicLabel(config, "medical-ops")}:** medical emergencies and EMS operations.`,
      ],
    },
    {
      heading: "A 4-week plan",
      paragraphs: [
        `**Week 1:** Free ${FREE_DIAGNOSTIC_QUESTIONS}-question start, then scene size-up and primary assessment.`,
        "**Week 2:** Airway, respiration and ventilation, then cardiology and resuscitation.",
        "**Week 3:** Trauma, medical emergencies, secondary assessment, then patient treatment and transport.",
        `**Week 4:** Operations, then sit the full ${config.questionCount}-question / ${config.durationMinutes}-minute check and review every miss against the 2025 domains. Access: ${mockAccessLine(config)}.`,
      ],
    },
  ],
  faqs: [
    {
      question: "How many questions are on the NREMT EMT exam?",
      answer: `70–120 items plus 10 pilot (unscored) items, in 2 hours (NREMT, checked ${CHECKED}).`,
    },
    {
      question: "How much does the EMT exam cost?",
      answer: "$104 per attempt.",
    },
    {
      question: "Can I take the EMT exam at home?",
      answer: "Yes, remotely through OnVUE, or at a Pearson VUE test centre. The exam is computer adaptive.",
    },
    {
      question: "How long is my Authorization to Test valid?",
      answer: "90 days. After that you must reapply and pay again; there are no extensions and no refunds for no-shows.",
    },
    {
      question: "How often do I renew my EMT certification?",
      answer: "Every 2 years, with 40 National Continued Competency Program credits or one attempt at recertifying by exam within the window.",
    },
    {
      question: "How long is the UniPrep2Go EMT practice test?",
      answer: `The free start is ${FREE_DIAGNOSTIC_QUESTIONS} questions. The full check is ${config.questionCount} questions in ${config.durationMinutes} minutes. It is not adaptive like the real exam, and it is independent practice, not NREMT material. Unlimited retakes are on UniPrep Mock Pass ($${MOCK_PASS_PRICE_USD}, unlimited mocks).`,
    },
  ],
  sources: [
    { label: "NREMT — EMT full education program", url: "https://www.nremt.org/Document/EMT-Full-Education-Program", checked: CHECKED },
    { label: "NREMT — EMT recertification", url: "https://www.nremt.org/EMT/Recertification", checked: CHECKED },
    { label: "NREMT — EMR and EMT certification examinations", url: "https://www.nremt.org/Pages/Examinations/EMR-and-EMT-Certification-Examinations", checked: CHECKED },
    { label: "NREMT — National Continued Competency Program", url: "https://www.nremt.org/Document/nccp", checked: CHECKED },
    { label: "NREMT — Cognitive exam schedule", url: "https://www.nremt.org/Document/cognitive-schedule", checked: CHECKED },
    { label: "NREMT — Certification examinations handbook overview", url: "https://www.nremt.org/Handbooks/Certification-Examinations/Overview", checked: CHECKED },
  ],
};
