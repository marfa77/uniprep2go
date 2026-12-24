import type { MockEditorialBundle } from "./types";
import {
  FREE_DIAGNOSTIC_QUESTIONS,
  EXAM_PASS_PRICE_USD,
  mockAccessLine,
  requireMockConfig,
} from "./config-copy";

const CHECKED = "23 Nov 2026";
const SLUG = "nclex-rn-readiness-check";
const config = requireMockConfig(SLUG);
const perTopic = config.topics.map((t) => `${t.label} (${t.questionCount ?? 0})`).join(", ");

export const nclexRnEditorial: MockEditorialBundle = {
  slug: SLUG,
  metaDescriptionOverride:
    "Free NCLEX-RN practice test (2026 plan): 25-question start, 60Q timed mock with topic scores. NCSBN CAT runs 85–150 items in 5 hours — independent prep, not NCSBN material.",
  howToPrepare: `Start with the free ${FREE_DIAGNOSTIC_QUESTIONS} questions to see which Client Needs area is weakest for you. Then study by test plan category, practise deciding what to do first with case studies, and keep medications and lab values fresh with the [NCLEX-RN Anki deck](/decks/nclex-rn-anki-deck).`,
  sections: [
    {
      heading: "How long the NCLEX-RN is and when it stops",
      paragraphs: [
        "You cannot know in advance how many questions you will get. The exam adapts to you, so two people can sit for very different lengths and both pass.",
        "NCSBN (National Council of State Boards of Nursing) develops the NCLEX-RN, and your nursing regulatory body decides when you are eligible. The **2026 RN Test Plan** applies from 1 April 2026 through 31 March 2029. These are the rules to know:",
      ],
      bullets: [
        "**Length:** at least **85** and at most **150** items. You have **five hours**, and that includes all breaks.",
        "**The shortest exam:** 52 items from the eight Client Needs areas, 18 items in three clinical judgment case studies, and **15 unscored pretest items**. You cannot tell the unscored ones apart, so treat every question as if it counts.",
        "**How it adapts:** each item is chosen from the estimate of your ability so far. This is called computerized adaptive testing (CAT). The exam stops when the computer is 95% certain you are clearly above or below the passing standard.",
        "**If you reach 150 items or run out of time:** the result uses your final ability estimate. If time runs out before you answer the minimum number of items, you fail.",
        "**No going back:** once you confirm an answer and move on, you cannot return to it. You have to answer every item to continue.",
        "**Fee:** $200 in the United States today, and **$350 from 1 Feb 2027**. Registration fees are not refunded for any reason.",
      ],
    },
    {
      heading: "What the NCLEX-RN asks you about",
      paragraphs: [
        "The questions are sorted into Client Needs categories, and each category has a set share of the exam in the 2026 RN Test Plan. This tells you where your study hours are likely to matter most.",
      ],
      bullets: [
        "**Safe and Effective Care Environment:** Management of Care is 15–21%, and Safety and Infection Prevention and Control is 10–16%.",
        "**Health Promotion and Maintenance** is 6–12%, and so is **Psychosocial Integrity**.",
        "**Physiological Integrity** has four parts: Basic Care and Comfort 6–12%, Pharmacological and Parenteral Therapies 13–19%, Reduction of Risk Potential 9–15% and Physiological Adaptation 11–17%.",
        "**Clinical judgment:** a case study has six items that follow one client. You recognize cues, analyze cues, prioritize hypotheses, generate solutions, take action and evaluate outcomes. About 10% of items are stand-alone clinical judgment items, and some formats give partial credit.",
        `Our practice test groups questions into four areas: ${perTopic}.`,
      ],
    },
    {
      heading: "How to spend four weeks",
      paragraphs: [
        `**Week 1:** Take the free ${FREE_DIAGNOSTIC_QUESTIONS} questions before you open a book, so you know where you stand. Then work on Management of Care and on Safety and Infection Prevention and Control. That means delegation, prioritization, consent, isolation precautions and preventing errors.`,
        "**Week 2:** Move to Pharmacological and Parenteral Therapies and Reduction of Risk Potential. Go through high-alert medications, dosage calculation, IV therapy, lab values and diagnostic tests. A short daily session with the [Anki deck](/decks/nclex-rn-anki-deck) helps them stick.",
        "**Week 3:** Cover Physiological Adaptation, Basic Care and Comfort, Health Promotion and Psychosocial Integrity. After each case study, write down which cue mattered most and why.",
        `**Week 4:** Sit our full practice test twice, ${config.questionCount} questions in ${config.durationMinutes} minutes with a fresh set each time, and read every explanation. ${mockAccessLine(config)}. If you are preparing for practical nursing, use the NCLEX-PN practice test instead.`,
      ],
    },
    {
      heading: "Where candidates often trip",
      paragraphs: [
        "Some of the trouble on exam day has little to do with nursing knowledge. It helps to decide now how you will react.",
      ],
      bullets: [
        "Treating the number of questions as your result. The exam can stop at 85 or run to 150, and either way you may pass or fail.",
        "Rushing the early questions, or spending so long that you run out of time before the minimum count.",
        "Picking an action that is correct but is not the priority for this client right now.",
        "Thinking a second question on the same topic means you got the first one wrong. NCSBN says not to assume that.",
      ],
    },
  ],
  faqs: [
    {
      question: "How many questions are on the NCLEX-RN?",
      answer:
        "You will get between 85 and 150 items in up to five hours. That count includes 15 unscored pretest items and three case studies of six items each.",
    },
    {
      question: "How does the NCLEX-RN decide when to stop?",
      answer:
        "It stops once the computer is 95% certain your ability is clearly above or below the passing standard. If that does not happen by 150 items or before time runs out, your final ability estimate decides.",
    },
    {
      question: "How much does the NCLEX cost?",
      answer:
        "In the United States it is $200 now and $350 from 1 Feb 2027, according to NCSBN. The fee is not refundable.",
    },
    {
      question: "Can I go back and change answers on the NCLEX?",
      answer:
        "No. Once you confirm an answer and move on, it is final, so take a moment before you confirm.",
    },
    {
      question: "How long is the UniPrep2Go NCLEX-RN practice test?",
      answer: `The free part is ${FREE_DIAGNOSTIC_QUESTIONS} questions, and the full test is ${config.questionCount} questions in ${config.durationMinutes} minutes. Unlike the real exam, it has a fixed length and does not adapt. It is our own practice test, and the $${EXAM_PASS_PRICE_USD} Exam Pass (lifetime, this exam) gives you unlimited retakes.`,
    },
  ],
  sources: [
    {
      label: "NCSBN — 2026 NCLEX-RN Test Plan (PDF)",
      url: "https://www.nclex.com/files/2026_rn_test-plan.pdf",
      checked: CHECKED,
    },
    {
      label: "NCSBN — NCLEX fees and payment (including the 1 Feb 2027 change)",
      url: "https://www.nclex.com/fees-payment.page",
      checked: CHECKED,
    },
    {
      label: "NCSBN — computerized adaptive testing",
      url: "https://www.nclex.com/computerized-adaptive-testing.page",
      checked: CHECKED,
    },
  ],
};
