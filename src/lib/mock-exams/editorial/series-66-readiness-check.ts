import type { MockEditorialBundle } from "./types";
import {
  FREE_DIAGNOSTIC_QUESTIONS,
  MOCK_PASS_PRICE_USD,
  mockAccessLine,
  requireMockConfig,
  topicLabel,
} from "./config-copy";

const CHECKED = "29 Nov 2026";
const SLUG = "series-66-readiness-check";
const config = requireMockConfig(SLUG);

export const series66Editorial: MockEditorialBundle = {
  slug: SLUG,
  howToPrepare: `Try the free ${FREE_DIAGNOSTIC_QUESTIONS}-question set first to see whether products, recommendations, state law or ethics needs the most work. Then build up to full timed runs, since the real exam is 150 minutes long.`,
  sections: [
    {
      heading: "Series 66 exam facts: length, passing score, fee and corequisite",
      paragraphs: [
        "The Series 66 is the NASAA Uniform Combined State Law Examination, administered by FINRA. Passing it qualifies you as a representative of both a broker-dealer and an investment adviser.",
      ],
      bullets: [
        "**Items:** 100 scored questions plus 10 unscored.",
        "**Time:** 150 minutes.",
        "**Passing score:** at least 73 of the 100 scored questions correct.",
        "**Fee:** $177.",
        "**Corequisite:** the Series 7. FINRA's At a Glance box lists \"SIE + S7TO\". See the [Series 7 practice test](/mock-exams/series-7-readiness-check).",
        "**Accommodations:** the exam is online only for candidates who need a testing accommodation.",
      ],
    },
    {
      heading: "Series 66 content outline",
      paragraphs: [
        "We do not repeat topic percentages here. NASAA publishes the content outline on its exams page, and FINRA's Series 66 page points to it. Check the current outline before you plan your study time.",
      ],
    },
    {
      heading: "Series 66 or Series 65: choosing the route",
      paragraphs: [
        "The Series 66 has no prerequisite, but the Series 7 is a corequisite. If you do not plan to take the Series 7, compare the [Series 65 practice test](/mock-exams/series-65-readiness-check). If your role also needs the state agent exam, see the [Series 63 practice test](/mock-exams/series-63-readiness-check). Your firm decides which registrations you need.",
      ],
    },
    {
      heading: "What this Series 66 check covers",
      paragraphs: [
        "The check is split into four study topics so one report shows where your marks are lost.",
      ],
      bullets: [
        `**${topicLabel(config, "products")}:** the securities and insurance products that come up in adviser scenarios.`,
        `**${topicLabel(config, "recommendations")}:** client profiles, suitability and portfolio choices.`,
        `**${topicLabel(config, "state-law")}:** who must register, exclusions and exemptions, regulator powers, plus economic and quantitative basics.`,
        `**${topicLabel(config, "ethics")}:** prohibited practices, conflicts of interest, fiduciary duty and supervision.`,
      ],
    },
    {
      heading: "Retaking the Series 66: waits before and after 4 January 2027",
      paragraphs: [
        "The Series 66 follows NASAA's retake rules, not FINRA's shorter FINRA-exam waits.",
        "From 4 January 2027 you wait 30 days after a first or second failed attempt, which is unchanged, and 60 days after a third, down from 180. Exam windows opened before 4 January 2027 follow the old rules.",
      ],
    },
    {
      heading: "A 4-week Series 66 study plan",
      paragraphs: [
        `**Week 1:** Take the free ${FREE_DIAGNOSTIC_QUESTIONS}-question start. Then study registration: agents, broker-dealers, advisers, and who is excluded or exempt.`,
        "**Week 2:** Ethics and fiduciary duty. List prohibited practices, custody rules and the disclosures a client must receive.",
        "**Week 3:** Products and recommendations. For each product, write down who it suits and what can go wrong, then practise client scenarios.",
        `**Week 4:** Sit the full check of ${config.questionCount} questions in ${config.durationMinutes} minutes. Access: ${mockAccessLine(config)}. Review every explanation, then retake on a fresh draw.`,
      ],
    },
  ],
  faqs: [
    {
      question: "How many questions are on the Series 66 and what is the passing score?",
      answer:
        "100 scored questions plus 10 unscored, in 150 minutes. You pass by answering at least 73 of the 100 scored questions correctly.",
    },
    {
      question: "How much does the Series 66 cost?",
      answer: "FINRA lists the Series 66 fee as $177.",
    },
    {
      question: "Do I need the Series 7 for the Series 66?",
      answer:
        "Yes. FINRA lists the Series 7 as a corequisite, shown as \"SIE + S7TO\" in the At a Glance box. There is no other prerequisite.",
    },
    {
      question: "What does the Series 66 qualify me to do?",
      answer:
        "It qualifies you as a representative of both a broker-dealer and an investment adviser.",
    },
    {
      question: "How long do I wait to retake the Series 66?",
      answer:
        "From 4 January 2027, 30 days after a first or second failure and 60 days after a third. The third-attempt wait was 180 days before. Windows opened before that date follow the old rules.",
    },
    {
      question: "How long is the UniPrep2Go Series 66 practice test?",
      answer: `The free start is ${FREE_DIAGNOSTIC_QUESTIONS} questions. The full check is ${config.questionCount} questions in ${config.durationMinutes} minutes, so it is shorter than the 150-minute real exam, and its four topics are our own study split. Unlimited retakes are on UniPrep Mock Pass ($${MOCK_PASS_PRICE_USD}, unlimited mocks).`,
    },
  ],
  sources: [
    {
      label: "FINRA — Series 66 Uniform Combined State Law Exam",
      url: "https://www.finra.org/registration-exams-ce/qualification-exams/series66",
      checked: CHECKED,
    },
    {
      label: "FINRA — Series 7 General Securities Representative exam",
      url: "https://www.finra.org/registration-exams-ce/qualification-exams/series7",
      checked: CHECKED,
    },
  ],
};
