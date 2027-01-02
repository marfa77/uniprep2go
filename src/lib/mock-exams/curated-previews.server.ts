import france from "@/data/mock-exams/free-preview/naturalisation-francaise-readiness-check.json";
import flanders from "@/data/mock-exams/free-preview/belgium-flanders-mo-readiness-check.json";
import cfa1 from "@/data/mock-exams/free-preview/cfa-level-1-readiness-check.json";
import cfa2 from "@/data/mock-exams/free-preview/cfa-level-2-readiness-check.json";
import frm1 from "@/data/mock-exams/free-preview/frm-part-1-readiness-check.json";
import cdcp from "@/data/mock-exams/free-preview/cdcp-readiness-check.json";
import paraPro from "@/data/mock-exams/free-preview/parapro-readiness-check.json";
import quantitySurveying from "@/data/mock-exams/free-preview/mrics-quantity-surveying-readiness-check.json";
import veterinary from "@/data/mock-exams/free-preview/veterinary-assistant-readiness-check.json";
import leed from "@/data/mock-exams/free-preview/leed-ap-bd-c-readiness-check.json";
import unarmed from "@/data/mock-exams/free-preview/unarmed-security-officer-readiness-check.json";
import dubaiRera from "@/data/mock-exams/free-preview/dubai-rera-broker-readiness-check.json";
import type { CuratedPreviewSlug } from "./free-preview";
import type { MockQuestion } from "./types";

// JSON imports widen difficulty to string and infer an optional missing note
// for the correct option. Validate both against every preview in the tests.
type ImportedQuestion = Omit<MockQuestion, "difficulty" | "distractorExplanations"> & {
  difficulty: string;
  distractorExplanations: Partial<Record<string, string>>;
};

const previews: Record<CuratedPreviewSlug, ImportedQuestion[]> = {
  "naturalisation-francaise-readiness-check": france,
  "belgium-flanders-mo-readiness-check": flanders,
  "cfa-level-1-readiness-check": cfa1,
  "cfa-level-2-readiness-check": cfa2,
  "frm-part-1-readiness-check": frm1,
  "cdcp-readiness-check": cdcp,
  "parapro-readiness-check": paraPro,
  "mrics-quantity-surveying-readiness-check": quantitySurveying,
  "veterinary-assistant-readiness-check": veterinary,
  "leed-ap-bd-c-readiness-check": leed,
  "unarmed-security-officer-readiness-check": unarmed,
  "dubai-rera-broker-readiness-check": dubaiRera,
};

export function getCuratedPreview(slug: CuratedPreviewSlug): MockQuestion[] {
  return previews[slug] as MockQuestion[];
}
