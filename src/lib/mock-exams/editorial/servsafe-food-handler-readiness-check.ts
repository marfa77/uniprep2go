import type { MockEditorialBundle } from "./types";
import {
  FREE_DIAGNOSTIC_QUESTIONS,
  MOCK_PASS_PRICE_USD,
  mockAccessLine,
  requireMockConfig,
  topicLabel,
} from "./config-copy";

const CHECKED = "29 Nov 2026";
const SLUG = "servsafe-food-handler-readiness-check";
const config = requireMockConfig(SLUG);

export const servsafeFoodHandlerEditorial: MockEditorialBundle = {
  slug: SLUG,
  howToPrepare: `The ServSafe Food Handler assessment has 40 questions, no time limit and a pass mark of 75%, so there is no need to rush. Take the free ${FREE_DIAGNOSTIC_QUESTIONS}-question start, then go through each course area and check which of the four practice topics you miss most.`,
  sections: [
    {
      heading: "What is ServSafe Food Handler?",
      paragraphs: [
        "ServSafe Food Handler is an online course and assessment from the National Restaurant Association. It is made for staff who prepare, cook or serve food. The course takes about **60 to 90 minutes** and is offered in English and Spanish.",
        "You have **12 months** from purchase to start the course. Once you start, it expires after **60 days**. An optional job-specific section is also available.",
      ],
    },
    {
      heading: "What are the five course areas?",
      paragraphs: ["You must complete each section before the assessment unlocks. The official areas are:"],
      bullets: [
        "Basic Food Safety.",
        "Personal Hygiene.",
        "Cross-Contamination and Allergens.",
        "Time & Temperature.",
        "Cleaning and Sanitation.",
      ],
    },
    {
      heading: "How does the assessment work?",
      paragraphs: [
        "The assessment has **40 questions**. It is not proctored and has no time limit. You pass with at least **75%**, which is 30 correct answers out of 40.",
        "You get **3 attempts**. After the third failure you must buy a new course. Some jurisdictions have special regulations, so the passing score they require may vary.",
      ],
    },
    {
      heading: "Does your state have its own rules?",
      paragraphs: [
        "Yes, it can. Depending on your state, you may be able to take the assessment online, or you may need a proctor present. Check your state and local regulatory information and your employer's policies before you buy.",
        "Choose the course packet for the state you will work in. Employers may also have their own policies on top of state and local rules, so ask before you start. The classroom or print version is given by an instructor, while the online assessment needs no proctor.",
      ],
    },
    {
      heading: "What this check covers",
      paragraphs: ["Our four topics are our own groupings of the course material. They do not match the five official areas one for one:"],
      bullets: [
        `**${topicLabel(config, "contamination")}:** how food becomes unsafe and how to keep it apart from hazards.`,
        `**${topicLabel(config, "hygiene")}:** handwashing, illness and clean habits at work.`,
        `**${topicLabel(config, "time-temp")}:** holding, cooking and cooling food safely.`,
        `**${topicLabel(config, "cleaning")}:** cleaning, sanitising and allergen awareness.`,
      ],
    },
    {
      heading: "A 2-week plan",
      paragraphs: [
        `**Week 1:** Free ${FREE_DIAGNOSTIC_QUESTIONS}-question start, then contamination and personal hygiene. Write down the handwashing steps from memory, and note which questions you missed and why.`,
        `**Week 2:** Time and temperature, then cleaning and allergens. Then sit the full ${config.questionCount}-question / ${config.durationMinutes}-minute check on fresh draws. Access: ${mockAccessLine(config)}. Aiming for a supervisory role? See the [ServSafe Manager practice test](/mock-exams/servsafe-manager-mock).`,
      ],
    },
  ],
  faqs: [
    {
      question: "How many questions are on the ServSafe Food Handler assessment?",
      answer: `40 questions. It is not proctored and has no time limit (checked ${CHECKED}).`,
    },
    {
      question: "What score do I need to pass ServSafe Food Handler?",
      answer: "At least 75%. Some jurisdictions have special regulations, and the required passing score may vary.",
    },
    {
      question: "How many attempts do I get?",
      answer: "Three. After the third failed attempt you must buy a new course.",
    },
    {
      question: "How long does the ServSafe Food Handler course take?",
      answer: "About 60 to 90 minutes of instruction, in English and Spanish. You have 12 months from purchase to start, and once started the course expires after 60 days.",
    },
    {
      question: "Can I take it online in my state?",
      answer: "It depends on your state. You may be able to take it online, or you may need a proctor present. Check state and local rules and your employer's policies, and choose the course packet for the state you will work in.",
    },
    {
      question: "How long is the UniPrep2Go ServSafe Food Handler practice test?",
      answer: `The free start is ${FREE_DIAGNOSTIC_QUESTIONS} questions. The full check is ${config.questionCount} questions in ${config.durationMinutes} minutes. It is practice for the course content, not the official ServSafe course or assessment, and it has a time limit that the real assessment does not. Unlimited retakes are on UniPrep Mock Pass ($${MOCK_PASS_PRICE_USD}, unlimited mocks).`,
    },
  ],
  sources: [
    { label: "ServSafe — Food Handler", url: "https://www.servsafe.com/ServSafe-Food-Handler", checked: CHECKED },
    { label: "ServSafe — Food Handler: Get certified", url: "https://www.servsafe.com/ServSafe-Food-Handler/Get-Certified", checked: CHECKED },
  ],
};
