import { dubaiReraCuratedBankItemLabel } from "@/lib/dubai-rera-broker-premium";
import type { MockEditorialBundle } from "./types";
import {
  FREE_DIAGNOSTIC_QUESTIONS,
  mockAccessLine,
  requireMockConfig,
  topicLabel,
} from "./config-copy";

const BANK_ITEMS = dubaiReraCuratedBankItemLabel();

const CHECKED = "2 Jan 2027";
const SLUG = "dubai-rera-broker-readiness-check";
const config = requireMockConfig(SLUG);
const GUIDE_URL =
  "https://dubailand.gov.ae/en/about-dubai-land-department/real-estate-brokerage-practice-guide-2024/";

export const dubaiReraBrokerEditorial: MockEditorialBundle = {
  slug: SLUG,
  howToPrepare: `Practice questions on this page are **modelled on** sample workflows in DLD's published [Real Estate Brokerage Practice Guide (2024)](${GUIDE_URL}) — mathematics (service charges, sqm→sqft) and laws/regulations scenarios — not copied verbatim and **not** official exam papers. Complete accredited brokerage training first, then take the free ${FREE_DIAGNOSTIC_QUESTIONS}-question start here. DLD runs exam registration and the Real Estate Brokerage Exam; training is delivered through **DLD-accredited institutes**. UniPrep2Go is not affiliated with DLD or RERA.`,
  sections: [
    {
      heading: "Official pathway (DLD / RERA)",
      paragraphs: [
        "Dubai Land Department (DLD), through RERA, licenses real estate brokers, issues practice cards on Trakheesi, and provides online **exam registration** for the Real Estate Brokerage Exam. Required training is completed at **DLD-accredited institutes** — the institute delivers the course; **DLD administers the exam**.",
        "Before you book, read DLD's current e-service fee tables. We cite: exam registration bundle **AED 772.5** (AED 700 exam + AED 10 innovation + AED 10 knowledge + AED 50 ERES fee + AED 2.5 VAT on the exam registration e-service) and broker **practice card issuance AED 500** on the practice-card e-service. Card applicants must pass the **annual broker test** unless DLD lists an exemption (over 55, five consecutive years in the same office, or start-up licence holders).",
      ],
    },
    {
      heading: "What we modelled from the Practice Guide",
      paragraphs: [
        `Our **${BANK_ITEMS}-item** curated bank groups DLD guide themes into four topics. Questions are independent practice modelled on the guide’s sample style — not copied verbatim.`,
      ],
      bullets: [
        `**${topicLabel(config, "dld-licensing")}:** Bylaw 85 / broker register, Trakheesi, Dubai REST, broker card, exemptions, accredited training vs DLD exam roles.`,
        `**${topicLabel(config, "contracts-offplan")}:** Smart contracts A, B, F; advertising permits; off-plan escrow marketing rules; amicable settlement themes.`,
        `**${topicLabel(config, "property-law")}:** Trustee offices, circulars, registration and legislation-style scenarios (including sqft conversions as in the guide).`,
        `**${topicLabel(config, "rental-ethics-maths")}:** Ten ethics principles, Green List, classification, **Real Estate Mathematics** samples (balcony service charges at 25% of suite rate, 10.764 sqft/sqm).`,
      ],
    },
    {
      heading: "Official exam format — what we do not claim",
      paragraphs: [
        `DLD's public practice guide shows **sample** mathematics and laws questions but does not replace the live exam bulletin for sitting length, scored item count, or pass mark. Third-party sites disagree on percentages — we **do not** state pass marks, timers, or official question counts on this page. Our mock is a **60-question / 75-minute** readiness check with a **70%** UniPrep2Go target, drawing from a **${BANK_ITEMS}-item** curated bank (fixed **25-question** free preview).`,
      ],
    },
    {
      heading: "Four-week plan",
      paragraphs: [
        `**Week 1:** Download and read DLD's [Practice Guide](${GUIDE_URL}). Free ${FREE_DIAGNOSTIC_QUESTIONS}-question start — redo every wrong explanation.`,
        "**Week 2:** Smart contracts and off-plan marketing — practise Trakheesi permit and escrow rules without skipping Form A.",
        "**Week 3:** Mathematics — balcony service charge drills using sqm→sqft and 25% balcony rate (guide samples).",
        `**Week 4:** Full ${config.questionCount}-question timed runs on fresh draws. ${mockAccessLine(config)}.`,
      ],
    },
  ],
  faqs: [
    {
      question: "Are these official DLD exam questions?",
      answer: `No. They are UniPrep2Go practice questions modelled on the style of DLD's published Real Estate Brokerage Practice Guide (2024) — not leaked or official papers.`,
    },
    {
      question: "Who runs the Dubai real estate broker exam?",
      answer:
        "DLD provides online exam registration and runs the Real Estate Brokerage Exam. Accredited institutes deliver the required training course but do not replace DLD as exam administrator.",
    },
    {
      question: "What fees does DLD publish for brokers?",
      answer:
        "On the exam registration e-service we cite AED 772.5 total for online registration (fee breakdown on DLD). The practice-card e-service lists AED 500 to issue a broker card, plus separate exam fee components on that page.",
    },
  ],
  sources: [
    {
      label: "DLD — Real Estate Brokerage Practice Guide 2024 (PDF)",
      url: "https://dubailand.gov.ae/media/i31iv1n0/real_estate_brokerage_practice_guide_2024.pdf",
      checked: CHECKED,
    },
    {
      label: "DLD — Exam registration e-service",
      url: "https://dubailand.gov.ae/en/eservices/exam-registration/?tr-id=28877",
      checked: CHECKED,
    },
    {
      label: "DLD — Real estate professional practice card",
      url: "https://dubailand.gov.ae/en/eservices/request-for-issuing-a-real-estate-activity-practice-card/",
      checked: CHECKED,
    },
  ],
};