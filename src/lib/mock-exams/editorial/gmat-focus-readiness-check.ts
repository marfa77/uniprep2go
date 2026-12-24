import type { MockEditorialBundle } from "./types";
import {
  FREE_DIAGNOSTIC_QUESTIONS,
  EXAM_PASS_PRICE_USD,
  mockAccessLine,
  requireMockConfig,
  topicQuestions,
} from "./config-copy";

const CHECKED = "23 Nov 2026";
const SLUG = "gmat-focus-readiness-check";
const config = requireMockConfig(SLUG);
const quant = topicQuestions(config, "quant");
const verbal = topicQuestions(config, "verbal");
const di = topicQuestions(config, "data-insights");

export const gmatFocusEditorial: MockEditorialBundle = {
  slug: SLUG,
  howToPrepare: `Start with the free ${FREE_DIAGNOSTIC_QUESTIONS} questions to see which of the three sections is your weakest. Then study by question type, which is more useful here than a long list of topics. The [GMAT Anki deck](/decks/gmat-focus-anki-deck) helps you remember the rules and the Critical Reasoning patterns, and GMAC's free full-length practice exams let you feel the adaptive timing.`,
  sections: [
    {
      heading: "How long the GMAT is and how it is scored",
      paragraphs: [
        "The GMAT belongs to GMAC, the Graduate Management Admission Council. The current version replaced the 10th Edition on 1 February 2024, so check that your study material is newer than that.",
        "You answer 64 questions in **2 hours 15 minutes**, with one optional 10-minute break. You can take it online or at a test center, and you choose the order of the three sections. The break comes after the first or second one.",
        "Your total score falls between **205 and 805**, and the three sections count equally. A score is valid for **five years**. The Official Score Report usually arrives within 3–5 days, occasionally up to 20, and shows how you did by section, content domain, question type and timing.",
      ],
    },
    {
      heading: "What each section tests",
      paragraphs: ["Each of the three sections lasts 45 minutes, and each asks for something a little different."],
      bullets: [
        `**Quantitative Reasoning:** 21 Problem Solving questions on arithmetic and elementary algebra. GMAC cares more about logic and analysis than advanced math, and you get **no calculator**. Our practice test draws ${quant} questions here.`,
        `**Verbal Reasoning:** 23 Reading Comprehension and Critical Reasoning questions. Reading asks about main idea, inference, application, logical structure and style. Critical Reasoning gives you a short passage, usually under 100 words, and asks what strengthens, weakens or flaws the argument. Our practice test draws ${verbal}.`,
        `**Data Insights:** 20 questions that mix graphs, numbers and text, with an **on-screen calculator**. You will see Data Sufficiency, Multi-Source Reasoning, Table Analysis, Graphics Interpretation and Two-Part Analysis. Our practice test draws ${di}.`,
      ],
    },
    {
      heading: "Changing answers and retaking the GMAT",
      paragraphs: [
        "You can bookmark questions as you go. Once you have answered every question in a section, you can review any of them and change up to three answers. If time runs out before that, you skip the review screen, so pacing matters twice.",
        "You can take the exam up to **five times in any rolling 12 months**, counting online and test-center attempts together, with **at least 16 days** between attempts and no lifetime limit. **GMAT Superscore** can combine your strongest eligible section scores across attempts. Book your first sitting early enough to leave room for another before your application deadlines.",
      ],
    },
    {
      heading: "A 4-week plan",
      paragraphs: [
        `In week 1, take our free ${FREE_DIAGNOSTIC_QUESTIONS} questions and then GMAC's free Official Starter Kit, which has more than 70 sample questions and two full-length practice exams. Use one of them as your baseline and write down the question types you miss most.`,
        "Week 2 is for Quant without a calculator: number properties, ratios, rates, percentages and algebra. Practise in timed sets of 21 until about two minutes per question feels normal.",
        "Week 3 goes to Verbal and Data Insights. In Critical Reasoning, name the conclusion and the assumption before you read the answers. In Data Sufficiency, decide whether each statement is enough on its own before you calculate anything.",
        `In week 4, sit our full ${config.questionCount}-question, ${config.durationMinutes}-minute practice test, read every explanation, and then take the second official practice exam in the section order you plan to use. ${mockAccessLine(config)}. Still choosing between exams? Try the [GRE practice test](/mock-exams/gre-readiness-check).`,
      ],
    },
    {
      heading: "Mistakes worth avoiding",
      paragraphs: [],
      bullets: [
        "Practising Quant with a calculator, when you will only have one in Data Insights.",
        "Solving a Data Sufficiency problem all the way, when the question is only whether you have enough data.",
        "Using your three edits on questions that matter less, or running out of time and losing the review screen.",
        "Comparing a 205–805 total with the old 200–800 scale as if they were the same.",
      ],
    },
  ],
  faqs: [
    {
      question: "How long is the GMAT and how many questions does it have?",
      answer:
        "2 hours 15 minutes for 64 questions, plus an optional 10-minute break. Quantitative Reasoning has 21 questions, Verbal Reasoning 23 and Data Insights 20.",
    },
    {
      question: "Can I use a calculator on the GMAT?",
      answer: "Only in Data Insights, where it is on screen. Quantitative Reasoning does not allow one.",
    },
    {
      question: "How many times can I take the GMAT?",
      answer:
        "Up to five times in a rolling 12-month period, at least 16 days apart. There is no lifetime limit.",
    },
    {
      question: "What is the GMAT score range?",
      answer: "The total runs from 205 to 805, with the three sections counting equally. It stays valid for five years.",
    },
    {
      question: "Can I change answers on the GMAT?",
      answer:
        "Yes, up to three per section, if you have answered every question in it and still have time.",
    },
    {
      question: "How long is the UniPrep2Go GMAT practice test?",
      answer: `The full practice test is ${config.questionCount} questions in ${config.durationMinutes} minutes (${quant} Quant, ${verbal} Verbal, ${di} Data Insights), and it is not adaptive. The first ${FREE_DIAGNOSTIC_QUESTIONS} questions are free; unlimited retakes of the full set come with the $${EXAM_PASS_PRICE_USD} Exam Pass, paid once for this exam.`,
    },
  ],
  sources: [
    {
      label: "GMAC (mba.com) — GMAT exam structure",
      url: "https://www.mba.com/exams/gmat-exam/about/exam-structure",
      checked: CHECKED,
    },
    {
      label: "GMAC (mba.com) — GMAT exam content",
      url: "https://www.mba.com/exams/gmat-exam/about/exam-content",
      checked: CHECKED,
    },
    {
      label: "GMAC (mba.com) — GMAT FAQs (retakes, score scale, validity)",
      url: "https://www.mba.com/exams/gmat-exam/faqs",
      checked: CHECKED,
    },
  ],
};
