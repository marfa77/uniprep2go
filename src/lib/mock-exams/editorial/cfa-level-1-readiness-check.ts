import type { MockEditorialBundle } from "./types";
import { EXAM_PASS_PRICE_USD } from "../exam-pass-buyer";

const CHECKED = "23 Nov 2026";

const CFA_L1_2027_ROWS: MockEditorialBundle["weightTable"] = {
  heading: "How the CFA Level I topic weights change for 2027",
  introParagraphs: [
    "If you sit in the 2027 exam cycle, check that your study plan uses the new weights. CFA Institute renamed several topics and moved some of the ranges.",
    "Quantitative Methods, Financial Statement Analysis, Equities and Fixed Income are now each **11–14%** of the exam. Ethics is still large, but it no longer stands alone at the top.",
  ],
  rows: [
    {
      topicIds: ["ethics"],
      labelAliases: ["Ethical and Professional Standards"],
      session: "1",
      officialWeight: "10–15%",
      priorOfficialWeight: "15–20%",
    },
    {
      topicIds: ["quant"],
      labelAliases: ["Quantitative Methods"],
      session: "1",
      officialWeight: "11–14%",
      priorOfficialWeight: "6–9%",
    },
    {
      topicIds: ["economics"],
      labelAliases: ["Economics"],
      session: "1",
      officialWeight: "6–9%",
    },
    {
      topicIds: ["fra"],
      labelAliases: ["Financial Statement Analysis"],
      session: "1",
      officialWeight: "11–14%",
    },
    {
      topicIds: ["corp-finance"],
      labelAliases: ["Corporate Finance", "Corporate Issuers"],
      session: "1",
      officialWeight: "6–9%",
    },
    {
      topicIds: ["equity"],
      labelAliases: ["Equities", "Equity Investments", "Equity Valuation"],
      session: "2",
      officialWeight: "11–14%",
    },
    {
      topicIds: ["fixed-income"],
      labelAliases: ["Fixed Income"],
      session: "2",
      officialWeight: "11–14%",
    },
    {
      topicIds: ["derivatives"],
      labelAliases: ["Derivatives and Risk Management", "Derivatives"],
      session: "2",
      officialWeight: "6–9%",
      priorOfficialWeight: "5–8%",
    },
    {
      topicIds: ["alternatives"],
      labelAliases: ["Alternative Investments"],
      session: "2",
      officialWeight: "6–9%",
      priorOfficialWeight: "7–10%",
    },
    {
      topicIds: ["portfolio"],
      labelAliases: ["Portfolio Construction", "Portfolio Management"],
      session: "2",
      officialWeight: "8–12%",
    },
  ],
  footnoteParagraphs: [
    "The official weights come from the 2027 table on CFA Institute's Level I exam page. The question counts show how many questions our own practice test takes from each topic. It is not an official CFA Institute test.",
  ],
};

