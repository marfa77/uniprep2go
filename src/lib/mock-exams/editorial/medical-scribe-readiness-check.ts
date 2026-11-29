import type { MockEditorialBundle } from "./types";
import {
  FREE_DIAGNOSTIC_QUESTIONS,
  MOCK_PASS_PRICE_USD,
  mockAccessLine,
  requireMockConfig,
  topicLabel,
} from "./config-copy";

const CHECKED = "29 Nov 2026";
const SLUG = "medical-scribe-readiness-check";
const config = requireMockConfig(SLUG);

export const medicalScribeEditorial: MockEditorialBundle = {
  slug: SLUG,
  howToPrepare: `Take the free ${FREE_DIAGNOSTIC_QUESTIONS}-question start first. Then split your time between the skills a scribe uses all day: writing clear notes, knowing medical terms, working in an electronic record and protecting patient privacy. The real exam uses audio playback, so practise listening as well as reading.`,
  sections: [
    {
      heading: "Do you need a licence to be a medical scribe?",
      paragraphs: [
        "There is no single required scribe licence. Employers set their own rules. Some ask for a credential, some train you on the job, and some do both.",
        "The Medical Scribe Certification Exam (MSCE) from AHDPG is one widely used credential. AHDPG established it in 2017. It is **one** option, not a legal requirement. UniPrep2Go is not affiliated with AHDPG, so check the AHDPG pages and your employer before you book.",
      ],
    },
    {
      heading: "How is the MSCE structured?",
      paragraphs: ["AHDPG describes the exam like this:"],
      bullets: [
        "**Questions:** 100, multiple choice and fill in the blank.",
        "**Time:** 1 hour 15 minutes.",
        "**Delivery:** online, with audio playback required.",
        "**Materials:** no reference materials allowed.",
        "**Passing:** a score of 80 or higher. AHDPG reports pass or fail and does not publish cut scores.",
      ],
    },
    {
      heading: "AMSP or CMSP: which credential do you get?",
      paragraphs: [
        "The credential depends on your documented scribe hours when you pass. With fewer than **200 hours** of on-the-job experience, you become an **AMSP** (Apprentice Medical Scribe Professional). With **200 hours**, you become a **CMSP** (Certified Medical Scribe Professional).",
        "An AMSP becomes a CMSP once 200 hours are verified. AHDPG says the exam suits practising scribes, recent scribe-programme graduates and pre-med students.",
      ],
    },
    {
      heading: "Fees, retakes and renewal",
      paragraphs: [
        "The exam costs **$185** for an individual. There is no membership or annual fee. AHDPG also sells a **$39.95** practice exam with 25 questions.",
        "If you fail, you wait **30 days** before another try, and each attempt costs the full fee. The credential is valid for **2 years**. To recertify, you retake the MSCE that is current at the time.",
      ],
    },
    {
      heading: "What this check covers",
      paragraphs: [
        "Our four topics are our own groupings of scribe skills. They are not AHDPG's official content headings. Each has 15 questions in the full check, which makes 60 in total.",
      ],
      bullets: [
        `**${topicLabel(config, "documentation")}:** structuring notes, recording what the clinician says and keeping entries accurate.`,
        `**${topicLabel(config, "terminology")}:** medical words, prefixes, suffixes and abbreviations.`,
        `**${topicLabel(config, "workflow")}:** moving through a patient visit and an electronic health record.`,
        `**${topicLabel(config, "compliance")}:** patient privacy, confidentiality and the limits of a scribe's role.`,
      ],
    },
    {
      heading: "A 4-week plan",
      paragraphs: [
        `**Week 1:** Free ${FREE_DIAGNOSTIC_QUESTIONS}-question start, then terminology. Learn word parts, not single words.`,
        "**Week 2:** Documentation. Listen to a short recording and write a note from it, with no help.",
        "**Week 3:** Workflow and privacy rules. Say aloud what a scribe may and may not do.",
        `**Week 4:** Sit the full ${config.questionCount}-question / ${config.durationMinutes}-minute check on fresh draws. Access: ${mockAccessLine(config)}.`,
      ],
    },
  ],
  faqs: [
    {
      question: "How many questions are on the AHDPG medical scribe exam?",
      answer: "100 multiple-choice and fill-in-the-blank questions, to be answered in 1 hour 15 minutes.",
    },
    {
      question: "What score do you need to pass the MSCE?",
      answer: "AHDPG requires a score of 80 or higher. It reports pass or fail and does not publish cut scores.",
    },
    {
      question: "How much does the medical scribe exam cost?",
      answer: "$185 for an individual, with no membership or annual fee. The practice exam is a separate $39.95.",
    },
    {
      question: "What is the difference between AMSP and CMSP?",
      answer: "Both come from passing the exam. AMSP is for fewer than 200 documented hours of scribe experience. CMSP needs 200 hours. An AMSP becomes a CMSP once 200 hours are verified.",
    },
    {
      question: "How long is the MSCE credential valid?",
      answer: "2 years. You recertify by retaking the then-current MSCE. If you fail an attempt, you wait 30 days and pay the full fee again.",
    },
    {
      question: "How long is the UniPrep2Go medical scribe practice test?",
      answer: `The free start is ${FREE_DIAGNOSTIC_QUESTIONS} questions. The full check is ${config.questionCount} questions in ${config.durationMinutes} minutes. The real exam has 100 questions in the same 75 minutes, so our check is shorter and has no audio playback. Unlimited retakes are on UniPrep Mock Pass ($${MOCK_PASS_PRICE_USD}, unlimited mocks).`,
    },
  ],
  sources: [
    { label: "AHDPG — Medical scribe certification", url: "https://ahdpg.com/certification/medical-scribe/", checked: CHECKED },
    { label: "AHDPG — Medical scribe certification exam", url: "https://ahdpg.com/certification/medical-scribe/certification-exam/", checked: CHECKED },
  ],
};
