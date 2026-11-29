import type { MockEditorialBundle } from "./types";
import {
  FREE_DIAGNOSTIC_QUESTIONS,
  MOCK_PASS_PRICE_USD,
  mockAccessLine,
  requireMockConfig,
  topicLabel,
} from "./config-copy";

const CHECKED = "29 Nov 2026";
const SLUG = "osha-10-general-readiness-check";
const config = requireMockConfig(SLUG);

export const osha10GeneralEditorial: MockEditorialBundle = {
  slug: SLUG,
  howToPrepare: `There is no national OSHA exam to pass. The 10-hour class is a voluntary awareness course, and you earn a completion card by finishing the whole class. Take the free ${FREE_DIAGNOSTIC_QUESTIONS}-question start, then use our check to review the course content before or after your class.`,
  sections: [
    {
      heading: "What is the OSHA 10-hour General Industry class?",
      paragraphs: [
        "It is part of OSHA's Outreach Training Program. The 10-hour class gives workers **awareness** of common job-related safety and health hazards. It covers basic awareness of recognising, avoiding, abating and preventing workplace hazards, plus workers' rights, employer responsibilities and how to file a complaint.",
        "The 30-hour class suits supervisors or workers with some safety responsibility. You do not need to be employed to take a class, and there is no minimum age.",
      ],
    },
    {
      heading: "Is it a certification or a licence?",
      paragraphs: [
        "No. The programme is voluntary. OSHA says no Outreach course is a certification, and the card is not a certification or licence. It also does not meet the training requirements of any OSHA standard.",
        "Employers must still train workers on the specific hazards of their jobs. Some states have laws that require the training, and some employers, unions or jurisdictions may ask for it. It is not an OSHA requirement.",
      ],
    },
    {
      heading: "Who teaches it, and how do you get the card?",
      paragraphs: [
        "Classes are taught by OSHA-authorised trainers. They are independent, not OSHA staff, and they are authorised, not certified. You can ask to see a trainer's current Authorized Trainer card.",
        "Online classes come from independent providers that OSHA accepts. OSHA does not host online classes itself, and its [provider list](https://www.osha.gov/training/outreach/training-providers) shows who is accepted.",
        "To earn the card you complete the whole class, including all required topics and the minimum contact hours. Testing is not required and does not count toward contact hours. Trainers must issue cards within **90 days** of completion, and General Industry cards do not expire.",
      ],
    },
    {
      heading: "Class rules and replacement cards",
      paragraphs: [
        "Training contact hours are limited to **7½ hours per day**. CPR or first aid, and training done to comply with OSHA standards, do not count toward Outreach hours.",
        "A replacement card is possible only if the class was within the last **5 years**, and only one replacement per student per class. Trainers and providers keep records for 5 years. OSHA keeps no records, so after 5 years you must retake the class.",
      ],
    },
    {
      heading: "What this check covers",
      paragraphs: ["Our four topics are our own groupings, not OSHA's official topic list:"],
      bullets: [
        `**${topicLabel(config, "intro")}:** what OSHA is, worker rights and employer duties.`,
        `**${topicLabel(config, "walking")}:** slips, trips, falls and safe use of ladders and floors.`,
        `**${topicLabel(config, "hazcom")}:** labels, safety data sheets and chemical hazards.`,
        `**${topicLabel(config, "ppe-electrical")}:** protective equipment and basic electrical safety.`,
      ],
    },
    {
      heading: "A 2-week plan",
      paragraphs: [
        `**Week 1:** Free ${FREE_DIAGNOSTIC_QUESTIONS}-question start, then worker rights, walking-working surfaces and hazard communication.`,
        `**Week 2:** Protective equipment and electrical safety. Then sit the full ${config.questionCount}-question / ${config.durationMinutes}-minute check on fresh draws. Access: ${mockAccessLine(config)}.`,
      ],
    },
  ],
  faqs: [
    {
      question: "Is there an OSHA 10 exam?",
      answer: `There is no national OSHA exam. Testing is not required for the class and does not count toward contact hours (checked ${CHECKED}).`,
    },
    {
      question: "Is the OSHA 10 card a licence?",
      answer: "No. It is a completion card from a voluntary programme. It is not a certification or licence.",
    },
    {
      question: "Does the OSHA 10 card expire?",
      answer: "General Industry cards do not expire. A replacement is possible only if the class was within the last 5 years, with one replacement per student per class.",
    },
    {
      question: "Can I take OSHA 10 online?",
      answer: "Yes, through independent providers that OSHA accepts. OSHA does not host online classes itself.",
    },
    {
      question: "Is OSHA 10 required for my job?",
      answer: "It is not an OSHA requirement. Some states have laws that require the training, and some employers, unions or jurisdictions may require it, so check with yours.",
    },
    {
      question: "How long is the UniPrep2Go OSHA 10 practice test?",
      answer: `The free start is ${FREE_DIAGNOSTIC_QUESTIONS} questions. The full check is ${config.questionCount} questions in ${config.durationMinutes} minutes. It is practice for the course content only. It is not the OSHA class and not an official assessment, and it does not give you a card. Unlimited retakes are on UniPrep Mock Pass ($${MOCK_PASS_PRICE_USD}, unlimited mocks).`,
    },
  ],
  sources: [
    { label: "OSHA — Outreach Training Program", url: "https://www.osha.gov/training/outreach", checked: CHECKED },
    { label: "OSHA — Outreach Training Program FAQ", url: "https://www.osha.gov/training/outreach/faq", checked: CHECKED },
    { label: "OSHA — General Industry Outreach", url: "https://www.osha.gov/training/outreach/general-industry", checked: CHECKED },
  ],
};
