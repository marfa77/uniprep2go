import type { MockEditorialBundle } from "./types";
import {
  FREE_DIAGNOSTIC_QUESTIONS,
  MOCK_PASS_PRICE_USD,
  mockAccessLine,
  requireMockConfig,
  topicLabel,
} from "./config-copy";

const CHECKED = "29 Nov 2026";
const SLUG = "barber-state-readiness-check";
const config = requireMockConfig(SLUG);

export const barberStateEditorial: MockEditorialBundle = {
  slug: SLUG,
  howToPrepare: `Barber theory leans on infection control, clipper and razor technique and chemical safety. Start with the free ${FREE_DIAGNOSTIC_QUESTIONS}-question start to see where you stand, then compare our topic list with the outline in your own state's Candidate Information Bulletin before choosing what to revise first.`,
  sections: [
    {
      heading: "Barber exams in NIC's catalogue",
      paragraphs: [
        "NIC, the National-Interstate Council of State Boards of Cosmetology, lists several barber options in its Theory exams: Barber, Barber 1 (no chemical) and Barber Styling. Its Practical exams include Barber 1 (no chemical) and Barber Styling, and the Written Practical covers Barber Styling.",
        "That means the label on your test may differ from the one a friend in another state sat. NIC publishes no national question counts, times or passing scores, so the useful numbers come from your own jurisdiction.",
      ],
    },
    {
      heading: "Where the barber rules come from",
      paragraphs: [
        "Training hours, licence types and renewal rules are set by each state board. Test administration companies and states run computer-based, practical and remote testing with NIC's approval, and some boards run their own exams instead.",
        "Request the Candidate Information Bulletin for your jurisdiction. It carries the content outline, sample questions, passing score, question count and time. Find it on your state regulator's page or the test provider's page.",
      ],
    },
    {
      heading: "Texas example: Class A Barber",
      paragraphs: ["Texas is shown here as a worked example of one board's process. TDLR does not say whether Texas uses NIC exams, so do not read it as a rule for other states."],
      bullets: [
        "In Texas, a Class A Barber needs **1,000 hours** of training and must be 17 or older.",
        "In Texas, written and practical exams are both required, and the written exam opens after **900 hours**.",
        "In Texas, you apply online only after passing both exams. The application fee is $50 and non-refundable.",
        "In Texas, the Class A Barber bulletin comes in English, Spanish, Korean, Simplified Chinese and Vietnamese.",
        "In Texas, a licence lasts two years, and renewal needs 4 hours of approved continuing education.",
      ],
    },
    {
      heading: "What this check covers",
      paragraphs: ["Our four topics are our own groupings. They are not a copy of NIC's or any board's outline."],
      bullets: [
        `**${topicLabel(config, "infection")}:** disinfecting tools, cleaning stations and preventing the spread of contagious conditions.`,
        `**${topicLabel(config, "cutting")}:** haircutting, clipper work, shaving and facial hair, with the safety points attached.`,
        `**${topicLabel(config, "chemistry")}:** colour, lightening, perms and relaxers, and what makes them safe or unsafe.`,
        `**${topicLabel(config, "laws")}:** licensing rules, shop standards and client protection.`,
      ],
    },
    {
      heading: "If your licence is chemical-free",
      paragraphs: [
        "Some boards offer a Barber 1 route without chemical services. If yours does, read the outline first and spend less time on chemistry, while keeping the safety basics. For related theory, see the [cosmetology](/mock-exams/cosmetology-state-readiness-check) and [nail technician](/mock-exams/nail-technician-state-readiness-check) checks.",
      ],
    },
    {
      heading: "A 4-week plan",
      paragraphs: [
        `**Week 1:** Free ${FREE_DIAGNOSTIC_QUESTIONS}-question start, then infection control. Write the order of cleaning, disinfecting and storing tools.`,
        "**Week 2:** Cutting and shaving. Walk through each service step by step and name what could go wrong.",
        "**Week 3:** Chemistry, then laws and shop rules. Build a one-page sheet of product cautions and licensing terms.",
        `**Week 4:** Sit the full ${config.questionCount}-question, ${config.durationMinutes}-minute check on fresh draws, review misses by topic and repeat the weak topic. Access: ${mockAccessLine(config)}.`,
      ],
    },
  ],
  faqs: [
    {
      question: "How many questions are on the barber theory exam?",
      answer: "The number is set at state level. NIC does not publish a national count, so read the Candidate Information Bulletin for your jurisdiction.",
    },
    {
      question: "How long is the barber exam?",
      answer: "Your bulletin states the time allowed. NIC does not publish one national time limit, and administrators and boards can differ.",
    },
    {
      question: "How many hours of training does a barber need?",
      answer: "Each state board decides. As a Texas example, a Class A Barber needs 1,000 hours, and the written exam opens after 900 hours. Check your own board.",
    },
    {
      question: "Is there a chemical-free barber exam?",
      answer: "NIC lists Barber 1 (no chemical) among its Theory and Practical exams. Whether your board offers it is a state decision, so confirm with your board.",
    },
    {
      question: "Is this practice test affiliated with NIC or my state board?",
      answer: "No. UniPrep2Go is independent and not affiliated with NIC, NHA, PSI or any state board. The bulletin from your board is the official source.",
    },
    {
      question: "How long is the UniPrep2Go barber practice test?",
      answer: `The free start is ${FREE_DIAGNOSTIC_QUESTIONS} questions. The full check is ${config.questionCount} questions in ${config.durationMinutes} minutes. It practises theory only, so its length and weighting will differ from the real exam and it does not replace practical training. Unlimited retakes are on UniPrep Mock Pass ($${MOCK_PASS_PRICE_USD}, unlimited mocks).`,
    },
  ],
  sources: [
    { label: "NIC — National-Interstate Council of State Boards of Cosmetology", url: "https://nictesting.org/", checked: CHECKED },
    { label: "NIC — Exam types", url: "https://nictesting.org/nic-exam-types/", checked: CHECKED },
    { label: "NIC — Examination information", url: "https://nictesting.org/examination-information/", checked: CHECKED },
    { label: "NIC — Jurisdiction map", url: "https://nictesting.org/maps/", checked: CHECKED },
    { label: "TDLR — Apply for a barber licence (Texas example)", url: "https://www.tdlr.texas.gov/barbering-and-cosmetology/individuals/apply-barber.htm", checked: CHECKED },
    { label: "TDLR — Continuing education (Texas example)", url: "https://www.tdlr.texas.gov/barbering-and-cosmetology/individuals/continuing-education.htm", checked: CHECKED },
  ],
};
