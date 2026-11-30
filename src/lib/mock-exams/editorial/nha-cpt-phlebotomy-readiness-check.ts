import type { MockEditorialBundle } from "./types";
import {
  FREE_DIAGNOSTIC_QUESTIONS,
  MOCK_PASS_PRICE_USD,
  mockAccessLine,
  requireMockConfig,
  topicLabel,
} from "./config-copy";

const CHECKED = "29 Nov 2026";
const SLUG = "nha-cpt-phlebotomy-readiness-check";
const config = requireMockConfig(SLUG);

export const nhaCptPhlebotomyEditorial: MockEditorialBundle = {
  slug: SLUG,
  howToPrepare: `Routine blood collection is the biggest single domain on the NHA CPT, so give it the largest share of your study hours, then add safety and compliance, which comes second. Take the free ${FREE_DIAGNOSTIC_QUESTIONS}-question start to see where your gaps are, and remember that the CPT also asks for hands-on collection experience before you can register.`,
  sections: [
    {
      heading: "Who can sit the NHA CPT exam?",
      paragraphs: [
        "NHA's Candidate Handbook sets out eligibility in steps. First you need a high school diploma or an equivalent such as a GED. Second, you must satisfy one of two pathways. The CPT adds a third step on top of those.",
        "**Pathway 1** is recent training, completed in the past 5 years. That can be a programme in the field from an accredited or state-recognised institution, a US Department of Labor registered apprenticeship, formal US military medical services training, an employer training programme, or a pre-externship route. **Pathway 2** is work experience: at least 1 year of supervised experience in the field within the last 3 years, or 2 years within the last 5.",
        "The extra CPT step is evidence of at least **30 venipunctures and 10 capillary or finger sticks** on live individuals. A practice test cannot replace that, so plan your clinical hours alongside your revision.",
      ],
    },
    {
      heading: "Exam structure and the five official domains",
      paragraphs: [
        "The NHA CPT test plan lists **100 scored items plus 20 unscored pretest items**, with **2 hours** to finish. You cannot tell which items are pretest, and they do not affect your score. The scored items are split across five domains:",
      ],
      bullets: [
        "**Routine Blood Collections:** 28 items",
        "**Safety and Compliance:** 26 items",
        "**Patient Preparation:** 20 items",
        "**Processing:** 14 items",
        "**Special Collections:** 12 items",
      ],
    },
    {
      heading: "Scoring, retakes and renewal",
      paragraphs: [
        "Scaled scores run from 200 to 500, and **390 or higher** is a pass on every NHA exam covered by the handbook. You can sit at your school, at a PSI testing centre, or through live remote proctoring.",
        "After a failed attempt you wait 30 days before trying again. NHA allows 3 attempts, each at least 30 days apart; after each further failure beyond the third, the wait becomes 1 year. A retake means registering again and paying the full exam price, which is listed on the NHA website.",
        "A certificate is valid for 2 years. To renew you need at least 10 continuing education credits per cycle, where 2 hours of attendance equals 1 credit. Surplus credits do not carry forward, and there is a one-month grace period.",
      ],
    },
    {
      heading: "What this check covers",
      paragraphs: [
        "Our four topic groups are UniPrep2Go's own groupings, not NHA's domain names. They are an approximate map onto the official outline:",
      ],
      bullets: [
        `**${topicLabel(config, "circulatory-anatomy")}:** veins, arteries and the anatomy behind site selection.`,
        `**${topicLabel(config, "collection-equipment")}:** needles, tubes, additives and tube sequence.`,
        `**${topicLabel(config, "specimen-handling")}:** labelling, transport and getting samples ready for the lab.`,
        `**${topicLabel(config, "safety-patient")}:** precautions, compliance and looking after the patient.`,
      ],
    },
    {
      heading: "A 4-week plan",
      paragraphs: [
        `**Week 1:** Free ${FREE_DIAGNOSTIC_QUESTIONS}-question start, then anatomy and routine collection technique.`,
        "**Week 2:** Equipment, additives and order of draw. Draw the tube sequence from memory each day.",
        "**Week 3:** Safety, compliance, patient preparation and specimen processing, followed by special collections.",
        `**Week 4:** Sit the full ${config.questionCount}-question / ${config.durationMinutes}-minute check, then rework weak topics. Access: ${mockAccessLine(config)}. Working towards office roles instead? Compare the [NHA CCMA practice test](/mock-exams/nha-ccma-readiness-check).`,
      ],
    },
  ],
  faqs: [
    {
      question: "How many questions are on the NHA CPT exam?",
      answer: "100 scored items plus 20 unscored pretest items, according to the NHA test plan (checked 29 Nov 2026). The scored items are spread over five domains.",
    },
    {
      question: "How long do I have for the NHA CPT exam?",
      answer: "The test plan gives 2 hours for the full exam, which includes the unscored pretest items.",
    },
    {
      question: "What score passes the NHA CPT?",
      answer: "A scaled score of 390 or higher on the 200 to 500 scale. The Candidate Handbook applies this same threshold to every NHA exam it covers.",
    },
    {
      question: "What do I need before I can register for the CPT?",
      answer: "A high school diploma or equivalent, plus either training within the past 5 years or supervised work experience, plus proof of at least 30 venipunctures and 10 capillary or finger sticks on live individuals.",
    },
    {
      question: "How long must I wait to retake the NHA CPT?",
      answer: "30 days after a failed attempt. You have 3 attempts, at least 30 days apart, and each failure beyond the third brings a 1-year wait. Each retake needs fresh registration and payment.",
    },
    {
      question: "How long is the UniPrep2Go NHA CPT practice test?",
      answer: `The free start is ${FREE_DIAGNOSTIC_QUESTIONS} questions. The full check is ${config.questionCount} questions in ${config.durationMinutes} minutes, shorter than the real exam, and the questions are our own original items. UniPrep2Go is not affiliated with NHA. Unlimited retakes are on UniPrep Mock Pass ($${MOCK_PASS_PRICE_USD}, unlimited mocks).`,
    },
  ],
  sources: [
    {
      label: "NHA — Certified Phlebotomy Technician (CPT) test plan (PDF)",
      url: "https://info.nhanow.com/hubfs/Test%20Plans/nha-2025-cpt-test-plan.pdf",
      checked: CHECKED,
    },
    {
      label: "NHA — Candidate Handbook (PDF)",
      url: "https://www.nhanow.com/docs/default-source/test-plans/candidate_handbook.pdf",
      checked: CHECKED,
    },
  ],
};
