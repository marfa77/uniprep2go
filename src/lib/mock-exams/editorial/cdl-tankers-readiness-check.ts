import type { MockEditorialBundle } from "./types";
import {
  FREE_DIAGNOSTIC_QUESTIONS,
  MOCK_PASS_PRICE_USD,
  mockAccessLine,
  requireMockConfig,
  topicLabel,
} from "./config-copy";

const CHECKED = "29 Nov 2026";
const SLUG = "cdl-tankers-readiness-check";
const config = requireMockConfig(SLUG);

export const cdlTankersEditorial: MockEditorialBundle = {
  slug: SLUG,
  howToPrepare: `Liquid moves, and that changes how a vehicle brakes and turns. Read the tank vehicle section of your state's CDL manual, then take the free ${FREE_DIAGNOSTIC_QUESTIONS}-question start. Your state licensing agency gives the real knowledge test, so use its manual as your main source.`,
  sections: [
    {
      heading: "What must the tank vehicle knowledge test cover?",
      paragraphs: [
        "Federal rule 49 CFR 383.119 lists what the tank vehicle (N) knowledge test must cover. Your state writes the questions, but the subjects come from this list.",
      ],
      bullets: [
        "Causes, prevention and effects of cargo surge on handling.",
        "Braking when the tank is empty, full and partially full.",
        "How baffled or compartmented tanks handle compared with non-baffled tanks.",
        "Differences in tank vehicle type and construction.",
        "Cargo surge with liquids of different densities.",
        "The effects of road grade and curves with filled, half-filled and empty tanks.",
        "Proper use of emergency systems.",
        "For DOT specification tank vehicles, retest and marking requirements.",
        "Other operating practices.",
      ],
    },
    {
      heading: "What score do I need?",
      paragraphs: [
        "Every CDL knowledge test needs at least **80%** (49 CFR 383.135). Aim above that in practice.",
        "Your state sets the number of questions and the rules for booking the test. Do not rely on this page for state details. Use your state's CDL manual.",
      ],
    },
    {
      heading: "How should I study surge?",
      paragraphs: [
        "Surge is the idea that ties most of the subject list together. The federal list names surge as a subject by itself, and it also appears in braking, in tank construction, in liquids of different densities, and in road grade and curves. If you understand why liquid moves, many other points follow.",
        "Study each load level in turn: empty, half-filled and full. For each one, ask what happens when you brake, when you take a curve and when you drive up or down a grade. Then check your answers against your state's manual.",
      ],
    },
    {
      heading: "Where does the tanker test fit?",
      paragraphs: [
        "The tank vehicle test is an add-on to your CDL. Start with the [CDL General Knowledge practice test](/mock-exams/cdl-general-knowledge-readiness-check), then add the topics your job needs. Drivers who haul tank loads may also look at the [hazmat practice test](/mock-exams/cdl-hazmat-readiness-check), the [combination vehicles practice test](/mock-exams/cdl-combination-readiness-check) and the [air brakes practice test](/mock-exams/cdl-air-brakes-readiness-check).",
      ],
    },
    {
      heading: "What this check covers",
      paragraphs: ["The check splits its questions into four areas:"],
      bullets: [
        `**${topicLabel(config, "liquid-surge")}:** what surge is, why it happens and how it affects braking and handling.`,
        `**${topicLabel(config, "loading")}:** tank construction, baffles and compartments, and how partial loads behave.`,
        `**${topicLabel(config, "driving")}:** braking, curves and grades with full, half-full and empty tanks.`,
        `**${topicLabel(config, "emergency")}:** emergency systems and what to do when something goes wrong.`,
      ],
    },
    {
      heading: "A 2-week plan",
      paragraphs: [
        `**Days 1–3:** Free ${FREE_DIAGNOSTIC_QUESTIONS}-question start. Then read the tank vehicle chapter of your state's manual.`,
        "**Days 4–6:** Study surge. Explain to yourself why a partly filled smooth-bore tank behaves differently from a baffled one.",
        "**Days 7–10:** Work through braking and curves for each load level, then the emergency systems.",
        `**Days 11–14:** Sit the full ${config.questionCount}-question, ${config.durationMinutes}-minute check on fresh draws and review each miss against your manual. Access: ${mockAccessLine(config)}.`,
      ],
    },
  ],
  faqs: [
    {
      question: "What is the N endorsement?",
      answer: "It is the tank vehicle endorsement. It adds the right to drive tank vehicles to your CDL, after you pass the tank vehicle knowledge test.",
    },
    {
      question: "What score do I need on the tank vehicle test?",
      answer: "At least 80%, the federal minimum for every CDL knowledge test.",
    },
    {
      question: "Why does a partly full tank matter?",
      answer: "Federal rules name braking when empty, full and partially full as test subjects, and cargo surge as a subject on its own. Liquid that moves changes how the vehicle handles.",
    },
    {
      question: "Does the test mention baffles?",
      answer: "Yes. The federal subject list covers how baffled or compartmented tanks handle compared with non-baffled tanks.",
    },
    {
      question: "Who gives the tank vehicle knowledge test?",
      answer: "Your state licensing agency. Use your state's CDL manual for the wording and any local rules.",
    },
    {
      question: "How long is the UniPrep2Go tank vehicle practice test?",
      answer: `The free start is ${FREE_DIAGNOSTIC_QUESTIONS} questions. The full check is ${config.questionCount} questions in ${config.durationMinutes} minutes. Our check differs from the real test, which your state sets, so use it for practice only. Unlimited retakes are on UniPrep Mock Pass ($${MOCK_PASS_PRICE_USD}, unlimited mocks).`,
    },
  ],
  sources: [
    { label: "49 CFR 383.119 — Tank vehicle endorsement", url: "https://www.ecfr.gov/current/title-49/subtitle-B/chapter-III/subchapter-B/part-383/subpart-G/section-383.119", checked: CHECKED },
    { label: "49 CFR 383.135 — Passing knowledge and skills tests", url: "https://www.ecfr.gov/current/title-49/subtitle-B/chapter-III/subchapter-B/part-383/subpart-H/section-383.135", checked: CHECKED },
  ],
};
