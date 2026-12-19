import { isGscHiddenWeakMockSlug, isGscHiddenWeakVerticalHub } from "../gsc-hidden-skus";
import { getMockClusterImage } from "./cluster-images";
import { getAllMockExams } from "./configs";
import {
  getFamilyLabel,
  getVerticalDefinition,
  MOCK_VERTICALS,
  type MockVerticalDefinition,
} from "./taxonomy";
import type { MockExamConfig, MockVerticalId } from "./types";

export const featuredMockHubSlugs = [
  "cfa-level-1-readiness-check",
  "cfa-level-2-readiness-check",
  "sie-full-mock",
  "series-65-readiness-check",
  "series-6-readiness-check",
  "series-66-readiness-check",
  "series-79-readiness-check",
  "cfp-certification-readiness-check",
  "enrolled-agent-readiness-check",
  "gmat-focus-readiness-check",
  "gre-readiness-check",
  "sat-readiness-check",
  "us-citizenship-readiness-check",
  "pmp-readiness-check",
  "nclex-rn-readiness-check",
  "shrm-cp-readiness-check",
  "sie-quick-diagnostic",
  "series-7-readiness-check",
  "series-63-readiness-check",
  "california-real-estate-readiness-check",
  "life-and-health-insurance-readiness-check",
  "property-casualty-insurance-readiness-check",
  "cdcp-readiness-check",
  "life-in-the-uk-readiness-check",
  "leben-in-deutschland-readiness-check",
  "naturalisation-francaise-readiness-check",
  "portugal-nacionalidade-readiness-check",
  "ccse-espana-readiness-check",
  "canadian-citizenship-readiness-check",
  "luxembourg-vivre-ensemble-readiness-check",
  "aspt-phlebotomy-readiness-check",
  "cscs-nsca-readiness-check",
  "frm-part-1-readiness-check",
] as const;

/**
 * Money-funnel mocks for Google sitemap priority 0.98.
 * Keep in sync with GOOGLE_SITEMAP_MONEY_MOCK_SLUGS (allowlist).
 */
export const nicheGooglePrioritySlugs = [
  "sie-full-mock",
  "sie-quick-diagnostic",
  "series-7-readiness-check",
  "series-63-readiness-check",
  "series-65-readiness-check",
  "series-6-readiness-check",
  "series-66-readiness-check",
  "series-79-readiness-check",
  "cfp-certification-readiness-check",
  "enrolled-agent-readiness-check",
  "gmat-focus-readiness-check",
  "gre-readiness-check",
  "sat-readiness-check",
  "california-real-estate-readiness-check",
  "tx-real-estate-readiness-check",
  "cfa-level-1-readiness-check",
  "cfa-level-2-readiness-check",
  "frm-part-1-readiness-check",
  "ptcb-pharmacy-technician-mock",
  "pharmacy-technician-excpt-readiness-check",
  "mrics-quantity-surveying-readiness-check",
  "pmp-readiness-check",
  "nclex-rn-readiness-check",
  "shrm-cp-readiness-check",
  "us-citizenship-readiness-check",
  "rd-exam-readiness-check",
  "life-in-the-uk-readiness-check",
  "leben-in-deutschland-readiness-check",
  "naturalisation-francaise-readiness-check",
  "portugal-nacionalidade-readiness-check",
  "ccse-espana-readiness-check",
  "canadian-citizenship-readiness-check",
] as const;

/** Parked / lower-WTP exams kept live/GEO but deprioritized in Google sitemap. */
export const googleHeadExamSlugs = [
  "epa-608-readiness-check",
  "leed-green-associate-readiness-check",
  "leed-ap-bd-c-readiness-check",
  "nebosh-readiness-check",
  "cfps-readiness-check",
  "mrics-readiness-check",
  "cdcp-readiness-check",
  "cdl-general-knowledge-readiness-check",
  "water-treatment-operator-1-readiness-check",
  "electrical-journeyman-readiness-check",
  "nha-cpt-phlebotomy-readiness-check",
  "fl-real-estate-readiness-check",
  "servsafe-manager-mock",
] as const;

const nicheGooglePrioritySlugSet = new Set<string>(nicheGooglePrioritySlugs);
const googleHeadExamSlugSet = new Set<string>(googleHeadExamSlugs);

export function isNicheGooglePrioritySlug(slug: string): boolean {
  return nicheGooglePrioritySlugSet.has(slug);
}

export function isGoogleHeadExamSlug(slug: string): boolean {
  return googleHeadExamSlugSet.has(slug);
}

