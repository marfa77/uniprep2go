import type { MockEditorialBundle } from "./types";
import {
  FREE_DIAGNOSTIC_QUESTIONS,
  MOCK_PASS_PRICE_USD,
  mockAccessLine,
  requireMockConfig,
  topicLabel,
} from "./config-copy";

const CHECKED = "30 Nov 2026";
const SLUG = "medical-billing-specialist-readiness-check";
const config = requireMockConfig(SLUG);

export const medicalBillingSpecialistEditorial: MockEditorialBundle = {
  slug: SLUG,
  howToPrepare: `Medical billing is not one single exam, so begin by checking what your employer or course expects. Take the free ${FREE_DIAGNOSTIC_QUESTIONS}-question start to see how you handle claims, coding awareness, payers and compliance, then spend your time on the weakest of the four.`,
  sections: [
    {
      heading: "What medical billing work involves",
      paragraphs: [
        "A medical billing specialist helps turn patient care into paid claims. In plain terms, the work is collecting the right information, making sure the services are coded, sending the claim to the payer and following up when something is denied or short-paid. This is our own explanation, not an official job definition.",
        "The US Bureau of Labor Statistics describes closely related work for medical records specialists. They compile, process and maintain patient files, and may classify and enter patients' information into the healthcare numerical coding system.",
      ],
    },
    {
      heading: "What the official occupational guide says",
      paragraphs: ["The BLS Occupational Outlook Handbook lists these duties for medical records specialists:"],
      bullets: [
        "Review records for timeliness, completeness and accuracy.",
        "Use classification systems to assign clinical codes.",
        "Maintain and retrieve records for insurance reimbursement and data analysis.",
        "Record data electronically.",
        "Ensure records stay confidential.",
      ],
    },
    {
      heading: "Coders, billers and the people between them",
      paragraphs: [
        "BLS says medical coders assign diagnosis and procedure codes for patient care, population health statistics and billing, and work as the liaison between healthcare providers and billing offices. They typically work at a computer, with no direct hands-on patient care, in settings that include hospitals and offices of physicians.",
        "On education, BLS says workers typically need a postsecondary certificate, although some qualify with a high school diploma. Programmes cover medical terminology, health data requirements and standards, and classification and coding systems. Employers may prefer certification, or expect it soon after hiring. Certifications usually require passing an exam and may require experience or education.",
      ],
    },
    {
      heading: "What to confirm with your employer or programme",
      paragraphs: ["Requirements vary by employer and by programme, so ask these questions before you book anything:"],
      bullets: [
        "Does the employer expect a certification, and by when after you start?",
        "Which exam or credential do they prefer?",
        "Does the credential need experience or education first?",
        "Which payers and claim systems will you work with day to day?",
      ],
    },
    {
      heading: "What this check covers",
      paragraphs: [
        "This is an independent revenue-cycle check, not material from any certifying body. Our four topics are our own groupings:",
      ],
      bullets: [
        `**${topicLabel(config, "claims")}:** how a claim moves from visit to payment and what happens when it is denied.`,
        `**${topicLabel(config, "coding-awareness")}:** knowing why codes matter to billing, without being a coder exam.`,
        `**${topicLabel(config, "payers")}:** how different payers set their own rules.`,
        `**${topicLabel(config, "compliance")}:** keeping records accurate and confidential.`,
      ],
    },
    {
      heading: "A 4-week plan",
      paragraphs: [
        `**Week 1:** Check your employer's or programme's expectations. Take the free ${FREE_DIAGNOSTIC_QUESTIONS}-question start.`,
        "**Week 2:** The claims process from start to finish, then coding awareness.",
        "**Week 3:** Payer rules and compliance. Write down the questions your employer's payers would raise.",
        `**Week 4:** Sit the full ${config.questionCount}-question / ${config.durationMinutes}-minute check on fresh draws, then review misses. Access: ${mockAccessLine(config)}. If you are aiming for a certification, see the [AAPC CPC practice test](/mock-exams/aapc-cpc-readiness-check) or the [NHA CBCS practice test](/mock-exams/nha-cbcs-readiness-check).`,
      ],
    },
  ],
  faqs: [
    {
      question: "Is there one medical billing specialist exam?",
      answer: "No single exam is covered here. Requirements vary by employer and programme, and BLS says employers may prefer certification or expect it soon after hiring.",
    },
    {
      question: "What does a medical records specialist do?",
      answer: "BLS says they compile, process and maintain patient files, and may classify and enter patients' information into the healthcare numerical coding system.",
    },
    {
      question: "What education do medical records and coding jobs need?",
      answer: "BLS says workers typically need a postsecondary certificate, although some qualify with a high school diploma. Programmes cover medical terminology, health data standards, and classification and coding systems.",
    },
    {
      question: "Do I need a certification?",
      answer: "It varies. BLS says certifications usually require passing an exam and may require experience or education, and employers may prefer them. Ask your employer which one they expect.",
    },
    {
      question: "Is this check the same as the CBCS or CPC exam?",
      answer: "No. It is an independent revenue-cycle check and not NHA CBCS, AAPC CPC or AHIMA CCS exam material. UniPrep2Go has separate pages for the CPC and CBCS.",
    },
    {
      question: "How long is the UniPrep2Go medical billing practice test?",
      answer: `The free start is ${FREE_DIAGNOSTIC_QUESTIONS} questions. The full check is ${config.questionCount} questions in ${config.durationMinutes} minutes, and it samples from a larger bank of original questions rather than copying any exam. Unlimited retakes are on UniPrep Mock Pass ($${MOCK_PASS_PRICE_USD}, unlimited mocks).`,
    },
  ],
  sources: [
    { label: "BLS Occupational Outlook Handbook — Medical records specialists", url: "https://www.bls.gov/ooh/healthcare/medical-records-and-health-information-technicians.htm", checked: CHECKED },
    { label: "BLS — Occupational Outlook Handbook", url: "https://www.bls.gov/ooh/", checked: CHECKED },
  ],
};
