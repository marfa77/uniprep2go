import { getCatalogDeckBySlug } from "@/lib/decks";
import { getMockExamConfig } from "@/lib/mock-exams/configs";
import { resolveExamSkuFromExamSlug } from "@/lib/exam-sku";

export type TeamIndustryExam = {
  /** Query param for /teams?exam= and form preselect (`examSlug` from Exam SKU). */
  examSlug: string;
  label: string;
  mockHref: string | null;
  deckHref: string | null;
};

export type TeamIndustry = {
  id: string;
  title: string;
  audience: string;
  exams: TeamIndustryExam[];
};

function examRow(examSlug: string, label: string): TeamIndustryExam | null {
  const sku = resolveExamSkuFromExamSlug(examSlug);
  if (!sku) return null;

  const mock = sku.mockSlug ? getMockExamConfig(sku.mockSlug) : null;
  const deck = sku.deckSlug ? getCatalogDeckBySlug(sku.deckSlug) : null;

  return {
    examSlug: sku.examSlug,
    label: mock?.shortTitle ?? deck?.shortName ?? label,
    mockHref: sku.mockSlug ? `/mock-exams/${sku.mockSlug}` : null,
    deckHref: sku.deckSlug ? `/decks/${sku.deckSlug}` : null,
  };
}

function industry(id: string, title: string, audience: string, rows: Array<[string, string]>): TeamIndustry | null {
  const exams = rows.map(([slug, label]) => examRow(slug, label)).filter((row): row is TeamIndustryExam => row !== null);
  if (exams.length === 0) return null;
  return { id, title, audience, exams };
}

/** B2B industry blocks — only exams that resolve to a live Exam SKU in this repo. */
export function buildTeamIndustries(): TeamIndustry[] {
  const raw = [
    industry("broker-dealer", "Broker-dealers and registered reps", "Onboarding juniors for FINRA qualification exams.", [
      ["sie-full-mock", "SIE"],
      ["series-7-readiness-check", "Series 7"],
      ["series-63-readiness-check", "Series 63"],
      ["series-65-readiness-check", "Series 65"],
    ]),
    industry("finance", "Asset managers and finance employers", "CFA, FRM, and adjacent licensing paths.", [
      ["cfa-level-1-readiness-check", "CFA Level I"],
      ["cfa-level-2-readiness-check", "CFA Level II"],
      ["frm-part-1-readiness-check", "FRM Part I"],
    ]),
    industry("trucking", "Trucking and fleet operators", "Mandatory endorsements for drivers and safety staff.", [
      ["cdl-hazmat-readiness-check", "CDL Hazmat endorsement"],
    ]),
    industry("pest", "Pest control companies", "Applicator licence prep for field technicians.", [
      ["pest-control-applicator-readiness-check", "Structural pest control applicator"],
    ]),
    industry("healthcare", "Healthcare employers", "Clinical dietitian registration exam prep.", [
      ["rd-exam-readiness-check", "Registered Dietitian (RD) exam"],
    ]),
    industry("commodity", "Commodity trading desks", "Bench Energy desk vocabulary decks for metals, oil, and coal.", [
      ["bench-energy-metal-trader-anki-deck", "Metal trader lexicon"],
      ["bench-energy-oil-trader-anki-deck", "Oil trader lexicon"],
      ["bench-energy-coal-trader-anki-deck", "Coal trader lexicon"],
      ["commodity-trader-pack-bundle", "Commodity trader pack"],
    ]),
  ];

  return raw.filter((row): row is TeamIndustry => row !== null);
}

export function teamQuoteExamOptions(): TeamIndustryExam[] {
  const seen = new Set<string>();
  const out: TeamIndustryExam[] = [];
  for (const block of buildTeamIndustries()) {
    for (const exam of block.exams) {
      if (seen.has(exam.examSlug)) continue;
      seen.add(exam.examSlug);
      out.push(exam);
    }
  }
  return out;
}

export function resolveTeamQuoteExamSlug(raw: string | null | undefined): string | null {
  if (!raw || typeof raw !== "string") return null;
  const slug = raw.trim().slice(0, 120);
  if (!slug) return null;
  const sku = resolveExamSkuFromExamSlug(slug);
  return sku?.examSlug ?? null;
}