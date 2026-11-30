import type { MockEditorialBundle } from "./types";
import {
  FREE_DIAGNOSTIC_QUESTIONS,
  MOCK_PASS_PRICE_USD,
  mockAccessLine,
  requireMockConfig,
  topicLabel,
} from "./config-copy";

const CHECKED = "29 Nov 2026";
const SLUG = "first-aid-cpr-readiness-check";
const config = requireMockConfig(SLUG);

export const firstAidCprEditorial: MockEditorialBundle = {
  slug: SLUG,
  howToPrepare: `This is a knowledge check, not a card. Take the free ${FREE_DIAGNOSTIC_QUESTIONS}-question start, note which of the four groupings below cost you points, and then study those first. Reading is not a substitute for hands-on practice, so pair every week of study with a session on a manikin with a qualified instructor.`,
  sections: [
    {
      heading: "Is there a first aid and CPR exam?",
      paragraphs: [
        "There is no single national first aid or CPR exam. Courses and cards come from training organisations, for example American Heart Association (AHA) or Red Cross courses, and what a job requires varies by employer and role. If you need a card, ask your employer or school which provider and course they accept before you book.",
        "That also means this page is a UniPrep2Go guide, not an official syllabus. UniPrep2Go is not affiliated with OSHA or the AHA, and our check does not issue a certificate or replace the hands-on skills portion of a course.",
      ],
    },
    {
      heading: "What OSHA says about workplace first aid",
      paragraphs: [
        "OSHA states that employers are required to provide medical and first aid personnel and supplies commensurate with the hazards of the workplace. The details of a workplace medical and first aid programme depend on the circumstances of each workplace and employer.",
        "Medical and first aid services are addressed in specific OSHA standards for general industry, maritime and construction. OSHA Publication 3317, the best-practices guide to the fundamentals of a workplace first-aid programme, is a useful reference if you are setting up or reviewing a programme. We cite it as background, not for any numbers.",
      ],
    },
    {
      heading: "What to confirm with your employer or school",
      paragraphs: ["Before you spend money on a course, ask these questions and get the answers in writing:"],
      bullets: [
        "Which training organisation and course name do you accept?",
        "Is an online-only course acceptable, or must part of it be in person?",
        "How long must the card stay valid, and who tracks renewal?",
        "Does my role need CPR only, first aid only or both?",
      ],
    },
    {
      heading: "What this check covers",
      paragraphs: [
        "These four topics are our own groupings of lay-rescuer material, not an official syllabus. Each attempt draws evenly from them:",
      ],
      bullets: [
        `**${topicLabel(config, "cpr")}:** recognising cardiac arrest, compressions, breaths and using a defibrillator.`,
        `**${topicLabel(config, "bleeding")}:** controlling bleeding and recognising the signs of shock.`,
        `**${topicLabel(config, "medical")}:** acting on sudden illness such as choking, allergic reactions and seizures.`,
        `**${topicLabel(config, "injury")}:** burns, fractures, head injuries and hazards in the surroundings.`,
      ],
    },
    {
      heading: "A 4-week plan",
      paragraphs: [
        `**Week 1:** Free ${FREE_DIAGNOSTIC_QUESTIONS}-question start, then CPR and AED. Say the sequence of steps aloud until it is automatic.`,
        "**Week 2:** Bleeding and shock. Practise describing what you would check first and why.",
        "**Week 3:** Medical emergencies, then injury and environment. For each scenario, name the danger to you before the treatment for the casualty.",
        `**Week 4:** Sit the full ${config.questionCount}-question / ${config.durationMinutes}-minute check on fresh draws and review every miss. Access: ${mockAccessLine(config)}. If you need a provider-level card, see the [AHA BLS Provider practice test](/mock-exams/aha-bls-provider-readiness-check).`,
      ],
    },
  ],
  faqs: [
    {
      question: "Is there an official first aid and CPR written exam?",
      answer: "There is no single national exam. Courses and cards come from training organisations such as AHA or Red Cross, and requirements vary by employer and job.",
    },
    {
      question: "What does OSHA require for first aid at work?",
      answer: "OSHA says employers must provide medical and first aid personnel and supplies commensurate with the hazards of the workplace. The details depend on the circumstances of each workplace and employer.",
    },
    {
      question: "Where are workplace first aid rules found?",
      answer: "Medical and first aid services are addressed in specific OSHA standards for general industry, maritime and construction. OSHA's first aid page and Publication 3317 are the starting points.",
    },
    {
      question: "How long is an AHA eCard valid?",
      answer: "AHA says its eCard is valid for two years. Other providers set their own validity, so confirm the period for the course you take.",
    },
    {
      question: "Can an online practice test give me a first aid or CPR card?",
      answer: "No. Cards come from the training organisation that runs your course. A practice test checks your knowledge and does not replace hands-on skills practice.",
    },
    {
      question: "How long is the UniPrep2Go First Aid / CPR practice test?",
      answer: `The free start is ${FREE_DIAGNOSTIC_QUESTIONS} questions. The full check is ${config.questionCount} questions in ${config.durationMinutes} minutes, scored by topic. It is not an AHA or OSHA exam and issues no card. Unlimited retakes are on UniPrep Mock Pass ($${MOCK_PASS_PRICE_USD}, unlimited mocks).`,
    },
  ],
  sources: [
    { label: "OSHA — Medical and first aid", url: "https://www.osha.gov/medical-first-aid", checked: CHECKED },
    { label: "OSHA Publication 3317 — Fundamentals of a Workplace First-Aid Program (PDF)", url: "https://www.osha.gov/Publications/OSHA3317first-aid.pdf", checked: CHECKED },
    { label: "AHA — Basic Life Support course options", url: "https://cpr.heart.org/en/courses/basic-life-support-course-options", checked: CHECKED },
  ],
};
