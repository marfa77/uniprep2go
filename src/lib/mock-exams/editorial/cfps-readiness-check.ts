import type { MockEditorialBundle } from "./types";
import {
  FREE_DIAGNOSTIC_QUESTIONS,
  MOCK_PASS_PRICE_USD,
  mockAccessLine,
  requireMockConfig,
  topicLabel,
} from "./config-copy";

const CHECKED = "29 Nov 2026";
const SLUG = "cfps-readiness-check";
const config = requireMockConfig(SLUG);

export const cfpsEditorial: MockEditorialBundle = {
  slug: SLUG,
  howToPrepare: `The CFPS is open book, but only with the Fire Protection Handbook, so the handbook has to feel familiar before test day. Take the free ${FREE_DIAGNOSTIC_QUESTIONS}-question start to see which of the eight areas below needs the most work, then use the weeks plan to build speed at finding and applying material rather than memorising it.`,
  sections: [
    {
      heading: "Who can sit the CFPS exam?",
      paragraphs: [
        "NFPA offers the Certified Fire Protection Specialist (CFPS) credential, and the exam is based on the **21st edition of the Fire Protection Handbook (FPH)**. NFPA says it was updated for the first time in 15 years to reflect that edition, and describes the credential as regularly cited by employers as a requirement or preferred qualification.",
        "NFPA sets three eligibility routes. You need **one** of these: a bachelor's or master's degree in a fire protection-related discipline plus **two years** of verifiable work experience dedicated to curtailing fire loss; an associate's degree in a fire protection-related discipline, or a bachelor's or master's in an unrelated field, plus **four years** of that experience; or a high school diploma or equivalent plus **six years**. After you apply and pay, NFPA emails your eligibility number and scheduling instructions.",
      ],
    },
    {
      heading: "How is the exam structured?",
      paragraphs: [
        "The official exam has **100 multiple-choice questions** and a **three-hour** maximum. It is taken worldwide at Prometric's in-person computer-based testing facilities, and it is also available in Spanish and Arabic.",
        "It is **open book**, but the Fire Protection Handbook is the only reference allowed in the exam room and you must bring your own copy. NFPA lets you tab the handbook beforehand with permanent adhesive tabs. NFPA also publishes a program overview and an exam blueprint, and sells a 100-question practice exam separately. We have not confirmed a passing score, so check NFPA's page for current scoring information.",
      ],
    },
    {
      heading: "What this check covers",
      paragraphs: [
        `Our check samples eight fire protection areas. These are our own groupings, built around NFPA's published exam domains, not NFPA's exact wording for each section:`,
      ],
      bullets: [
        `**${topicLabel(config, "fire-suppression")}**`,
        `**${topicLabel(config, "safety-built-environment")}**`,
        `**${topicLabel(config, "detection-alarm")}**`,
        `**${topicLabel(config, "fire-prevention-programs")}**`,
        `**${topicLabel(config, "information-analysis")}**`,
        `**${topicLabel(config, "facility-hazard-management")}**`,
        `**${topicLabel(config, "organizing-fire-rescue")}**`,
        `**${topicLabel(config, "confining-fires")}**`,
      ],
    },
    {
      heading: "Fees and retesting",
      paragraphs: [
        "NFPA lists the application and exam fee at **$499**, a retest at **$249**, and renewal at **$145**. Recertification itself is listed at $0. Renewals and recertification go through NFPA's certification management system, so read the current rules there before you plan beyond your first attempt.",
      ],
    },
    {
      heading: "A 4-week plan",
      paragraphs: [
        `**Week 1:** Free ${FREE_DIAGNOSTIC_QUESTIONS}-question start. Note the areas you missed, then tab your copy of the Fire Protection Handbook by the same eight areas.`,
        "**Week 2:** Fire suppression, detection and alarm, and confining fires. For every question you miss, find the page in the handbook and write the page number beside it.",
        "**Week 3:** Safety in the built environment, fire prevention programs, facility hazard management, and organising fire and rescue services.",
        `**Week 4:** Information and analysis, then sit the full ${config.questionCount}-question / ${config.durationMinutes}-minute check on fresh draws. Practise looking things up without opening every chapter. Access: ${mockAccessLine(config)}.`,
      ],
    },
  ],
  faqs: [
    {
      question: "How many questions are on the CFPS exam?",
      answer: "100 multiple-choice questions with a three-hour maximum, according to NFPA.",
    },
    {
      question: "Is the CFPS exam open book?",
      answer: "Yes. The Fire Protection Handbook is the only reference source allowed in the exam room, and you must bring your own copy. NFPA allows permanent adhesive tabs on it beforehand.",
    },
    {
      question: "What are the CFPS eligibility requirements?",
      answer: "A bachelor's or master's degree in a fire protection-related discipline plus two years of verifiable work experience, an associate's degree or an unrelated bachelor's or master's plus four years, or a high school diploma or equivalent plus six years.",
    },
    {
      question: "How much does the CFPS exam cost?",
      answer: "NFPA lists the application and exam fee at $499, a retest at $249, and renewal at $145. Recertification is listed at $0.",
    },
    {
      question: "Where do I take the CFPS exam?",
      answer: "At Prometric's in-person computer-based testing facilities worldwide. The exam is also available in Spanish and Arabic. After you apply and pay, NFPA emails your eligibility number and scheduling instructions.",
    },
    {
      question: "How long is the UniPrep2Go CFPS practice test?",
      answer: `The free start is ${FREE_DIAGNOSTIC_QUESTIONS} questions. The full check is ${config.questionCount} questions in ${config.durationMinutes} minutes, shorter than the real exam. The real CFPS is open book with the Fire Protection Handbook, while ours is not, so treat it as a check of what you already know. UniPrep2Go is not affiliated with NFPA. Unlimited retakes are on UniPrep Mock Pass ($${MOCK_PASS_PRICE_USD}, unlimited mocks).`,
    },
  ],
  sources: [
    { label: "NFPA — CFPS certification", url: "https://www.nfpa.org/for-professionals/certification/cfps", checked: CHECKED },
    { label: "NFPA — Certification overview", url: "https://www.nfpa.org/for-professionals/certification", checked: CHECKED },
  ],
};
