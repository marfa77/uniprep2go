import type { MockEditorialBundle } from "./types";
import {
  FREE_DIAGNOSTIC_QUESTIONS,
  MOCK_PASS_PRICE_USD,
  mockAccessLine,
  requireMockConfig,
  topicLabel,
} from "./config-copy";

const CHECKED = "29 Nov 2026";
const SLUG = "real-estate-appraiser-readiness-check";
const config = requireMockConfig(SLUG);

export const realEstateAppraiserEditorial: MockEditorialBundle = {
  slug: SLUG,
  howToPrepare: `Take the free ${FREE_DIAGNOSTIC_QUESTIONS}-question start and see whether USPAP, valuation approaches, appraisal maths or ethics is weakest. The real exam runs for hours, so finish by practising long timed sessions.`,
  sections: [
    {
      heading: "Real estate appraiser national exam facts: length and format",
      paragraphs: [
        "Three credentials have a national exam: Licensed Residential, Certified Residential and Certified General. Each credential has its own, different exam. The Appraisal Foundation gives the same format for all three.",
      ],
      bullets: [
        "**Questions:** 125 per exam, of which 110 are scored.",
        "**Time:** 4 hours for Licensed Residential and Certified Residential.",
        "**Time:** 6 hours for Certified General.",
      ],
    },
    {
      heading: "Education and experience for each credential",
      paragraphs: [
        "States license appraisers, and their rules can be no less strict than the Appraiser Qualifications Board (AQB) Criteria. Every licence or certification requires passing an AQB-issued or endorsed exam.",
      ],
      bullets: [
        "**Licensed Residential:** 150 hours of qualifying education and 1,000 hours of experience over at least six months.",
        "**Certified Residential:** 200 hours of education and 1,500 hours of experience over at least 12 months, plus college-level education.",
        "**Certified General:** 300 hours of education, a bachelor's degree and 3,000 hours of experience over at least 18 months.",
      ],
    },
    {
      heading: "State fees, applications and the July 2027 Criteria change",
      paragraphs: [
        "Your state board sets fees and application steps, so ask it before you book anything. The AQB has adopted changes to the Criteria that take effect on 1 July 2027. Confirm which version applies when you apply, because the education and experience figures above come from the current Criteria.",
      ],
    },
    {
      heading: "What this appraiser check covers",
      paragraphs: [
        "The check practises the shared core of the national exams in four study topics. Our version is not an Appraisal Foundation product.",
        "After a run, read the topic scores before the total. A weak topic shows where to spend the next study session, and a retake on a fresh draw shows whether it worked. Because each credential has its own exam, also check your state board for the credential you are aiming at.",
      ],
      bullets: [
        `**${topicLabel(config, "uspaps")}:** the standards that govern how appraisals are developed and reported.`,
        `**${topicLabel(config, "approaches")}:** the sales comparison, cost and income approaches.`,
        `**${topicLabel(config, "math")}:** areas, adjustments, capitalisation and other calculations.`,
        `**${topicLabel(config, "ethics")}:** conduct, disclosure and what a report must say.`,
      ],
    },
    {
      heading: "A 4-week appraiser exam study plan",
      paragraphs: [
        `**Week 1:** Take the free ${FREE_DIAGNOSTIC_QUESTIONS}-question start. Then learn the standards: what each rule requires and when it applies.`,
        "**Week 2:** The three approaches to value. For each one, write when an appraiser would lean on it and what data it needs.",
        "**Week 3:** Calculations. Work a few problems each day, because arithmetic takes time you must budget on a long exam.",
        `**Week 4:** Review ethics and reporting, then sit the full check of ${config.questionCount} questions in ${config.durationMinutes} minutes. Access: ${mockAccessLine(config)}. Read every explanation and retake.`,
      ],
    },
  ],
  faqs: [
    {
      question: "How many questions are on the national appraiser exam?",
      answer:
        "Each of the Licensed Residential, Certified Residential and Certified General exams has 125 questions, and 110 of them are scored.",
    },
    {
      question: "How long is the appraiser exam?",
      answer:
        "Four hours for Licensed Residential and Certified Residential, and six hours for Certified General.",
    },
    {
      question: "How many education and experience hours do I need?",
      answer:
        "Licensed Residential needs 150 education hours and 1,000 experience hours. Certified Residential needs 200 and 1,500, plus college-level education. Certified General needs 300 and 3,000, plus a bachelor's degree.",
    },
    {
      question: "Is the exam the same for every credential?",
      answer:
        "No. Each credential has its own exam, though all three have 125 questions with 110 scored.",
    },
    {
      question: "Who sets the fees and application steps?",
      answer:
        "Your state board does. Contact it for fees, forms and deadlines. Also check the AQB Criteria changes that take effect on 1 July 2027.",
    },
    {
      question: "How long is the UniPrep2Go appraiser practice test?",
      answer: `The free start is ${FREE_DIAGNOSTIC_QUESTIONS} questions. The full check is ${config.questionCount} questions in ${config.durationMinutes} minutes, much shorter than the real exam, and it is not matched to a single credential. Unlimited retakes are on UniPrep Mock Pass ($${MOCK_PASS_PRICE_USD}, unlimited mocks).`,
    },
  ],
  sources: [
    {
      label: "The Appraisal Foundation — Real property appraisal",
      url: "https://www.appraisalfoundation.org/pages/real-property-appraisal",
      checked: CHECKED,
    },
    {
      label: "The Appraisal Foundation — Qualification Criteria",
      url: "https://www.appraisalfoundation.org/pages/criteria",
      checked: CHECKED,
    },
    {
      label: "The Appraisal Foundation — National Uniform Licensing and Certification Examination",
      url: "https://www.appraisalfoundation.org/pages/national-uniform-licensing-and-certification-examination",
      checked: CHECKED,
    },
  ],
};
