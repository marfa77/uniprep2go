import type { MockEditorialBundle } from "./types";
import {
  FREE_DIAGNOSTIC_QUESTIONS,
  MOCK_PASS_PRICE_USD,
  mockAccessLine,
  requireMockConfig,
  topicLabel,
} from "./config-copy";

const CHECKED = "29 Nov 2026";
const SLUG = "pest-control-applicator-readiness-check";
const config = requireMockConfig(SLUG);

export const pestControlApplicatorEditorial: MockEditorialBundle = {
  slug: SLUG,
  howToPrepare: `Start with the label. Federal rules treat label comprehension and the law as core competencies, so a wrong answer about what a label requires is a wrong answer about the law. Take the free ${FREE_DIAGNOSTIC_QUESTIONS}-question start, then work through pests, pesticides, application and safety before you read your own state's manual.`,
  sections: [
    {
      heading: "Who sets the rules for applicator certification?",
      paragraphs: [
        "In the United States, the federal baseline is **40 CFR part 171**, which sets minimum standards for certifying applicators who use or supervise the use of **restricted use pesticides**. Certification itself is carried out by a State, Tribe or Federal certifying authority, and that authority may add requirements of its own.",
        "That means your exam, fees, categories and renewal details depend on where you apply. This page describes the federal minimums only. Check the pesticide agency in your own state or tribal area before you book anything.",
      ],
    },
    {
      heading: "What the federal rule says about commercial applicators",
      paragraphs: [
        "Under part 171, a commercial applicator must be at least **18** and must pass a written exam. The exam covers the core standards plus the standards for each category you want to be certified in, along with any performance testing the certifying authority requires. Categories include agricultural (crop and livestock), forest, and ornamental and turf, among others.",
        "The exam itself is written and proctored by someone the certifying authority designates. You must show valid government-issued photo ID, you are monitored throughout, and you are instructed in the procedures first. The exam is kept secure: no communication except with the proctor, and no copying. Only reference materials the authority approves may be used.",
      ],
    },
    {
      heading: "The core competency areas",
      paragraphs: ["The federal rule lists these core areas for all commercial applicators:"],
      bullets: [
        "**Label and labeling comprehension:** using a registered pesticide inconsistently with its labeling violates federal law. This includes general versus restricted use classification, and mandatory versus advisory label language.",
        "**Safety:** acute versus chronic toxicity, risk as exposure multiplied by toxicity, dermal, inhalation and oral exposure, mishaps, and protective clothing and PPE.",
        "**Environment, pests and pesticides.**",
        "**Equipment and application methods.**",
        "**Laws and regulations.**",
        "**Responsibilities of supervisors of noncertified applicators, and professionalism.**",
      ],
    },
    {
      heading: "Private applicators and recertification",
      paragraphs: [
        "Private applicators are certified to use restricted use pesticides in producing agricultural commodities, including the ability to read and understand labelling.",
        "Under the federal rule, certifications expire **5 years** after issuance unless you recertify, although an authority may set a shorter period. You recertify either by written exam or by continuing education.",
      ],
    },
    {
      heading: "What this check covers",
      paragraphs: ["Our four topics are our own groupings of the competency areas above, not the official exam blueprint of any state:"],
      bullets: [
        `**${topicLabel(config, "pests-id")}:** recognising target pests and understanding their biology.`,
        `**${topicLabel(config, "pesticides")}:** reading labels, classification and integrated pest management.`,
        `**${topicLabel(config, "application-safety")}:** application methods, equipment, exposure and PPE.`,
        `**${topicLabel(config, "laws")}:** regulations, storage and protecting the environment.`,
      ],
    },
    {
      heading: "A 4-week plan",
      paragraphs: [
        `**Week 1:** Free ${FREE_DIAGNOSTIC_QUESTIONS}-question start. Then read three real labels end to end and mark which words are mandatory and which are advisory.`,
        "**Week 2:** Pests and pesticides. Build a table of the pests in your category and the controls the label allows.",
        "**Week 3:** Application, equipment and safety. Practise the exposure and toxicity reasoning in your own words.",
        `**Week 4:** Laws, storage and environment, then sit the full ${config.questionCount}-question / ${config.durationMinutes}-minute check on fresh draws. Access: ${mockAccessLine(config)}.`,
      ],
    },
  ],
  faqs: [
    {
      question: "Is there one national pest control applicator exam?",
      answer: "No. The federal rule, 40 CFR part 171, sets minimum standards, but a State, Tribe or Federal certifying authority runs the certification and may add requirements. Check your own state's agency.",
    },
    {
      question: "How old do I have to be to be a commercial applicator?",
      answer: "At least 18 under the federal minimum standards. Your certifying authority may add requirements.",
    },
    {
      question: "Is the exam written or practical?",
      answer: "Federal rules require a written exam covering the core standards and each category, plus any performance testing the certifying authority requires.",
    },
    {
      question: "What ID do I need on exam day?",
      answer: "Valid government-issued photo ID. The exam is proctored by someone the certifying authority designates, and only approved reference materials may be used.",
    },
    {
      question: "How long does certification last?",
      answer: "Under the federal rule, 5 years after issuance unless you recertify, by written exam or continuing education. An authority may set a shorter period.",
    },
    {
      question: "How is the UniPrep2Go pest control practice test different from the real exam?",
      answer: `The free start is ${FREE_DIAGNOSTIC_QUESTIONS} questions. The full check is ${config.questionCount} questions in ${config.durationMinutes} minutes. It is our own practice material grouped by the federal competency areas, not your state's exam or manual. Unlimited retakes are on UniPrep Mock Pass ($${MOCK_PASS_PRICE_USD}, unlimited mocks).`,
    },
  ],
  sources: [
    { label: "eCFR — 40 CFR part 171, Certification of pesticide applicators", url: "https://www.ecfr.gov/current/title-40/chapter-I/subchapter-E/part-171", checked: CHECKED },
    { label: "eCFR — 40 CFR 171.103, Commercial applicator standards", url: "https://www.ecfr.gov/current/title-40/section-171.103", checked: CHECKED },
  ],
};
