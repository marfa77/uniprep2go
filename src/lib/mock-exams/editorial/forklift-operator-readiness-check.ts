import type { MockEditorialBundle } from "./types";
import {
  FREE_DIAGNOSTIC_QUESTIONS,
  MOCK_PASS_PRICE_USD,
  mockAccessLine,
  requireMockConfig,
  topicLabel,
} from "./config-copy";

const CHECKED = "29 Nov 2026";
const SLUG = "forklift-operator-readiness-check";
const config = requireMockConfig(SLUG);

export const forkliftOperatorEditorial: MockEditorialBundle = {
  slug: SLUG,
  howToPrepare: `There is no national forklift exam to pass, so this check is practice for the knowledge side of your employer's training. Take the free ${FREE_DIAGNOSTIC_QUESTIONS}-question start, then use your employer's training and the truck's operator manual for the hands-on side.`,
  sections: [
    {
      heading: "Is there an OSHA forklift licence?",
      paragraphs: [
        "No. OSHA has no national forklift licence or test. Under 29 CFR 1910.178(l), the **employer** must make sure each operator is competent. Competence is shown by completing training and an evaluation.",
        "Nobody may operate a powered industrial truck until they complete that training, except while training. Trainees may operate a truck only under the direct supervision of people with the knowledge, training and experience to train and evaluate, and only where it does not endanger the trainee or others.",
        "The employer certifies each operator. The certification records the operator's name, the training date, the evaluation date and who trained or evaluated them.",
      ],
    },
    {
      heading: "What does the training combine?",
      paragraphs: ["Training has three parts:"],
      bullets: [
        "**Formal instruction:** lecture, discussion, interactive computer learning, video or written material.",
        "**Practical training:** demonstrations by the trainer and exercises by the trainee.",
        "**Evaluation:** a check of your performance in the workplace.",
      ],
    },
    {
      heading: "What topics must the training include?",
      paragraphs: [
        "The rule lists truck topics and workplace topics. Truck topics include operating instructions and warnings, controls and instruments, steering and manoeuvring, visibility, fork and attachment limits, vehicle capacity, vehicle stability, operator inspection and maintenance, and refuelling and battery charging.",
        "Workplace topics include surface conditions, load stability, stacking and unstacking, pedestrian traffic, narrow aisles, hazardous locations, ramps and slopes, and closed areas where poor ventilation could let carbon monoxide or diesel exhaust build up.",
      ],
    },
    {
      heading: "When is refresher training needed?",
      paragraphs: [
        "Refresher training and an evaluation are required when an operator is seen operating unsafely, is in an accident or near-miss, has an evaluation showing unsafe operation, or is assigned a different type of truck. They are also required when a workplace condition changes in a way that could affect safe operation.",
        "A performance evaluation is required at least once every **three years**. Earlier training on a topic need not be repeated if it suits the truck and conditions and the operator is evaluated as competent.",
      ],
    },
    {
      heading: "What this check covers",
      paragraphs: ["Our check is practice for the knowledge side only. It splits its questions into four areas:"],
      bullets: [
        `**${topicLabel(config, "stability")}:** capacity, load centre and what keeps a truck upright.`,
        `**${topicLabel(config, "inspection")}:** operator checks before use and when to take a truck out of service.`,
        `**${topicLabel(config, "operation")}:** travelling, steering, stacking and using forks safely.`,
        `**${topicLabel(config, "pedestrians")}:** pedestrian traffic, visibility and moving loads safely.`,
      ],
    },
    {
      heading: "A 1-week plan",
      paragraphs: [
        `**Days 1–2:** Free ${FREE_DIAGNOSTIC_QUESTIONS}-question start. Read your truck's operator manual and your employer's safety rules.`,
        "**Days 3–5:** Study stability and capacity, then the pre-use inspection. Practise the inspection on a real truck if your employer allows it.",
        `**Days 6–7:** Sit the full ${config.questionCount}-question, ${config.durationMinutes}-minute check and review each miss. Access: ${mockAccessLine(config)}.`,
      ],
    },
    {
      heading: "Related practice",
      paragraphs: [
        "If your job covers wider workplace safety, try the [OSHA 10 General practice test](/mock-exams/osha-10-general-readiness-check).",
      ],
    },
  ],
  faqs: [
    {
      question: "Do I need a forklift licence from OSHA?",
      answer: "No. OSHA has no national forklift licence or test. Your employer must train you, evaluate you and certify that you are competent.",
    },
    {
      question: "Who certifies a forklift operator?",
      answer: "The employer. The certification records the operator's name, training date, evaluation date and who trained or evaluated them.",
    },
    {
      question: "How often is an evaluation needed?",
      answer: "At least once every three years. Refresher training may be needed sooner, for example after an accident or near-miss.",
    },
    {
      question: "Can I drive a truck before finishing training?",
      answer: "Only as a trainee, under direct supervision by people with the knowledge, training and experience to train and evaluate, and only where it does not endanger anyone.",
    },
    {
      question: "Does a different truck type need new training?",
      answer: "Refresher training and an evaluation are required when an operator is assigned a different type of truck.",
    },
    {
      question: "How long is the UniPrep2Go forklift practice test?",
      answer: `The free start is ${FREE_DIAGNOSTIC_QUESTIONS} questions. The full check is ${config.questionCount} questions in ${config.durationMinutes} minutes. Our check differs from the real test of your employer's training, because no national exam exists, so use it for practice only. Unlimited retakes are on UniPrep Mock Pass ($${MOCK_PASS_PRICE_USD}, unlimited mocks).`,
    },
  ],
  sources: [
    { label: "29 CFR 1910.178 — Powered industrial trucks", url: "https://www.ecfr.gov/current/title-29/subtitle-B/chapter-XVII/part-1910/subpart-N/section-1910.178", checked: CHECKED },
    { label: "29 CFR 1910.178(l) — Operator training", url: "https://www.ecfr.gov/current/title-29/subtitle-B/chapter-XVII/part-1910/subpart-N/section-1910.178#p-1910.178(l)", checked: CHECKED },
  ],
};
