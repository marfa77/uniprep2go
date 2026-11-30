import type { MockEditorialBundle } from "./types";
import {
  FREE_DIAGNOSTIC_QUESTIONS,
  MOCK_PASS_PRICE_USD,
  mockAccessLine,
  requireMockConfig,
  topicLabel,
} from "./config-copy";

const CHECKED = "30 Nov 2026";
const SLUG = "issa-cpt-readiness-check";
const config = requireMockConfig(SLUG);

export const issaCptEditorial: MockEditorialBundle = {
  slug: SLUG,
  howToPrepare: `ISSA's programme has two exam paths, so decide which one you are aiming for before you study. Take the free ${FREE_DIAGNOSTIC_QUESTIONS}-question start, then spend your time on whichever of the four areas scores lowest. UniPrep2Go is not affiliated with ISSA.`,
  sections: [
    {
      heading: "Two exam paths in one programme",
      paragraphs: [
        "ISSA's CPT programme includes two exam paths: the open-book ISSA CPT exam, and the NCCA-accredited NCCPT-CPT exam.",
        "ISSA states the open-book ISSA exam is not NCCA-accredited. The accredited path is the NCCPT exam included in the programme. ISSA also notes that in fitness, accreditation applies to the certification exam, not to the organisation.",
      ],
    },
    {
      heading: "How the accredited exam is delivered",
      paragraphs: [
        "The accredited exam is administered by Prometric, the independent testing company, and the test delivery fee is paid to Prometric rather than ISSA. Check ISSA's page for current amounts.",
        "The course itself is self-paced, with lessons and quizzes. We do not state question counts, timing or a passing score here because we could not confirm them. Check them with ISSA before you plan your test day.",
      ],
    },
    {
      heading: "Why the open-book path still needs real study",
      paragraphs: [
        "An open-book exam still rewards knowing where things are and understanding them. If you are looking things up for every question, you will run short of time and make more mistakes. Practising from memory first shows what you have actually learned.",
        "This check is closed-book practice, which is useful for both paths. It tests whether the ideas have stuck, rather than whether you can search a manual.",
      ],
    },
    {
      heading: "Using this check alongside the course",
      paragraphs: [
        "Because the ISSA course is self-paced, you set the schedule. A sensible rhythm is to finish a block of lessons, complete the course quizzes, and only then test yourself here, so the questions show gaps rather than material you have not met yet.",
        "Keep a short list of every question you miss, with the reason: you did not know the concept, you misread the question, or you rushed. Fixing the reason matters more than memorising the answer, because our questions are original and will not repeat the wording of any real exam.",
        "Before you pay for any exam sitting, check ISSA's current page for the path you chose, since fees, delivery details and policies can change.",
      ],
    },
    {
      heading: "What this check covers",
      paragraphs: ["Our check samples four topics, which are our own groupings and not an ISSA blueprint:"],
      bullets: [
        `**${topicLabel(config, "anatomy-phys")}:** muscles, joints, body systems and how the body responds to exercise.`,
        `**${topicLabel(config, "training")}:** exercise selection, progression and programme design.`,
        `**${topicLabel(config, "special-pops")}:** screening, assessment and training clients with particular needs.`,
        `**${topicLabel(config, "nutrition-biz")}:** nutrition basics, behaviour change and the business side of training.`,
      ],
    },
    {
      heading: "A 4-week plan",
      paragraphs: [
        `**Week 1:** Decide which exam path you are taking, then take the free ${FREE_DIAGNOSTIC_QUESTIONS}-question start.`,
        "**Week 2:** Anatomy and physiology, then training principles and programming.",
        "**Week 3:** Special populations and assessment, then nutrition, behaviour and business.",
        `**Week 4:** Sit the full ${config.questionCount}-question / ${config.durationMinutes}-minute check on fresh draws, then review misses. Access: ${mockAccessLine(config)}. Comparing certifications? See the [NASM CPT](/mock-exams/nasm-cpt-readiness-check), [ACE CPT](/mock-exams/ace-cpt-readiness-check) and [NSCA CPT](/mock-exams/nsca-cpt-readiness-check) practice tests.`,
      ],
    },
  ],
  faqs: [
    {
      question: "Does ISSA have more than one CPT exam?",
      answer: "Yes. The programme includes the open-book ISSA CPT exam and the NCCA-accredited NCCPT-CPT exam.",
    },
    {
      question: "Is the ISSA CPT exam NCCA-accredited?",
      answer: "ISSA states the open-book ISSA exam is not NCCA-accredited. The accredited path is the NCCPT exam included in the programme.",
    },
    {
      question: "Who runs the accredited exam?",
      answer: "Prometric, the independent testing company, administers it. The test delivery fee is paid to Prometric and is not an ISSA charge.",
    },
    {
      question: "Is the ISSA course self-paced?",
      answer: "Yes. ISSA describes the course as self-paced, with lessons and quizzes.",
    },
    {
      question: "Does ISSA say the organisation is accredited?",
      answer: "ISSA notes that in fitness, accreditation applies to the certification exam, not to the organisation.",
    },
    {
      question: "How long is the UniPrep2Go ISSA CPT practice test?",
      answer: `The free start is ${FREE_DIAGNOSTIC_QUESTIONS} questions. The full check is ${config.questionCount} questions in ${config.durationMinutes} minutes, and it is our own practice rather than an ISSA exam. Unlimited retakes are on UniPrep Mock Pass ($${MOCK_PASS_PRICE_USD}, unlimited mocks).`,
    },
  ],
  sources: [
    { label: "ISSA — Certified Personal Trainer", url: "https://www.issaonline.com/certification/personal-trainer", checked: CHECKED },
    { label: "ISSA", url: "https://www.issaonline.com/", checked: CHECKED },
  ],
};
