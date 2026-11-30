import type { MockEditorialBundle } from "./types";
import {
  FREE_DIAGNOSTIC_QUESTIONS,
  MOCK_PASS_PRICE_USD,
  mockAccessLine,
  requireMockConfig,
  topicLabel,
} from "./config-copy";

const CHECKED = "29 Nov 2026";
const SLUG = "plumbing-journeyman-readiness-check";
const config = requireMockConfig(SLUG);

export const plumbingJourneymanEditorial: MockEditorialBundle = {
  slug: SLUG,
  howToPrepare: `There is no national journeyman licence, so start by finding the board that licenses plumbers where you work. Then take the free ${FREE_DIAGNOSTIC_QUESTIONS}-question start and see whether drain-waste-vent, water supply, fixtures or code questions cost you the most.`,
  sections: [
    {
      heading: "Licensing is state or local",
      paragraphs: [
        "No national journeyman plumber licence exists. Each state or local authority licenses plumbers, with its own experience hours, exam and fees. The Texas details below are one worked example. Read your own jurisdiction's rules before you rely on any of it.",
      ],
    },
    {
      heading: "Texas example: TSBPE journeyman plumber",
      paragraphs: [
        "In Texas, the Texas State Board of Plumbing Examiners (TSBPE) licenses journeyman plumbers. To be eligible for the exam you must be registered as a Plumber's Apprentice, licensed as a Tradesman Plumber-Limited in Texas, or licensed as a Journeyman or Master Plumber in another state.",
        "Texas also requires at least 8,000 hours of plumbing-trade experience, and a 48-hour TSBPE-approved training course or enrolment in or completion of a US Department of Labor Office of Apprenticeship programme. The 48-hour course is waived for out-of-state Journeyman or Master licensees. You must be a US citizen or national, or an alien eligible for Texas licensure, and fingerprints are required once.",
        "Put differently, the Texas route has four gates: a qualifying status, the experience hours, the training course or apprenticeship, and the eligibility and fingerprint checks. Missing any one of them means you cannot sit the exam, so tally your hours and paperwork before you spend time on study. If you hold a licence from another state, ask TSBPE how it applies, since the 48-hour course is waived only for out-of-state Journeyman or Master licensees.",
        "Texas fees listed by TSBPE: exam $40, initial licence $40 after passing, and renewal $40. Late renewal adds $20 (under 90 days) or $40 (over 90 days). For exam format, passing score and continuing education hours, read the TSBPE page directly; we have not confirmed them and do not state them here.",
      ],
    },
    {
      heading: "What this check covers",
      paragraphs: ["Our four topics are our own groupings of the trade knowledge a journeyman needs, not a board's official exam blueprint:"],
      bullets: [
        `**${topicLabel(config, "dwv")}:** drain, waste and vent layout and sizing.`,
        `**${topicLabel(config, "water")}:** supply piping, pressure and materials.`,
        `**${topicLabel(config, "fixtures")}:** fixture and appliance installation and connections.`,
        `**${topicLabel(config, "code")}:** code requirements and job-site safety.`,
      ],
    },
    {
      heading: "A 4-week plan",
      paragraphs: [
        `**Week 1:** Free ${FREE_DIAGNOSTIC_QUESTIONS}-question start. Confirm which plumbing code edition your jurisdiction has adopted, and note which sections your exam is allowed to reference.`,
        "**Week 2:** Drain-waste-vent systems. Sketch a bathroom group and label each vent from memory.",
        "**Week 3:** Water supply, then fixtures and appliances. Rework any calculation you missed with the code book open, and write the formula next to the answer so you can reuse it.",
        `**Week 4:** Code and safety, then sit the full ${config.questionCount}-question / ${config.durationMinutes}-minute check on fresh draws. Access: ${mockAccessLine(config)}.`,
      ],
    },
  ],
  faqs: [
    {
      question: "Is there a national journeyman plumber licence?",
      answer: "No. Each state or local authority licenses plumbers, so check the board that covers where you work.",
    },
    {
      question: "How many hours of experience does Texas require?",
      answer: "In Texas, at least 8,000 hours of plumbing-trade experience, plus a 48-hour TSBPE-approved training course or a US DOL Office of Apprenticeship programme.",
    },
    {
      question: "How much does the Texas journeyman exam cost?",
      answer: "In Texas, the exam fee is $40, the initial licence is $40 after passing, and renewal is $40. Late renewal adds $20 or $40 depending on how late.",
    },
    {
      question: "Can an out-of-state licensee skip the 48-hour course in Texas?",
      answer: "In Texas, the 48-hour course is waived for out-of-state Journeyman or Master licensees.",
    },
    {
      question: "Are fingerprints required in Texas?",
      answer: "In Texas, yes, fingerprints are required one time.",
    },
    {
      question: "How is the UniPrep2Go plumbing journeyman practice test different from the real exam?",
      answer: `The free start is ${FREE_DIAGNOSTIC_QUESTIONS} questions. The full check is ${config.questionCount} questions in ${config.durationMinutes} minutes. It is our own practice material, not a board's exam, and its format may differ from yours. Unlimited retakes are on UniPrep Mock Pass ($${MOCK_PASS_PRICE_USD}, unlimited mocks).`,
    },
  ],
  sources: [
    { label: "TSBPE — Journeyman plumber license", url: "https://tsbpe.texas.gov/license-types/journeyman/", checked: CHECKED },
    { label: "Texas State Board of Plumbing Examiners — home (fingerprint requirement)", url: "https://tsbpe.texas.gov/", checked: CHECKED },
  ],
};