/** Unique SSR lead paragraphs for US money-priority mock pages (40–100 words). */
export const nicheGooglePageLeads: Partial<Record<(typeof nicheGooglePrioritySlugs)[number], string>> = {
  "sie-full-mock":
    "This free FINRA SIE practice test mirrors the Securities Industry Essentials gate exam for brokerage candidates who do not yet need a firm sponsor. Timed questions cover capital markets, products, trading, customer accounts, and prohibited activities — then the report shows which SIE domains to repair with Anki before you schedule Prometric.",
  "sie-quick-diagnostic":
    "This shorter FINRA SIE diagnostic is for candidates who want a fast capital-markets and products check before committing to a full-length timed mock. Use the topic report to queue Anki repairs, then sit the [full 75-question SIE practice test](/mock-exams/sie-full-mock) when you are ready for exam-length pacing.",
  "series-7-readiness-check":
    "Use this free Series 7 readiness check after SIE to stress-test General Securities Representative judgment on equities, debt, options, packaged products, and customer suitability. It is built for sponsored candidates climbing the FINRA license ladder — not a recycled SIE quiz — so you can see which Series 7 topics still need daily drill.",
  "series-63-readiness-check":
    "This free Series 63 readiness check targets Uniform Securities Agent State Law rules that sit beside Series 7 for many state registrations. Timed items cover registration, unethical practices, and administrative provisions so you can close the state-law gap — then repair with Series 63 flashcards on the same buyer ladder as SIE and Series 7.",
  "california-real-estate-readiness-check":
    "This free California real estate salesperson readiness check focuses on DRE license law, contracts, property ownership, agency, and exam math for the endless CA cohort. Use it as a timed diagnostic before PSI — then repair weak topics with the linked Anki deck between study blocks.",
  "cfa-level-1-readiness-check":
    "This CFA Level 1 practice test starts free: 25 questions, no signup, drawn from the 300-item bank on 2027 topic weights, with topic scores and full answer review. Exam Pass runs the 60-question / 90-minute timed session for pacing practice and unlimited retakes. The official Level I exam is 180 questions in two 135-minute sessions, three choices, and CFA Institute sets the minimum passing score after each sitting rather than publishing a fixed percentage. Close weak topics with the linked Anki deck (Exam Pass $25 (lifetime), 348 cards) and the formula PDF. Not CFA Institute material.",
  "cfa-level-2-readiness-check":
    "This CFA Level 2 practice exam starts free: 25 vignette questions, no signup, then 60 vignette questions in 120 minutes across all 10 topics, with topic scores. The official Level II exam is 88 item-set questions in 22 vignettes across two 132-minute sessions (4 hours 24 minutes). CFA Institute sets the minimum passing score after each sitting and does not publish a fixed percentage. This page is the shorter diagnostic. Repair weak item sets with the linked Anki deck ($29, 495 cards). Not CFA Institute material.",
  "frm-part-1-readiness-check":
    "This free FRM Part 1 readiness check targets foundations of risk, quant, markets and products, and valuation models so GARP candidates can see which Part 1 pillars still need daily Anki before booking the exam window.",
  "ptcb-pharmacy-technician-mock":
    "This free PTCB pharmacy technician practice mock covers medications, federal requirements, patient safety, and order entry judgment. Need the January 2026 PTCE content outline in print? Use the linked blueprint study guide. Use the topic report to decide whether to buy the PTCB Anki deck or the 2026 study guide next — not a recycled generic quiz bank.",
  "pharmacy-technician-excpt-readiness-check":
    "This free NHA ExCPT readiness check is built for pharmacy technician candidates on the ExCPT path who need timed practice before the official exam. Review weak domains, then drill the matching Anki rows instead of re-reading unpaid blog dumps.",
  "mrics-quantity-surveying-readiness-check":
    "This free MRICS Quantity Surveying readiness check stresses QS pathway competencies — measurement, cost, contract practice, and ethics — so APC candidates can see which Level 2/3 rows still need Anki before the next supervisor review.",
  "series-65-readiness-check":
    "This free Series 65 readiness check is a timed NASAA Uniform Investment Adviser Law diagnostic — not a recycled Series 7 product quiz. Official Series 65 is 130 scored (+10 pretest) / 180 minutes / 92 correct; this UniPrep2Go mock is 120 questions / 120 minutes drawn from a 240-item bank, with topic scoring across economics & analysis, investment vehicles, client recommendations/suitability, and laws & ethics. Use the report to queue Anki repairs before Prometric — independent practice, not NASAA/FINRA material.",
  "tx-real-estate-readiness-check":
    "This free Texas real estate sales agent readiness check is a timed TREC-style diagnostic after qualifying education — dual national + Texas-law themes (TRELA/TREC rules, contracts & agency, finance/closing math, property practice). Official Pearson VUE sitting is longer with ~70% required on each scored portion; this 60-question / 75-minute / 70% mock finds weak domains before you schedule. Independent — not TREC material.",
  "rd-exam-readiness-check":
    "This free RD / RDN readiness check maps to CDR’s four Registration Examination domains — Principles (21%), Nutrition Care (45%), Management (21%), and Foodservice Systems (13%). Official exam is computer-adaptive 125–145 items in 3 hours with scaled pass 25/50; this 120-question / 120-minute timed diagnostic is a linear baseline (not CAT) so dietetic candidates repair weak domains with the Exam Pass $25 (lifetime) · 120-card Anki deck before Pearson VUE — not CDR material.",
  "pmp-readiness-check":
    "This free PMP readiness check stresses PMI ECO domains under timed pressure so project managers can see which people, process, and business-environment topics still need Anki before booking the Pearson VUE window.",
  "us-citizenship-readiness-check":
    "This free U.S. citizenship civics readiness check is a timed written MCQ drill for N-400 candidates — not the USCIS oral interview itself. Official civics is live and oral: the 2025 test asks up to 20 of 128 questions and you pass at 12 correct (2008 test for N-400 filed before Oct 20, 2025: up to 10 of 100, pass at 6). Use this 30-question / 30-minute / 80% diagnostic to find weak government, history, and geography rows, then speak the full bank aloud and repair with the Citizenship & Naturalization Anki Bundle.",
  "life-in-the-uk-readiness-check":
    "Official Home Office Life in the UK Test is 24 questions / 45 minutes / 75% (18/24), £50 at an approved centre (gov.uk). This free UniPrep2Go check is a longer 60-question / 45-minute / 75% diagnostic on British values, history, government, and everyday life — not a 24Q format match and not Home Office material. Use the topic report, then repair with the Citizenship & Naturalization Anki Bundle.",
  "leben-in-deutschland-readiness-check":
    "This free Leben in Deutschland readiness check covers politics, history, society, and federal-state themes so Einbürgerungstest candidates can see which civics rows still need Anki before the BAMF appointment.",
};

