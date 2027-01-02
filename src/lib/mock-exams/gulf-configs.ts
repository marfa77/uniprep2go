import type { MockExamConfig } from "./types";
import { gulfDemandTestConfig } from "./niche-readiness";

const dhaDisclaimer =
  "Independent UniPrep2Go practice. Not affiliated with Dubai Health Authority (DHA), Sheryan, Prometric, or any UAE health regulator. Does not grant a license or predict your DHA professional assessment result.";

const snleDisclaimer =
  "Independent UniPrep2Go practice. Not affiliated with the Saudi Commission for Health Specialties (SCFHS), Prometric, or any Saudi health authority. Does not award classification or predict your SNLE result.";

const cisiDisclaimer =
  "Independent UniPrep2Go practice. Not affiliated with The Chartered Institute for Securities & Investment (CISI), the Securities and Commodities Authority (SCA), or the Dubai Financial Market (DFM). Does not register you for the official CISI exam or award the qualification.";

/** GCC demand-test mocks — 25 free questions, full bank waitlist. */
export const gulfMockExamConfigs: MockExamConfig[] = [
  gulfDemandTestConfig({
    slug: "dha-registered-nurse-readiness-check",
    title: "DHA Registered Nurse Practice Test",
    shortTitle: "DHA RN",
    linkedDeckSlug: "dha-registered-nurse-anki-deck",
    passPercent: 50,
    topics: [
      {
        id: "professional-practice",
        label: "Professional practice & UAE regulation",
        questionCount: 5,
        weightPercent: 20,
        targetPercent: 50,
      },
      {
        id: "safe-care",
        label: "Safe care & infection prevention",
        questionCount: 5,
        weightPercent: 20,
        targetPercent: 50,
      },
      {
        id: "adult-health",
        label: "Adult medical-surgical nursing",
        questionCount: 5,
        weightPercent: 20,
        targetPercent: 50,
      },
      {
        id: "maternal-child",
        label: "Maternal-child nursing",
        questionCount: 5,
        weightPercent: 20,
        targetPercent: 50,
      },
      {
        id: "pharmacology",
        label: "Pharmacology & nursing actions",
        questionCount: 5,
        weightPercent: 20,
        targetPercent: 50,
      },
    ],
    officialSourceNote:
      "Mapped to DHA CBT guideline topics for Registered Nurse (150 MCQ, 3 hours, pass/fail at 50% per DHA CBT guideline, USD 240 fee). Confirm current rules on dha.gov.ae before you schedule.",
    description:
      "25-question timed DHA Registered Nurse practice sample with topic report. Full question bank coming — original items only, not recalled Prometric content.",
    examBody: "Dubai Health Authority (DHA) — Registered Nurse professional assessment",
    disclaimer: dhaDisclaimer,
    questionSourceNote:
      "Original UniPrep2Go items written from the DHA online CBT guideline and mainstream clinical references — not official DHA or Prometric exam questions.",
    lastUpdated: "2026-01-02",
    searchAliases: ["DHA RN exam", "DHA registered nurse", "Dubai nurse Prometric"],
  }),
  gulfDemandTestConfig({
    slug: "scfhs-snle-readiness-check",
    title: "SCFHS SNLE Practice Test",
    shortTitle: "SCFHS SNLE",
    linkedDeckSlug: "scfhs-snle-anki-deck",
    passPercent: 60,
    topics: [
      {
        id: "nursing-fundamentals",
        label: "Nursing fundamentals & professional practice",
        questionCount: 5,
        weightPercent: 20,
        targetPercent: 60,
      },
      {
        id: "safe-care",
        label: "Safe care & infection control",
        questionCount: 5,
        weightPercent: 20,
        targetPercent: 60,
      },
      {
        id: "adult-health",
        label: "Adult health & medical-surgical nursing",
        questionCount: 5,
        weightPercent: 20,
        targetPercent: 60,
      },
      {
        id: "maternal-child",
        label: "Maternal-child nursing",
        questionCount: 5,
        weightPercent: 20,
        targetPercent: 60,
      },
      {
        id: "pharmacology",
        label: "Pharmacology & clinical judgment",
        questionCount: 5,
        weightPercent: 20,
        targetPercent: 60,
      },
    ],
    officialSourceNote:
      "Aligned to the SCFHS Saudi Nursing Licensure Examination (SNLE) applicant guide: 200 MCQ in two 100-item parts, 120 minutes each, computer-based via Prometric. Official result is pass/fail — see scfhs.org.sa for the current guide.",
    description:
      "25-question timed SNLE practice sample with topic report. Full bank coming — original practice only, not recalled exam content.",
    examBody: "Saudi Commission for Health Specialties (SCFHS) — SNLE",
    disclaimer: snleDisclaimer,
    questionSourceNote:
      "Original UniPrep2Go items written from the SCFHS SNLE applicant guide and mainstream clinical references — not official SCFHS or Prometric items.",
    lastUpdated: "2026-01-02",
    searchAliases: ["Saudi nurse exam", "SNLE practice", "SCFHS nursing"],
  }),
  gulfDemandTestConfig({
    slug: "uae-cisi-financial-rules-readiness-check",
    title: "UAE Financial Rules and Regulations Practice Test",
    shortTitle: "UAE CISI FRR",
    linkedDeckSlug: "uae-cisi-financial-rules-anki-deck",
    passPercent: 70,
    topics: [
      {
        id: "regulators-framework",
        label: "UAE regulators & legal framework",
        questionCount: 4,
        weightPercent: 16,
        targetPercent: 70,
      },
      {
        id: "licensing-conduct",
        label: "Licensing, firms & conduct",
        questionCount: 4,
        weightPercent: 16,
        targetPercent: 70,
      },
      {
        id: "markets-funds",
        label: "Markets, trading & funds",
        questionCount: 4,
        weightPercent: 16,
        targetPercent: 70,
      },
      {
        id: "aml-client-protection",
        label: "AML/CFT & client protection",
        questionCount: 4,
        weightPercent: 16,
        targetPercent: 70,
      },
      {
        id: "dfm-compliance",
        label: "DFM & market compliance",
        questionCount: 3,
        weightPercent: 12,
        targetPercent: 70,
      },
      {
        id: "ethics-enforcement",
        label: "Ethics, sanctions & enforcement",
        questionCount: 3,
        weightPercent: 12,
        targetPercent: 70,
      },
      {
        id: "sca-licensing-table",
        label: "SCA qualifications-led licensing",
        questionCount: 3,
        weightPercent: 12,
        targetPercent: 70,
      },
    ],
    officialSourceNote:
      "Mapped to CISI UAE Financial Rules and Regulations syllabus v4.2 (100 MCQ, 2 hours) and SCA qualifications-led licensing table. Confirm syllabus and pass mark on cisi.org and sca.gov.ae before booking.",
    description:
      "25-question timed UAE Financial Rules practice sample for SCA/CISI candidates. Full question bank coming — original items from public UAE rules, not CISI exam recall.",
    examBody: "CISI — UAE Financial Rules and Regulations (SCA pathway)",
    disclaimer: cisiDisclaimer,
    questionSourceNote:
      "Original UniPrep2Go items written from the CISI UAE syllabus and published SCA/DFM/FSRA rules — not official CISI examination material.",
    lastUpdated: "2026-01-02",
    searchAliases: ["CISI UAE exam", "SCA financial rules", "UAE FRR"],
  }),
];

export const gulfMockSlugs = gulfMockExamConfigs.map((c) => c.slug);