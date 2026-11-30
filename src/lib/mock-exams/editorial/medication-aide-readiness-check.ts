import type { MockEditorialBundle } from "./types";
import {
  FREE_DIAGNOSTIC_QUESTIONS,
  MOCK_PASS_PRICE_USD,
  mockAccessLine,
  requireMockConfig,
  topicLabel,
} from "./config-copy";

const CHECKED = "29 Nov 2026";
const SLUG = "medication-aide-readiness-check";
const config = requireMockConfig(SLUG);

export const medicationAideEditorial: MockEditorialBundle = {
  slug: SLUG,
  howToPrepare: `Medication safety is built on habits, so practise them as routines. This is UniPrep2Go's own study guide, not an official source, and what a medication aide may do varies by state. Take the free ${FREE_DIAGNOSTIC_QUESTIONS}-question start, then drill the rights, routes and documentation areas where you slip.`,
  sections: [
    {
      heading: "What the job involves",
      paragraphs: [
        "BLS says nursing assistants provide basic care and help patients with activities of daily living, working under the supervision of LPN/LVNs and RNs. Depending on their training level and state, nursing assistants may also dispense medication.",
        "BLS adds that in some states nursing assistants may earn additional credentials such as Certified Medication Assistant (CMA), and as a CMA they may dispense medications.",
      ],
    },
    {
      heading: "How you get there",
      paragraphs: [
        "The route BLS describes starts with a state-approved education programme and a competency exam, with titles that vary (for example CNA). Those who pass are placed on a state registry and must be on it to work in a nursing home. Some states require continuing education and a criminal background check. If you are still at the nursing assistant stage, see our [NNAAP CNA practice test](/mock-exams/nnaap-cna-readiness-check).",
      ],
    },
    {
      heading: "How to study for this role",
      paragraphs: [
        "Because UniPrep2Go cannot tell you which tasks your state allows, use this check to build safe habits and vocabulary, then match them to your state's rules. Treat every question as a prompt to ask: what would I verify, what would I record, and who would I tell if something looked wrong? Rules and role titles vary by state and employer, so your own training programme and supervising nurse have the final word.",
      ],
    },
    {
      heading: "What this check covers",
      paragraphs: ["Our four topics are our own groupings, not an official exam blueprint:"],
      bullets: [
        `**${topicLabel(config, "rights")}:** the checks you make before giving any dose, and how orders are read.`,
        `**${topicLabel(config, "routes")}:** how medications are given and the forms they come in.`,
        `**${topicLabel(config, "safety")}:** recognising side effects and acting safely.`,
        `**${topicLabel(config, "docs")}:** recording what you gave and knowing where your role stops.`,
      ],
    },
    {
      heading: "What to confirm with your state or employer",
      paragraphs: ["Medication aide rules vary by state, so get written answers to these:"],
      bullets: [
        "Does your state recognise a medication aide role, and what is it called?",
        "Which medications and routes may a medication aide handle, and which are off limits?",
        "Is a specific training course or exam required, and who approves it?",
        "Does the credential need a registry listing, background check or continuing education?",
        "Who supervises you on shift, and what do you report to them?",
      ],
    },
    {
      heading: "A 3-week plan",
      paragraphs: [
        `**Week 1:** Free ${FREE_DIAGNOSTIC_QUESTIONS}-question start. Write out the rights you check before every dose and say them aloud until they are automatic.`,
        "**Week 2:** Routes and forms, then side effects. For each route, note one safety point and one thing to report.",
        `**Week 3:** Documentation and scope, then sit the full ${config.questionCount}-question / ${config.durationMinutes}-minute check. Access: ${mockAccessLine(config)}.`,
      ],
    },
  ],
  faqs: [
    {
      question: "What is a medication aide?",
      answer: "BLS says that in some states nursing assistants may earn credentials such as Certified Medication Assistant (CMA), and as a CMA they may dispense medications.",
    },
    {
      question: "Do I need to be a CNA first?",
      answer: "That depends on your state. BLS describes medication aides as nursing assistants who earn additional credentials in some states, so confirm the entry route with your state.",
    },
    {
      question: "Who supervises a medication aide?",
      answer: "BLS says nursing assistants work under the supervision of LPN/LVNs and RNs. Your employer can tell you how that works on your unit.",
    },
    {
      question: "Are the rules the same in every state?",
      answer: "No. Whether nursing assistants may dispense medication depends on their training level and state, so check your state's rules and your employer's policy.",
    },
    {
      question: "Is a background check required?",
      answer: "BLS says some states require continuing education and a criminal background check for nursing assistants. Ask your state whether it applies to you.",
    },
    {
      question: "How long is the UniPrep2Go medication aide practice test?",
      answer: `The free start is ${FREE_DIAGNOSTIC_QUESTIONS} questions. The full check is ${config.questionCount} questions in ${config.durationMinutes} minutes. It is our own practice and not an official exam. Unlimited retakes are on UniPrep Mock Pass ($${MOCK_PASS_PRICE_USD}, unlimited mocks).`,
    },
  ],
  sources: [
    { label: "BLS — Nursing Assistants and Orderlies", url: "https://www.bls.gov/ooh/healthcare/nursing-assistants.htm", checked: CHECKED },
    { label: "BLS Occupational Outlook Handbook", url: "https://www.bls.gov/ooh/", checked: CHECKED },
  ],
};
