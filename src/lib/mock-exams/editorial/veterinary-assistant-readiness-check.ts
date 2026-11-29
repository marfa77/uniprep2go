import type { MockEditorialBundle } from "./types";
import {
  FREE_DIAGNOSTIC_QUESTIONS,
  MOCK_PASS_PRICE_USD,
  mockAccessLine,
  requireMockConfig,
  topicLabel,
} from "./config-copy";

const CHECKED = "29 Nov 2026";
const SLUG = "veterinary-assistant-readiness-check";
const config = requireMockConfig(SLUG);

export const veterinaryAssistantEditorial: MockEditorialBundle = {
  slug: SLUG,
  howToPrepare: `Take the free ${FREE_DIAGNOSTIC_QUESTIONS}-question start to find your weakest topic. Then practise the hands-on side in words: safe restraint, nursing help, hospital routines and safety. Your approved programme sets what you are taught, so use your course notes as the main source.`,
  sections: [
    {
      heading: "What is the AVA designation?",
      paragraphs: [
        "AVA stands for Approved Veterinary Assistant. It is a nationally recognised designation created by NAVTA, the National Association of Veterinary Technicians in America. Passing the exam gives you a certificate and the right to use the AVA designation.",
        "UniPrep2Go is not affiliated with NAVTA. This is not a NAVTA-approved programme or prep course, and NAVTA has not approved or endorsed third-party AVA prep courses (policy effective June 2026).",
      ],
    },
    {
      heading: "How do you sit the exam?",
      paragraphs: [
        "You must first complete a NAVTA-approved training programme. NAVTA keeps a list of these programmes on its website. Ask your programme how to get your code and who can act as your exam mentor well before you plan to sit the exam, because the mentor must be present to observe you.",
      ],
      bullets: [
        "**Provider:** VetMedTeam runs the exam for NAVTA.",
        "**Booking:** use the code from your programme in the VetMedTeam cart.",
        "**Fee:** $100 per student.",
        "**Proctoring:** an exam mentor must observe you. This can be a veterinarian, a credentialed technician, an instructor from your programme or a licensed testing centre.",
      ],
    },
    {
      heading: "Renewal",
      paragraphs: [
        "Renew every **2 years**. You need at least **10 hours** of veterinary continuing education. A designation not renewed within **90 days** of expiry lapses. A late renewal costs more and may require you to retake the exam.",
        "NAVTA's pages that we checked do not state the number of questions, the time limit or the passing score. We do not state them here either. Ask your programme for current details.",
      ],
    },
    {
      heading: "What this check covers",
      paragraphs: [
        "Our four topics are our own groupings of assistant skills. They are not NAVTA's official headings. Each has 15 questions in the full check, which makes 60 in total.",
      ],
      bullets: [
        `**${topicLabel(config, "restraint")}:** handling and holding dogs, cats and other patients safely.`,
        `**${topicLabel(config, "nursing")}:** helping the veterinary team with patient care.`,
        `**${topicLabel(config, "hospital")}:** routines for the clinic, from admission to cleaning.`,
        `**${topicLabel(config, "safety")}:** protecting staff and animals, including diseases that pass between species.`,
      ],
    },
    {
      heading: "A 4-week plan",
      paragraphs: [
        `**Week 1:** Free ${FREE_DIAGNOSTIC_QUESTIONS}-question start, then restraint. Describe each hold step by step.`,
        "**Week 2:** Nursing assist. Review your programme notes on patient care.",
        "**Week 3:** Hospital procedures, then safety and zoonosis. Write a short checklist for each routine, such as admitting a patient or cleaning an exam room, and say it aloud from memory.",
        `**Week 4:** Sit the full ${config.questionCount}-question / ${config.durationMinutes}-minute check on fresh draws. Access: ${mockAccessLine(config)}. Aiming higher later? See the [VTNE practice test](/mock-exams/veterinary-technician-vtne-readiness-check).`,
      ],
    },
  ],
  faqs: [
    {
      question: "What does AVA stand for?",
      answer: "Approved Veterinary Assistant. It is a nationally recognised designation created by NAVTA.",
    },
    {
      question: "Who is eligible to take the AVA exam?",
      answer: "You must complete a NAVTA-approved training programme first. Passing gives a certificate and the right to use the AVA designation.",
    },
    {
      question: "How much does the AVA exam cost?",
      answer: "$100 per student. VetMedTeam runs the exam for NAVTA, and you use a code from your programme in its cart.",
    },
    {
      question: "Who can proctor the AVA exam?",
      answer: "An exam mentor who observes you. This can be a veterinarian, a credentialed technician, an instructor from your programme or a licensed testing centre.",
    },
    {
      question: "How do you renew the AVA designation?",
      answer: "Every 2 years, with at least 10 hours of veterinary continuing education. If you do not renew within 90 days of expiry, the designation lapses. A late renewal costs more and may require a retake.",
    },
    {
      question: "How long is the UniPrep2Go veterinary assistant practice test?",
      answer: `The free start is ${FREE_DIAGNOSTIC_QUESTIONS} questions. The full check is ${config.questionCount} questions in ${config.durationMinutes} minutes. It uses our own questions, so it will not mirror the real exam, and it is not a NAVTA course. Unlimited retakes are on UniPrep Mock Pass ($${MOCK_PASS_PRICE_USD}, unlimited mocks).`,
    },
  ],
  sources: [
    { label: "NAVTA — Veterinary assistants programme", url: "https://navta.net/veterinary-assistants-program/", checked: CHECKED },
    { label: "NAVTA — Approved AVA programmes", url: "https://navta.net/veterinary-assistants-program/ava-programs/", checked: CHECKED },
  ],
};
