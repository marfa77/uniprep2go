import type { MockEditorialBundle } from "./types";
import {
  FREE_DIAGNOSTIC_QUESTIONS,
  MOCK_PASS_PRICE_USD,
  mockAccessLine,
  requireMockConfig,
  topicLabel,
} from "./config-copy";

const CHECKED = "29 Nov 2026";
const SLUG = "cdl-air-brakes-readiness-check";
const config = requireMockConfig(SLUG);

export const cdlAirBrakesEditorial: MockEditorialBundle = {
  slug: SLUG,
  howToPrepare: `Read the air brakes section of your state's CDL manual, then take the free ${FREE_DIAGNOSTIC_QUESTIONS}-question start. Federal rules list seven areas you must know, so check yourself against each one. Aim well above the 80% federal minimum before you book your test.`,
  sections: [
    {
      heading: "Who sets and gives the air brakes test?",
      paragraphs: [
        "Your **state licensing agency** gives CDL knowledge tests. Federal rules set the minimum, and every CDL knowledge test needs at least **80% correct** (49 CFR 383.135).",
        "States publish their own CDL manuals. Use your state's manual as your main study source, and use this page to practise.",
      ],
    },
    {
      heading: "What happens if you fail it?",
      paragraphs: [
        "If you fail the air brakes knowledge test, or take your test in a vehicle without air brakes, you may still be issued a CLP or CDL. If so, it carries an **air brake restriction** (49 CFR 383.95). The restriction means you may not drive a commercial motor vehicle with any type of air brakes.",
      ],
    },
    {
      heading: "What must you know about air brakes?",
      paragraphs: ["49 CFR 383.111 says drivers of vehicles with air brakes must know seven areas:"],
      bullets: [
        "General air brake system nomenclature, meaning the names of the parts.",
        "The dangers of a contaminated air supply, such as dirt, moisture and oil.",
        "What it means when air lines between the power unit and trailer are severed or disconnected.",
        "What low air pressure readings mean.",
        "Safe and accurate pre-trip inspections, including automatic fail-safe devices, system monitoring devices and low pressure warning alarms.",
        "En route and post-trip inspections, including spotting defects, air loss tests with and without the engine running, and the pressure levels at which the low-air warning devices and the tractor protection valve should activate.",
        "General operating practices: proper braking techniques, antilock brakes, emergency stops and the parking brake.",
      ],
    },
    {
      heading: "How should I study for it?",
      paragraphs: [
        "Learn the part names first, because the other six areas use them. Then follow the air through the system in your head, from supply to the brakes, and ask what each warning or test is telling you.",
        "Practise the inspection and air loss tests as a sequence. Then practise what you would do if a reading was wrong.",
      ],
    },
    {
      heading: "What this check covers",
      paragraphs: ["Our check groups questions into four topics:"],
      bullets: [
        `**${topicLabel(config, "systems")}:** the parts of the system and how they work together.`,
        `**${topicLabel(config, "inspection")}:** pre-trip, en route and post-trip checks, and the air loss and warning tests.`,
        `**${topicLabel(config, "operation")}:** braking techniques, antilock brakes and the parking brake.`,
        `**${topicLabel(config, "failures")}:** contaminated air, low pressure, disconnected lines and emergency stops.`,
      ],
    },
    {
      heading: "A 2-week plan",
      paragraphs: [
        `**Days 1–3:** Free ${FREE_DIAGNOSTIC_QUESTIONS}-question start, then read the air brakes section of your state's manual. Learn the part names.`,
        "**Days 4–9:** One topic a day. Write out the pre-trip air brake checks in order, then the air loss tests, from memory.",
        `**Days 10–14:** Sit the full ${config.questionCount}-question / ${config.durationMinutes}-minute check on fresh draws until you score comfortably above 80%. Access: ${mockAccessLine(config)}. Preparing for a Group A licence? See the [combination vehicles check](/mock-exams/cdl-combination-readiness-check). For the test that comes first, see the [general knowledge check](/mock-exams/cdl-general-knowledge-readiness-check).`,
      ],
    },
  ],
  faqs: [
    {
      question: "What score do I need on the air brakes test?",
      answer: "At least 80% correct, the federal minimum for every CDL knowledge test.",
    },
    {
      question: "What is an air brake restriction?",
      answer: "If you fail the air brakes knowledge test, or test in a vehicle without air brakes, and are still issued a CLP or CDL, it carries an air brake restriction under 49 CFR 383.95.",
    },
    {
      question: "How many questions are on the air brakes test?",
      answer: "Each state sets the length. Check your state's CDL manual and your state licensing agency.",
    },
    {
      question: "Which manual should I study?",
      answer: "Your own state's CDL manual. States publish their own manuals, and the state licensing agency gives the knowledge test.",
    },
    {
      question: "What does the federal rule say I must know?",
      answer: "Seven areas, from part names and contaminated air supply to pre-trip inspections, air loss tests and general braking practice. They are listed in 49 CFR 383.111.",
    },
    {
      question: "How long is the UniPrep2Go air brakes practice test?",
      answer: `The free start is ${FREE_DIAGNOSTIC_QUESTIONS} questions. The full check is ${config.questionCount} questions in ${config.durationMinutes} minutes. It is different from your state's test, so use it as practice only. Unlimited retakes are on UniPrep Mock Pass ($${MOCK_PASS_PRICE_USD}, unlimited mocks).`,
    },
  ],
  sources: [
    { label: "49 CFR 383.111 — Required knowledge", url: "https://www.ecfr.gov/current/title-49/subtitle-B/chapter-III/subchapter-B/part-383/subpart-G/section-383.111", checked: CHECKED },
    { label: "49 CFR 383.95 — Restrictions", url: "https://www.ecfr.gov/current/title-49/subtitle-B/chapter-III/subchapter-B/part-383/subpart-F/section-383.95", checked: CHECKED },
    { label: "49 CFR 383.135 — Passing knowledge and skills tests", url: "https://www.ecfr.gov/current/title-49/subtitle-B/chapter-III/subchapter-B/part-383/subpart-H/section-383.135", checked: CHECKED },
    { label: "49 CFR part 383 subpart G — Required knowledge and skills", url: "https://www.ecfr.gov/current/title-49/subtitle-B/chapter-III/subchapter-B/part-383/subpart-G", checked: CHECKED },
  ],
};
