import type { MockEditorialBundle } from "./types";
import {
  FREE_DIAGNOSTIC_QUESTIONS,
  MOCK_PASS_PRICE_USD,
  mockAccessLine,
  requireMockConfig,
  topicLabel,
} from "./config-copy";

const CHECKED = "29 Nov 2026";
const SLUG = "medicare-counseling-readiness-check";
const config = requireMockConfig(SLUG);

export const medicareCounselingEditorial: MockEditorialBundle = {
  slug: SLUG,
  howToPrepare: `Counselling is part knowledge and part listening. This is UniPrep2Go's own study guide, not an official source, and programmes vary by state. Take the free ${FREE_DIAGNOSTIC_QUESTIONS}-question start, then split your time between Medicare basics and the scenario-style counselling questions.`,
  sections: [
    {
      heading: "What the job involves",
      paragraphs: [
        "Medicare.gov says State Health Insurance Assistance Programs (SHIPs) help people with Medicare and their families to choose a plan, review coverage, understand costs, apply for Extra Help, file a complaint or appeal, and make informed Medicare decisions.",
        "The SHIP network says there are 54 SHIPs: one in each of the 50 states, plus Puerto Rico, Guam, DC and the US Virgin Islands. They provide local, in-depth, objective counselling to Medicare-eligible people, their families and caregivers. SHIPs are federally funded by the Administration for Community Living (HHS), and there is no cost to consumers.",
      ],
    },
    {
      heading: "How the programmes are organised",
      paragraphs: [
        "Services are delivered by state units on aging or state departments of insurance, working with local area agencies on aging and community partners. Some SHIPs use other names, for example HICAP, SHICK, SHINE or VICAP, so search for your state's own title.",
        "The SHIP volunteer page says volunteers need no prior health-insurance experience and receive training. Roles include one-on-one counselling, enrolment help, plan comparison and presentations. It does not state training hours or a certification requirement, and we do not either: ask your state programme.",
      ],
    },
    {
      heading: "How to study for this role",
      paragraphs: [
        "Counselling is about helping a person decide, not deciding for them. Use the questions here to practise explaining Medicare in plain language, checking what the person actually needs and pointing them to official help on Medicare.gov. Training and sign-off vary by state programme, so treat this check as preparation alongside whatever your SHIP provides.",
      ],
    },
    {
      heading: "What this check covers",
      paragraphs: ["We group the questions into four topics. These are our own groupings, not an official curriculum:"],
      bullets: [
        `**${topicLabel(config, "medicare")}:** the parts of Medicare, coverage and costs.`,
        `**${topicLabel(config, "rights")}:** complaints, appeals and what a beneficiary can ask for.`,
        `**${topicLabel(config, "fraud")}:** spotting and reporting suspicious activity.`,
        `**${topicLabel(config, "counseling")}:** listening, staying objective and explaining choices clearly.`,
      ],
    },
    {
      heading: "What to confirm with your state or employer",
      paragraphs: ["Programmes vary by state, so ask your local SHIP these questions:"],
      bullets: [
        "What is your state's SHIP called, and who runs it?",
        "What training will I receive before I counsel anyone?",
        "Is there a quiz, certification or sign-off, and what does it involve?",
        "Which roles are open: counselling, enrolment help, plan comparison or presentations?",
        "What time commitment do you expect from volunteers?",
      ],
    },
    {
      heading: "A 3-week plan",
      paragraphs: [
        `**Week 1:** Free ${FREE_DIAGNOSTIC_QUESTIONS}-question start, then Medicare basics. Explain each part of Medicare in your own words to a friend.`,
        "**Week 2:** Rights, appeals and fraud. Practise describing what a person can do if coverage is denied or something looks wrong.",
        `**Week 3:** Counselling skills with role-play, then sit the full ${config.questionCount}-question / ${config.durationMinutes}-minute check. Access: ${mockAccessLine(config)}.`,
      ],
    },
  ],
  faqs: [
    {
      question: "What does a SHIP counsellor do?",
      answer: "According to Medicare.gov, SHIPs help people with Medicare and their families choose a plan, review coverage, understand costs, apply for Extra Help, file a complaint or appeal, and make informed decisions.",
    },
    {
      question: "Does SHIP counselling cost anything?",
      answer: "No. The SHIP network says SHIPs are federally funded by the Administration for Community Living (HHS), and there is no cost to consumers.",
    },
    {
      question: "Do I need insurance experience to volunteer?",
      answer: "The SHIP volunteer page says volunteers need no prior health-insurance experience and receive training. Details vary by state programme.",
    },
    {
      question: "Is there a national SHIP counsellor exam?",
      answer: "None of our sources states one, and we do not know of training hours or certification requirements to report. Ask your state SHIP what it requires.",
    },
    {
      question: "Why does my state call it something else?",
      answer: "Some SHIPs use other names, for example HICAP, SHICK, SHINE or VICAP. Naming varies by state.",
    },
    {
      question: "How long is the UniPrep2Go Medicare counselling practice test?",
      answer: `The free start is ${FREE_DIAGNOSTIC_QUESTIONS} questions. The full check is ${config.questionCount} questions in ${config.durationMinutes} minutes. It is our own practice and not an official exam or state certificate. Unlimited retakes are on UniPrep Mock Pass ($${MOCK_PASS_PRICE_USD}, unlimited mocks).`,
    },
  ],
  sources: [
    { label: "Medicare.gov — Talk to someone", url: "https://www.medicare.gov/talk-to-someone", checked: CHECKED },
    { label: "SHIP National Technical Assistance Center — About SHIPs", url: "https://www.shiphelp.org/what-we-do/about-ships/", checked: CHECKED },
    { label: "SHIP National Technical Assistance Center — Volunteer", url: "https://www.shiphelp.org/volunteer/", checked: CHECKED },
  ],
};