export function getNicheGooglePageLead(slug: string): string | undefined {
  if (!isNicheGooglePrioritySlug(slug)) {
    return undefined;
  }
  return nicheGooglePageLeads[slug as (typeof nicheGooglePrioritySlugs)[number]];
}

export type MockVerticalSummary = MockVerticalDefinition & {
  count: number;
  imageSrc: string;
  href: string;
};

export function getMocksByVertical(verticalId: MockVerticalId): MockExamConfig[] {
  return getAllMockExams()
    .filter((mock) => mock.verticalId === verticalId && !isGscHiddenWeakMockSlug(mock.slug))
    .sort((a, b) => a.shortTitle.localeCompare(b.shortTitle));
}

export function getVerticalSummaries(): MockVerticalSummary[] {
  const mocks = getAllMockExams().filter((mock) => !isGscHiddenWeakMockSlug(mock.slug));
  return MOCK_VERTICALS.filter((vertical) => !isGscHiddenWeakVerticalHub(vertical.id))
    .map((vertical) => {
      const count = mocks.filter((mock) => mock.verticalId === vertical.id).length;
      return {
        ...vertical,
        count,
        imageSrc: getMockClusterImage(vertical.imageType),
        href: `/mock-exams/v/${vertical.id}`,
      };
    })
    .filter((vertical) => vertical.count > 0);
}

export function getVerticalOrThrow(verticalId: string): MockVerticalDefinition {
  const vertical = getVerticalDefinition(verticalId as MockVerticalId);
  if (!vertical) {
    throw new Error(`Unknown mock vertical: ${verticalId}`);
  }
  return vertical;
}

export type MockFamilyGroup = {
  familyId: string;
  label: string;
  mocks: MockExamConfig[];
};

export function groupMocksByFamily(mocks: MockExamConfig[]): MockFamilyGroup[] {
  const byFamily = new Map<string, MockExamConfig[]>();
  for (const mock of mocks) {
    const list = byFamily.get(mock.familyId) ?? [];
    list.push(mock);
    byFamily.set(mock.familyId, list);
  }
  return [...byFamily.entries()]
    .map(([familyId, familyMocks]) => ({
      familyId,
      label: getFamilyLabel(familyId),
      mocks: familyMocks.sort((a, b) => a.shortTitle.localeCompare(b.shortTitle)),
    }))
    .sort((a, b) => a.label.localeCompare(b.label));
}

/** @deprecated Prefer getVerticalSummaries — kept for any leftover imports. */
export const mockHubClusters = MOCK_VERTICALS.map((vertical) => ({
  id: vertical.id,
  label: vertical.label,
  imageType: vertical.imageType,
  slugs: [] as string[],
}));
