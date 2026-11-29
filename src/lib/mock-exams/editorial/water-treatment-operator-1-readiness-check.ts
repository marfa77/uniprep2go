import type { MockEditorialBundle } from "./types";
import {
  FREE_DIAGNOSTIC_QUESTIONS,
  MOCK_PASS_PRICE_USD,
  mockAccessLine,
  requireMockConfig,
  topicLabel,
} from "./config-copy";

const CHECKED = "29 Nov 2026";
const SLUG = "water-treatment-operator-1-readiness-check";
const config = requireMockConfig(SLUG);

export const waterTreatmentOperatorEditorial: MockEditorialBundle = {
  slug: SLUG,
  howToPrepare: `This is UniPrep2Go's own study guide, not an official source, and licensing requirements vary by state. Take the free ${FREE_DIAGNOSTIC_QUESTIONS}-question start, then let your topic scores decide whether to begin with treatment processes or with sampling and reporting.`,
  sections: [
    {
      heading: "What the job involves",
      paragraphs: [
        "The US Bureau of Labor Statistics (BLS) describes operators as people who manage a system of machines, including computerised systems, to transfer or treat water or wastewater. Water plant operators run equipment and monitor plants that treat water to make it safe to drink. Their duties include:",
      ],
      bullets: [
        "adding chemicals such as chlorine to disinfect water;",
        "collecting and testing water and sewage samples;",
        "documenting and reporting test results to regulatory agencies;",
        "following environmental regulations;",
        "monitoring operating conditions, meters and gauges.",
      ],
    },
    {
      heading: "Working conditions",
      paragraphs: [
        "BLS says operators must be able to run equipment manually if the plant malfunctions. Plants operate 24 hours a day, 7 days a week, so rotating shifts are common and operators may be on call. The work is both indoors and outdoors, and the hazards BLS lists are slippery walkways, dangerous gases and malfunctioning equipment.",
      ],
    },
    {
      heading: "How licensing works in general terms",
      paragraphs: [
        "BLS says operators typically need at least a high school diploma or equivalent and complete on-the-job training. A state licence is usually required, and entry-level workers can complete the licensing requirements during that training. Requirements and standards vary widely by state, and licences typically have multiple levels. Employers may prefer a certificate, associate's or bachelor's degree in a related field, and some workers earn professional certification.",
        "Our page title says \"Operator 1\", but the name and number of levels vary by state, so treat it as a label for an entry-level check rather than an official grade.",
      ],
    },
    {
      heading: "What this check covers",
      paragraphs: ["We group the questions into four topics. These are our own groupings, not an official exam blueprint:"],
      bullets: [
        `**${topicLabel(config, "treatment")}:** the steps that turn raw water into drinking water, including disinfection.`,
        `**${topicLabel(config, "labs")}:** sampling, testing and reading the numbers a plant produces.`,
        `**${topicLabel(config, "safety")}:** hazards, chemical handling and keeping machinery running safely.`,
        `**${topicLabel(config, "regs")}:** documenting results and reporting them to regulators.`,
      ],
    },
    {
      heading: "What to confirm with your state or employer",
      paragraphs: ["Because the rules vary, ask these before you plan your study time:"],
      bullets: [
        "Which agency issues operator licences in your state, and what does it call the entry level?",
        "What education and on-the-job training does that level require?",
        "Is there an exam, and what format, topics and study references does the agency publish?",
        "Does your employer sponsor training or exam fees?",
        "How do renewal and continuing education work once you are licensed?",
      ],
    },
    {
      heading: "A 4-week plan",
      paragraphs: [
        `**Week 1:** Free ${FREE_DIAGNOSTIC_QUESTIONS}-question start, then draw the path water takes through a plant from intake to delivery and mark where chlorine is added.`,
        "**Week 2:** Sampling and testing. Practise explaining why each test is run and what you would do if a result looked wrong.",
        "**Week 3:** Safety and reporting. Review gas, chemical and walkway hazards, then how results are documented and sent to regulators.",
        `**Week 4:** Sit the full ${config.questionCount}-question / ${config.durationMinutes}-minute check on fresh draws. Access: ${mockAccessLine(config)}. Working towards the other side of the plant? See the [wastewater operator practice test](/mock-exams/wastewater-operator-1-readiness-check).`,
      ],
    },
  ],
  faqs: [
    {
      question: "What does a water treatment operator do?",
      answer: "According to BLS, water plant operators run equipment and monitor plants that treat water to make it safe to drink, including adding chemicals such as chlorine, testing samples and reporting results to regulatory agencies.",
    },
    {
      question: "Do water treatment operators need a licence?",
      answer: "BLS says a state licence is usually required, with entry-level workers completing requirements during on-the-job training. Standards vary widely by state, so check with your state's licensing agency.",
    },
    {
      question: "What education do I need to become an operator?",
      answer: "BLS says operators typically need at least a high school diploma or equivalent plus on-the-job training. Employers may prefer a certificate or degree in a related field.",
    },
    {
      question: "Is the exam the same in every state?",
      answer: "No. Requirements and standards vary widely by state, and licences typically have multiple levels. Confirm the format and content with your own state agency.",
    },
    {
      question: "How is this different from the wastewater page?",
      answer: "Water operators treat water to make it safe to drink, while wastewater operators remove pollutants from domestic and industrial waste. The [wastewater check](/mock-exams/wastewater-operator-1-readiness-check) covers that side.",
    },
    {
      question: "How long is the UniPrep2Go water treatment operator practice test?",
      answer: `The free start is ${FREE_DIAGNOSTIC_QUESTIONS} questions. The full check is ${config.questionCount} questions in ${config.durationMinutes} minutes. It is our own practice and not an official exam, so it will not match your state's test. Unlimited retakes are on UniPrep Mock Pass ($${MOCK_PASS_PRICE_USD}, unlimited mocks).`,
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
