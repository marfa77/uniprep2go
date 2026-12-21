import type { MockEditorialBundle } from "./types";
import {
  FREE_DIAGNOSTIC_QUESTIONS,
  EXAM_PASS_PRICE_USD,
  mockAccessLine,
  requireMockConfig,
  topicLabel,
} from "./config-copy";

const CHECKED = "29 Nov 2026";
const SLUG = "unarmed-security-officer-readiness-check";
const config = requireMockConfig(SLUG);

export const unarmedSecurityOfficerEditorial: MockEditorialBundle = {
  slug: SLUG,
  howToPrepare: `Guard licensing is set state by state, so treat the California details below as one worked example, not a national rule. Use the free ${FREE_DIAGNOSTIC_QUESTIONS}-question start to see whether your gaps are in the law, in observation and patrol, in emergencies, or in reporting.`,
  sections: [
    {
      heading: "Licensing is set by each state",
      paragraphs: [
        "There is no national security guard licence. Each state decides who must register, what training is required and how long a registration lasts. Some states regulate guards through a state agency and others leave details to local authorities. Always read the rules from the agency that licenses guards where you will work.",
      ],
    },
    {
      heading: "California example: BSIS guard registration",
      paragraphs: [
        "California example: the Bureau of Security and Investigative Services (BSIS) registers security guards. An applicant must be at least 18 (Business and Professions Code §7582.8) and complete a DOJ and FBI Live Scan background check. The applicant pays the fees. Processing takes about 4 to 6 weeks.",
        "California training comes in three parts. First, Power to Arrest training must be completed before a registration is issued; if you lack the certificate, complete it within 6 months of employment. Second, 32 hours of security officer skills training within the first 6 months. If certificates are missing, that becomes 16 hours within 30 days of employment and 16 within 6 months. Third, 8 hours of continuing training every year.",
        "Why does the order matter? In California, the arrest-powers course is the one item needed before the registration itself, while the skills hours can be finished after you start work. Planning around that sequence keeps a new hire from missing a deadline.",
        "California training must come from a Private Patrol Operator, a Bureau-certified facility or a Bureau-approved provider. Put the renewal date in your calendar. Renew at least 60 days before expiry. A registration not renewed within 60 days after expiry is cancelled.",
      ],
    },
    {
      heading: "What this check covers",
      paragraphs: ["Our four topics are our own groupings of unarmed guard training topics, not any state's official exam blueprint:"],
      bullets: [
        `**${topicLabel(config, "law")}:** arrest authority, limits on what a guard may do, and civil and criminal exposure.`,
        `**${topicLabel(config, "patrol")}:** watching, noticing changes and keeping a site secure.`,
        `**${topicLabel(config, "emergency")}:** fire, medical and safety incidents, and who to call.`,
        `**${topicLabel(config, "ethics")}:** professional conduct, confidentiality and accurate incident reports.`,
      ],
    },
    {
      heading: "A 3-week plan",
      paragraphs: [
        `**Week 1:** Free ${FREE_DIAGNOSTIC_QUESTIONS}-question start. Find your state's guard agency and write down the age, background check and training hours it requires.`,
        "**Week 2:** Law and patrol. Describe from memory when a private person may detain someone and what you would write afterwards.",
        `**Week 3:** Emergencies, ethics and report writing, then sit the full ${config.questionCount}-question / ${config.durationMinutes}-minute check on fresh draws. Access: ${mockAccessLine(config)}. Thinking about a firearm permit later? Read the [armed security officer practice test](/mock-exams/armed-security-officer-readiness-check).`,
      ],
    },
  ],
  faqs: [
    {
      question: "Is there a free unarmed security practice test?",
      answer: `Yes. Start with the free ${FREE_DIAGNOSTIC_QUESTIONS}-question timed diagnostic on this page (no signup, unlimited retakes) to see topic scores and a short answer preview. The full ${config.questionCount}-question / ${config.durationMinutes}-minute mock with complete error explanations is included with Exam Pass ($${EXAM_PASS_PRICE_USD}, lifetime for this exam).`,
    },
    {
      question: "Is there a national security guard licence?",
      answer: "No. Each state sets its own registration and training rules, so check the agency that licenses guards in your state.",
    },
    {
      question: "How old must I be to register as a guard in California?",
      answer: "California example: at least 18 (Business and Professions Code §7582.8), plus a DOJ and FBI Live Scan background check paid for by the applicant.",
    },
    {
      question: "How much training does California require?",
      answer: "California example: Power to Arrest training, 32 hours of security officer skills training within the first 6 months, and 8 hours of continuing training every year.",
    },
    {
      question: "How long does California guard registration take?",
      answer: "California example: processing takes about 4 to 6 weeks, according to BSIS.",
    },
    {
      question: "When must I renew a California guard registration?",
      answer: "California example: at least 60 days before expiry. A registration not renewed within 60 days after expiry is cancelled.",
    },
    {
      question: "How is the UniPrep2Go unarmed security officer practice test different from the real course?",
      answer: `The free start is ${FREE_DIAGNOSTIC_QUESTIONS} questions. The full check is ${config.questionCount} questions in ${config.durationMinutes} minutes. It is our own practice material, not a state-approved training course, so it does not count toward required hours. Unlimited retakes are on the $${EXAM_PASS_PRICE_USD} Exam Pass (lifetime, this exam).`,
    },
  ],
  sources: [
    { label: "California BSIS — Security guard registration fact sheet", url: "https://www.bsis.ca.gov/forms_pubs/guard_fact.shtml", checked: CHECKED },
    { label: "California BSIS — Exposed firearm permit fact sheet (armed route)", url: "https://www.bsis.ca.gov/forms_pubs/fire_fact.shtml", checked: CHECKED },
  ],
};
