import type { MockEditorialBundle } from "./types";
import {
  FREE_DIAGNOSTIC_QUESTIONS,
  MOCK_PASS_PRICE_USD,
  mockAccessLine,
  requireMockConfig,
  topicLabel,
} from "./config-copy";

const CHECKED = "29 Nov 2026";
const SLUG = "shrm-cp-readiness-check";
const config = requireMockConfig(SLUG);

export const shrmCpEditorial: MockEditorialBundle = {
  slug: SLUG,
  howToPrepare: `Half the SHRM-CP exam is HR-specific knowledge and 40% is situational judgment, so practise both. Take the free ${FREE_DIAGNOSTIC_QUESTIONS}-question start, then work on choosing the best action in a scenario, not only on recalling definitions. Study each section knowing that you cannot go back to section 1.`,
  sections: [
    {
      heading: "What is the SHRM-CP exam format?",
      paragraphs: [
        "The exam has **134 multiple-choice questions**: **80 stand-alone knowledge items** and **54 situational judgment items**. SHRM also mixes in **24 unscored field-test items**. You cannot tell them apart, so answer every question properly.",
        "It is computer-based at Prometric test centres and has **two sections of up to 1 hour 50 minutes** each. The sections are timed separately. Unused time does not carry over, and you cannot return to section 1. Around the test there is a 2-minute confidentiality reminder, a 10-minute tutorial and an 8-minute survey.",
      ],
    },
    {
      heading: "How is the content weighted?",
      paragraphs: [
        "SHRM's Body of Applied Skills and Knowledge (BASK) is the blueprint. It splits the content into **Behavioural Competency Clusters** and **HR Knowledge Domains**:",
      ],
      bullets: [
        "**Behavioural Competency Clusters:** Leadership 19%, Business 17.5%, Interpersonal 13.5%.",
        "**HR Knowledge Domains:** People 19%, Organization 18%, Workplace 13%.",
        "**By item type:** Situational Judgment 40%, Foundational Knowledge 10%, HR-Specific Knowledge 50%.",
      ],
    },
    {
      heading: "How do situational judgment items work?",
      paragraphs: [
        "These items present a realistic work scenario. You earn credit only for choosing the **best action**. A reasonable but weaker option scores nothing, so read all the options before you commit.",
        "Scores run from 120 to 200, and every candidate who passes receives 200.",
      ],
    },
    {
      heading: "Who can apply, and what does it cost?",
      paragraphs: [
        "The SHRM-CP needs **no degree and no HR experience**. SHRM describes it as intended for people doing general HR duties, students, and people pursuing HR careers.",
        "Early-bird fees are **$350 for members and $450 for non-members**, including a $50 non-refundable application fee. Standard fees add a $49 deadline fee: **$399 and $499**. A retest costs the full exam fee. SHRM runs two testing windows a year. Test Window 2 runs 1 Dec 2026 to 15 Feb 2027, and the 2027 Test Window 1 opens 4 Jan 2027.",
      ],
    },
    {
      heading: "Keeping the credential",
      paragraphs: [
        "Recertify every **3 years** with **60 professional development credits (PDCs)**, or retest in the last year of the cycle. The PDC route costs **$165 for members and $210 for non-members**.",
      ],
    },
    {
      heading: "What this check covers",
      paragraphs: ["This check groups its questions into four topics. They are our own groupings, built around SHRM's three knowledge domains plus a competency block:"],
      bullets: [
        `**${topicLabel(config, "people")}:** recruiting, selection, development and employee engagement.`,
        `**${topicLabel(config, "organization")}:** structure, culture, change and employee relations.`,
        `**${topicLabel(config, "workplace")}:** laws, safety, risk and workplace rules.`,
        `**${topicLabel(config, "strategy")}:** business, interpersonal and leadership competencies, tested through scenarios.`,
      ],
    },
    {
      heading: "A 4-week plan",
      paragraphs: [
        `**Week 1:** Free ${FREE_DIAGNOSTIC_QUESTIONS}-question start. Mark which misses were knowledge gaps and which were bad scenario choices.`,
        "**Week 2:** People and Organization. After each scenario, say why the best option beat the second best.",
        "**Week 3:** Workplace and the competency block. Practise answering without going back to earlier items.",
        `**Week 4:** Sit the full ${config.questionCount}-question / ${config.durationMinutes}-minute check on fresh draws and review every miss. Access: ${mockAccessLine(config)}. Aiming higher? See the [SHRM-SCP practice test](/mock-exams/shrm-scp-readiness-check).`,
      ],
    },
  ],
  faqs: [
    {
      question: "How many questions are on the SHRM-CP exam?",
      answer: `134 scored multiple-choice questions: 80 knowledge items and 54 situational judgment items, plus 24 unscored field-test items (SHRM, checked ${CHECKED}).`,
    },
    {
      question: "How long is the SHRM-CP exam?",
      answer: "Two separately timed sections of up to 1 hour 50 minutes each. Unused time does not carry over, and you cannot return to section 1.",
    },
    {
      question: "What is the SHRM-CP score scale?",
      answer: "Scores range from 120 to 200, and every candidate who passes receives 200.",
    },
    {
      question: "Do I need HR experience for the SHRM-CP?",
      answer: "No. SHRM requires no degree and no HR experience for the SHRM-CP.",
    },
    {
      question: "How much does the SHRM-CP exam cost?",
      answer: "Early bird is $350 for members and $450 for non-members. Standard is $399 and $499. A retest costs the full exam fee.",
    },
    {
      question: "How long is the UniPrep2Go SHRM-CP practice test?",
      answer: `The free start is ${FREE_DIAGNOSTIC_QUESTIONS} questions. The full check is ${config.questionCount} questions in ${config.durationMinutes} minutes, shorter than the real exam and without its separately timed sections. Unlimited retakes are on UniPrep Mock Pass ($${MOCK_PASS_PRICE_USD}, unlimited mocks).`,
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
