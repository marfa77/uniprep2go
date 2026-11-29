import type { MockEditorialBundle } from "./types";
import {
  FREE_DIAGNOSTIC_QUESTIONS,
  MOCK_PASS_PRICE_USD,
  mockAccessLine,
  requireMockConfig,
  topicLabel,
} from "./config-copy";

const CHECKED = "29 Nov 2026";
const SLUG = "phr-hrci-readiness-check";
const config = requireMockConfig(SLUG);

export const phrHrciEditorial: MockEditorialBundle = {
  slug: SLUG,
  howToPrepare: `Employee and Labor Relations is the largest HRCI area at 20%, followed by Employee Engagement at 17%. Take the free ${FREE_DIAGNOSTIC_QUESTIONS}-question start, then put the most time into those two and Total Rewards (15%). The exam covers U.S. laws and regulations, so learn the rules as well as the practice.`,
  sections: [
    {
      heading: "What is the HRCI PHR?",
      paragraphs: [
        "The **Professional in Human Resources (PHR)** from HRCI is designed for HR professionals who implement programmes and support day-to-day operations. It validates technical and operational HR knowledge, including U.S. laws and regulations.",
      ],
    },
    {
      heading: "Who is eligible?",
      paragraphs: ["HRCI accepts any **one** of three routes:"],
      bullets: [
        "**1 year** of professional-level HR experience plus a master's degree or higher.",
        "**2 years** of professional-level HR experience plus a bachelor's degree.",
        "**4 years** of professional-level HR experience.",
      ],
    },
    {
      heading: "Exam format, delivery and fees",
      paragraphs: [
        "The exam lasts **2 hours**, with 30 more minutes for administration. It has **90 scored questions** and **25 pretest questions**. Pretest items are not scored, so give each question a full read.",
        "You can take it at a **Pearson VUE** testing centre, or at home or in an office through **OnVUE**. The fees are **$395 for the exam** and **$100 for the application**. HRCI gives no refunds once your application is approved.",
      ],
    },
    {
      heading: "HRCI's seven functional areas",
      paragraphs: ["HRCI weights the exam across these areas:"],
      bullets: [
        "Business Management: **14%**",
        "Workforce Planning and Talent Acquisition: **14%**",
        "Learning and Development: **10%**",
        "Total Rewards: **15%**",
        "Employee Engagement: **17%**",
        "Employee and Labor Relations: **20%**",
        "HR Information Management: **10%**",
      ],
    },
    {
      heading: "How to read those weights",
      paragraphs: [
        "The seven weights add up to 100%. Employee and Labor Relations (20%) and Employee Engagement (17%) together make 37% of the exam. Add Total Rewards (15%) and the three areas cover 52%.",
        "Business Management and Workforce Planning and Talent Acquisition are 14% each, so together they are 28%. Learning and Development and HR Information Management are 10% each. Study in proportion to these figures, but do not skip the smaller areas, because every area is tested.",
      ],
    },
    {
      heading: "Recertification",
      paragraphs: [
        "The credential is valid for **3 years**. To renew, earn **60 HR recertification credits** over those 3 years, or retake the exam.",
      ],
    },
    {
      heading: "What this check covers",
      paragraphs: ["Our four topics are our own groupings and do not match HRCI's seven areas one for one:"],
      bullets: [
        `**${topicLabel(config, "talent")}:** workforce planning, recruiting, selection and learning.`,
        `**${topicLabel(config, "employee-rel")}:** engagement, discipline, labour relations and communication.`,
        `**${topicLabel(config, "comp-ben")}:** pay structures, benefits and total rewards.`,
        `**${topicLabel(config, "compliance")}:** employment law, risk, records and HR information.`,
      ],
    },
    {
      heading: "A 4-week plan",
      paragraphs: [
        `**Week 1:** Free ${FREE_DIAGNOSTIC_QUESTIONS}-question start, then start on employee and labour relations, the largest area.`,
        "**Week 2:** Engagement and total rewards. Make a one-page list of the U.S. laws you meet, with what each covers.",
        "**Week 3:** Talent, learning and development, business management and HR information.",
        `**Week 4:** Sit the full ${config.questionCount}-question / ${config.durationMinutes}-minute check on fresh draws and review every miss. Access: ${mockAccessLine(config)}. Comparing HR credentials? See the [SHRM-CP practice test](/mock-exams/shrm-cp-readiness-check).`,
      ],
    },
  ],
  faqs: [
    {
      question: "How many questions are on the HRCI PHR exam?",
      answer: `90 scored questions plus 25 unscored pretest questions (HRCI, checked ${CHECKED}).`,
    },
    {
      question: "How long is the PHR exam?",
      answer: "2 hours, plus 30 minutes of administration time.",
    },
    {
      question: "How much does the PHR cost?",
      answer: "$395 for the exam plus a $100 application fee. There are no refunds once the application is approved.",
    },
    {
      question: "What experience do I need for the PHR?",
      answer: "One of three routes: 1 year with a master's or higher, 2 years with a bachelor's, or 4 years of professional-level HR experience.",
    },
    {
      question: "How do I keep the PHR current?",
      answer: "It is valid for 3 years. Earn 60 HR recertification credits over that time, or retake the exam.",
    },
    {
      question: "How long is the UniPrep2Go PHR practice test?",
      answer: `The free start is ${FREE_DIAGNOSTIC_QUESTIONS} questions. The full check is ${config.questionCount} questions in ${config.durationMinutes} minutes, shorter than the real exam, and it uses four topic groups of our own rather than HRCI's seven areas. Unlimited retakes are on UniPrep Mock Pass ($${MOCK_PASS_PRICE_USD}, unlimited mocks).`,
    },
  ],
  sources: [
    { label: "HRCI — PHR certification", url: "https://www.hrci.org/certifications/individual-certifications/phr", checked: CHECKED },
    { label: "HRCI — PHR eligibility, exam format, fees and recertification", url: "https://www.hrci.org/certifications/individual-certifications/phr", checked: CHECKED },
  ],
};
