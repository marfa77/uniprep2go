import { renderToStaticMarkup } from "react-dom/server";
import { describe, expect, it, vi } from "vitest";
import { MockExamClient } from "@/components/mock-exams/mock-exam-client";
import { MockSampleQuestionsSection } from "@/components/mock-exams/mock-sample-questions";
import { getQuestionBank } from "@/lib/mock-exams/question-bank";
import { pickMockSampleQuestions } from "@/components/mock-exams/mock-sample-questions";
import { getMockExamConfig } from "@/lib/mock-exams/configs";
import { getMockAccessState } from "@/lib/mock-exams/access";
import { deepScrubBuyerPayload } from "@/lib/public-buyer-wire";
import { resolveMockExamCheckoutLinks } from "@/lib/payments-client-checkout";

const SLUG = "belgium-flanders-mo-readiness-check";

vi.mock("@/lib/mock-exams/client-access", () => ({
  fetchClientProductAccess: async () => ({
    loaded: true,
    mockPassHasSession: false,
    mockPassRemaining: 0,
    mockPassGranted: 0,
    examPassUnlocked: false,
    bankPassUnlocked: false,
  }),
  notifyProductAccessRefresh: () => undefined,
}));

describe("mock landing HTML does not leak paid bank answers", () => {
  it("omits correctOptionId outside the five public samples", () => {
    const bank = getQuestionBank(SLUG);
    expect(bank.length).toBeGreaterThan(25);
    const config = getMockExamConfig(SLUG);
    if (!config) throw new Error("missing config");

    const samples = pickMockSampleQuestions(bank, 5, SLUG);
    const sampleIds = new Set(samples.map((q) => q.id));
    const nonSample = bank.find((q) => !sampleIds.has(q.id) && q.prompt.length > 40);
    expect(nonSample).toBeTruthy();

    const sampleHtml = renderToStaticMarkup(
      <MockSampleQuestionsSection config={deepScrubBuyerPayload(config)} questions={samples} />,
    );
    const clientHtml = renderToStaticMarkup(
      <MockExamClient
        {...resolveMockExamCheckoutLinks(SLUG)}
        accessState={deepScrubBuyerPayload(getMockAccessState(SLUG)!)}
        config={deepScrubBuyerPayload(config)}
        hasQuestionBank
        linkedCheckout={null}
        paywallEnabled={false}
        runnable
      />,
    );

    const landingHtml = `${sampleHtml}\n${clientHtml}`;
    expect(landingHtml).not.toContain("correctOptionId");
    expect(landingHtml).not.toContain("distractorExplanations");
    expect(landingHtml).not.toContain(nonSample!.id);
    expect(sampleHtml).toContain(samples[0]!.prompt.slice(0, 24));
  });
});