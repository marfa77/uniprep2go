import { describe, expect, it } from "vitest";
import type { FunnelEvent } from "@/lib/analytics";
import { getExamFactsProfileForDeck } from "@/lib/exam-facts";
import { toMockStartedMessage } from "@/lib/telegram-notify";
import { getMockExamConfig } from "./configs";
import { buildMockOfficialSourceTrustStripForConfig } from "./mock-format-honesty";
import { buildMockAnswerBlock } from "./seo";
import { scrubExamPassBuyerSurface } from "../public-buy-surfaces";
import { deepScrubBuyerPayload } from "../public-buyer-wire";

const danb = getMockExamConfig("danb-ice-readiness-check")!;
const ashrae = getMockExamConfig("ashrae-certifications-readiness-check")!;

describe("DANB ICE and ASHRAE landing honesty", () => {
  it("promises only the free preview and never a deck DANB ICE does not have", () => {
    const block = buildMockAnswerBlock(danb)!;
    expect(block).toContain("a short look at the answers");
    expect(block).toContain("This exam has no downloadable deck.");
    expect(buildMockAnswerBlock(ashrae)).toContain("and the Anki deck.");
  });

  it("does not present a reserved deck slug as a product in the start alert", () => {
    const event = { name: "mock_started", deckSlug: danb.linkedDeckSlug } as unknown as FunnelEvent;
    expect(toMockStartedMessage(event, danb)).toContain("Linked deck: none on sale");
    expect(toMockStartedMessage(event, ashrae)).toContain(`Linked deck: ${ashrae.linkedDeckSlug}`);
  });

  it("scopes ASHRAE as cross-credential and flags the OPMP sunset", () => {
    expect(ashrae.scopeNote).toMatch(/Not a mock of any single exam/);
    const strip = buildMockOfficialSourceTrustStripForConfig(ashrae, { certifier: "ASHRAE" });
    expect(strip).toContain("official exams differ by credential (most are 115 questions / 150 minutes)");
    const facts = getExamFactsProfileForDeck(ashrae.linkedDeckSlug)!;
    expect(facts.whats_changed.join(" ")).toContain("December 31, 2027");
    // The buyer-surface scrubber rewrites retired UniPrep2Go prices such as $39, so third-party prices must survive it.
    const priceLine = facts.whats_changed.find((line) => line.includes("practice-exam page"))!;
    expect(scrubExamPassBuyerSurface(priceLine)).toBe(priceLine);
    expect(deepScrubBuyerPayload(priceLine)).toBe(priceLine);
  });
});
