import { describe, expect, it } from "vitest";
import {
  DUBAI_WCAG_FOREGROUND_PAIRS,
  contrastRatio,
  meetsWcagAaNormalText,
} from "./dubai-rera-premium-contrast";

describe("Dubai premium WCAG AA contrast pairs", () => {
  it.each(DUBAI_WCAG_FOREGROUND_PAIRS.map((pair) => [pair.name, pair.foreground, pair.background] as const))(
    "%s meets 4.5:1 on %s",
    (_name, foreground, background) => {
      const ratio = contrastRatio(foreground, background);
      expect(meetsWcagAaNormalText(foreground, background)).toBe(true);
      expect(ratio).toBeGreaterThanOrEqual(4.5);
    },
  );
});