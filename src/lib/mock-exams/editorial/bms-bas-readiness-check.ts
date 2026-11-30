import type { MockEditorialBundle } from "./types";
import {
  FREE_DIAGNOSTIC_QUESTIONS,
  MOCK_PASS_PRICE_USD,
  mockAccessLine,
  requireMockConfig,
  topicLabel,
} from "./config-copy";

const CHECKED = "29 Nov 2026";
const SLUG = "bms-bas-readiness-check";
const config = requireMockConfig(SLUG);

export const bmsBasEditorial: MockEditorialBundle = {
  slug: SLUG,
  howToPrepare: `There is no single national building automation exam, so this check practises general concepts rather than one vendor's test. Take the free ${FREE_DIAGNOSTIC_QUESTIONS}-question start, find the grouping where you lose points, and study that against the systems you actually work on.`,
  sections: [
    {
      heading: "Is there a BMS or BAS licence or exam?",
      paragraphs: [
        "No. There is no single national BMS or BAS licence or exam. Building automation skills are learned on the job and through vendor or industry training, and some employers prefer or require specific manufacturer or industry certifications. This page is a UniPrep2Go guide and is not affiliated with any vendor or standards body.",
        "Our check practises general building automation concepts. It is not Tridium, BACnet International or any vendor's certification material, and passing it does not award a credential.",
      ],
    },
    {
      heading: "What the Bureau of Labor Statistics says about the work",
      paragraphs: [
        "The Bureau of Labor Statistics (BLS) describes heating, air-conditioning and refrigeration (HVACR) technicians as people who work on systems that control temperature and air quality in buildings. It notes that modern HVACR systems contain computerised components and networking features that HVAC technicians must be able to install or repair.",
        "Their duties include installing, maintaining and repairing HVACR systems, installing electrical components and wiring, inspecting and testing systems and components, and keeping records of work performed. Controls work sits inside that wider trade.",
      ],
    },
    {
      heading: "Training, certification and licensing",
      paragraphs: [
        "BLS says technicians typically need a postsecondary nondegree award followed by a lengthy period of on-the-job training. Programmes last about 6 months to 2 years, and apprenticeships last several years.",
        "EPA requires nearly all HVAC technicians to be certified in proper refrigerant handling, which requires passing an exam. Some states and localities require HVAC technicians to be licensed. For the refrigerant exam, see our [EPA 608 practice test](/mock-exams/epa-608-readiness-check). For wider career data, start at the BLS Occupational Outlook Handbook.",
      ],
    },
    {
      heading: "What this check covers",
      paragraphs: [
        "These four topics are our own groupings of controls knowledge, not a published syllabus. Each attempt draws evenly from them:",
      ],
      bullets: [
        `**${topicLabel(config, "bacnet-networking")}:** how devices address and talk to each other on a building network.`,
        `**${topicLabel(config, "hvac-control")}:** how sequences of operation and plant logic drive equipment.`,
        `**${topicLabel(config, "platform-ops")}:** how operators use alarms, trends and schedules to run a building.`,
        `**${topicLabel(config, "integration-commissioning")}:** bringing systems together, proving they work and tracing faults.`,
      ],
    },
    {
      heading: "A 4-week plan",
      paragraphs: [
        `**Week 1:** Free ${FREE_DIAGNOSTIC_QUESTIONS}-question start, then BACnet and networking. Draw a small network from memory and label each device.`,
        "**Week 2:** HVAC control sequences and plant logic. Pick one air handler on your site and write its sequence of operation in your own words.",
        "**Week 3:** Alarms, trends, schedules and operator workflows, then integration, commissioning and troubleshooting. Practise reasoning from a symptom back to a cause.",
        `**Week 4:** Sit the full ${config.questionCount}-question / ${config.durationMinutes}-minute check on fresh draws and review each miss by topic. Access: ${mockAccessLine(config)}.`,
      ],
    },
  ],
  faqs: [
    {
      question: "Is there a national BMS or BAS certification exam?",
      answer: "No single national BMS or BAS licence or exam exists. Some employers prefer or require specific manufacturer or industry certifications, so ask yours which they recognise.",
    },
    {
      question: "Do building automation technicians need a licence?",
      answer: "BLS says some states and localities require HVAC technicians to be licensed. Check the rules where you work, because they differ by place.",
    },
    {
      question: "Is EPA certification required for HVAC work?",
      answer: "BLS says EPA requires nearly all HVAC technicians to be certified in proper refrigerant handling, which requires passing an exam.",
    },
    {
      question: "How long does it take to train as an HVACR technician?",
      answer: "BLS says technicians typically need a postsecondary nondegree award, with programmes of about 6 months to 2 years, followed by a lengthy period of on-the-job training. Apprenticeships last several years.",
    },
    {
      question: "Does this check cover one vendor's platform?",
      answer: "No. It practises general building automation concepts across networking, control sequences, operator workflows and commissioning, and it is not vendor certification material.",
    },
    {
      question: "How long is the UniPrep2Go BMS / BAS practice test?",
      answer: `The free start is ${FREE_DIAGNOSTIC_QUESTIONS} questions. The full check is ${config.questionCount} questions in ${config.durationMinutes} minutes, scored by topic so you can see where to focus. It is independent practice and issues no credential. Unlimited retakes are on UniPrep Mock Pass ($${MOCK_PASS_PRICE_USD}, unlimited mocks).`,
    },
  ],
  sources: [
    {
      label: "BLS — HVACR mechanics and installers",
      url: "https://www.bls.gov/ooh/installation-maintenance-and-repair/heating-air-conditioning-and-refrigeration-mechanics-and-installers.htm",
      checked: CHECKED,
    },
    { label: "BLS — Occupational Outlook Handbook", url: "https://www.bls.gov/ooh/", checked: CHECKED },
  ],
};