export const cfaLevel1Editorial: MockEditorialBundle = {
  slug: "cfa-level-1-readiness-check",
  replaceExamFactsDomainWeights: true,
  howToPrepare:
    "Start with the free 25 questions to see where you are weak under the 2027 topics. Then give the most time to the heaviest ones: Quantitative Methods, Financial Statement Analysis, Equities, Fixed Income and Ethics. Read the curriculum, review with the CFA Level 1 Anki deck, and do timed 60-question practice tests before you move on to CFA Institute's official ones.",
  weightTable: CFA_L1_2027_ROWS,
  sections: [
    {
      heading: "What the Level I exam looks like",
      paragraphs: [
        "You get **180 multiple-choice questions with three options each**, split into **two sessions of 135 minutes** with 90 questions apiece. That works out to about 90 seconds a question.",
        "CFA Institute avoids “except” and “true or false” wording, and keeps “not” to a minimum where it can. Every question counts the same and there is **no penalty for a wrong answer**, so never leave one blank.",
      ],
    },
    {
      heading: "When you can sit and what it costs",
      paragraphs: [
        "The exam runs **four times a year**, typically in February, May, August and November. You can sit **at most twice in a calendar year**, and your attempts cannot be in back-to-back windows or within six months of each other.",
        "Level I costs **USD 1,140 if you register early and USD 1,490 at the standard rate**. The one-time enrollment fee was removed from 29 April 2025. Moving your appointment within a window costs **USD 250**.",
        "Before you register, check the [current window on CFA Program dates and fees](https://www.cfainstitute.org/programs/cfa-program/dates-fees).",
      ],
    },
    {
      heading: "How you find out whether you passed",
      paragraphs: [
        "Your result arrives by email **about 5–7 weeks** after the window closes. It shows pass or fail, how you did by topic, and your scale score next to the minimum passing score (MPS).",
        "There is **no fixed published percentage** for passing. CFA Institute sets the MPS after significant changes to the curriculum or the candidate population, and otherwise keeps it steady through equating. The **70% readiness target** on our practice test is our own yardstick and is separate from the official pass mark. The official explanation is on [CFA exam results](https://www.cfainstitute.org/programs/cfa-program/candidate-resources/exam-results).",
      ],
    },
    {
      heading: "The Practical Skills Module (PSM) you also need",
      paragraphs: [
        "Before CFA Institute releases your result, you must complete **one PSM for that level**. You cannot reuse the same module at another level, so it is worth putting it on your calendar early.",
      ],
    },
    {
      heading: "A 12-week plan",
      paragraphs: [
        "Take the free 25 questions before you open a book. Some will feel unfair, and that is fine: you want to see which topics you already half know.",
        "Spend weeks 1 to 8 on the curriculum, heaviest 2027 topics first, and keep the [CFA Level 1 Anki deck](/decks/cfa-level-1-anki-deck) for the train. In weeks 9 and 10, do **timed 60-question runs** with the Exam Pass and aim for 70% on every topic. In weeks 11 and 12, take CFA Institute's official mocks in the Learning Ecosystem, then finish with one more run of ours.",
        "Twelve weeks is only the outline, so check your total hours. CFA Institute's Level II preparation guidance says successful candidates report **over 300 hours per level** on average.",
      ],
    },
  ],
  faqs: [
    {
      question: "Did the CFA Level 1 topic weights change for 2027?",
      answer:
        "Yes. Ethics is now 10–15% (was 15–20%), Quant is 11–14% (was 6–9%), and Derivatives, renamed Derivatives and Risk Management, is 6–9%. Corporate Issuers is now called Corporate Finance, and the two equity and portfolio topics are Equities and Portfolio Construction.",
    },
    {
      question: "How much does the CFA Level 1 exam cost?",
      answer:
        "USD 1,140 with early registration or USD 1,490 at the standard rate, with no enrollment fee. Rescheduling within a window costs USD 250.",
    },
    {
      question: "How many times a year can I take CFA Level 1?",
      answer:
        "Up to twice in a calendar year. The two attempts cannot be in consecutive windows or within six months of each other.",
    },
    {
      question: "When do CFA Level 1 results come out and what is the passing score?",
      answer:
        "Results typically come within 5–7 weeks after the window. CFA Institute sets the minimum passing score, and it is not a fixed percentage.",
    },
    {
      question: "What is the PSM requirement?",
      answer:
        "You need one Practical Skills Module per level before your results are released. A module you used at one level does not count again at another.",
    },
  ],
  sources: [
    {
      label: "CFA Institute — Level I exam",
      url: "https://www.cfainstitute.org/programs/cfa-program/candidate-resources/level-i-exam",
      checked: CHECKED,
    },
    {
      label: "CFA Institute — dates and fees",
      url: "https://www.cfainstitute.org/programs/cfa-program/dates-fees",
      checked: CHECKED,
    },
    {
      label: "CFA Institute — pricing changes",
      url: "https://www.cfainstitute.org/about/press-room/2024/pricing-changes-for-cfa-program",
      checked: CHECKED,
    },
    {
      label: "CFA Institute — exam results / MPS",
      url: "https://www.cfainstitute.org/programs/cfa-program/candidate-resources/exam-results",
      checked: CHECKED,
    },
  ],
  ctaAfterWeights: `Find out which 2027 topics are your weak ones. The **first 25 questions are free**, no signup, and you can retake them as often as you like. The **$${EXAM_PASS_PRICE_USD} Exam Pass**, paid once, opens the timed 60-question test.`,
};