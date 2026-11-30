import type { MockEditorialBundle } from "./types";
import {
  FREE_DIAGNOSTIC_QUESTIONS,
  MOCK_PASS_PRICE_USD,
  mockAccessLine,
  requireMockConfig,
  topicLabel,
} from "./config-copy";

const CHECKED = "29 Nov 2026";
const SLUG = "esthetician-state-readiness-check";
const config = requireMockConfig(SLUG);

export const estheticianStateEditorial: MockEditorialBundle = {
  slug: SLUG,
  howToPrepare: `Esthetics theory rewards a firm grip on skin structure and what each treatment does to it. Try the free ${FREE_DIAGNOSTIC_QUESTIONS}-question start, then use your state board's Candidate Information Bulletin to decide how much weight to give skin science compared with treatments, safety and business rules.`,
  sections: [
    {
      heading: "NIC and the Esthetics exams",
      paragraphs: [
        "The National-Interstate Council of State Boards of Cosmetology (NIC) lists Esthetics and Advanced Practice Esthetics among its Theory exams. Esthetics also has a Practical exam and a Written Practical.",
        "NIC publishes no national question counts, times or passing scores. Treat any single figure online with caution, since the test you take is set up by your jurisdiction.",
      ],
    },
    {
      heading: "Reading your state's bulletin",
      paragraphs: [
        "Each state board decides licences, training hours and rules. Delivery is handled by test administrators and states with NIC's approval, from computer-based centres to remote testing, and a few boards run exams themselves.",
        "The Candidate Information Bulletin is where the specifics live: outline, sample questions, passing score, question count and time. It is state-specific, and the languages on offer are listed there as well.",
      ],
    },
    {
      heading: "Texas example: the Esthetician licence",
      paragraphs: ["This is a Texas example only, to show what a board's requirements can look like. TDLR does not say whether Texas uses NIC exams."],
      bullets: [
        "In Texas, an Esthetician needs **750 hours** of training and must be 17 or older.",
        "In Texas, both a written and a practical exam are required. Exams are scheduled through TDLR's vendor PSI, and eligibility can take 24 to 48 hours to reach PSI after your hours are reported.",
        "In Texas, the Esthetician bulletin is offered in English, Spanish, Vietnamese and Korean.",
        "In Texas, a combined Manicurist/Esthetician licence is possible through an 800-hour course, or 600 plus 750 hours.",
        "In Texas, applicants can seek a 60-day temporary licence after passing the practical, if they apply and pay before the written exam.",
      ],
    },
    {
      heading: "What this check covers",
      paragraphs: ["The four topics below are how we have grouped our own questions. They are not an official NIC blueprint."],
      bullets: [
        `**${topicLabel(config, "skin-science")}:** layers of the skin, skin types, conditions and what causes them.`,
        `**${topicLabel(config, "treatments")}:** facial steps, equipment, masks, exfoliation and hair removal.`,
        `**${topicLabel(config, "infection-safety")}:** sanitation, disinfection, contraindications and client safety.`,
        `**${topicLabel(config, "laws-business")}:** scope of practice, records, and conduct with clients.`,
      ],
    },
    {
      heading: "Linking skills across fields",
      paragraphs: [
        "Skin knowledge carries into other licences. If your board also covers hair or nails, compare notes with the [cosmetology](/mock-exams/cosmetology-state-readiness-check) and [nail technician](/mock-exams/nail-technician-state-readiness-check) checks.",
      ],
    },
    {
      heading: "A 4-week plan",
      paragraphs: [
        `**Week 1:** Free ${FREE_DIAGNOSTIC_QUESTIONS}-question start. Label skin layers and gland types on a blank diagram.`,
        "**Week 2:** Treatments. For each, write what it does, when to avoid it and what you would tell a client afterwards.",
        "**Week 3:** Infection control and safety, then laws and professional practice. Quiz yourself on contraindications.",
        `**Week 4:** Sit the full ${config.questionCount}-question, ${config.durationMinutes}-minute check on fresh draws, then fix the topic with the lowest score. Access: ${mockAccessLine(config)}.`,
      ],
    },
  ],
  faqs: [
    {
      question: "How many questions are on the esthetics theory exam?",
      answer: "Your jurisdiction decides. NIC does not publish a national number, so look in the Candidate Information Bulletin for your state.",
    },
    {
      question: "What score do I need to pass the esthetician exam?",
      answer: "The passing score is stated in your state's bulletin. NIC itself does not publish a national passing score.",
    },
    {
      question: "How many hours does an esthetician licence require?",
      answer: "That is each state board's decision. As a Texas example, an Esthetician needs 750 hours. Verify the figure for your own state.",
    },
    {
      question: "What is the difference between Esthetics and Advanced Practice Esthetics?",
      answer: "NIC lists both among its Theory exams. Which one applies, if either, depends on your state board, so confirm in your bulletin.",
    },
    {
      question: "Is this practice test affiliated with NIC?",
      answer: "No. UniPrep2Go is independent and not affiliated with NIC, NHA, PSI or any state board. Use your board's own bulletin as the official reference.",
    },
    {
      question: "How long is the UniPrep2Go esthetician practice test?",
      answer: `The free start is ${FREE_DIAGNOSTIC_QUESTIONS} questions. The full check is ${config.questionCount} questions in ${config.durationMinutes} minutes with topic scoring. It does not mirror the real exam's length or weighting and covers theory only, not the practical. Unlimited retakes are on UniPrep Mock Pass ($${MOCK_PASS_PRICE_USD}, unlimited mocks).`,
    },
  ],
  sources: [
    { label: "NIC — National-Interstate Council of State Boards of Cosmetology", url: "https://nictesting.org/", checked: CHECKED },
    { label: "NIC — Exam types", url: "https://nictesting.org/nic-exam-types/", checked: CHECKED },
    { label: "NIC — Examination information", url: "https://nictesting.org/examination-information/", checked: CHECKED },
    { label: "NIC — Jurisdiction map", url: "https://nictesting.org/maps/", checked: CHECKED },
    { label: "TDLR — Apply for an esthetician licence (Texas example)", url: "https://www.tdlr.texas.gov/barbering-and-cosmetology/individuals/apply-esthetician.htm", checked: CHECKED },
    { label: "TDLR — Examinations (Texas example)", url: "https://www.tdlr.texas.gov/barbering-and-cosmetology/individuals/examinations/", checked: CHECKED },
  ],
};
