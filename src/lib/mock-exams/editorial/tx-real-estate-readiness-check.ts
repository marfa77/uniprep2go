import type { MockEditorialBundle } from "./types";
import {
  FREE_DIAGNOSTIC_QUESTIONS,
  MOCK_PASS_PRICE_USD,
  mockAccessLine,
  requireMockConfig,
  topicLabel,
} from "./config-copy";

const CHECKED = "29 Nov 2026";
const SLUG = "tx-real-estate-readiness-check";
const config = requireMockConfig(SLUG);

export const txRealEstateEditorial: MockEditorialBundle = {
  slug: SLUG,
  howToPrepare: `**Texas only.** Your result is two separate portions, national and state. Take the free ${FREE_DIAGNOSTIC_QUESTIONS}-question start to see whether licence law, contracts and agency, or finance needs the most work, then spend your time there. Pass both portions well inside their one-year validity windows.`,
  sections: [
    {
      heading: "How does the Texas licence exam work?",
      paragraphs: [
        "**Texas only.** The Texas Real Estate Commission (TREC) licenses sales agents. Pearson VUE delivers the licence exam, which has a **national portion** and a **state portion**. This page is about Texas; other states use different rules and different exams.",
        "Before you can sit the exam, TREC requires **180 classroom hours** of qualifying education. The required courses are Principles of Real Estate I and II, Law of Agency, Law of Contracts, Promulgated Contract Forms, and Real Estate Finance.",
      ],
    },
    {
      heading: "Why does the state portion need separate study?",
      paragraphs: [
        "On the state portion, Texas-specific rules decide the answer. Three areas matter most: TREC licence law, agency disclosures, and which promulgated contract form applies to a situation. A general national textbook will not settle those questions for you.",
        "Because the two portions are separate, you can find out which one is holding you back and study it on its own.",
      ],
    },
    {
      heading: "Retakes and deadlines",
      paragraphs: [
        "Pearson VUE says that after **three failed attempts** you must complete an extra **30 classroom hours** of qualifying education for each failed portion before you can retest.",
        "TREC says your application expires **one year** after you file it. Under **22 TAC § 535.57(e)**, a passing result on the national portion and a passing result on the state portion are each valid for **one year from the date that portion was passed**. If you pass one portion early, plan the other one inside that year.",
      ],
    },
    {
      heading: "What this check covers",
      paragraphs: ["**Texas only.** This check groups its questions into four topics:"],
      bullets: [
        `**${topicLabel(config, "license-law")}:** who must hold a licence, licence duties and TREC rules.`,
        `**${topicLabel(config, "contracts-agency")}:** agency relationships, disclosures and promulgated contract forms.`,
        `**${topicLabel(config, "finance-closing")}:** loans, closing and the maths behind them.`,
        `**${topicLabel(config, "property-practice")}:** ownership, land and everyday practice.`,
      ],
    },
    {
      heading: "A 4-week plan",
      paragraphs: [
        `**Week 1:** Free ${FREE_DIAGNOSTIC_QUESTIONS}-question start. Write down which of the four topics scored lowest.`,
        "**Week 2:** Licence law and agency. Learn the rules, then the Texas disclosures that go with them.",
        "**Week 3:** Contracts and promulgated forms, then finance, closing and the calculations. Redo every miss the next day.",
        `**Week 4:** Sit the full ${config.questionCount}-question / ${config.durationMinutes}-minute check on fresh draws and review every miss by topic. Access: ${mockAccessLine(config)}. For a state comparison, see the [California real estate practice test](/mock-exams/california-real-estate-readiness-check).`,
      ],
    },
  ],
  faqs: [
    {
      question: "Who runs the Texas real estate licence exam?",
      answer: `TREC licenses sales agents, and Pearson VUE delivers the exam, which has a national portion and a state portion (checked ${CHECKED}).`,
    },
    {
      question: "How many classroom hours do I need before the Texas exam?",
      answer: "180 hours of qualifying education: Principles of Real Estate I and II, Law of Agency, Law of Contracts, Promulgated Contract Forms, and Real Estate Finance.",
    },
    {
      question: "How long are Texas exam results valid?",
      answer: "Under 22 TAC § 535.57(e), each portion's passing result is valid for one year from the date you passed it. Your application also expires one year after you file it.",
    },
    {
      question: "What happens if I fail the Texas exam three times?",
      answer: "Pearson VUE says you must complete an extra 30 classroom hours of qualifying education for each failed portion before you can retest.",
    },
    {
      question: "Does this page apply outside Texas?",
      answer: "No. It is Texas only. Other states have their own licensing bodies and exams, so check your own state's rules.",
    },
    {
      question: "How long is the UniPrep2Go Texas real estate practice test?",
      answer: `The free start is ${FREE_DIAGNOSTIC_QUESTIONS} questions. The full check is ${config.questionCount} questions in ${config.durationMinutes} minutes, shorter than the real exam, and it uses four topic groups of our own. Unlimited retakes are on UniPrep Mock Pass ($${MOCK_PASS_PRICE_USD}, unlimited mocks).`,
    },
  ],
  sources: [
    { label: "TREC — Become a sales agent", url: "https://www.trec.texas.gov/become-licensed/sales-agent", checked: CHECKED },
    { label: "Pearson VUE — Texas Real Estate Commission exams", url: "https://www.pearsonvue.com/us/en/tx/realestate.html", checked: CHECKED },
    {
      label: "22 TAC § 535.57(e) — examination results valid one year per portion",
      url: "https://texreg.sos.state.tx.us/public/readtac$ext.ViewTAC?tac_view=5&ti=22&pt=1&ch=535&sch=535.57",
      checked: CHECKED,
    },
    {
      label: "TREC — FAQ: exam section validity when reapplying",
      url: "https://www.trec.texas.gov/i-passed-one-section-exam-and-my-application-has-expired-will-i-need-take-both-sections-exam-when-i",
      checked: CHECKED,
    },
  ],
};
