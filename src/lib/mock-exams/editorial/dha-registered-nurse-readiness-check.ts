import type { MockEditorialBundle } from "./types";
import { requireMockConfig } from "./config-copy";

const CHECKED = "02 Jan 2027";
const SLUG = "dha-registered-nurse-readiness-check";
const config = requireMockConfig(SLUG);

export const dhaRegisteredNurseEditorial: MockEditorialBundle = {
  slug: SLUG,
  metaDescriptionOverride:
    "Free DHA Registered Nurse practice sample (2027): 25 original questions, 30-minute timed mock with topic scores. Official DHA CBT is 150 MCQ / 3h — independent prep, not DHA or Prometric material.",
  howToPrepare:
    "Read the DHA CBT guideline and professional assessment manual, then take the free 25-question sample on this page. Exam Pass for the full bank is shown for demand testing but checkout is not open yet. Study infection prevention, UAE scope rules, and high-risk meds with mainstream references — avoid recalled exam dumps.",
  sections: [
    {
      heading: "What the DHA Registered Nurse assessment is",
      paragraphs: [
        "Internationally educated nurses must pass the Dubai Health Authority (DHA) professional assessment to obtain a DHA license and practise in Dubai. The computer-based test (CBT) is delivered by Prometric after Sheryan eligibility and fee payment.",
        "DHA publishes format and fee tables in its online CBT guideline. For Registered Nurse, the guideline lists **150 multiple-choice questions**, **3 hours**, and a **pass/fail outcome at 50%**. Numeric scores are not reported to candidates.",
      ],
      bullets: [
        "**Fee:** USD **240** for Registered Nurse in the current CBT guideline — confirm on dha.gov.ae before you pay.",
        "**Attempts:** DHA’s professional assessment manual allows **three** attempts; after a third fail, candidates are blocked for **two years**.",
        "**Confidentiality:** DHA and Prometric prohibit sharing or reproducing assessment content. UniPrep2Go writes **original** practice items from published topics only.",
      ],
    },
    {
      heading: "What this UniPrep2Go page includes today",
      paragraphs: [
        `You get **${config.questionCount} free practice questions** in **${config.durationMinutes} minutes** with a topic report. This is a demand-test sample while we build a larger bank. The **Exam Pass** button matches our standard mock pages; choosing it records interest only — **checkout is not open** and the free set stays unlimited.`,
      ],
    },
    {
      heading: "How to use the sample without dump sites",
      paragraphs: [
        "Focus on understanding why each option is wrong. Pair this sample with the DHA reading list in the CBT guideline and mainstream infection-prevention references. Recalled question PDFs violate DHA and Prometric policies and often contain outdated clinical answers.",
      ],
    },
  ],
  faqs: [
    {
      question: "How many questions are on the real DHA RN CBT?",
      answer:
        "DHA’s CBT guideline lists 150 MCQ over 3 hours for Registered Nurse with a 50% pass/fail line. Verify on the current PDF at dha.gov.ae.",
    },
    {
      question: "How many questions are in this practice test?",
      answer: `This page offers ${config.questionCount} original sample questions in ${config.durationMinutes} minutes. A larger bank is in preparation; Exam Pass checkout is not live yet.`,
    },
    {
      question: "Is this official DHA material?",
      answer:
        "No. UniPrep2Go is not affiliated with DHA, Sheryan, or Prometric. Items are original practice aligned to published topics.",
    },
    {
      question: "Will a larger question bank be sold here?",
      answer:
        "Not yet. Exam Pass is visible for demand testing but does not start checkout. The expanded bank will open here when it is ready.",
    },
  ],
  sources: [
    {
      label: "DHA — CBT guideline (PDF)",
      url: "https://dha.gov.ae/sheryan/wps/contenthandler/war/SheryanHomeThemeStatic/themes/Portal8.5/docs/Final_Online_Exam_Guideline_CBT.pdf",
      checked: CHECKED,
    },
    {
      label: "DHA — Professional assessment manual (PDF)",
      url: "https://www.dha.gov.ae/uploads/052025/Manual%20for%20DHA%20Professional%20Assessment-Final2025513536.pdf",
      checked: CHECKED,
    },
  ],
};