import type { MockEditorialBundle } from "./types";
import {
  FREE_DIAGNOSTIC_QUESTIONS,
  MOCK_PASS_PRICE_USD,
  mockAccessLine,
  requireMockConfig,
  topicLabel,
} from "./config-copy";

const CHECKED = "29 Nov 2026";
const SLUG = "nate-core-readiness-check";
const config = requireMockConfig(SLUG);

export const nateCoreEditorial: MockEditorialBundle = {
  slug: SLUG,
  howToPrepare: `The NATE Core exam is closed book with only 50 questions, and Basic Electricity is the largest single area by weight. Take the free ${FREE_DIAGNOSTIC_QUESTIONS}-question start, then study in the order of the section weights below, starting with electricity and safety.`,
  sections: [
    {
      heading: "How does the NATE traditional pathway work?",
      paragraphs: [
        "On the traditional pathway, technicians take two exams: the **50-question NATE Core exam** and a **100-question Specialty exam**. The Specialty exam earns an Installation, Service or Senior specialisation.",
        "Installation specialties listed by NATE are Air Conditioning, Air Distribution, Air to Air Heat Pump and Gas Heating (Air). Service specialties include Air Conditioning, Air Distribution, Light Commercial Refrigeration, Heat Pump (Air to Air), Gas Heating (Air), Hydronics Gas, Hydronics Oil, Commercial Refrigeration and Oil Heating (Air). Some are available in Spanish. NATE says its Heat Pump Service and Installation certifications are recognised by the US Department of Energy as \"Energy Skilled\", and its site lists live online proctoring and testing organisations.",
      ],
    },
    {
      heading: "What is on the Core exam?",
      paragraphs: [
        "The Core Knowledge Areas of Technician Expertise (KATE) document describes a **closed-book** exam with **50 questions** and a **1.5-hour** time limit. It tests general knowledge, construction knowledge and HVACR-specific knowledge. Results are reported as pass or fail, and NATE says the passing score for different test forms may vary slightly with question difficulty.",
        "NATE publishes a KATE for each exam, so the Core KATE is the document to check your study against. The section weights it lists are:",
      ],
      bullets: [
        "**Safety:** 18%",
        "**Tools:** 10%",
        "**Basic Construction:** 8%",
        "**Using Basic Science:** 10%",
        "**Achieving Desired Conditions:** 14%",
        "**Taking Temperature and Humidity Measurements:** 14%",
        "**Basic Electricity:** 26%",
      ],
    },
    {
      heading: "What this check covers",
      paragraphs: [
        `Our check groups the same ground into four topics. These are our own groupings and do not match the seven NATE sections one for one:`,
      ],
      bullets: [
        `**${topicLabel(config, "safety")}:** safety practices on the job site and with refrigerants, fuels and electricity.`,
        `**${topicLabel(config, "tools")}:** tools, measurement and the basic maths behind them.`,
        `**${topicLabel(config, "electrical")}:** circuits, components and meter readings.`,
        `**${topicLabel(config, "soft-skills")}:** communication, professional conduct and working with customers.`,
      ],
    },
    {
      heading: "A 4-week plan",
      paragraphs: [
        `**Week 1:** Free ${FREE_DIAGNOSTIC_QUESTIONS}-question start, then safety, which carries 18% of the Core exam.`,
        "**Week 2:** Basic electricity, the largest section at 26%. Practise reading circuits and meter values until you can do it without notes.",
        "**Week 3:** Tools, basic construction and using basic science, then temperature and humidity measurements and achieving desired conditions.",
        `**Week 4:** Sit the full ${config.questionCount}-question / ${config.durationMinutes}-minute check on fresh draws and review every miss against the Core KATE. Because the real Core exam is closed book, practise without notes or phone. This check is longer than the real exam, so finish it in one sitting and watch how your accuracy holds up late in the session. Access: ${mockAccessLine(config)}.`,
      ],
    },
  ],
  faqs: [
    {
      question: "How many questions are on the NATE Core exam?",
      answer: "50 questions, closed book, with a 1.5-hour time limit, according to the Core KATE.",
    },
    {
      question: "What is the NATE Core exam passing score?",
      answer: "NATE reports results as pass or fail. The Core KATE says the passing score for different test forms may vary slightly with question difficulty.",
    },
    {
      question: "What topics are on the NATE Core exam?",
      answer: "Safety, Tools, Basic Construction, Using Basic Science, Achieving Desired Conditions, Taking Temperature and Humidity Measurements, and Basic Electricity.",
    },
    {
      question: "What is the largest section of the NATE Core exam?",
      answer: "Basic Electricity, at 26% of the exam. Safety follows at 18%.",
    },
    {
      question: "Do I need a Specialty exam as well as Core?",
      answer: "On the traditional pathway, yes. Technicians take the 50-question Core exam and a 100-question Specialty exam, which earns an Installation, Service or Senior specialisation.",
    },
    {
      question: "How long is the UniPrep2Go NATE Core practice test?",
      answer: `The free start is ${FREE_DIAGNOSTIC_QUESTIONS} questions. The full check is ${config.questionCount} questions in ${config.durationMinutes} minutes; the real Core exam has 50 questions in 1.5 hours, so compare your pace with that. UniPrep2Go is not affiliated with NATE. Unlimited retakes are on UniPrep Mock Pass ($${MOCK_PASS_PRICE_USD}, unlimited mocks).`,
    },
  ],
  sources: [
    { label: "NATE — Traditional pathway", url: "https://natex.org/technician/take-an-exam/traditional-pathway", checked: CHECKED },
    { label: "NATE — Core KATE (PDF)", url: "https://natex.org/wp-content/uploads/2022/06/Core-KATE.pdf", checked: CHECKED },
  ],
};
