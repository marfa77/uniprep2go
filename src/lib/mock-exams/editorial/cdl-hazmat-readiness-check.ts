import type { MockEditorialBundle } from "./types";
import {
  FREE_DIAGNOSTIC_QUESTIONS,
  MOCK_PASS_PRICE_USD,
  mockAccessLine,
  requireMockConfig,
  topicLabel,
} from "./config-copy";

const CHECKED = "29 Nov 2026";
const SLUG = "cdl-hazmat-readiness-check";
const config = requireMockConfig(SLUG);

export const cdlHazmatEditorial: MockEditorialBundle = {
  slug: SLUG,
  howToPrepare: `Read the hazardous materials section of your state's CDL manual, then take the free ${FREE_DIAGNOSTIC_QUESTIONS}-question start. Placards, shipping papers and segregation are the topics to learn first, because the rest build on them. Aim well above the 80% federal minimum before you book.`,
  sections: [
    {
      heading: "Who gives the hazmat test?",
      paragraphs: [
        "Your **state licensing agency** gives CDL knowledge tests. Every CDL knowledge test needs at least **80% correct** (49 CFR 383.135).",
        "States publish their own CDL manuals. Use your state's manual as your main study source, and ask your agency how it runs the test.",
      ],
    },
    {
      heading: "What does federal law say you must know?",
      paragraphs: [
        "49 CFR 383.121 draws the hazmat knowledge requirements from 49 CFR parts 171, 172, 173, 177, 178 and 397. It lists four groups:",
      ],
      bullets: [
        "**Regulations:** the hazardous materials table, shipping papers, marking, labeling, placarding, packaging, definitions, other regulated material such as ORM-D, reporting accidents, and tunnels and railroad crossings.",
        "**Handling:** forbidden materials and packages, loading and unloading, cargo segregation, buses and hazmat, attendance of vehicles, parking, routes, cargo tanks and safe havens.",
        "**Emergency equipment:** protecting the public, and precautions for equipment used in fires, during loading and unloading, and for tank vehicles.",
        "**Emergency response:** precautions for different accidents, driving near a fire, smoking, emergency procedures, and the special requirements for Class 1.1 and 1.2 explosives.",
      ],
    },
    {
      heading: "Security checks and renewal",
      paragraphs: [
        "Under 49 CFR 383.141, a state may not issue, renew, upgrade or transfer a hazmat endorsement unless **TSA has decided you are not a security risk**, or you hold a valid **TWIC**.",
        "States must tell endorsement holders **at least 60 days before expiry** that renewal needs a TSA security threat assessment. Plan ahead so your endorsement does not lapse.",
      ],
    },
    {
      heading: "How should I study for it?",
      paragraphs: [
        "The federal list is long, so study it in the same four groups. Start with regulations, because shipping papers, markings, labels and placards tell you what you are carrying and how to treat it.",
        "Then move to handling and emergencies. These ask what you would do, so practise answering in short, clear steps.",
      ],
    },
    {
      heading: "What this check covers",
      paragraphs: ["Our check groups questions into four topics:"],
      bullets: [
        `**${topicLabel(config, "classes-placards")}:** hazard classes, placards, labels and shipping papers.`,
        `**${topicLabel(config, "loading-segregation")}:** loading and unloading, keeping incompatible loads apart, and bulk packaging.`,
        `**${topicLabel(config, "driving-emergencies")}:** routes, parking, attending the vehicle and what to do in an accident or fire.`,
        `**${topicLabel(config, "security-rules")}:** security awareness and the rules around the endorsement.`,
      ],
    },
    {
      heading: "A 2-week plan",
      paragraphs: [
        `**Days 1–3:** Free ${FREE_DIAGNOSTIC_QUESTIONS}-question start, then read the hazmat section of your state's manual.`,
        "**Days 4–9:** One topic a day. Make a table of hazard classes and their placards, and practise reading a shipping paper line by line.",
        `**Days 10–14:** Sit the full ${config.questionCount}-question / ${config.durationMinutes}-minute check on fresh draws until you score comfortably above 80%. Access: ${mockAccessLine(config)}. Also testing for another endorsement? See the [tankers check](/mock-exams/cdl-tankers-readiness-check) or the [general knowledge check](/mock-exams/cdl-general-knowledge-readiness-check).`,
      ],
    },
  ],
  faqs: [
    {
      question: "What score do I need on the hazmat test?",
      answer: "At least 80% correct, the federal minimum for every CDL knowledge test.",
    },
    {
      question: "What does the hazmat test cover?",
      answer: "Federal rules list regulations, handling, emergency equipment and emergency response. The details are in 49 CFR 383.121.",
    },
    {
      question: "Do I need a security check for a hazmat endorsement?",
      answer: "Yes. A state may not issue, renew, upgrade or transfer the endorsement unless TSA has decided you are not a security risk, or you hold a valid TWIC.",
    },
    {
      question: "When will my state tell me to renew?",
      answer: "States must notify endorsement holders at least 60 days before expiry that renewal requires passing a TSA security threat assessment.",
    },
    {
      question: "Which manual should I study?",
      answer: "Your own state's CDL manual. States publish their own manuals, and the state licensing agency gives the knowledge test.",
    },
    {
      question: "How long is the UniPrep2Go hazmat practice test?",
      answer: `The free start is ${FREE_DIAGNOSTIC_QUESTIONS} questions. The full check is ${config.questionCount} questions in ${config.durationMinutes} minutes. It is different from your state's test, so use it as practice only. Unlimited retakes are on UniPrep Mock Pass ($${MOCK_PASS_PRICE_USD}, unlimited mocks).`,
    },
  ],
  sources: [
    { label: "49 CFR 383.121 — Hazardous materials knowledge", url: "https://www.ecfr.gov/current/title-49/subtitle-B/chapter-III/subchapter-B/part-383/subpart-G/section-383.121", checked: CHECKED },
    { label: "49 CFR 383.141 — Hazmat security", url: "https://www.ecfr.gov/current/title-49/subtitle-B/chapter-III/subchapter-B/part-383/subpart-I/section-383.141", checked: CHECKED },
    { label: "49 CFR 383.135 — Passing knowledge and skills tests", url: "https://www.ecfr.gov/current/title-49/subtitle-B/chapter-III/subchapter-B/part-383/subpart-H/section-383.135", checked: CHECKED },
    { label: "49 CFR part 383 subpart G — Required knowledge and skills", url: "https://www.ecfr.gov/current/title-49/subtitle-B/chapter-III/subchapter-B/part-383/subpart-G", checked: CHECKED },
  ],
};
