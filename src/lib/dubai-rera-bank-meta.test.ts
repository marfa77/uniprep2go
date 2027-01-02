import { readFileSync } from "node:fs";
import { join } from "node:path";
import { describe, expect, it } from "vitest";
import {
  DUBAI_RERA_BROKER_MOCK_SLUG,
  DUBAI_RERA_CURATED_BANK_ITEM_COUNT,
} from "./dubai-rera-bank-meta";

describe("dubai-rera-bank-meta", () => {
  it("matches git mock bank length (server-only check)", () => {
    const bankPath = join(
      process.cwd(),
      "src/data/mock-exams",
      `${DUBAI_RERA_BROKER_MOCK_SLUG}.json`,
    );
    const bank = JSON.parse(readFileSync(bankPath, "utf8")) as unknown[];
    expect(bank.length).toBe(DUBAI_RERA_CURATED_BANK_ITEM_COUNT);
  });
});