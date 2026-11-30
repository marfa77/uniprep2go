import type { MockEditorialBundle } from "./types";
import {
  FREE_DIAGNOSTIC_QUESTIONS,
  MOCK_PASS_PRICE_USD,
  mockAccessLine,
  requireMockConfig,
  topicLabel,
} from "./config-copy";

const CHECKED = "30 Nov 2026";
const SLUG = "notary-public-readiness-check";
const config = requireMockConfig(SLUG);

export const notaryPublicEditorial: MockEditorialBundle = {
  slug: SLUG,
  howToPrepare: `Notary rules are set by each state, so start by finding your own state's notary office and study guide. Then take the free ${FREE_DIAGNOSTIC_QUESTIONS}-question start to see which of the four areas needs work first. This page uses New York as a worked example only; your state's fees, exam and terms may differ.`,
  sections: [
    {
      heading: "Rules vary by state",
      paragraphs: [
        "There is no single national notary exam. Each state decides who can be commissioned, whether an exam is needed, what the fees are and how long a commission lasts. Always confirm the details with your own state's commissioning office before you apply or book anything.",
        "The New York facts below are an example of how one state does it. They are not a description of every state, and UniPrep2Go is not affiliated with the New York Department of State.",
      ],
    },
    {
      heading: "Worked example: becoming a notary in New York",
      paragraphs: [
        "In New York, the Secretary of State commissions notaries, and the term of a commission is **four years**. You submit an application with the fee to the Department of State and pass the New York State notary public exam. NYS attorneys and court clerks of the Unified Court System are exempt from the exam.",
        "In New York, you must be a New York resident or have an office or place of business in the state. Generally, a person convicted of a felony cannot be appointed.",
        "In New York, the initial application fee is **$60**, renewal is **$60** and the written exam is **$15**. Application fees are non-refundable.",
      ],
    },
    {
      heading: "Worked example: the New York exam and electronic notaries",
      paragraphs: [
        "In New York, the exam is multiple choice and covers licence law, general terms, and the duties and functions of a notary public, as outlined in the Division of Licensing Services' \"Notary Public License Law\" booklet. You get **1 hour**, starting after the instructions. It is also offered in Spanish, Haitian-Creole, Italian, Korean, Russian and Chinese.",
        "In New York, you bring government-issued photo ID, two #2 pencils and the $15 fee, and arrive at least 15 minutes early. Notes, books and other aids are not allowed. Results are mailed and valid for two years. If you fail, you can retake on another date. The state does not state a passing score on the pages we checked, so we do not give one.",
        "In New York, electronic notaries can perform electronic notarial acts remotely online, but the notary must be physically in New York at the time. The fee cap is up to **$25** per electronic notarial act, against **$2** for the traditional fee, and journals must be kept for **10 years**.",
      ],
    },
    {
      heading: "What this check covers",
      paragraphs: ["Our check groups notary knowledge into four topics, which are our own groupings rather than an official exam blueprint:"],
      bullets: [
        `**${topicLabel(config, "duties")}:** what a notary may and may not do when witnessing a signature or taking an oath.`,
        `**${topicLabel(config, "id-journals")}:** identifying signers and keeping a journal of your acts.`,
        `**${topicLabel(config, "certificates")}:** notarial certificates, wording and completion.`,
        `**${topicLabel(config, "misconduct")}:** misconduct, conflicts and liability.`,
      ],
    },
    {
      heading: "A 4-week plan",
      paragraphs: [
        `**Week 1:** Find your state's notary office and official handbook. Take the free ${FREE_DIAGNOSTIC_QUESTIONS}-question start.`,
        "**Week 2:** Notarial duties, then signer identification and journals. Note where your state's rules differ from the general ideas in our questions.",
        "**Week 3:** Certificates and notarial wording, then misconduct and liability.",
        `**Week 4:** Sit the full ${config.questionCount}-question / ${config.durationMinutes}-minute check on fresh draws, then re-read your state's handbook on the topics you missed. Access: ${mockAccessLine(config)}.`,
      ],
    },
  ],
  faqs: [
    {
      question: "Do all states require a notary exam?",
      answer: "Rules vary by state, so check your own state's commissioning office. In New York, applicants must pass the state notary public exam, with exemptions for NYS attorneys and Unified Court System court clerks.",
    },
    {
      question: "How long does a New York notary commission last?",
      answer: "In New York, the term of a commission is four years. The initial application and renewal fees are each $60, and application fees are non-refundable.",
    },
    {
      question: "How long is the New York notary exam?",
      answer: "In New York, the exam is multiple choice and lasts 1 hour, starting after the instructions. The exam fee is $15. The state does not publish a passing score on the pages we checked.",
    },
    {
      question: "Can a New York notary work online?",
      answer: "In New York, electronic notaries can perform electronic notarial acts remotely online, but must be physically in New York at the time. The fee cap is up to $25 per electronic act, and journals must be kept for 10 years.",
    },
    {
      question: "Who cannot be appointed a notary in New York?",
      answer: "In New York, generally a person convicted of a felony cannot be appointed. Applicants must also be New York residents or have an office or place of business in the state.",
    },
    {
      question: "How long is the UniPrep2Go notary practice test?",
      answer: `The free start is ${FREE_DIAGNOSTIC_QUESTIONS} questions. The full check is ${config.questionCount} questions in ${config.durationMinutes} minutes, and it is our own readiness check, not a state exam. Unlimited retakes are on UniPrep Mock Pass ($${MOCK_PASS_PRICE_USD}, unlimited mocks).`,
    },
  ],
  sources: [
    { label: "New York Department of State — Notary public", url: "https://dos.ny.gov/notary-public", checked: CHECKED },
    { label: "New York Department of State — Become a notary public", url: "https://dos.ny.gov/become-notary-public", checked: CHECKED },
    { label: "New York Department of State — Notary public FAQ", url: "https://dos.ny.gov/notary-public-frequently-asked-questions", checked: CHECKED },
    { label: "New York Department of State — Notary written exam information and schedule", url: "https://dos.ny.gov/july-december-2026-notary-written-exam-info-and-schedule", checked: CHECKED },
  ],
};
