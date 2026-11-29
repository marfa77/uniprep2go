import type { MockEditorialBundle } from "./types";
import {
  FREE_DIAGNOSTIC_QUESTIONS,
  MOCK_PASS_PRICE_USD,
  mockAccessLine,
  requireMockConfig,
  topicLabel,
} from "./config-copy";

const CHECKED = "29 Nov 2026";
const SLUG = "nremt-emr-readiness-check";
const config = requireMockConfig(SLUG);

export const nremtEmrEditorial: MockEditorialBundle = {
  slug: SLUG,
  howToPrepare: `Updated NREMT EMR exams launched on 7 April 2025, so start from the current domains. Take the free ${FREE_DIAGNOSTIC_QUESTIONS}-question start, then spend most of your study time on primary assessment, the largest domain, before moving to treatment and transport.`,
  sections: [
    {
      heading: "What does the EMR exam look like?",
      paragraphs: ["The National Registry of Emergency Medical Technicians (NREMT) describes the Emergency Medical Responder (EMR) exam like this:"],
      bullets: [
        "**Length:** **90–110 items** plus **30 pilot** (unscored) items, in **1 hour 45 minutes**.",
        "**Format:** computer adaptive. Pearson is the exclusive test provider.",
        "**Where:** a Pearson VUE test centre, or remotely through OnVUE.",
        "**Fee:** **$88** per attempt.",
        "**Version:** the updated EMR and EMT exams launched on **7 April 2025**.",
      ],
    },
    {
      heading: "What are the current EMR domains?",
      paragraphs: ["The 2025 EMR exam weights five domains. Pediatric items are integrated throughout. Primary Assessment and Patient Treatment and Transport together make up between 57% and 65% of the exam, so they deserve the bulk of your practice time. Secondary Assessment is the smallest domain at 4–8%."],
      bullets: [
        "Scene Size-Up and Safety: **19–23%**",
        "Primary Assessment: **37–41%**",
        "Secondary Assessment: **4–8%**",
        "Patient Treatment and Transport: **20–24%**",
        "Operations: **10–14%**",
      ],
    },
    {
      heading: "Eligibility, scheduling and skills",
      paragraphs: [
        "You need to have completed a state-approved EMR course that meets the National EMS Education Standards, within the past 2 years. The course Program Director verifies it.",
        "Your Authorization to Test is valid for **90 days**. After that you must reapply and pay again, with no extensions, and there are no refunds for no-shows. Passed portions of the exam and skills verification stay valid for **24 months**, if the other requirements are met.",
        "The BLS psychomotor exam process is set and approved by each state. NREMT calls it a State EMS Office approved BLS skills competency requirement. Some states build the EMR skills exam into the EMR course, so ask your instructor how yours works.",
      ],
    },
    {
      heading: "Recertification",
      paragraphs: [
        "Your first certification expires on 30 September, 2 years out if your course finished January to June, or 3 years out if it finished July to December. The EMR National Continued Competency Program is **16 hours**: 8 national, 4 state or local, and 4 individual. Moving up later? See the [NREMT EMT practice test](/mock-exams/nremt-emt-readiness-check).",
      ],
    },
    {
      heading: "What this check covers",
      paragraphs: [
        "Our check uses older topic labels than the 2025 domains above. They are our own groupings, not NREMT's current domains, so treat them as a way to organise practice rather than a map of the real exam:",
      ],
      bullets: [
        `**${topicLabel(config, "airway")}:** airway management and oxygen delivery.`,
        `**${topicLabel(config, "trauma")}:** bleeding control and trauma care.`,
        `**${topicLabel(config, "medical")}:** medical emergencies and patient assessment.`,
        `**${topicLabel(config, "ops")}:** scene safety and operations.`,
      ],
    },
    {
      heading: "A 4-week plan",
      paragraphs: [
        `**Week 1:** Free ${FREE_DIAGNOSTIC_QUESTIONS}-question start, then scene size-up and primary assessment.`,
        "**Week 2:** Airway and oxygenation, then trauma and bleeding.",
        "**Week 3:** Medical emergencies, secondary assessment, then patient treatment and transport.",
        `**Week 4:** Operations, then sit the full ${config.questionCount}-question / ${config.durationMinutes}-minute check and review every miss against the 2025 domains. Access: ${mockAccessLine(config)}.`,
      ],
    },
  ],
  faqs: [
    {
      question: "How many questions are on the NREMT EMR exam?",
      answer: `90–110 items plus 30 pilot (unscored) items, in 1 hour 45 minutes (NREMT, checked ${CHECKED}).`,
    },
    {
      question: "How much does the EMR exam cost?",
      answer: "$88 per attempt.",
    },
    {
      question: "Can I take the EMR exam at home?",
      answer: "Yes, remotely through OnVUE, or at a Pearson VUE test centre. The exam is computer adaptive.",
    },
    {
      question: "How long is my Authorization to Test valid?",
      answer: "90 days. After that you must reapply and pay again; there are no extensions and no refunds for no-shows.",
    },
    {
      question: "Who sets the EMR psychomotor exam?",
      answer: "Each state sets and approves the BLS psychomotor exam process. Some states build the EMR skills exam into the EMR course.",
    },
    {
      question: "How long is the UniPrep2Go EMR practice test?",
      answer: `The free start is ${FREE_DIAGNOSTIC_QUESTIONS} questions. The full check is ${config.questionCount} questions in ${config.durationMinutes} minutes. It is not adaptive like the real exam, and it is independent practice, not NREMT material. Unlimited retakes are on UniPrep Mock Pass ($${MOCK_PASS_PRICE_USD}, unlimited mocks).`,
    },
  ],
  sources: [
    { label: "NREMT — EMR full education program pathway", url: "https://www.nremt.org/Document/EMR-Full-Education-Program-Pathway", checked: CHECKED },
    { label: "NREMT — EMR and EMT certification examinations", url: "https://www.nremt.org/Pages/Examinations/EMR-and-EMT-Certification-Examinations", checked: CHECKED },
    { label: "NREMT — National Continued Competency Program", url: "https://www.nremt.org/Document/nccp", checked: CHECKED },
    { label: "NREMT — Cognitive exam schedule", url: "https://www.nremt.org/Document/cognitive-schedule", checked: CHECKED },
    { label: "NREMT — Certification examinations handbook overview", url: "https://www.nremt.org/Handbooks/Certification-Examinations/Overview", checked: CHECKED },
  ],
};
