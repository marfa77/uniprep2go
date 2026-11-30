import type { MockEditorialBundle } from "./types";
import {
  FREE_DIAGNOSTIC_QUESTIONS,
  MOCK_PASS_PRICE_USD,
  mockAccessLine,
  requireMockConfig,
  topicLabel,
} from "./config-copy";

const CHECKED = "29 Nov 2026";
const SLUG = "cosmetology-state-readiness-check";
const config = requireMockConfig(SLUG);

export const cosmetologyStateEditorial: MockEditorialBundle = {
  slug: SLUG,
  howToPrepare: `Cosmetology theory spans hair, skin, nails, chemistry and law, so a broad first look pays off. Take the free ${FREE_DIAGNOSTIC_QUESTIONS}-question start, note which of our four groupings feels thinnest, then read your own state's Candidate Information Bulletin to see how your board describes the written exam.`,
  sections: [
    {
      heading: "Who writes the cosmetology theory exam?",
      paragraphs: [
        "NIC, the National-Interstate Council of State Boards of Cosmetology, offers national Theory, Practical and Written Practical exams. Its Theory list includes Cosmetology alongside Barber, Esthetics, Nail Technology, Hair Design, Electrology and Instructor. NIC describes its exams as \"standardized, valid and legally defensible using psychometric principles\".",
        "NIC does not publish one national question count, time limit or passing score. Those details belong to each jurisdiction, so any single figure you see quoted for \"the cosmetology exam\" may not describe your test.",
      ],
    },
    {
      heading: "Your state board sets the rules",
      paragraphs: [
        "Computer-based, practical and remote testing are delivered by test administration companies and states, with NIC's approval. NIC's map lists providers such as PSI, Prometric, PROV and D.L. Roope, and some boards run their own exams. Licences, training hours and rules are decided by each state board.",
        "The Candidate Information Bulletin (CIB) is the document to find. It holds the content outline, sample questions, passing score, number of questions and time, and it is specific to your state or jurisdiction. Look on your regulator's site or the test administrator's site. Languages are set there too.",
      ],
    },
    {
      heading: "Texas example: the Operator licence",
      paragraphs: [
        "We use Texas only to show how one state lays things out; TDLR does not say whether Texas uses NIC exams, so treat it as an illustration, not a statement about NIC.",
      ],
      bullets: [
        "In Texas, a Cosmetology Operator needs **1,000 hours** at a licensed school and must be at least 17.",
        "In Texas, the written exam opens after **900** of those hours. The practical exam comes after all hours and a passed written exam.",
        "In Texas, exams are scheduled through TDLR's vendor PSI, and PSI's bulletin gives the passing score, question count, time and reference list.",
        "In Texas, the Operator bulletin is available in English, Spanish, Korean, Simplified Chinese and Vietnamese.",
      ],
    },
    {
      heading: "What this check covers",
      paragraphs: ["These four topics are our own groupings, not NIC's official outline. Use your bulletin's outline to see how your board weights the real content."],
      bullets: [
        `**${topicLabel(config, "science-safety")}:** the chemistry, anatomy and safety ideas that sit under every service.`,
        `**${topicLabel(config, "hair-services")}:** cutting, colouring, perming, relaxing and the product reasoning behind them.`,
        `**${topicLabel(config, "skin-nails")}:** facial, hair-removal and nail basics at a theory level.`,
        `**${topicLabel(config, "laws-salon")}:** disinfection, sanitation, client records and salon rules.`,
      ],
    },
    {
      heading: "Between theory and practical",
      paragraphs: [
        "NIC also lists Practical and Written Practical exams for cosmetology, so passing theory is one step among several. Pair this page with the [barber](/mock-exams/barber-state-readiness-check) or [esthetician](/mock-exams/esthetician-state-readiness-check) checks if your board licenses more than one field.",
      ],
    },
    {
      heading: "A 4-week plan",
      paragraphs: [
        `**Week 1:** Free ${FREE_DIAGNOSTIC_QUESTIONS}-question start. Download your state's bulletin and mark its outline against our four topics.`,
        "**Week 2:** Science and safety. Redraw cell, skin and hair structure diagrams from memory, then list pH and chemical safety rules.",
        "**Week 3:** Hair services and skin and nail services. Explain each procedure aloud in order, including why each product is chosen.",
        `**Week 4:** Laws and salon rules, then sit the full ${config.questionCount}-question, ${config.durationMinutes}-minute check on fresh draws. Access: ${mockAccessLine(config)}.`,
      ],
    },
  ],
  faqs: [
    {
      question: "How many questions are on the cosmetology theory exam?",
      answer: "It depends on your state. NIC publishes no national count, so check the Candidate Information Bulletin from your state board or its test administrator.",
    },
    {
      question: "What is the passing score for the cosmetology exam?",
      answer: "Your jurisdiction sets it, and it appears in the Candidate Information Bulletin. NIC itself does not publish a national passing score.",
    },
    {
      question: "Does every state use NIC exams?",
      answer: "No. NIC's map lists jurisdictions with exam providers such as PSI, Prometric, PROV and D.L. Roope, and some state boards run their own exams. Confirm with your board.",
    },
    {
      question: "How many training hours do I need for a cosmetology licence?",
      answer: "Each state board decides. As a Texas example, a Cosmetology Operator needs 1,000 hours at a licensed school, and the written exam opens after 900 hours. Check your own board's rules.",
    },
    {
      question: "Is this practice test affiliated with NIC?",
      answer: "No. UniPrep2Go is independent and not affiliated with or endorsed by NIC, PSI or any state board. Always rely on your state's official bulletin for rules and content.",
    },
    {
      question: "How long is the UniPrep2Go cosmetology practice test?",
      answer: `The free start is ${FREE_DIAGNOSTIC_QUESTIONS} questions. The full check is ${config.questionCount} questions in ${config.durationMinutes} minutes with topic scoring. It is a theory practice tool, so its length and topic mix will differ from the real exam and it does not cover the practical. Unlimited retakes are on UniPrep Mock Pass ($${MOCK_PASS_PRICE_USD}, unlimited mocks).`,
    },
  ],
  sources: [
    { label: "NIC — National-Interstate Council of State Boards of Cosmetology", url: "https://nictesting.org/", checked: CHECKED },
    { label: "NIC — Exam types", url: "https://nictesting.org/nic-exam-types/", checked: CHECKED },
    { label: "NIC — Examination information", url: "https://nictesting.org/examination-information/", checked: CHECKED },
    { label: "NIC — Jurisdiction map", url: "https://nictesting.org/maps/", checked: CHECKED },
    { label: "TDLR — Apply for a cosmetologist licence (Texas example)", url: "https://www.tdlr.texas.gov/barbering-and-cosmetology/individuals/apply-cosmetologist.htm", checked: CHECKED },
    { label: "TDLR — Examinations (Texas example)", url: "https://www.tdlr.texas.gov/barbering-and-cosmetology/individuals/examinations/", checked: CHECKED },
  ],
};
