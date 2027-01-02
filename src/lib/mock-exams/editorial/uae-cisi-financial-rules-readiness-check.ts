import type { MockEditorialBundle } from "./types";
import { requireMockConfig } from "./config-copy";

const CHECKED = "02 Jan 2027";
const SLUG = "uae-cisi-financial-rules-readiness-check";
const config = requireMockConfig(SLUG);

export const uaeCisiFinancialRulesEditorial: MockEditorialBundle = {
  slug: SLUG,
  metaDescriptionOverride:
    "Free UAE Financial Rules and Regulations practice sample: 25 CISI/SCA-style MCQs, 30-minute mock. Official CISI exam is 100 questions / 2 hours — original prep, not CISI papers.",
  howToPrepare:
    "Study CISI UAE syllabus v4.2 and the SCA qualifications-led licensing table for your function. Take the 25-question sample here; Exam Pass is shown for demand testing but checkout is not live.",
  sections: [
    {
      heading: "CISI UAE Financial Rules and Regulations",
      paragraphs: [
        "The Chartered Institute for Securities & Investment (CISI) offers the UAE Financial Rules and Regulations exam for capital-markets professionals in the United Arab Emirates.",
        "The Securities and Commodities Authority (SCA) ties this qualification to many licensed roles under its qualifications-led licensing regime. Syllabus v4.2 lists **100 multiple-choice questions** and **2 hours** across eight sections covering regulators, licensing, funds, markets, AML/CFT, client protection, trading, and Dubai Financial Market (DFM) rules.",
      ],
      bullets: [
        "Confirm your function’s required exams on sca.gov.ae before booking CISI.",
        "Pass marks and booking windows are set by CISI — verify on cisi.org; UniPrep2Go does not grant CISI qualifications.",
      ],
    },
    {
      heading: "What you get on this page",
      paragraphs: [
        `${config.questionCount} free original questions · ${config.durationMinutes} minutes. Exam Pass is visible like our paid mocks; clicking it shows that the full bank is in preparation — no payment yet.`,
      ],
    },
    {
      heading: "Reading the syllabus sections",
      paragraphs: [
        "Map each CISI syllabus chapter to SCA circulars you use at work — AML, client money, and market-conduct rules change with notices. Practice questions here test understanding of published rules, not memory of past CISI papers.",
      ],
    },
  ],
  faqs: [
    {
      question: "Who needs the CISI UAE Financial Rules exam?",
      answer:
        "SCA’s qualifications-led licensing table lists CISI UAE Financial Rules and Regulations for registered functions at UAE capital-market firms. Check the table for your title.",
    },
    {
      question: "How many questions are on this sample?",
      answer: `${config.questionCount} questions now; full bank not yet published.`,
    },
    {
      question: "Is UniPrep2Go affiliated with CISI or SCA?",
      answer:
        "No. This is independent study material. Book the official exam only through CISI and follow SCA registration rules for your firm.",
    },
  ],
  sources: [
    {
      label: "CISI — UAE FRR syllabus v4.2 (PDF)",
      url: "https://www.cisi.org/Public/Qualifications/UAE%20Rules%20Regulations%20V4.2.pdf",
      checked: CHECKED,
    },
    {
      label: "SCA — Qualifications-led licensing regime",
      url: "https://www.sca.gov.ae/assets/7dc3a509/qualifications-led-licensing-regime-en.aspx",
      checked: CHECKED,
    },
  ],
};