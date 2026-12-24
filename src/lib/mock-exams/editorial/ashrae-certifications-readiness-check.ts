import type { MockEditorialBundle } from "./types";
import {
  FREE_DIAGNOSTIC_QUESTIONS,
  EXAM_PASS_PRICE_USD,
  mockAccessLine,
  requireMockConfig,
  topicLabel,
} from "./config-copy";

const CHECKED = "30 Nov 2026";
const SLUG = "ashrae-certifications-readiness-check";
const config = requireMockConfig(SLUG);

export const ashraeCertificationsEditorial: MockEditorialBundle = {
  slug: SLUG,
  howToPrepare: `ASHRAE runs several separate certifications, so decide which one you are sitting before you study. Take the free ${FREE_DIAGNOSTIC_QUESTIONS}-question start to see which of our five groupings is weakest, then read that certification's own page and exam outline and spend your time there.`,
  sections: [
    {
      heading: "Which ASHRAE certification are you preparing for?",
      paragraphs: [
        "ASHRAE says certification validates competence in critical job knowledge and skills. Its browse page groups the credentials into families: building decarbonisation (Certified Decarbonization Professional, CDP), building design (BEMP, Certified HVAC Designer, Healthcare Facility Design Professional and High-Performance Building Design Professional), building performance (Building Commissioning Professional and Building Energy Assessment Professional) and building operations (Operations & Performance Management Professional).",
        "**Each certification has its own requirements.** Eligibility, fees and the exam outline are set on that credential's own ASHRAE page, so check the one you want. UniPrep2Go is not affiliated with ASHRAE, and this check is independent practice, not ASHRAE exam material.",
        "**OPMP is closing.** ASHRAE says all OPMP certifications expire on **31 December 2027**. Check the [OPMP page](https://www.ashrae.org/professional-development/ashrae-certification/certification-types/opmp-operations-and-performance-management-professional-certification) before applying. This check does not cover CDP.",
      ],
    },
    {
      heading: "Worked example: the BEMP certification",
      paragraphs: [
        "We use the Building Energy Modeling Professional (BEMP) certification as an example of what an ASHRAE page tells you. Do not assume the other credentials match it. ASHRAE describes BEMP as an ANSI-accredited personnel certification programme under **ISO/IEC 17024** (#1139, ANAB). It validates competency to model new and existing buildings and systems, and to evaluate, select, use, calibrate and interpret energy modelling software results.",
        "For eligibility you must meet **one** of four routes and also accept the Code of Ethics and pass the exam:",
      ],
      bullets: [
        "A PE or architect licence plus 2 years of energy modelling work experience.",
        "A bachelor's in engineering or a related field plus 5 years of energy-related HVAC, architecture, lighting or renewable energy work, including at least 2 years of energy modelling. Up to 2 years of graduate study can count toward the 5.",
        "An associate's or technical degree or certificate in design, construction or a related field plus 7 years of that experience, including at least 2 of energy modelling.",
        "A high school diploma or equivalent plus 10 years of that experience, including at least 2 of energy modelling.",
      ],
    },
    {
      heading: "BEMP fees, testing and recertification",
      paragraphs: [
        "The BEMP application fee is **$495** for ASHRAE members, **$295** for Developing Economies members and **$745** for non-members. Non-native English speakers may apply for an extra 30 minutes of testing time.",
        "Exams are offered year-round. Approved candidates schedule a computer-based exam at any of more than 1,000 test centres worldwide. The blueprint is in Appendix A of the Candidate Guidebook, and ASHRAE says the updated BEMP exam form tests 71 tasks, 7 of them new. ASHRAE also offers a 30-question online practice exam. Check the guidebook for timing and scoring.",
        "To recertify every three years you need **45 Professional Development Hours** plus the Code of Ethics. The fee is $245 for members, $145 for Developing Economies members and $375 for non-members.",
      ],
    },
    {
      heading: "What this check covers",
      paragraphs: ["Our groupings sample five areas, with equal weight on each:"],
      bullets: [
        `**${topicLabel(config, "bemp-modeling")}:** energy modelling and interpreting software results.`,
        `**${topicLabel(config, "beap-assessment")}:** assessing how existing buildings use energy.`,
        `**${topicLabel(config, "bcxp-commissioning")}:** commissioning and verifying building systems.`,
        `**${topicLabel(config, "chd-hbdp-design")}:** HVAC and high-performance building design.`,
        `**${topicLabel(config, "opmp-operations")}:** running and managing building performance.`,
      ],
    },
    {
      heading: "A 4-week plan",
      paragraphs: [
        `**Week 1:** Choose your certification, download its guidebook and outline, and take the free ${FREE_DIAGNOSTIC_QUESTIONS}-question start.`,
        "**Week 2:** Study your weakest area, using the official outline as a checklist.",
        "**Week 3:** Cover your remaining areas, and try ASHRAE's own practice exam if your credential offers one.",
        `**Week 4:** Sit the full ${config.questionCount}-question / ${config.durationMinutes}-minute check on fresh draws. Access: ${mockAccessLine(config)}. Related: the [LEED AP BD+C practice test](/mock-exams/leed-ap-bd-c-readiness-check) or the [CEM practice test](/mock-exams/cem-readiness-check).`,
      ],
    },
  ],
  faqs: [
    {
      question: "How many ASHRAE certifications are there?",
      answer: "ASHRAE's browse page lists them in four families: building decarbonisation, building design, building performance and building operations. Each has its own page with its own requirements. OPMP is being sunsetted and expires on 31 December 2027.",
    },
    {
      question: "Do all ASHRAE certifications have the same eligibility?",
      answer: "Check each one. Eligibility, fees and exam outlines are set per certification. The BEMP rules in this guide are only an example.",
    },
    {
      question: "What are the BEMP eligibility routes?",
      answer: "One of four: a PE or architect licence plus 2 years of modelling, a bachelor's plus 5 years, an associate's or technical qualification plus 7 years, or a high school diploma plus 10 years. The last three include at least 2 years of energy modelling.",
    },
    {
      question: "How often must I recertify BEMP?",
      answer: "Every three years, with 45 Professional Development Hours plus the Code of Ethics. The fee is $245 for members, $145 for Developing Economies members and $375 for non-members.",
    },
    {
      question: "How long is the UniPrep2Go ASHRAE practice test?",
      answer: `The free start is ${FREE_DIAGNOSTIC_QUESTIONS} questions. The full check is ${config.questionCount} questions in ${config.durationMinutes} minutes, sampled across five areas rather than modelled on one credential's exam. Unlimited retakes are on the $${EXAM_PASS_PRICE_USD} Exam Pass (lifetime, this exam).`,
    },
  ],
  sources: [
    { label: "ASHRAE — Browse certifications", url: "https://www.ashrae.org/professional-development/ashrae-certification/browse-certifications", checked: CHECKED },
    {
      label: "ASHRAE — BEMP certification",
      url: "https://www.ashrae.org/professional-development/ashrae-certification/certification-types/bemp-building-energy-modeling-professional-certification",
      checked: CHECKED,
    },
    {
      label: "ASHRAE — OPMP certification",
      url: "https://www.ashrae.org/professional-development/ashrae-certification/certification-types/opmp-operations-and-performance-management-professional-certification",
      checked: "24 Dec 2026",
    },
  ],
};
