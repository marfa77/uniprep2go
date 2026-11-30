import type { MockEditorialBundle } from "./types";
import {
  FREE_DIAGNOSTIC_QUESTIONS,
  MOCK_PASS_PRICE_USD,
  mockAccessLine,
  requireMockConfig,
  topicLabel,
} from "./config-copy";

const CHECKED = "29 Nov 2026";
const SLUG = "physical-therapy-aide-readiness-check";
const config = requireMockConfig(SLUG);

export const physicalTherapyAideEditorial: MockEditorialBundle = {
  slug: SLUG,
  howToPrepare: `Aide work is practical, so study it as tasks you will perform. This is UniPrep2Go's own study guide, not an official source, and the tasks an aide may do vary by state. Take the free ${FREE_DIAGNOSTIC_QUESTIONS}-question start, then focus on safety and scope before the finer anatomy.`,
  sections: [
    {
      heading: "What the job involves",
      paragraphs: [
        "BLS says aides and assistants work under the direction and supervision of physical therapists, helping patients regain movement and manage pain. Aides:",
      ],
      bullets: [
        "clean treatment areas and set up equipment;",
        "wash linens;",
        "help patients move to and from therapy areas;",
        "do clerical tasks such as answering phones and scheduling.",
      ],
    },
    {
      heading: "Where aides work and what it demands",
      paragraphs: [
        "BLS lists work settings including offices of physical, occupational and speech therapists and audiologists, hospitals, offices of physicians, nursing care facilities and government. The work is physical: aides are frequently on their feet and vulnerable to back injuries from lifting. The tasks aides are allowed to do vary by state.",
      ],
    },
    {
      heading: "Requirements in general terms",
      paragraphs: [
        "BLS says aides typically need a high school diploma or equivalent, plus on-the-job training of about one week to one month. States do not require physical therapist aides to be licensed. By contrast, all states require physical therapist assistants to have an associate's degree from an accredited programme and to be licensed or certified, and PT assistants may earn CPR, BLS or other first-aid certifications.",
        "Make sure you know which role you are applying for, because aide and assistant are different jobs. Employers may set their own requirements, so check each posting. If you are also weighing patient-care roles, see the [home health aide practice test](/mock-exams/home-health-aide-readiness-check).",
      ],
    },
    {
      heading: "What this check covers",
      paragraphs: ["Our four topics are our own groupings, not an official exam blueprint:"],
      bullets: [
        `**${topicLabel(config, "modalities")}:** setting up and assisting with treatments under a therapist's direction.`,
        `**${topicLabel(config, "safety")}:** moving patients, lifting and protecting your own back.`,
        `**${topicLabel(config, "anatomy")}:** the body structures behind common therapy tasks.`,
        `**${topicLabel(config, "ethics")}:** privacy, professional conduct and staying inside your role.`,
      ],
    },
    {
      heading: "What to confirm with your state or employer",
      paragraphs: ["Since task rules vary by state, ask your employer or state board:"],
      bullets: [
        "Which tasks may an aide perform in my state, and which belong to the therapist or assistant?",
        "What on-the-job training will I receive, and how long does it last?",
        "Does the employer require CPR or first-aid certification?",
        "Who directs and supervises my work day to day?",
        "Is there a written test, or is competence assessed in the clinic?",
      ],
    },
    {
      heading: "A 3-week plan",
      paragraphs: [
        `**Week 1:** Free ${FREE_DIAGNOSTIC_QUESTIONS}-question start, then patient transfers and body mechanics. Rehearse each lift step by step.`,
        "**Week 2:** Setting up equipment and assisting with modalities, then basic anatomy. Link each body area to the tasks you would help with.",
        `**Week 3:** Ethics and scope, then sit the full ${config.questionCount}-question / ${config.durationMinutes}-minute check. Access: ${mockAccessLine(config)}.`,
      ],
    },
  ],
  faqs: [
    {
      question: "What does a physical therapy aide do?",
      answer: "BLS says aides clean treatment areas, set up equipment, wash linens, help patients move to and from therapy areas and do clerical tasks, working under the direction and supervision of physical therapists.",
    },
    {
      question: "Do PT aides need a licence?",
      answer: "BLS says states do not require physical therapist aides to be licensed. All states do require physical therapist assistants to be licensed or certified.",
    },
    {
      question: "How much training does an aide need?",
      answer: "BLS says aides typically need a high school diploma or equivalent plus on-the-job training of about one week to one month.",
    },
    {
      question: "What is the difference between an aide and an assistant?",
      answer: "BLS says assistants need an associate's degree from an accredited programme and a licence or certification in all states. Aides do not need a licence.",
    },
    {
      question: "Is the work physically demanding?",
      answer: "Yes. BLS says aides are frequently on their feet and vulnerable to back injuries from lifting.",
    },
    {
      question: "How long is the UniPrep2Go physical therapy aide practice test?",
      answer: `The free start is ${FREE_DIAGNOSTIC_QUESTIONS} questions. The full check is ${config.questionCount} questions in ${config.durationMinutes} minutes. It is our own practice and not an official exam. Unlimited retakes are on UniPrep Mock Pass ($${MOCK_PASS_PRICE_USD}, unlimited mocks).`,
    },
  ],
  sources: [
    {
      label: "BLS — Physical Therapist Assistants and Aides",
      url: "https://www.bls.gov/ooh/healthcare/physical-therapist-assistants-and-aides.htm",
      checked: CHECKED,
    },
    { label: "BLS Occupational Outlook Handbook", url: "https://www.bls.gov/ooh/", checked: CHECKED },
  ],
};
