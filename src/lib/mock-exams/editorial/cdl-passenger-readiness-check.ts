import type { MockEditorialBundle } from "./types";
import {
  FREE_DIAGNOSTIC_QUESTIONS,
  MOCK_PASS_PRICE_USD,
  mockAccessLine,
  requireMockConfig,
  topicLabel,
} from "./config-copy";

const CHECKED = "29 Nov 2026";
const SLUG = "cdl-passenger-readiness-check";
const config = requireMockConfig(SLUG);

export const cdlPassengerEditorial: MockEditorialBundle = {
  slug: SLUG,
  howToPrepare: `Read the passenger vehicles section of your state's CDL manual, then take the free ${FREE_DIAGNOSTIC_QUESTIONS}-question start. Federal rules name six knowledge areas, so check yourself against each one. Aim well above the 80% federal minimum before you book.`,
  sections: [
    {
      heading: "Who gives the passenger test?",
      paragraphs: [
        "Your **state licensing agency** gives CDL knowledge tests. Every CDL knowledge test needs at least **80% correct** (49 CFR 383.135).",
        "States publish their own CDL manuals. Use your state's manual as your main study source, and use this page to practise.",
      ],
    },
    {
      heading: "What does federal law say the test covers?",
      paragraphs: ["49 CFR 383.117 says the passenger knowledge test covers six areas:"],
      bullets: [
        "Loading and unloading passengers.",
        "Proper use of emergency exits, including push-out windows.",
        "Responses to emergencies such as fires and unruly passengers.",
        "Procedures at railroad-highway grade crossings and drawbridges.",
        "Proper braking procedures.",
        "Other operating practices.",
      ],
    },
    {
      heading: "Skills test and the school bus link",
      paragraphs: [
        "The passenger skills test must be taken in a passenger vehicle of the vehicle group that the endorsement applies to (49 CFR 383.91).",
        "The school bus endorsement is a separate step. Under 49 CFR 383.123, you must first qualify for the passenger endorsement. See our [school bus check](/mock-exams/cdl-school-bus-readiness-check) when you are ready.",
      ],
    },
    {
      heading: "How should I study for it?",
      paragraphs: [
        "Passenger questions are about people as well as the vehicle, so keep the passengers in mind throughout. Read each scenario slowly and ask who is at risk and what your first action should be. Then check that answer against the federal list above.",
        "Use your state's manual for the exact rules in your area. Then practise here to see which areas you can answer without looking. Review every miss, and write down the rule behind the right answer.",
      ],
      bullets: [
        "**Emergency exits:** know where they are on your vehicle and how each one opens, including push-out windows.",
        "**Emergencies:** have a clear first step ready for a fire and for an unruly passenger.",
        "**Crossings and drawbridges:** learn the procedure for each, in order.",
        "**Braking:** know the proper braking procedures the rule names, and why they matter with a load of passengers.",
      ],
    },
    {
      heading: "What this check covers",
      paragraphs: ["Our check groups questions into four topics:"],
      bullets: [
        `**${topicLabel(config, "vehicle-inspection")}:** pre-trip checks and the systems you rely on every trip.`,
        `**${topicLabel(config, "loading-passengers")}:** loading, unloading, emergency exits and passenger safety.`,
        `**${topicLabel(config, "driving-rail")}:** braking, railroad crossings, drawbridges and emergencies.`,
        `**${topicLabel(config, "prohibited")}:** practices you must avoid and the rules that apply.`,
      ],
    },
    {
      heading: "A 2-week plan",
      paragraphs: [
        `**Days 1–3:** Free ${FREE_DIAGNOSTIC_QUESTIONS}-question start, then read the passenger section of your state's manual.`,
        "**Days 4–9:** One topic a day. Write out what you would do at a railroad crossing and in a bus fire, step by step.",
        `**Days 10–14:** Sit the full ${config.questionCount}-question / ${config.durationMinutes}-minute check on fresh draws until you score comfortably above 80%. Access: ${mockAccessLine(config)}. Not yet through the first test? Start with the [general knowledge check](/mock-exams/cdl-general-knowledge-readiness-check).`,
      ],
    },
  ],
  faqs: [
    {
      question: "What score do I need on the passenger test?",
      answer: "At least 80% correct, the federal minimum for every CDL knowledge test.",
    },
    {
      question: "What does the passenger knowledge test cover?",
      answer: "Loading and unloading, emergency exits, emergencies such as fires and unruly passengers, railroad crossings and drawbridges, braking, and other operating practices (49 CFR 383.117).",
    },
    {
      question: "Where do I take the passenger skills test?",
      answer: "In a passenger vehicle of the vehicle group the endorsement applies to.",
    },
    {
      question: "Do I need the passenger endorsement before the school bus one?",
      answer: "Yes. Federal rules say you must first qualify for the passenger endorsement before the school bus endorsement.",
    },
    {
      question: "Which manual should I study?",
      answer: "Your own state's CDL manual. States publish their own manuals, and the state licensing agency gives the knowledge test.",
    },
    {
      question: "How long is the UniPrep2Go passenger practice test?",
      answer: `The free start is ${FREE_DIAGNOSTIC_QUESTIONS} questions. The full check is ${config.questionCount} questions in ${config.durationMinutes} minutes. It is different from your state's test, so use it as practice only. Unlimited retakes are on UniPrep Mock Pass ($${MOCK_PASS_PRICE_USD}, unlimited mocks).`,
    },
  ],
  sources: [
    { label: "49 CFR 383.117 — Passenger knowledge", url: "https://www.ecfr.gov/current/title-49/subtitle-B/chapter-III/subchapter-B/part-383/subpart-G/section-383.117", checked: CHECKED },
    { label: "49 CFR 383.123 — School bus knowledge", url: "https://www.ecfr.gov/current/title-49/subtitle-B/chapter-III/subchapter-B/part-383/subpart-G/section-383.123", checked: CHECKED },
    { label: "49 CFR 383.135 — Passing knowledge and skills tests", url: "https://www.ecfr.gov/current/title-49/subtitle-B/chapter-III/subchapter-B/part-383/subpart-H/section-383.135", checked: CHECKED },
    { label: "49 CFR part 383 subpart G — Required knowledge and skills", url: "https://www.ecfr.gov/current/title-49/subtitle-B/chapter-III/subchapter-B/part-383/subpart-G", checked: CHECKED },
  ],
};
