import type { MockEditorialBundle } from "./types";
import {
  FREE_DIAGNOSTIC_QUESTIONS,
  MOCK_PASS_PRICE_USD,
  mockAccessLine,
  requireMockConfig,
  topicLabel,
} from "./config-copy";

const CHECKED = "29 Nov 2026";
const SLUG = "wastewater-operator-1-readiness-check";
const config = requireMockConfig(SLUG);

export const wastewaterOperatorEditorial: MockEditorialBundle = {
  slug: SLUG,
  howToPrepare: `Wastewater study rewards a clear picture of the whole process from inlet to discharge. This is UniPrep2Go's own guide, not an official source, and requirements vary by state. Take the free ${FREE_DIAGNOSTIC_QUESTIONS}-question start, then work on whichever of process, safety, labs or regulations scores lowest.`,
  sections: [
    {
      heading: "What the job involves",
      paragraphs: [
        "BLS says wastewater operators remove pollutants from domestic and industrial waste. Like their drinking-water colleagues, they manage a system of machines, including computerised systems, and the Bureau lists duties that apply across both fields, among them:",
      ],
      bullets: [
        "collecting and testing water and sewage samples;",
        "documenting and reporting test results to regulatory agencies;",
        "following environmental regulations;",
        "monitoring operating conditions, meters and gauges.",
      ],
    },
    {
      heading: "Hazards and shift patterns",
      paragraphs: [
        "The same BLS page says operators must be able to operate equipment manually if there is a plant malfunction. Plants run 24 hours a day, 7 days a week, with rotating shifts and possible on-call duty. Work happens indoors and outdoors, and the listed hazards are slippery walkways, dangerous gases and malfunctioning equipment. That is why confined-space and gas awareness get their own topic in this check.",
      ],
    },
    {
      heading: "Licensing in general terms",
      paragraphs: [
        "A high school diploma or equivalent and on-the-job training are typically the starting point, according to BLS. It adds that a state licence is usually required, that standards vary widely by state, and that licences typically have multiple levels. Some employers prefer a certificate or degree in a related field.",
        "The \"Operator 1\" in our title is our label for an entry-level check. Level names vary by state, so look up your own state's wording before you rely on it.",
      ],
    },
    {
      heading: "What this check covers",
      paragraphs: ["These four topics are our own groupings, not an official blueprint:"],
      bullets: [
        `**${topicLabel(config, "process")}:** how waste moves through a plant and how each stage removes pollutants.`,
        `**${topicLabel(config, "safety")}:** gases, confined spaces and equipment hazards.`,
        `**${topicLabel(config, "labs")}:** collecting samples and interpreting test results.`,
        `**${topicLabel(config, "regs")}:** documentation and reporting to regulators.`,
      ],
    },
    {
      heading: "What to confirm with your state or employer",
      paragraphs: ["Check each of these with the people who actually set the rules for you:"],
      bullets: [
        "Which state body licenses wastewater operators, and how does it name the first level?",
        "Is a diploma enough to start, or does your employer ask for more?",
        "Does the state require a written exam, and where is its content outline published?",
        "What training is the employer prepared to provide on the job?",
        "What does the permit for your plant require you to record and report?",
      ],
    },
    {
      heading: "A 3-week plan",
      paragraphs: [
        `**Week 1:** Free ${FREE_DIAGNOSTIC_QUESTIONS}-question start. Sketch a flow diagram of a plant and label what is removed at each stage.`,
        "**Week 2:** Safety first, then sampling and lab results. Say aloud what each reading tells an operator to do next.",
        `**Week 3:** Regulations and reporting, then sit the full ${config.questionCount}-question / ${config.durationMinutes}-minute check. Access: ${mockAccessLine(config)}. Also studying drinking water? Try the [water treatment operator check](/mock-exams/water-treatment-operator-1-readiness-check).`,
      ],
    },
  ],
  faqs: [
    {
      question: "What does a wastewater operator do?",
      answer: "BLS says wastewater operators remove pollutants from domestic and industrial waste, test samples, follow environmental regulations and report results to regulatory agencies.",
    },
    {
      question: "Is wastewater work dangerous?",
      answer: "BLS lists slippery walkways, dangerous gases and malfunctioning equipment as hazards, and operators must be able to run equipment manually if a plant malfunctions.",
    },
    {
      question: "Is a licence required for wastewater operators?",
      answer: "BLS says a state licence is usually required. Requirements vary widely by state, so confirm with your own licensing agency.",
    },
    {
      question: "Are the licence levels the same everywhere?",
      answer: "No. BLS says standards vary widely by state and licences typically have multiple levels, so the name of the first level depends on where you work.",
    },
    {
      question: "Can I study water and wastewater together?",
      answer: "They share sampling, safety and reporting themes, but the plants do different work. Use the [water treatment check](/mock-exams/water-treatment-operator-1-readiness-check) if you need the drinking-water side.",
    },
    {
      question: "How long is the UniPrep2Go wastewater operator practice test?",
      answer: `The free start is ${FREE_DIAGNOSTIC_QUESTIONS} questions. The full check is ${config.questionCount} questions in ${config.durationMinutes} minutes. It is our own practice and not an official exam. Unlimited retakes are on UniPrep Mock Pass ($${MOCK_PASS_PRICE_USD}, unlimited mocks).`,
    },
  ],
  sources: [
    {
      label: "BLS — Water and Wastewater Treatment Plant and System Operators",
      url: "https://www.bls.gov/ooh/production/water-and-wastewater-treatment-plant-and-system-operators.htm",
      checked: CHECKED,
    },
    { label: "BLS Occupational Outlook Handbook", url: "https://www.bls.gov/ooh/", checked: CHECKED },
  ],
};
