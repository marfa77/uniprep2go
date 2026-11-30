import type { MockEditorialBundle } from "./types";
import {
  FREE_DIAGNOSTIC_QUESTIONS,
  MOCK_PASS_PRICE_USD,
  mockAccessLine,
  requireMockConfig,
  topicLabel,
} from "./config-copy";

const CHECKED = "29 Nov 2026";
const SLUG = "fl-real-estate-readiness-check";
const config = requireMockConfig(SLUG);

export const flRealEstateEditorial: MockEditorialBundle = {
  slug: SLUG,
  howToPrepare: `Florida only: the licensing steps on this page come from the Florida Department of Business and Professional Regulation (DBPR) and the Florida Real Estate Commission (FREC). Take the free ${FREE_DIAGNOSTIC_QUESTIONS}-question start first, then put your study time into the grouping where your score is lowest. UniPrep2Go is not affiliated with DBPR or FREC, and this check is independent practice, not official exam material.`,
  sections: [
    {
      heading: "Steps to a Florida sales associate licence (Florida only)",
      paragraphs: [
        "Florida only: DBPR and FREC publish the route from first course to active licence. Check their current documents before you pay for anything, because requirements are theirs to change. The steps below are a plain-English summary of what those documents say.",
      ],
      bullets: [
        "**Pre-licensing course:** complete a FREC-approved course for sales associates of **63 classroom-hours**, covering the FREC-required topics (the FREC I syllabus), with an end-of-course exam. The course stays valid for licensure for **2 years** after you complete it, and it can be taken in classroom or distance-education formats under Rule 61J2-3.008.",
        "**Application:** submit a completed application, electronic fingerprints and the fee.",
        "**Exam:** pass the Florida Real Estate Sales Associate Examination with a grade of at least **75**, or the Florida Real Estate Law Exam with at least **30**.",
        "**Activation:** a licence is issued inactive unless you activate it. You can activate with form DBPR RE 11, or your broker can activate you through the broker's online account.",
      ],
    },
    {
      heading: "After you pass: post-licensing and renewal (Florida only)",
      paragraphs: [
        "Florida only: whether your licence is active or inactive, you must complete a FREC-approved post-licensing course of at least **45 classroom-hours** before the initial licence expires, within the first renewal period of 18 to 24 months (Rule 61J2-3.020).",
        "After the first renewal, each later renewal period is 24 months and needs **14 hours of continuing education** under Rule 61J2-3.009: 8 hours of specialty, 3 hours of Florida law update (core) and 3 hours of ethics and business practices. Keep your course certificates with your records so a renewal is a form to complete, not a search.",
      ],
    },
    {
      heading: "What we could not confirm",
      paragraphs: [
        "The official documents we read do not give us the exam vendor, the number of questions, the time limit or the fee amounts in a form we can verify, so we do not state them here. Look them up on the DBPR site when you book. Our check is deliberately shorter than a full licensing exam, so treat your score as a readiness signal for each topic, not a prediction of a result.",
      ],
    },
    {
      heading: "What this check covers",
      paragraphs: [
        "These four topics are our own groupings of Florida sales associate material, not FREC's course outline. Each practice attempt draws evenly from them, so a weak topic cannot hide behind a strong one:",
      ],
      bullets: [
        `**${topicLabel(config, "license-law")}:** the rules that govern licensing, conduct and the Commission.`,
        `**${topicLabel(config, "contracts-titles")}:** how agreements, ownership and transfers work.`,
        `**${topicLabel(config, "finance-appraisal")}:** mortgages, valuation and the arithmetic that goes with them.`,
        `**${topicLabel(config, "property-practice")}:** property types, brokerage relationships and day-to-day practice.`,
      ],
    },
    {
      heading: "A 4-week plan",
      paragraphs: [
        `**Week 1:** Free ${FREE_DIAGNOSTIC_QUESTIONS}-question start, then Florida licence law and Commission rules. Read each explanation, including the ones you answered correctly.`,
        "**Week 2:** Contracts, titles and conveyances. Write the steps of a transfer from memory, then check them against your course notes.",
        "**Week 3:** Finance, appraisal and maths. Work calculations by hand until the method is automatic, then move to brokerage and property practice.",
        `**Week 4:** Sit the full ${config.questionCount}-question / ${config.durationMinutes}-minute check on fresh draws, review every miss by topic, and repeat your weakest grouping. Access: ${mockAccessLine(config)}.`,
      ],
    },
  ],
  faqs: [
    {
      question: "How many hours is the Florida sales associate pre-licensing course?",
      answer: "Florida only: 63 classroom-hours in a FREC-approved course, with an end-of-course exam. The course stays valid for licensure for 2 years after completion.",
    },
    {
      question: "What score do I need on the Florida real estate exam?",
      answer: "Florida only: at least 75 on the Florida Real Estate Sales Associate Examination, or at least 30 on the Florida Real Estate Law Exam, according to DBPR.",
    },
    {
      question: "Is my Florida licence active as soon as I pass?",
      answer: "Florida only: no. The licence is issued inactive unless you activate it, either with form DBPR RE 11 or through your broker's online account.",
    },
    {
      question: "Do I need post-licensing education in Florida?",
      answer: "Florida only: yes. Active or inactive, you complete a FREC-approved post-licensing course of at least 45 classroom-hours before the initial licence expires, within the first renewal period of 18 to 24 months.",
    },
    {
      question: "How much continuing education does Florida require after the first renewal?",
      answer: "Florida only: 14 hours in each 24-month renewal period: 8 hours of specialty, 3 hours of Florida law update and 3 hours of ethics and business practices.",
    },
    {
      question: "How long is the UniPrep2Go Florida real estate practice test?",
      answer: `The free start is ${FREE_DIAGNOSTIC_QUESTIONS} questions. The full check is ${config.questionCount} questions in ${config.durationMinutes} minutes, with scores split by topic so you can see where to study next. It is independent practice, not DBPR or FREC material. Unlimited retakes are on UniPrep Mock Pass ($${MOCK_PASS_PRICE_USD}, unlimited mocks).`,
    },
  ],
  sources: [
    { label: "DBPR — Real estate sales associate licence requirements (PDF)", url: "https://www2.myfloridalicense.com/re/documents/RESLRequirements.pdf", checked: CHECKED },
    { label: "DBPR — Real estate education requirements (PDF)", url: "https://www2.myfloridalicense.com/re/documents/real_estate_ed_requirements.pdf", checked: CHECKED },
  ],
};
