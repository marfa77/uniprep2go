import type { MockEditorialBundle } from "./types";
import {
  FREE_DIAGNOSTIC_QUESTIONS,
  MOCK_PASS_PRICE_USD,
  mockAccessLine,
  requireMockConfig,
  topicLabel,
} from "./config-copy";

const CHECKED = "29 Nov 2026";
const SLUG = "aha-bls-provider-readiness-check";
const config = requireMockConfig(SLUG);

export const ahaBlsProviderEditorial: MockEditorialBundle = {
  slug: SLUG,
  howToPrepare: `The AHA BLS Provider Course is a course that ends in an eCard, not a national exam with a published question count, so there is no official score to chase. Use our check to find gaps in your knowledge, starting with the free ${FREE_DIAGNOSTIC_QUESTIONS}-question start, and then spend your hands-on time on high-quality CPR and team dynamics. UniPrep2Go is not affiliated with the American Heart Association (AHA), and our check is knowledge practice only: it does not replace the hands-on skills test and does not give you a card.`,
  sections: [
    {
      heading: "Who is the BLS Provider Course for?",
      paragraphs: [
        "The AHA says the BLS Provider Course is designed for **healthcare professionals and trained first responders**, and for people enrolled in a healthcare training programme. On completion you receive an **AHA BLS Course Completion eCard**, valid for **two years**.",
        "Check with your employer that you are choosing the right course. For renewals, contact your AHA Training Center.",
      ],
    },
    {
      heading: "Three ways to take the course",
      paragraphs: ["All three training methods teach the same science-based skills and lead to the same eCard:"],
      bullets: [
        "**Classroom:** an AHA Instructor runs the whole course, including the cognitive portion and hands-on skills practice and testing. You sign up through an AHA Training Center.",
        "**Blended learning (HeartCode BLS):** an online part that adapts to your performance and self-reported confidence, with in-hospital or out-of-hospital tracks, followed by an Instructor-led hands-on session with skills practice, team scenarios and skills testing.",
        "**Self-guided (HeartCode Complete):** the online cognitive portion, then hands-on skills at an approved CPR Verification Station that gives objective, coached feedback.",
      ],
    },
    {
      heading: "What the course teaches and how long it takes",
      paragraphs: [
        "The course covers **single-rescuer and team BLS skills** for both out-of-hospital and in-hospital settings, with a focus on **high-quality CPR and team dynamics**.",
        "The AHA gives about **4.5 hours** for the full BLS Provider Course, including breaks, skills practice and testing, and about **4 hours** for the BLS Renewal Course. Both times assume one instructor, six students and two manikins. The HeartCode BLS online portion takes about 1 to 2 hours, and the hands-on session 60 minutes to 2 hours.",
      ],
    },
    {
      heading: "What this check covers",
      paragraphs: ["Our four topics are our own groupings of BLS knowledge, not AHA categories:"],
      bullets: [
        `**${topicLabel(config, "adult-cpr")}:** the sequence and quality of adult resuscitation and defibrillator use.`,
        `**${topicLabel(config, "child-infant")}:** how the approach changes for children and infants.`,
        `**${topicLabel(config, "choking-opioid")}:** relieving choking and responding to an opioid emergency.`,
        `**${topicLabel(config, "team-special")}:** working as a team, plus special situations.`,
      ],
    },
    {
      heading: "A 2-week plan",
      paragraphs: [
        `**Days 1 to 3:** Free ${FREE_DIAGNOSTIC_QUESTIONS}-question start, then adult CPR and AED use. Say each step aloud until it is automatic.`,
        "**Days 4 to 7:** Child and infant CPR, then choking and opioid emergencies. Note every place where the approach differs by age.",
        "**Days 8 to 11:** Team dynamics and special situations. Practise the roles in a resuscitation team and how you hand over.",
        `**Days 12 to 14:** Sit the full check of ${config.questionCount} questions in ${config.durationMinutes} minutes, review each miss, then book or finish your hands-on session. Access: ${mockAccessLine(config)}.`,
      ],
    },
  ],
  faqs: [
    {
      question: "Is the AHA BLS Provider Course a written exam?",
      answer: "It is a course with hands-on skills practice and testing, and a cognitive portion. We have not confirmed a written test question count, passing score or price, so check with your AHA Training Center.",
    },
    {
      question: "What do I receive when I complete the AHA BLS course?",
      answer: "An AHA BLS Course Completion eCard, valid for two years.",
    },
    {
      question: "Can I do the AHA BLS course online?",
      answer: "Partly. HeartCode BLS has an online part, followed by an Instructor-led hands-on session. HeartCode Complete has an online cognitive portion, then hands-on skills at an approved CPR Verification Station.",
    },
    {
      question: "How long does the AHA BLS course take?",
      answer: "About 4.5 hours for the full BLS Provider Course and about 4 hours for the BLS Renewal Course, including skills practice and testing. These times assume one instructor, six students and two manikins.",
    },
    {
      question: "Who should take the BLS Provider Course?",
      answer: "Healthcare professionals, trained first responders and people enrolled in a healthcare training programme. Check with your employer that it is the right course.",
    },
    {
      question: "How long is the UniPrep2Go AHA BLS practice test?",
      answer: `The free start is ${FREE_DIAGNOSTIC_QUESTIONS} questions. The full check is ${config.questionCount} questions in ${config.durationMinutes} minutes. It tests knowledge only, does not replace the hands-on skills test and does not give an eCard. Unlimited retakes are on UniPrep Mock Pass ($${MOCK_PASS_PRICE_USD}, unlimited mocks).`,
    },
  ],
  sources: [
    { label: "AHA — BLS course options", url: "https://cpr.heart.org/en/courses/basic-life-support-course-options", checked: CHECKED },
    {
      label: "AHA — Basic Life Support (BLS) training",
      url: "https://cpr.heart.org/en/cpr-courses-and-kits/healthcare-professional/basic-life-support-bls-training",
      checked: CHECKED,
    },
    {
      label: "AHA — HeartCode BLS",
      url: "https://cpr.heart.org/en/cpr-courses-and-kits/healthcare-professional/basic-life-support-bls-training/heartcode-bls",
      checked: CHECKED,
    },
  ],
};
