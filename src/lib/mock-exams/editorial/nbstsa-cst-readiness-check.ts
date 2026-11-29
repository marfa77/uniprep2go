import type { MockEditorialBundle } from "./types";
import {
  FREE_DIAGNOSTIC_QUESTIONS,
  MOCK_PASS_PRICE_USD,
  mockAccessLine,
  requireMockConfig,
  topicLabel,
} from "./config-copy";

const CHECKED = "29 Nov 2026";
const SLUG = "nbstsa-cst-readiness-check";
const config = requireMockConfig(SLUG);

export const nbstsaCstEditorial: MockEditorialBundle = {
  slug: SLUG,
  howToPrepare: `Perioperative care carries 65% of the scored items on the NBSTSA CST exam, and intraoperative procedures alone account for 68 of the 150 scored questions. Take the free ${FREE_DIAGNOSTIC_QUESTIONS}-question start, then put most of your study time into what happens before, during and after surgery. Keep anatomy, sterilization and basic science for the weeks that follow.`,
  sections: [
    {
      heading: "Who can sit the CST exam?",
      paragraphs: [
        "NBSTSA requires you to graduate from a surgical technology programme accredited by **CAAHEP** or **ABHES**. Eligibility is established when you submit an application and pay the fees, and a processing fee is charged for determining eligibility.",
        "You apply online through an NBSTSA Learning Builder account. Mail-in applications are also accepted. The CST programme itself is accredited by the National Commission for Certifying Agencies (**NCCA**).",
      ],
    },
    {
      heading: "How is the exam structured?",
      paragraphs: [
        "The exam is computer-based and lasts **4 hours**. It has **175 multiple-choice questions**, of which **150 are scored**. A score of **98 on the scored questions** passes, which means 98 of 150.",
      ],
    },
    {
      heading: "What do NBSTSA's official content areas cover?",
      paragraphs: ["NBSTSA splits the 150 scored items into three areas, each with sub-areas:"],
      bullets: [
        "**Perioperative Care, 65% (97 items):** Preoperative Preparation 19, Intraoperative Procedures 68 and Postoperative Procedures 10.",
        "**Ancillary Duties, 15% (23 items):** Administrative and Personnel 7, and Equipment Sterilization and Maintenance 16.",
        "**Basic Science, 20% (30 items):** Anatomy and Physiology 18, Microbiology 6 and Surgical Pharmacology 6.",
      ],
    },
    {
      heading: "What this check covers",
      paragraphs: [
        "UniPrep2Go is not affiliated with NBSTSA. Our check uses its own four topic groupings, which do not match the official areas one to one:",
      ],
      bullets: [
        `**${topicLabel(config, "perioperative")}:** preparing the patient and room, working through the procedure, and postoperative handling.`,
        `**${topicLabel(config, "asepsis-sterile")}:** keeping the sterile field intact, with the microbiology behind it.`,
        `**${topicLabel(config, "anatomy-surg")}:** the anatomy and physiology you need to follow each procedure.`,
        `**${topicLabel(config, "equipment-safety")}:** instruments, sterilization and maintenance of equipment, counts and safety.`,
      ],
    },
    {
      heading: "Renewal and recertification",
      paragraphs: [
        "The renewal fee for CSTs is **$40**. Continuing education (CE) credits must be **AST-approved** and earned within the current cycle. Extra credits do not roll over to the next one.",
        "NBSTSA recommends submitting your CE **60 days before expiry**. For a late renewal, you must provide CE earned before expiry or retake the exam. From **5 January 2027**, CE logging and renewal move to your NBSTSA account at nbstsa.org.",
      ],
    },
    {
      heading: "A 4-week plan",
      paragraphs: [
        `**Week 1:** Free ${FREE_DIAGNOSTIC_QUESTIONS}-question start, then preoperative preparation and the intraoperative procedures that carry the heaviest weight.`,
        "**Week 2:** Postoperative procedures, then sterile technique, microbiology and the care of the sterile field.",
        "**Week 3:** Anatomy and physiology, surgical pharmacology, then equipment sterilization, maintenance, counts and safety.",
        `**Week 4:** Sit the full ${config.questionCount}-question / ${config.durationMinutes}-minute check on fresh draws, then review every miss by topic. Access: ${mockAccessLine(config)}. Studying for sterile processing too? See the [CRCST practice test](/mock-exams/crcst-readiness-check).`,
      ],
    },
  ],
  faqs: [
    {
      question: "How many questions are on the NBSTSA CST exam?",
      answer: `175 multiple-choice questions, of which 150 are scored (checked ${CHECKED}).`,
    },
    {
      question: "How long is the NBSTSA CST exam?",
      answer: "The computer-based exam lasts 4 hours.",
    },
    {
      question: "What is the passing score for the CST exam?",
      answer: "A score of 98 on the scored questions passes, which means 98 of the 150 scored items.",
    },
    {
      question: "What are the CST eligibility requirements?",
      answer: "You must graduate from a CAAHEP- or ABHES-accredited surgical technology programme. Eligibility is established by submitting an application and paying fees, including a processing fee for determining eligibility. Apply online through an NBSTSA Learning Builder account, or by mail.",
    },
    {
      question: "How do I renew my CST certification?",
      answer: "The renewal fee is $40. You need AST-approved CE credits earned within the current cycle, and NBSTSA recommends submitting them 60 days before expiry. From 5 January 2027, CE logging and renewal move to your NBSTSA account at nbstsa.org.",
    },
    {
      question: "How long is the UniPrep2Go CST practice test?",
      answer: `The free start is ${FREE_DIAGNOSTIC_QUESTIONS} questions. The full check is ${config.questionCount} questions in ${config.durationMinutes} minutes, much shorter than the real 4-hour exam, and it uses our own topic groupings rather than NBSTSA's official areas. Unlimited retakes are on UniPrep Mock Pass ($${MOCK_PASS_PRICE_USD}, unlimited mocks).`,
    },
  ],
  sources: [
    { label: "NBSTSA — CST certification", url: "https://www.nbstsa.org/cst-certification", checked: CHECKED },
    { label: "NBSTSA — CST eligibility", url: "https://www.nbstsa.org/cst-eligibility", checked: CHECKED },
    { label: "NBSTSA — CST and CSFA renewals and recertification", url: "https://www.nbstsa.org/cst-csfa-renewals-recertification", checked: CHECKED },
    { label: "NBSTSA — CST application process", url: "https://www.nbstsa.org/cst-application-process", checked: CHECKED },
  ],
};
