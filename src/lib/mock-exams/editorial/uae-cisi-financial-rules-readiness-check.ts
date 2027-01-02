import type { MockEditorialBundle } from "./types";
import { requireMockConfig } from "./config-copy";

const CHECKED = "02 Jan 2027";
const SLUG = "uae-cisi-financial-rules-readiness-check";
const config = requireMockConfig(SLUG);

export const uaeCisiFinancialRulesEditorial: MockEditorialBundle = {
  slug: SLUG,
  metaDescriptionOverride:
    "Free UAE Financial Rules and Regulations practice sample: 25 CISI/CMA-style MCQs, 30-minute mock. Official CISI exam is 100 questions / 2 hours — original prep, not CISI papers.",
  howToPrepare:
    "Study CISI UAE syllabus v4.2 and the CMA qualifications requirements for your function, then take the 25-question sample here.",
  sections: [
    {
      heading: "CISI UAE Financial Rules and Regulations",
      paragraphs: [
        "The Chartered Institute for Securities & Investment (CISI) offers the UAE Financial Rules and Regulations exam for capital-markets professionals in the United Arab Emirates.",
        "From **1 January 2026** the UAE **Capital Market Authority (CMA)** replaced the Securities and Commodities Authority (SCA) as the federal markets regulator. Qualification rules for licensed functions still tie many roles to CISI UAE FRR. Syllabus v4.2 lists **100 multiple-choice questions** and **2 hours** across eight sections covering regulators, licensing, funds, markets, AML/CFT, client protection, trading, and Dubai Financial Market (DFM) rules.",
      ],
      bullets: [
        "Confirm your function’s required exams on sca.gov.ae (CMA) before booking CISI.",
        "Pass marks and booking windows are set by CISI — verify on cisi.org; UniPrep2Go does not grant CISI qualifications.",
      ],
    },
    {
      heading: "What you get on this page",
      paragraphs: [
        `${config.questionCount} free original questions · ${config.durationMinutes} minutes, unlimited retakes, and a topic report on this page. Exam Pass records click interest only — no checkout or email.`,
      ],
    },
    {
      heading: "Reading the syllabus sections",
      paragraphs: [
        "Map each CISI syllabus chapter to CMA circulars and FSRA/DFM notices you use at work — AML, client money, and market-conduct rules change with notices. Practice questions here test understanding of published rules, not memory of past CISI papers.",
      ],
    },
  ],
  faqs: [
    {
      question: "Who needs the CISI UAE Financial Rules exam?",
      answer:
        "CMA (formerly SCA) qualification rules list CISI UAE Financial Rules and Regulations for registered functions at UAE capital-market firms. Check the current table for your title.",
    },
    {
      question: "How many questions are on this sample?",
      answer: `${config.questionCount} questions on this page for ${config.durationMinutes} minutes — not the official 100-question CISI exam.`,
    },
    {
      question: "Is UniPrep2Go affiliated with CISI or CMA?",
      answer:
        "No. This is independent study material. Book the official exam only through CISI and follow CMA registration rules for your firm.",
    },
  ],
  sources: [
    {
      label: "CISI — UAE FRR syllabus v4.2 (PDF)",
      url: "https://www.cisi.org/Public/Qualifications/UAE%20Rules%20Regulations%20V4.2.pdf",
      checked: CHECKED,
    },
    {
      label: "UAE CMA — new federal markets regulator (formerly SCA)",
      url: "https://www.sca.gov.ae/en/new-cma-law",
      checked: CHECKED,
    },
  ],
};