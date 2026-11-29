import type { MockEditorialBundle } from "./types";
import {
  FREE_DIAGNOSTIC_QUESTIONS,
  MOCK_PASS_PRICE_USD,
  mockAccessLine,
  requireMockConfig,
  topicLabel,
} from "./config-copy";

const CHECKED = "29 Nov 2026";
const SLUG = "shrm-scp-readiness-check";
const config = requireMockConfig(SLUG);

export const shrmScpEditorial: MockEditorialBundle = {
  slug: SLUG,
  howToPrepare: `The SHRM-SCP is for strategic-level HR work, but the exam still pairs 80 knowledge items with 54 judgment scenarios. Take the free ${FREE_DIAGNOSTIC_QUESTIONS}-question start, then train on scenario questions, where only the best action earns credit. Plan your time per section, because each one is closed once you finish it.`,
  sections: [
    {
      heading: "Who qualifies for the SHRM-SCP?",
      paragraphs: [
        "SHRM asks for **at least 3 years of strategic-level HR or HR-related work**, or holding the **SHRM-CP for at least 3 years**. No degree is needed.",
        "Qualifying work must total **at least 1,000 hours per calendar year**. Part-time work counts toward that figure.",
      ],
    },
    {
      heading: "Test structure and timing",
      paragraphs: [
        "You answer **134 multiple-choice questions**: 80 stand-alone knowledge items and 54 situational judgment items. A further **24 field-test items** are unscored and are not marked, so each question deserves full effort.",
        "Delivery is computer-based at Prometric test centres. The test has **two sections, each up to 110 minutes**. Time left in one section is lost, and you cannot go back to section 1. Expect extra time for a 2-minute confidentiality reminder, a 10-minute introduction and tutorial, and an 8-minute survey.",
      ],
    },
    {
      heading: "Where the marks sit",
      paragraphs: ["SHRM publishes these weights from its Body of Applied Skills and Knowledge (BASK):"],
      bullets: [
        "**Competency clusters:** Leadership 19%, Business 17.5%, Interpersonal 13.5%.",
        "**Knowledge domains:** People 19%, Organization 18%, Workplace 13%.",
        "**Item types:** Situational Judgment 40%, Foundational Knowledge 10%, HR-Specific Knowledge 50%.",
      ],
    },
    {
      heading: "Scoring and fees",
      paragraphs: [
        "Scores are reported on a 120 to 200 scale, and a passing candidate receives 200. Judgment items present a realistic situation and give credit only for the best action.",
        "Early-bird pricing is **$350 (member) or $450 (non-member)** and includes a $50 non-refundable application fee. The standard rate adds a $49 deadline fee, giving **$399 or $499**. A retest costs the full fee. There are two testing windows each year. Window 2 runs 1 Dec 2026 to 15 Feb 2027; the 2027 Window 1 opens 4 Jan 2027.",
        "To recertify, earn **60 PDCs** in 3 years or retest in the cycle's final year. The PDC route is **$165 (member) or $210 (non-member)**.",
      ],
    },
    {
      heading: "What this check covers",
      paragraphs: ["Our four topics are our own groupings, not SHRM's official headings:"],
      bullets: [
        `**${topicLabel(config, "people")}:** talent acquisition, development, engagement and retention.`,
        `**${topicLabel(config, "organization")}:** organisational design, culture, change and employee relations.`,
        `**${topicLabel(config, "workplace")}:** employment law, risk, safety and compliance.`,
        `**${topicLabel(config, "leadership")}:** leading HR, influencing stakeholders and judging situations at a strategic level.`,
      ],
    },
    {
      heading: "A 4-week study route",
      paragraphs: [
        `**Week 1:** Free ${FREE_DIAGNOSTIC_QUESTIONS}-question start, then list the topics where you guessed.`,
        "**Week 2:** People and Organization. For every scenario, decide who the stakeholders are before you read the options.",
        "**Week 3:** Workplace and Leadership. Practise the strategic view: what outcome does the business need?",
        `**Week 4:** Sit the full ${config.questionCount}-question / ${config.durationMinutes}-minute check on fresh draws and review every miss. Access: ${mockAccessLine(config)}. Not yet at the strategic level? See the [SHRM-CP practice test](/mock-exams/shrm-cp-readiness-check).`,
      ],
    },
  ],
  faqs: [
    {
      question: "What experience do I need for the SHRM-SCP?",
      answer: `At least 3 years of strategic-level HR or HR-related work, or the SHRM-CP held for at least 3 years, with at least 1,000 qualifying hours per calendar year (SHRM, checked ${CHECKED}). No degree is needed.`,
    },
    {
      question: "Does part-time work count toward SHRM-SCP eligibility?",
      answer: "Yes. Part-time work counts, as long as qualifying work totals at least 1,000 hours per calendar year.",
    },
    {
      question: "How many questions are on the SHRM-SCP exam?",
      answer: "134 multiple-choice questions (80 knowledge, 54 situational judgment) plus 24 unscored field-test items.",
    },
    {
      question: "How are the SHRM-SCP sections timed?",
      answer: "Each of the two sections allows up to 1 hour 50 minutes. Time is not carried over, and you cannot return to section 1.",
    },
    {
      question: "How much does the SHRM-SCP exam cost?",
      answer: "Early bird is $350 for members and $450 for non-members; standard is $399 and $499. A retest costs the full exam fee.",
    },
    {
      question: "How long is the UniPrep2Go SHRM-SCP practice test?",
      answer: `The free start is ${FREE_DIAGNOSTIC_QUESTIONS} questions. The full check is ${config.questionCount} questions in ${config.durationMinutes} minutes, shorter than the real exam and without its two separately timed sections. Unlimited retakes are on UniPrep Mock Pass ($${MOCK_PASS_PRICE_USD}, unlimited mocks).`,
    },
  ],
  sources: [
    { label: "SHRM — Certification", url: "https://www.shrm.org/credentials/certification", checked: CHECKED },
    { label: "SHRM — Eligibility criteria", url: "https://www.shrm.org/credentials/certification/eligibility-criteria", checked: CHECKED },
    { label: "SHRM — Body of Applied Skills and Knowledge (BASK)", url: "https://www.shrm.org/credentials/certification/exam-preparation/bask", checked: CHECKED },
    { label: "SHRM — Recertification", url: "https://www.shrm.org/credentials/certification/recertification", checked: CHECKED },
    {
      label: "SHRM — 2026 Certification Handbook (PDF)",
      url: "https://www.shrm.org/content/dam/en/shrm/credentials/shrm-certification/2026_shrm_certification-handbook.pdf",
      checked: CHECKED,
    },
  ],
};
