import type { MockEditorialBundle } from "./types";
import { EXAM_PASS_PRICE_USD } from "../exam-pass-buyer";

const CHECKED = "23 Nov 2026";

export const cfaLevel2Editorial: MockEditorialBundle = {
  slug: "cfa-level-2-readiness-check",
  howToPrepare:
    "Start with the free 25 vignette questions to see where you stand. Then study in blocks, giving the most time to the topics weighted 10–15%: Financial Statement Analysis, Equities, Fixed Income, Portfolio Construction and Ethics. Practise with item sets, keep the Level 2 formula sheet and Anki deck close, and finish with CFA Institute's mocks once you are registered.",
  sections: [
    {
      heading: "How Level II item sets work",
      paragraphs: [
        "Instead of standalone questions, you read a short case, called a vignette, and answer the questions attached to it. The exam has **88 multiple-choice questions in 22 vignettes**, split into **two sessions of 132 minutes**. With the optional break, expect about 4 hours 24 minutes.",
        "Each session has **11 item sets**. Across the exam, **20 sets are scored** and **2 are trial sets** that do not count, and you should treat every one as if it does.",
        "Topics are spread randomly across the two sessions, and each vignette tells you its topic and point value up front. Financial Statement Analysis uses **IFRS by default** unless the vignette says U.S. GAAP. There is **no penalty for guessing**, so answer everything.",
      ],
    },
    {
      heading: "How to spend your 12 minutes on a vignette",
      paragraphs: [
        "You have **about 12 minutes for each item set**, because 132 minutes are shared by 11 sets. Read the **questions before the vignette**, so you know which numbers to look for, and mark them as you find them.",
        "Deriving a formula from scratch eats those minutes fast. Keep the [CFA Level 2 formula sheet](/decks/cfa-level-2-anki-deck) beside you while you study, until looking things up is something you no longer need.",
      ],
    },
    {
      heading: "Fees, exam windows and the PSM",
      paragraphs: [
        "Level II costs the same as Level I: **USD 1,140 early or USD 1,490 standard**, and **USD 250** to reschedule within a window. You can sit **up to twice in a calendar year**, but not in consecutive windows or within six months. Current windows are on the [CFA Program dates and fees tool](https://www.cfainstitute.org/programs/cfa-program/dates-fees).",
        "You also need to complete **one Practical Skills Module (PSM)** for this level before CFA Institute releases your result. It has to be a different module from the one you used at Level I.",
      ],
    },
    {
      heading: "A 10-week plan for Level II",
      paragraphs: [
        "CFA Institute notes that successful candidates report **over 300 hours** of study per level on average, so plan your weeks around real hours.",
        `Begin with the free 25 questions. Use weeks 1 to 6 for topic blocks, biggest weights first. In weeks 7 and 8, do **timed runs of 60 vignette questions** on the $${EXAM_PASS_PRICE_USD} Exam Pass, paid once for this exam. Keep weeks 9 and 10 for CFA Institute's Learning Ecosystem mocks, then take one last run of our practice test. It is ours, not an official one.`,
      ],
    },
  ],
  faqs: [
    {
      question: "How many item sets are scored on CFA Level 2?",
      answer: "20 of the 22. The other 2 are trial sets, and they do not count toward your score.",
    },
    {
      question: "Does CFA Level 2 use IFRS or US GAAP?",
      answer:
        "Assume IFRS unless the vignette states U.S. GAAP.",
    },
    {
      question: "How long should I spend per item set?",
      answer: "About 12 minutes. That is what you get when a 132-minute session is shared across 11 sets.",
    },
    {
      question: "Do I need to complete a PSM for Level 2?",
      answer:
        "Yes, one per level, and it must differ from the module you completed at Level I.",
    },
  ],
  sources: [
    {
      label: "CFA Institute — Level II exam",
      url: "https://www.cfainstitute.org/programs/cfa-program/candidate-resources/level-ii-exam",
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
  ],
  ctaAfterWeights:
    `Try **25 free vignette questions**, no signup. When you want the timed set of 60, it comes with the $${EXAM_PASS_PRICE_USD} Exam Pass, paid once for this exam.`,
};