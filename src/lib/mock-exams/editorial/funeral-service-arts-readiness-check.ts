import type { MockEditorialBundle } from "./types";
import {
  FREE_DIAGNOSTIC_QUESTIONS,
  MOCK_PASS_PRICE_USD,
  mockAccessLine,
  requireMockConfig,
  topicLabel,
} from "./config-copy";

const CHECKED = "29 Nov 2026";
const SLUG = "funeral-service-arts-readiness-check";
const config = requireMockConfig(SLUG);

export const funeralServiceArtsEditorial: MockEditorialBundle = {
  slug: SLUG,
  howToPrepare: `Take the free ${FREE_DIAGNOSTIC_QUESTIONS}-question start to see which of our four Arts-side topics is weakest. Then study the five official Arts areas one at a time. Remember that the National Board Examination also has a Sciences section, and you must pass both.`,
  sections: [
    {
      heading: "How is the National Board Examination built?",
      paragraphs: [
        "The International Conference of Funeral Service Examining Boards (ICFSEB) runs the National Board Examination (NBE). It has **two sections**: NBE-Arts and NBE-Sciences. You sit them on a computer at Pearson test centres, and testing is open year-round.",
        "Each section has **150 core items**, which are scored, plus **20 pretest items** that do not count. That is 170 items per section. The fee is **$285 per section**.",
      ],
    },
    {
      heading: "Scoring and passing",
      paragraphs: [
        "Each section is pass or fail. The passing standard is a **scaled score of 75**. Arts and Sciences are scored separately, and you must pass **both**. This check covers Arts-side themes only. It does not prepare you for the Sciences section.",
        "ICFSEB also sells official practice exams (PNBE) at **$60 per form**. Each has 75 questions and runs for 1 hour 15 minutes. They are for practice only. Our check is separate from ICFSEB and is a way to find weak spots first.",
        "NBE results do not expire. They go to the state board named on your application. Sending them to another board costs **$50 each**.",
      ],
    },
    {
      heading: "Who can sit the exam?",
      paragraphs: [
        "ICFSEB lists three routes: you graduated from a mortuary science programme accredited by ABFSE, you completed an affiliated programme, or you meet your state's eligibility requirements. Verify your eligibility with your state or school before you apply.",
        "State licensing boards set licensing requirements. Laws exams are set by the state licensing board, not by ICFSEB, so study your own state's rules separately.",
      ],
    },
    {
      heading: "What are the official Arts areas?",
      paragraphs: ["ICFSEB names five content areas for NBE-Arts:"],
      bullets: [
        "Funeral Arranging and Directing",
        "Marketing/Merchandising",
        "Counseling",
        "Legal and Regulatory Compliance",
        "Cemetery and Crematory Operations",
      ],
    },
    {
      heading: "What this check covers",
      paragraphs: [
        "Our four topics are our own groupings. They do not match ICFSEB's five areas one to one. Each has 15 questions in the full check, which makes 60 in total.",
      ],
      bullets: [
        `**${topicLabel(config, "mortuary")}:** the cemetery and crematory side of the Arts content.`,
        `**${topicLabel(config, "law")}:** laws and rules a funeral director must follow.`,
        `**${topicLabel(config, "psychology")}:** supporting families and understanding grief.`,
        `**${topicLabel(config, "business")}:** arrangement conferences, pricing and merchandising.`,
      ],
    },
    {
      heading: "A 4-week plan",
      paragraphs: [
        `**Week 1:** Free ${FREE_DIAGNOSTIC_QUESTIONS}-question start, then funeral arranging and directing.`,
        "**Week 2:** Marketing and merchandising, then counselling. Practise explaining a choice to a family in plain words.",
        "**Week 3:** Legal and regulatory compliance, then cemetery and crematory operations. Add your own state's laws.",
        `**Week 4:** Sit the full ${config.questionCount}-question / ${config.durationMinutes}-minute check on fresh draws. Then start your Sciences review. Access: ${mockAccessLine(config)}.`,
      ],
    },
  ],
  faqs: [
    {
      question: "How many items are on each NBE section?",
      answer: "Each section has 150 core scored items plus 20 pretest items that do not count.",
    },
    {
      question: "What is the passing score for the National Board Examination?",
      answer: "The passing standard is a scaled score of 75. Arts and Sciences are scored separately, and you must pass both.",
    },
    {
      question: "How much does the NBE cost?",
      answer: "$285 per section. Sending results to a board other than the one on your application costs $50 each.",
    },
    {
      question: "Can I reschedule my NBE appointment?",
      answer: "Rescheduling is free up to 30 days before. It costs $25 at 29 days or fewer, and no changes are allowed within 24 hours.",
    },
    {
      question: "Do NBE results expire?",
      answer: "No. Your results go to the state board named on your application.",
    },
    {
      question: "How long is the UniPrep2Go funeral service arts practice test?",
      answer: `The free start is ${FREE_DIAGNOSTIC_QUESTIONS} questions. The full check is ${config.questionCount} questions in ${config.durationMinutes} minutes. It samples Arts-side themes only, uses our own questions and is not the NBE. ICFSEB also sells official practice exams, which are separate. Unlimited retakes are on UniPrep Mock Pass ($${MOCK_PASS_PRICE_USD}, unlimited mocks).`,
    },
  ],
  sources: [
    { label: "ICFSEB — Candidates", url: "https://theconferenceonline.org/candidates/", checked: CHECKED },
    { label: "ICFSEB — FAQ", url: "https://theconferenceonline.org/faq/", checked: CHECKED },
    { label: "ICFSEB — Candidate handbooks", url: "https://theconferenceonline.org/candidate-handbooks/", checked: CHECKED },
  ],
};
