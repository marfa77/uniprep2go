import type { MockQuestion } from "./types";
import dhaRegisteredNurseBank from "@/data/mock-exams/dha-registered-nurse-readiness-check.json";
import scfhsSnleBank from "@/data/mock-exams/scfhs-snle-readiness-check.json";
import uaeCisiFinancialRulesBank from "@/data/mock-exams/uae-cisi-financial-rules-readiness-check.json";

export const gulfBanksBySlug: Record<string, MockQuestion[]> = {
  "dha-registered-nurse-readiness-check": dhaRegisteredNurseBank as unknown as MockQuestion[],
  "scfhs-snle-readiness-check": scfhsSnleBank as unknown as MockQuestion[],
  "uae-cisi-financial-rules-readiness-check": uaeCisiFinancialRulesBank as unknown as MockQuestion[],
};