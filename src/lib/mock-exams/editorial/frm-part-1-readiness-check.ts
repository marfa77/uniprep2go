import type { MockEditorialBundle } from "./types";
import { EXAM_PASS_PRICE_USD } from "../exam-pass-buyer";

const CHECKED = "23 Nov 2026";

export const frmPart1Editorial: MockEditorialBundle = {
  slug: "frm-part-1-readiness-check",
  metaDescriptionOverride:
    "Free FRM Part I practice test: 25-question start, 50Q timed mock, topic scoring. GARP runs 100 MCQs in 4 hours at Pearson VUE — independent prep, not GARP material.",
  howToPrepare:
    "Take the free 25 questions on this page first. Then work through GARP's four Part I topics, weakest one first. Between practice tests, keep your formulas fresh with the FRM Part 1 Anki deck, and save GARP's official practice exams for the week before your window.",
  sections: [
    {
      heading: "What FRM Part I asks of you",
      paragraphs: [
        "You get **100 multiple-choice questions and 4 hours**, at a Pearson VUE test center. Every question carries the same weight.",
        "All four topics appear every time: Foundations of Risk Management, Quantitative Analysis, Financial Markets and Products, and Valuation and Risk Models. GARP does not publish a fixed passing percentage. You get a pass or fail, with quartile feedback after each window.",
      ],
    },
    {
      heading: "2027 exam windows and fees",
      paragraphs: [
        "In 2027 you can sit Part I on **8–13 May**, **13–14 August** (AM sessions) or **13–18 November**.",
        "The exam fee is **USD 600 early or USD 800 standard**. If you are new to the program, there is also a one-time **USD 400 enrollment fee**. Taxes apply, and paying by wire or ACH adds USD 50.",
        "For May, early registration opened on **1 December** and standard registration opens **1 February**. For August, early opens **1 March** and standard **1 May**. For November, early opens **1 May** and standard **1 August**. Check [GARP fees and payments](https://www.garp.org/frm/fees-payments) before you register.",
      ],
    },
    {
      heading: "What comes after Part I",
      paragraphs: [
        "Your result appears on the GARP candidate portal **within eight weeks** of the window closing, as pass or fail plus quartile comparisons. The [GARP pass rates](https://www.garp.org/frm/pass-rates) page explains how this works; GARP does not guarantee a fixed cutoff percentage.",
        "Once you pass, you have **four years** to pass Part II. To become certified, you also need to submit **two years of relevant full-time work experience** within ten years of sitting Part II. You can gain it before or after the exams.",
      ],
    },
    {
      heading: "How long to study, and a 10-week plan",
      paragraphs: [
        "GARP reports that candidates spend **about 240 hours** on Part I on average. The survey answers run from under 100 hours to more than 400, so your number depends a lot on what you already know.",
        `Use the free 25 questions to find your starting point. In weeks 1 to 6, read the GARP books topic by topic and practise formulas with the [FRM Part 1 Anki deck](/decks/frm-part-1-anki-deck). In weeks 7 and 8, sit **timed 50-question runs** with the $${EXAM_PASS_PRICE_USD} Exam Pass, paid once for this exam. In weeks 9 and 10, take GARP's official practice exams, which registered candidates get, and finish with one more run of our practice test.`,
      ],
    },
  ],
  faqs: [
    {
      question: "When are the 2027 FRM Part I exams and what do they cost?",
      answer:
        "8–13 May, 13–14 August (AM) and 13–18 November 2027. Each sitting is USD 600 early or USD 800 standard, and new candidates also pay USD 400 to enroll, once.",
    },
    {
      question: "How long do I have to pass Part II after Part I?",
      answer: "Four years, counted from the date you pass Part I.",
    },
    {
      question: "How many hours should I study for FRM Part I?",
      answer:
        "GARP cites about 240 hours on average. Candidates in its survey reported far less and far more than that.",
    },
  ],
  sources: [
    {
      label: "GARP — FRM program and exams",
      url: "https://www.garp.org/frm/program-exams",
      checked: CHECKED,
    },
    {
      label: "GARP — FRM fees and payments (2027 windows)",
      url: "https://www.garp.org/frm/fees-payments",
      checked: CHECKED,
    },
  ],
  ctaAfterWeights:
    `Early registration for May 2027 opened on 1 December. Before you plan your weeks, find your weakest of the four Part I topics with the [free 25-question mock](/mock-exams/frm-part-1-readiness-check).`,
};