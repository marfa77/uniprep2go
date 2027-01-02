import type { MockExamTaxonomy } from "./types";

export const gulfTaxonomyEntries: Record<string, MockExamTaxonomy> = {
  "dha-registered-nurse-readiness-check": {
    verticalId: "nursing",
    familyId: "gulf-licensure",
    searchAliases: ["DHA exam", "DHA nursing exam", "DHA Prometric", "Sheryan", "Dubai nurse license"],
  },
  "scfhs-snle-readiness-check": {
    verticalId: "nursing",
    familyId: "gulf-licensure",
    searchAliases: ["SNLE", "SCFHS", "Saudi nursing exam", "Prometric Saudi nurse"],
  },
  "uae-cisi-financial-rules-readiness-check": {
    verticalId: "finance",
    familyId: "gulf-licensure",
    searchAliases: [
      "CISI UAE",
      "UAE financial rules and regulations",
      "SCA qualification",
      "CISI UAE FRR",
    ],
  },
};