import type { MockEditorialBundle } from "./types";
import {
  FREE_DIAGNOSTIC_QUESTIONS,
  MOCK_PASS_PRICE_USD,
  mockAccessLine,
  requireMockConfig,
  topicLabel,
} from "./config-copy";

const CHECKED = "29 Nov 2026";
const SLUG = "nail-technician-state-readiness-check";
const config = requireMockConfig(SLUG);

export const nailTechnicianStateEditorial: MockEditorialBundle = {
  slug: SLUG,
  howToPrepare: `Nail theory is compact, so you can cover all of it quickly. Take the free ${FREE_DIAGNOSTIC_QUESTIONS}-question start, then read your state board's Candidate Information Bulletin for its outline before you decide whether to lean on infection control, nail structure, services or product chemistry.`,
  sections: [
    {
      heading: "Where Nail Technology sits at NIC",
      paragraphs: [
        "NIC, the National-Interstate Council of State Boards of Cosmetology, lists Nail Technology as a Theory exam, a Practical exam and a Written Practical. Different boards may require some, all or none of these, and they may call the licence a manicurist or nail technician licence.",
        "NIC publishes no national question counts, time limits or passing scores, so those numbers are only reliable when they come from your own jurisdiction.",
      ],
    },
    {
      heading: "What your board decides",
      paragraphs: [
        "A state board sets the training hours, licence rules and testing route. NIC approves computer-based, practical and remote delivery by test administration companies and states, and some boards run exams of their own.",
        "Download the Candidate Information Bulletin for your jurisdiction before you study. It lists the content outline, sample questions, passing score, number of questions and time, and the languages offered.",
      ],
    },
    {
      heading: "Texas example: the Manicurist licence",
      paragraphs: ["Texas appears here purely as an example of how a board lays out its process. TDLR does not say whether Texas uses NIC exams."],
      bullets: [
        "In Texas, a Manicurist needs **600 hours** of training and must be at least 17.",
        "In Texas, written and practical exams both come after all training hours.",
        "In Texas, the Manicurist bulletin is available in English, Spanish and Vietnamese.",
        "In Texas, a Manicurist licence is valid for two years, and renewal needs 4 hours of approved continuing education: 1 sanitation, 1 human trafficking awareness and 2 elective.",
      ],
    },
    {
      heading: "What this check covers",
      paragraphs: ["The topics here are our own groupings of nail theory. They are not an official NIC or state outline."],
      bullets: [
        `**${topicLabel(config, "infection")}:** cleaning and disinfecting implements, handling of tools and preventing infections.`,
        `**${topicLabel(config, "nail-anatomy")}:** nail parts, growth, and common nail conditions and disorders.`,
        `**${topicLabel(config, "services")}:** the order of a manicure or pedicure, tools, massage and enhancements.`,
        `**${topicLabel(config, "chemistry")}:** polish, primers, acrylic and gel products, ventilation and safe handling.`,
      ],
    },
    {
      heading: "Nearby fields",
      paragraphs: [
        "Skin and hand care overlap with other licences. After this check you may want the [esthetician](/mock-exams/esthetician-state-readiness-check) or [barber](/mock-exams/barber-state-readiness-check) practice tests if you hold or plan a second licence.",
      ],
    },
    {
      heading: "A 4-week plan",
      paragraphs: [
        `**Week 1:** Free ${FREE_DIAGNOSTIC_QUESTIONS}-question start, then infection control. Sketch a station set-up and mark each disinfection step.`,
        "**Week 2:** Nail anatomy. Name every structure and describe the conditions that tell you to decline a service.",
        "**Week 3:** Services, then product chemistry. Write each service as a numbered routine and list each product's safety notes.",
        `**Week 4:** Sit the full ${config.questionCount}-question, ${config.durationMinutes}-minute check on fresh draws and repeat your lowest topic. Access: ${mockAccessLine(config)}.`,
      ],
    },
  ],
  faqs: [
    {
      question: "How many questions are on the nail technician theory exam?",
      answer: "That depends on your state. NIC publishes no national count, so check the Candidate Information Bulletin for your jurisdiction.",
    },
    {
      question: "How many hours do I need to become a nail technician?",
      answer: "Your state board decides. As a Texas example, a Manicurist needs 600 hours. Confirm your own state's figure before you enrol.",
    },
    {
      question: "Do I need a practical exam as well as theory?",
      answer: "NIC offers Nail Technology Theory, Practical and Written Practical exams. Which ones you must take is set by your state board. In Texas, for example, written and practical exams are both required.",
    },
    {
      question: "Where do I find the passing score?",
      answer: "In the Candidate Information Bulletin from your state board or its test administrator. NIC does not publish a national passing score.",
    },
    {
      question: "Is this practice test affiliated with NIC?",
      answer: "No. UniPrep2Go is independent and not affiliated with NIC, NHA, PSI or any state board. For official rules, use your board's bulletin.",
    },
    {
      question: "How long is the UniPrep2Go nail technician practice test?",
      answer: `The free start is ${FREE_DIAGNOSTIC_QUESTIONS} questions. The full check is ${config.questionCount} questions in ${config.durationMinutes} minutes. Our version is theory only and is built for practice, so its length and balance will differ from the real exam. Unlimited retakes are on UniPrep Mock Pass ($${MOCK_PASS_PRICE_USD}, unlimited mocks).`,
    },
  ],
  sources: [
    { label: "NIC — National-Interstate Council of State Boards of Cosmetology", url: "https://nictesting.org/", checked: CHECKED },
    { label: "NIC — Exam types", url: "https://nictesting.org/nic-exam-types/", checked: CHECKED },
    { label: "NIC — Examination information", url: "https://nictesting.org/examination-information/", checked: CHECKED },
    { label: "NIC — Jurisdiction map", url: "https://nictesting.org/maps/", checked: CHECKED },
    { label: "TDLR — Apply for a manicurist licence (Texas example)", url: "https://www.tdlr.texas.gov/barbering-and-cosmetology/individuals/apply-manicurist.htm", checked: CHECKED },
    { label: "TDLR — Continuing education (Texas example)", url: "https://www.tdlr.texas.gov/barbering-and-cosmetology/individuals/continuing-education.htm", checked: CHECKED },
  ],
};
