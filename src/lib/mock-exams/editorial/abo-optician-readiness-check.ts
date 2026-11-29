import type { MockEditorialBundle } from "./types";
import {
  FREE_DIAGNOSTIC_QUESTIONS,
  MOCK_PASS_PRICE_USD,
  mockAccessLine,
  requireMockConfig,
  topicLabel,
} from "./config-copy";

const CHECKED = "29 Nov 2026";
const SLUG = "abo-optician-readiness-check";
const config = requireMockConfig(SLUG);

export const aboOpticianEditorial: MockEditorialBundle = {
  slug: SLUG,
  howToPrepare: `The ABO Basic Certification exam is weighted towards ophthalmic optics, dispensing procedures and ophthalmic products. Take the free ${FREE_DIAGNOSTIC_QUESTIONS}-question start, then build your plan around the domain counts below.`,
  sections: [
    {
      heading: "Who can sit the ABO Basic exam?",
      paragraphs: [
        "The American Board of Opticianry and National Contact Lens Examiners (ABO-NCLE) offers the Basic Certification exam, known as the NOCE, for opticians working in any type of practice site in the US. You need a **high school diploma, GED or equivalent**. Exceptions may apply for high school students in dual programmes. If your state licensing board's rules differ, the state requirement supersedes ABO-NCLE's.",
        "The exam is a secure computer-based test at more than **300 Prometric test centres**, or by **ProProctor** remote testing. Testing windows are offered quarterly: January to March, April to June, July to September, and October to December. Pre-registration is required, and you must show approved government-issued photo ID.",
      ],
    },
    {
      heading: "How is the exam structured?",
      paragraphs: [
        "The exam has **125 multiple-choice questions** and lasts **two hours**. A portion may be unscored pretest items. It is based on a practice analysis conducted in 2019, and ABO says exams are updated about every three years, so use the current candidate handbook rather than older notes.",
        "The blueprint covers **100** questions across six domains:",
      ],
      bullets: [
        "**Domain I, Ophthalmic Optics:** 25",
        "**Domain II, Ocular Anatomy, Physiology, Pathology, and Refraction:** 10",
        "**Domain III, Ophthalmic Products:** 20",
        "**Domain IV, Instrumentation:** 15",
        "**Domain V, Dispensing Procedures:** 20",
        "**Domain VI, Laws, Regulations, and Standards:** 10",
      ],
    },
    {
      heading: "What this check covers",
      paragraphs: [
        `Our check uses four topics of our own. They are our groupings and do not match ABO's six domains one for one:`,
      ],
      bullets: [
        `**${topicLabel(config, "optics")}:** lens power, prism and the optics behind ophthalmic lenses.`,
        `**${topicLabel(config, "lenses")}:** lens designs, materials and coatings.`,
        `**${topicLabel(config, "fitting")}:** frame selection, measurements, fitting and adjusting.`,
        `**${topicLabel(config, "instruments")}:** lensometers and other instruments, plus laws, regulations and standards.`,
      ],
    },
    {
      heading: "Fees, scheduling and renewal",
      paragraphs: [
        "ABO exams cost **$275** each, and fees are non-refundable. Changing the testing window, date, time or location costs **$75**. You renew your certification every **three years**, and current requirements are on abo-ncle.org. We have not confirmed a passing score, so read the candidate handbook for how results are reported.",
      ],
    },
    {
      heading: "A 4-week plan",
      paragraphs: [
        `**Week 1:** Free ${FREE_DIAGNOSTIC_QUESTIONS}-question start, then ophthalmic optics, the biggest domain at 25 questions.`,
        "**Week 2:** Ophthalmic products and dispensing procedures, 20 questions each, then ocular anatomy and refraction.",
        "**Week 3:** Instrumentation, then laws, regulations and standards. Check your state board's rules as well, because laws and regulations are tested and your state requirement supersedes ABO-NCLE's where they differ. Make a one-page summary of the rules you need to recall.",
        `**Week 4:** Sit the full ${config.questionCount}-question / ${config.durationMinutes}-minute check on fresh draws, then work through your misses by domain and return to the domains with the most questions first. Aim to finish with time to review flagged items. Access: ${mockAccessLine(config)}.`,
      ],
    },
  ],
  faqs: [
    {
      question: "How many questions are on the ABO Basic exam?",
      answer: "125 multiple-choice questions in two hours. A portion may be unscored pretest items.",
    },
    {
      question: "How much does the ABO Basic exam cost?",
      answer: "ABO exams cost $275 each, and fees are non-refundable. Changing the testing window, date, time or location costs $75.",
    },
    {
      question: "Where is the ABO Basic exam taken?",
      answer: "At more than 300 Prometric test centres, or by ProProctor remote testing. You must pre-register and show approved government-issued photo ID.",
    },
    {
      question: "How often is the ABO Basic exam offered?",
      answer: "Testing windows are offered quarterly: January to March, April to June, July to September, and October to December.",
    },
    {
      question: "How often do I renew ABO certification?",
      answer: "Every three years. Current requirements are listed on abo-ncle.org.",
    },
    {
      question: "How long is the UniPrep2Go ABO practice test?",
      answer: `The free start is ${FREE_DIAGNOSTIC_QUESTIONS} questions. The full check is ${config.questionCount} questions in ${config.durationMinutes} minutes, shorter than the real exam. UniPrep2Go is not affiliated with ABO-NCLE. Unlimited retakes are on UniPrep Mock Pass ($${MOCK_PASS_PRICE_USD}, unlimited mocks).`,
    },
  ],
  sources: [
    { label: "ABO-NCLE — Basic exams", url: "https://www.abo-ncle.org/ABONCLE/ABONCLE/ABO_NCLE/Basic-Exams.aspx", checked: CHECKED },
    { label: "ABO-NCLE — Candidate handbook (Basic)", url: "https://drive.google.com/file/d/12CIrGlca2sOn-kVKVTdXLHmXmF93HE2K/view", checked: CHECKED },
  ],
};
