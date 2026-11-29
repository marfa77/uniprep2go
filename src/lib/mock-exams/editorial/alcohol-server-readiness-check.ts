import type { MockEditorialBundle } from "./types";
import {
  FREE_DIAGNOSTIC_QUESTIONS,
  MOCK_PASS_PRICE_USD,
  mockAccessLine,
  requireMockConfig,
  topicLabel,
} from "./config-copy";

const CHECKED = "29 Nov 2026";
const SLUG = "alcohol-server-readiness-check";
const config = requireMockConfig(SLUG);

export const alcoholServerEditorial: MockEditorialBundle = {
  slug: SLUG,
  howToPrepare: `Alcohol server rules are set by each state, so first find out who certifies servers where you work. Then take the free ${FREE_DIAGNOSTIC_QUESTIONS}-question start to see which of the four areas needs work: laws, spotting intoxication, checking ID, and stepping in.`,
  sections: [
    {
      heading: "Rules vary by state",
      paragraphs: [
        "There is no single national alcohol server licence. Each state decides whether certification is required, who must hold it and how it is earned. The two examples below show how different the answers can be. Check your own state's alcohol agency before you pay for a course.",
      ],
    },
    {
      heading: "Texas example: TABC certification",
      paragraphs: [
        "In Texas, state law does not require bartenders and wait staff to be certified. Employers can require it, and the Texas Alcoholic Beverage Commission (TABC) strongly recommends it.",
        "Certification still matters to licence holders. In Texas, TABC will not take administrative action over an employee's sale to a minor or an intoxicated person if all the criteria are met (Alcoholic Beverage Code §106.14(a) and TABC rule §34.4). They include a current certificate from a TABC-approved school, certification of all employees who sell, serve or deliver, and their immediate managers, within 30 days of hire, written policies, and no encouragement of violations.",
        "Training comes from TABC-approved schools. Online coursework is available, and you can certify in about two hours. The course covers Texas laws and rules for responsible sales and service, plus intervention techniques to prevent sales to minors and intoxicated customers. The certificate is valid for 2 years and you receive it immediately.",
        "Texas penalties are real. Serving an intoxicated person is a misdemeanour with a $100 to $500 fine and up to 1 year in jail. Serving a minor is a Class A misdemeanour with a fine of up to $4,000 and up to 1 year in jail.",
      ],
    },
    {
      heading: "California example: RBS certification",
      paragraphs: [
        "In California, the Responsible Beverage Service (RBS) programme is mandatory for on-premises alcoholic beverage servers and their managers (AB 1221 and AB 82), effective 1 July 2022. A server is anyone who checks ID, takes alcohol orders, or pours or delivers alcohol. A manager is anyone who trains, hires or oversees servers. You must certify within 60 days of your first day of employment.",
        "The steps are: register in the RBS Portal and pay the $3 non-refundable fee, which includes the exam; take training from an ABC-approved provider, online or in person; then pass ABC's Alcohol Server Certification Exam. The exam has 50 multiple-choice questions, allows up to 2 hours and is open book. You must pass within 30 days of training. You get 3 attempts to score 70% or better, otherwise you retrain and pay again. A provider certificate alone does not count. The certification is valid for 3 years and belongs to you, not your employer.",
        "California example of an upcoming change: providers must add drink-spiking content (AB 2402) by 31 Dec 2026.",
      ],
    },
    {
      heading: "What this check covers",
      paragraphs: ["Our four topics are our own groupings of what responsible-service courses teach, not any state's official exam blueprint:"],
      bullets: [
        `**${topicLabel(config, "laws")}:** age limits, liability and the penalties above.`,
        `**${topicLabel(config, "intoxication")}:** behaviours that show a guest has had too much.`,
        `**${topicLabel(config, "id-check")}:** accepted ID and spotting fakes.`,
        `**${topicLabel(config, "intervention")}:** slowing or refusing service and handling the guest afterwards.`,
      ],
    },
    {
      heading: "A 3-week plan",
      paragraphs: [
        `**Week 1:** Free ${FREE_DIAGNOSTIC_QUESTIONS}-question start. Read your own state's server rules and write down the age, deadline and liability points.`,
        "**Week 2:** Intoxication signs and ID checking. Say your refusal wording out loud until it feels natural.",
        `**Week 3:** Intervention scenarios, then sit the full ${config.questionCount}-question / ${config.durationMinutes}-minute check on fresh draws. Access: ${mockAccessLine(config)}. Working with food as well? See the [food handler practice test](/mock-exams/servsafe-food-handler-readiness-check).`,
      ],
    },
  ],
  faqs: [
    {
      question: "Do I need alcohol server certification?",
      answer: "It depends on your state. California example: mandatory for on-premises servers and managers. Texas example: not required by state law, though employers can require it. Check your own state's agency.",
    },
    {
      question: "How long is a TABC certificate valid in Texas?",
      answer: "In Texas, the TABC certificate is valid for 2 years and you receive it immediately after completing the course.",
    },
    {
      question: "How many questions are on the California alcohol server exam?",
      answer: "California example: 50 multiple-choice questions, up to 2 hours, open book. You have 3 attempts to score 70% or better within 30 days of training.",
    },
    {
      question: "How long does California RBS certification last?",
      answer: "California example: 3 years. The certification belongs to the person, and a provider certificate alone does not count.",
    },
    {
      question: "What happens if I serve a minor?",
      answer: "In Texas, serving a minor is a Class A misdemeanour with a fine of up to $4,000 and up to 1 year in jail. Other states set their own penalties.",
    },
    {
      question: "How is the UniPrep2Go alcohol server practice test different from the real course?",
      answer: `The free start is ${FREE_DIAGNOSTIC_QUESTIONS} questions. The full check is ${config.questionCount} questions in ${config.durationMinutes} minutes. It is our own practice material, not a state-approved course or exam, so it cannot give you a certificate. Unlimited retakes are on UniPrep Mock Pass ($${MOCK_PASS_PRICE_USD}, unlimited mocks).`,
    },
  ],
  sources: [
    { label: "TABC — Certification", url: "https://www.tabc.texas.gov/services/tabc-certification/", checked: CHECKED },
    { label: "TABC — Certification FAQs", url: "https://www.tabc.texas.gov/faqs/tabc-certification-faqs/", checked: CHECKED },
    { label: "California ABC — Responsible Beverage Service", url: "https://www.abc.ca.gov/education/rbs/", checked: CHECKED },
    { label: "California ABC — RBS frequently asked questions", url: "https://www.abc.ca.gov/education/rbs/frequently-asked-questions/", checked: CHECKED },
  ],
};
