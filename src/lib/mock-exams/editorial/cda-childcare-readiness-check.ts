import type { MockEditorialBundle } from "./types";
import {
  FREE_DIAGNOSTIC_QUESTIONS,
  EXAM_PASS_PRICE_USD,
  mockAccessLine,
  requireMockConfig,
  topicLabel,
} from "./config-copy";

const CHECKED = "24 Dec 2026";
const SLUG = "cda-childcare-readiness-check";
const config = requireMockConfig(SLUG);

export const cdaChildcareEditorial: MockEditorialBundle = {
  slug: SLUG,
  howToPrepare: `The exam now comes first, and a strong result can spare you the observation visit. So start here: take the free ${FREE_DIAGNOSTIC_QUESTIONS} questions, see which area is weakest, and keep building your Professional Portfolio alongside, because the Council reviews it either way.`,
  sections: [
    {
      heading: "What the CDA is, and what happens after the exam",
      paragraphs: [
        "The Child Development Associate (CDA) credential comes from the Council for Professional Recognition. It shows that you can work well with young children. This is the childcare CDA; dental assistants have a different credential with the same initials.",
        "You take the exam once the Council sends your Ready to Schedule notice. What happens next depends on your result:",
      ],
      bullets: [
        "**You reach the qualifying level.** The Council reviews your portfolio and can decide without a Verification Visit.",
        "**You pass, but below that level.** You complete a Verification Visit. A Professional Development (PD) Specialist reviews your portfolio, watches you work with children and talks it through with you.",
        "**You do not pass.** You get two more attempts, at $125 each. After a third miss you can reapply, but only after six months.",
      ],
    },
    {
      heading: "What exam day looks like",
      paragraphs: [
        "The exam is multiple choice, on a computer at a Pearson VUE test center. You first get 15 minutes for the instructions and three practice questions, then **1 hour 55 minutes** for the exam itself. You can flag a question and come back to it.",
        "The Council's exam guide describes **65 questions**, five of them built around a photo and a short classroom scene. That guide is older than the current time limit, so check your notice for the latest details.",
        "If you are approved to test in a language other than English or Spanish, ask the Council how you will sit it. From 1 January 2027, exams for candidates approved for a monolingual assessment move to a computer-based format with a remote proctor.",
      ],
    },
    {
      heading: "What you need before you apply",
      paragraphs: [
        "You need 120 clock hours of early childhood education, with at least 10 hours in each of the eight CDA subject areas. You also need 480 hours of work with children in your setting's age group within the past three years. Paid and volunteer hours both count. Babysitting and drop-in programs do not.",
        "Once you have your Ready to Schedule notice, everything has to be finished within six months. Book the exam early, so there is still time for a visit or a retake.",
      ],
    },
    {
      heading: "What it costs, and how renewal works",
      paragraphs: [
        "The first application is **$525**, and that includes your first exam attempt. The credential is valid for three years, and renewing it costs **$250**.",
        "You can send the renewal up to six months before the credential expires, and it has to go in before that date. A reviewer from the field confirms at least 80 hours of work with children. First Aid and CPR certification is no longer required to renew.",
      ],
    },
    {
      heading: "If you do need the visit, check your group size",
      paragraphs: [
        "The visit takes place where you work, and the group has to be big enough. In a preschool that means at least six children, all aged 3 to 5. For infants and toddlers it is at least three children under 36 months. In family child care it is at least two children aged 5 or younger.",
        "Center-based programs also need at least 10 children enrolled overall. The full rules for each setting are on the Council's educator pathways page.",
      ],
    },
    {
      heading: "How to think through the questions",
      paragraphs: [
        "Many questions describe a moment in a classroom and ask what a skilled teacher would do next. Look for the answer that keeps the child safe, fits the child's age and respects the family. An answer that only gets the activity finished is usually the weaker one.",
        "Your portfolio helps more than you might expect. Writing the reflective statements makes you explain why you do what you do, and the exam asks for the same thing.",
        `Our questions fall into four areas: ${topicLabel(config, "safe-healthy").toLowerCase()}, ${topicLabel(config, "physical-cog").toLowerCase()}, ${topicLabel(config, "social-communication").toLowerCase()}, and ${topicLabel(config, "families-professional").toLowerCase()}. They are text only, so look at the Council's own sample questions for the photo kind.`,
      ],
    },
    {
      heading: "A 4-week plan",
      paragraphs: [
        `Take the free ${FREE_DIAGNOSTIC_QUESTIONS} questions on day one, before you study. Spend the rest of that week on safety and healthy environments, because those rules are the easiest to learn and to mix up.`,
        "In week 2, move to physical and cognitive development. In week 3, take social and emotional development, language, and work with families. Write a piece of your portfolio each week while the topic is fresh.",
        `In week 4, sit the full practice test of ${config.questionCount} questions in ${config.durationMinutes} minutes, then read the explanation for every question you missed. ${mockAccessLine(config)}.`,
      ],
    },
  ],
  faqs: [
    {
      question: "How many questions are on the CDA exam, and how long do I get?",
      answer: "The Council's exam guide lists 65 multiple-choice questions, and its current FAQ gives you 1 hour 55 minutes to answer them.",
    },
    {
      question: "Does everyone need a CDA Verification Visit?",
      answer: "No. If you reach the Council's qualifying level on the exam, it can decide from your portfolio without a visit. If you pass below that level, you complete the visit.",
    },
    {
      question: "What score do you need to pass the CDA Exam?",
      answer: "We could not find a published number on the Council's site, either for passing or for skipping the visit. The 70% target on our practice test is our own study goal.",
    },
    {
      question: "What if I fail the CDA exam?",
      answer: "You get two more attempts at $125 each. If none of the three works out, you can reapply after six months.",
    },
    {
      question: "How much does the CDA cost?",
      answer: "$525 for the first application and $250 to renew. Both are paid in full when you apply.",
    },
    {
      question: "Do I still need First Aid and CPR to renew?",
      answer: "No. The Council's FAQ says it is not required for renewal. Your employer or state may still ask for it.",
    },
    {
      question: "How long is the UniPrep2Go CDA practice test?",
      answer: `The free start is ${FREE_DIAGNOSTIC_QUESTIONS} questions. The full test is ${config.questionCount} questions in ${config.durationMinutes} minutes, with unlimited retakes on the $${EXAM_PASS_PRICE_USD} Exam Pass. We wrote the questions ourselves; they are not Council material.`,
    },
  ],
  sources: [
    { label: "Council for Professional Recognition — Learn about the CDA (paths, exam time)", url: "https://www.cdacouncil.org/en/about/learn-about-the-cda/", checked: CHECKED },
    { label: "Council for Professional Recognition — FAQs (fees, hours, exam day, renewal)", url: "https://www.cdacouncil.org/en/faqs/", checked: CHECKED },
    { label: "Council for Professional Recognition — Renew your CDA", url: "https://www.cdacouncil.org/en/renew-cda/", checked: CHECKED },
    { label: "Council for Professional Recognition — Educator pathways (group sizes)", url: "https://www.cdacouncil.org/en/educator-pathways/", checked: CHECKED },
    { label: "Council for Professional Recognition — ECE Reviewer booklet (PDF, June 2026)", url: "https://www.cdacouncil.org/wp-content/uploads/2026/06/ECE-Reviewer_final_June-2026.pdf", checked: CHECKED },
    { label: "Council for Professional Recognition — Remote-proctored exams from January 2027", url: "https://www.cdacouncil.org/en/completing-the-transition-to-remote-proctored-cda-exams/", checked: CHECKED },
    { label: "Council for Professional Recognition — exam guide (PDF, question count)", url: "https://www.cdacouncil.org/storage/documents/New_CDA_Process.pdf", checked: CHECKED },
  ],
};
