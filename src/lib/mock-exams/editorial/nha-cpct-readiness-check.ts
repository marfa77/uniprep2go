import type { MockEditorialBundle } from "./types";
import {
  FREE_DIAGNOSTIC_QUESTIONS,
  MOCK_PASS_PRICE_USD,
  mockAccessLine,
  requireMockConfig,
  topicLabel,
} from "./config-copy";

const CHECKED = "29 Nov 2026";
const SLUG = "nha-cpct-readiness-check";
const config = requireMockConfig(SLUG);

export const nhaCpctEditorial: MockEditorialBundle = {
  slug: SLUG,
  howToPrepare: `Patient Care alone is 45 of the 100 scored items on the NHA CPCT/A, so nearly half your revision belongs there. Take the free ${FREE_DIAGNOSTIC_QUESTIONS}-question start first. Then work through safety, infection control, phlebotomy and EKG, which are smaller but still worth points.`,
  sections: [
    {
      heading: "CPCT/A domains and item counts",
      paragraphs: [
        "NHA's test plan for the Certified Patient Care Technician/Assistant is based on a 2018 job analysis. It describes **100 scored items plus 20 pretest items** with **2 hours** to answer. Pretest items do not count and are not marked. The scored items break down as follows:",
      ],
      bullets: [
        "**Patient Care:** 45 items",
        "**Compliance, Safety, and Professional Responsibility:** 20 items",
        "**Phlebotomy:** 14 items",
        "**Infection Control:** 11 items",
        "**EKG:** 10 items",
      ],
    },
    {
      heading: "Passing, and where you sit it",
      paragraphs: [
        "Every NHA exam in the handbook is graded on a scaled range of 200 to 500, with **390** as the lowest passing score. Candidates test at their school, at a PSI testing centre, or remotely with a live proctor.",
        "Our check is a written diagnostic, so use it for knowledge rather than for hands-on skills. The NHA test plan you are working towards is based on a job analysis completed in 2018, and it lists 100 scored items plus 20 unscored pretest items.",
      ],
    },
    {
      heading: "Entry requirements",
      paragraphs: [
        "Begin with a high school diploma or GED-style equivalent. Then pick **training** (finished within 5 years: an accredited or state-recognised programme, a US DOL-registered apprenticeship, US military medical services training, an employer route or a pre-externship) or **experience** (supervised, 1 year in the last 3 or 2 years in the last 5). The 30 venipuncture requirement is specific to the CPT exam and is not listed for the CPCT/A.",
      ],
    },
    {
      heading: "If you need another attempt",
      paragraphs: [
        "NHA sets a 30-day minimum gap after a failed attempt. Three attempts are allowed at 30-day intervals at least, and a fail beyond the third means waiting 1 year. Each new try involves registering again and paying the whole exam price (see the NHA website).",
        "Certification then lasts 2 years. At renewal you submit 10 continuing education credits, counting 2 hours of attendance as 1 credit. Spare credits are not rolled forward; a one-month grace period exists.",
      ],
    },
    {
      heading: "What this check covers",
      paragraphs: [
        "Here are our four practice groupings. They are ours, built to sit alongside the official domains rather than reproduce them:",
      ],
      bullets: [
        `**${topicLabel(config, "patient-care")}:** daily living support, vital signs and comfort.`,
        `**${topicLabel(config, "safety-infection")}:** hazards, precautions and preventing spread.`,
        `**${topicLabel(config, "phlebotomy-ekg")}:** the theory side of blood draws and EKG basics.`,
        `**${topicLabel(config, "professional-practice")}:** scope of work, teamwork and talking with patients.`,
      ],
    },
    {
      heading: "A 4-week plan",
      paragraphs: [
        `**Week 1:** Free ${FREE_DIAGNOSTIC_QUESTIONS}-question start, then patient care, the biggest domain.`,
        "**Week 2:** Safety, infection control and professional responsibility.",
        "**Week 3:** Phlebotomy and EKG theory. Label a lead placement diagram without looking.",
        `**Week 4:** Complete the full ${config.questionCount}-question / ${config.durationMinutes}-minute check and fix what slipped. Access: ${mockAccessLine(config)}. For blood-draw-only study, the [NHA CPT phlebotomy practice test](/mock-exams/nha-cpt-phlebotomy-readiness-check) goes deeper.`,
      ],
    },
  ],
  faqs: [
    {
      question: "How many scored questions are on the NHA CPCT/A?",
      answer: "100 scored items and 20 unscored pretest items, per the NHA test plan (checked 29 Nov 2026).",
    },
    {
      question: "How long is the NHA CPCT/A exam?",
      answer: "2 hours, including time for the pretest items.",
    },
    {
      question: "What score passes the CPCT/A?",
      answer: "390 or higher on the scaled range of 200 to 500.",
    },
    {
      question: "Which domain is biggest on the CPCT/A?",
      answer: "Patient Care, with 45 of the 100 scored items. Compliance, Safety, and Professional Responsibility follows with 20.",
    },
    {
      question: "How soon can I retake the CPCT/A?",
      answer: "After 30 days. You can attempt it 3 times at 30-day minimum gaps, then wait 1 year after each further failed attempt.",
    },
    {
      question: "How is the UniPrep2Go CPCT/A practice test built?",
      answer: `The first ${FREE_DIAGNOSTIC_QUESTIONS} questions are free. The full check has ${config.questionCount} questions in ${config.durationMinutes} minutes and is written by us as text-only items, so it does not test hands-on skills. UniPrep2Go is not affiliated with NHA. Unlimited retakes are on UniPrep Mock Pass ($${MOCK_PASS_PRICE_USD}, unlimited mocks).`,
    },
  ],
  sources: [
    {
      label: "NHA — Certified Patient Care Technician/Assistant (CPCT/A) test plan (PDF)",
      url: "https://info.nhanow.com/hubfs/Test%20Plans/nha-2018-cpct-test-plan-1.pdf",
      checked: CHECKED,
    },
    {
      label: "NHA — Candidate Handbook (PDF)",
      url: "https://www.nhanow.com/docs/default-source/test-plans/candidate_handbook.pdf",
      checked: CHECKED,
    },
  ],
};
