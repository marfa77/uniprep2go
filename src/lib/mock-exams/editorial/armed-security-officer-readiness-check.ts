import type { MockEditorialBundle } from "./types";
import {
  FREE_DIAGNOSTIC_QUESTIONS,
  MOCK_PASS_PRICE_USD,
  mockAccessLine,
  requireMockConfig,
  topicLabel,
} from "./config-copy";

const CHECKED = "29 Nov 2026";
const SLUG = "armed-security-officer-readiness-check";
const config = requireMockConfig(SLUG);

export const armedSecurityOfficerEditorial: MockEditorialBundle = {
  slug: SLUG,
  howToPrepare: `Carrying a firearm on duty is a separate permission from working as a guard, and each state sets its own. This page covers licensing and training requirements only; it is not firearms instruction. Take the free ${FREE_DIAGNOSTIC_QUESTIONS}-question start, then study use-of-force law and professional judgement.`,
  sections: [
    {
      heading: "A permit on top of a guard registration",
      paragraphs: [
        "In California, armed work sits on top of an ordinary guard registration; check whether your state does the same. Whether you need a separate firearm permit, what training it demands and how often it must be renewed all depend on your state, so check the agency that licenses guards where you will work before you plan anything.",
      ],
    },
    {
      heading: "California example: BSIS exposed firearm permit",
      paragraphs: [
        "California example: to hold an exposed firearm permit from the Bureau of Security and Investigative Services (BSIS) you must be at least 21 and a US citizen or permanent legal resident. You must not be prohibited from possessing firearms, must be a registered guard or another qualifying BSIS licensee, must pass a background check, and must pass an assessment, if applicable, within 6 months before applying.",
        "California training is Power to Arrest plus the Course of Firearms Training (California Code of Regulations §635) at a Bureau-approved Firearms Training Facility. You must pass the written exam and range qualifications with the same calibre you will carry.",
        "Validity is short. A California permit expires 2 years after issuance and cannot be renewed once it has expired. Renewal needs four range qualifications (two per 12 months, at least four months apart), a two-hour use-of-force and de-escalation review before each one, and a written exam at 85% or higher. Adding a calibre needs at least 8 hours of classroom instruction. Baton and tear gas permits are separate.",
      ],
    },
    {
      heading: "What this check covers",
      paragraphs: ["Our four topics are our own groupings of armed guard coursework, not any state's official exam blueprint. The weapons topic is about safe and lawful practice at the knowledge level."],
      bullets: [
        `**${topicLabel(config, "law")}:** when force is justified, proportionality and legal consequences.`,
        `**${topicLabel(config, "weapons")}:** the safety rules and responsibilities that come with carrying a firearm.`,
        `**${topicLabel(config, "patrol")}:** patrol routines and handling emergencies while armed.`,
        `**${topicLabel(config, "ethics")}:** professional conduct, de-escalation and honest reporting.`,
      ],
    },
    {
      heading: "A 3-week plan",
      paragraphs: [
        `**Week 1:** Free ${FREE_DIAGNOSTIC_QUESTIONS}-question start. Confirm your state's age, citizenship, background and permit rules in writing.`,
        "**Week 2:** Use-of-force law and de-escalation. Explain a past news incident to yourself using the legal standards you have studied.",
        `**Week 3:** Patrol, emergencies and ethics, then sit the full ${config.questionCount}-question / ${config.durationMinutes}-minute check on fresh draws. Access: ${mockAccessLine(config)}. Still on the basics? Start with the [unarmed security officer practice test](/mock-exams/unarmed-security-officer-readiness-check).`,
      ],
    },
  ],
  faqs: [
    {
      question: "Do I need a separate permit to work as an armed guard?",
      answer: "Rules differ by state. California example: an exposed firearm permit from BSIS is separate from guard registration, and baton and tear gas permits are separate again.",
    },
    {
      question: "How old must I be for a California exposed firearm permit?",
      answer: "California example: at least 21, and a US citizen or permanent legal resident, not prohibited from possessing firearms.",
    },
    {
      question: "What training does the California permit need?",
      answer: "California example: Power to Arrest plus the Course of Firearms Training (CCR §635) at a Bureau-approved Firearms Training Facility, with a passed written exam and range qualifications.",
    },
    {
      question: "How long does a California exposed firearm permit last?",
      answer: "California example: 2 years from issuance. It cannot be renewed once expired, so renewal steps must be completed in time.",
    },
    {
      question: "What does California renewal involve?",
      answer: "California example: four range qualifications, a two-hour use-of-force and de-escalation review before each, and a written exam at 85% or higher.",
    },
    {
      question: "How is the UniPrep2Go armed security officer practice test different from the real course?",
      answer: `The free start is ${FREE_DIAGNOSTIC_QUESTIONS} questions. The full check is ${config.questionCount} questions in ${config.durationMinutes} minutes. It is our own written practice material, with no range work, and does not replace an approved firearms course. Unlimited retakes are on UniPrep Mock Pass ($${MOCK_PASS_PRICE_USD}, unlimited mocks).`,
    },
  ],
  sources: [
    { label: "California BSIS — Exposed firearm permit fact sheet", url: "https://www.bsis.ca.gov/forms_pubs/fire_fact.shtml", checked: CHECKED },
    { label: "California BSIS — Security guard registration fact sheet", url: "https://www.bsis.ca.gov/forms_pubs/guard_fact.shtml", checked: CHECKED },
  ],
};
