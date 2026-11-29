import type { MockEditorialBundle } from "./types";
import {
  FREE_DIAGNOSTIC_QUESTIONS,
  MOCK_PASS_PRICE_USD,
  mockAccessLine,
  requireMockConfig,
  topicLabel,
} from "./config-copy";

const CHECKED = "29 Nov 2026";
const SLUG = "cdl-school-bus-readiness-check";
const config = requireMockConfig(SLUG);

export const cdlSchoolBusEditorial: MockEditorialBundle = {
  slug: SLUG,
  howToPrepare: `Start with the passenger side, because the school bus endorsement builds on it. Read the school bus section of your state's CDL manual, then take the free ${FREE_DIAGNOSTIC_QUESTIONS}-question start. Your state licensing agency gives the real knowledge test, so treat its manual as the main source and this check as practice.`,
  sections: [
    {
      heading: "What does the S endorsement require?",
      paragraphs: [
        "Federal rule 49 CFR 383.123 sets three requirements for a school bus endorsement. You need all three.",
      ],
      bullets: [
        "**Passenger endorsement first:** you must qualify for the passenger endorsement by passing its knowledge and skills tests (49 CFR 383.117). See our [CDL passenger practice test](/mock-exams/cdl-passenger-readiness-check).",
        "**A school bus knowledge test:** a separate test on school bus operation.",
        "**A skills test in a school bus:** it must be a school bus of the same vehicle group (49 CFR 383.91) as the one you will drive.",
      ],
    },
    {
      heading: "What must the knowledge test cover?",
      paragraphs: [
        "The federal rule lists the subjects. Your state turns them into questions, so the exact wording and length come from your state.",
      ],
      bullets: [
        "Loading and unloading children, including safe use of stop signal devices, external mirror systems, flashing lights and other warning and passenger safety devices that State or Federal law requires.",
        "Emergency exits, and the procedures for evacuating passengers safely.",
        "State and Federal laws on crossing railroad-highway grade crossings safely.",
        "Other operating practices.",
      ],
    },
    {
      heading: "What score do I need?",
      paragraphs: [
        "Every CDL knowledge test needs at least **80%** (49 CFR 383.135). That is the federal minimum, and it applies to the school bus test as well. Aim above it in practice, so a few unlucky questions do not cost you the pass.",
        "Do not rely on this page for state details. The federal rule refers to safety devices and crossing rules required by State or Federal law, so learn your own state's version from its CDL manual.",
      ],
    },
    {
      heading: "What this check covers",
      paragraphs: ["The check splits its questions into four areas:"],
      bullets: [
        `**${topicLabel(config, "vehicle-equipment")}:** the bus, its mirrors, lights, signals and safety devices.`,
        `**${topicLabel(config, "loading-unloading")}:** stops, student loading and unloading, and rail crossings.`,
        `**${topicLabel(config, "student-management")}:** keeping children safe on board, and emergency exits and evacuation.`,
        `**${topicLabel(config, "rules")}:** the rules for school bus drivers and the acts they must not commit.`,
      ],
    },
    {
      heading: "A 2-week plan",
      paragraphs: [
        `**Days 1–3:** Free ${FREE_DIAGNOSTIC_QUESTIONS}-question start. Then read the school bus chapter of your state's manual and mark every point that surprised you.`,
        "**Days 4–6:** Learn the loading and unloading procedure step by step, then the railroad crossing rules. Write each procedure in your own words and check it against the manual.",
        "**Days 7–10:** Study emergency exits and evacuation. Say the order of actions out loud until you can do it without notes.",
        `**Days 11–14:** Sit the full ${config.questionCount}-question, ${config.durationMinutes}-minute check on fresh draws and review every miss against your manual. Access: ${mockAccessLine(config)}.`,
      ],
    },
  ],
  faqs: [
    {
      question: "Do I need the passenger endorsement before the school bus endorsement?",
      answer: "Yes. Federal rules require you to qualify for the passenger endorsement first, by passing its knowledge and skills tests.",
    },
    {
      question: "Is there a skills test for the school bus endorsement?",
      answer: "Yes. You take a skills test in a school bus of the same vehicle group as the one you will drive.",
    },
    {
      question: "What score do I need on the school bus knowledge test?",
      answer: "At least 80%, the federal minimum for every CDL knowledge test.",
    },
    {
      question: "Who gives the school bus knowledge test?",
      answer: "Your state licensing agency. Use your state's CDL manual for the question wording and local rules.",
    },
    {
      question: "Which subjects does the federal rule name?",
      answer: "Loading and unloading children, emergency exits and evacuation, railroad-highway grade crossing laws, and other operating practices.",
    },
    {
      question: "How long is the UniPrep2Go school bus practice test?",
      answer: `The free start is ${FREE_DIAGNOSTIC_QUESTIONS} questions. The full check is ${config.questionCount} questions in ${config.durationMinutes} minutes. Our check differs from the real test, which your state sets, so use it for practice only. Unlimited retakes are on UniPrep Mock Pass ($${MOCK_PASS_PRICE_USD}, unlimited mocks).`,
    },
  ],
  sources: [
    { label: "49 CFR 383.123 — School bus endorsement", url: "https://www.ecfr.gov/current/title-49/subtitle-B/chapter-III/subchapter-B/part-383/subpart-G/section-383.123", checked: CHECKED },
    { label: "49 CFR 383.117 — Passenger endorsement", url: "https://www.ecfr.gov/current/title-49/subtitle-B/chapter-III/subchapter-B/part-383/subpart-G/section-383.117", checked: CHECKED },
    { label: "49 CFR 383.135 — Passing knowledge and skills tests", url: "https://www.ecfr.gov/current/title-49/subtitle-B/chapter-III/subchapter-B/part-383/subpart-H/section-383.135", checked: CHECKED },
  ],
};
