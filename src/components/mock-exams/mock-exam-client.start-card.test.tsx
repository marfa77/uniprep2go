import { renderToStaticMarkup } from "react-dom/server";
import { describe, expect, it, vi } from "vitest";
import { MockExamClient } from "./mock-exam-client";
import { getMockExamConfig } from "@/lib/mock-exams/configs";
import { getMockAccessState } from "@/lib/mock-exams/access";
import { deepScrubBuyerPayload } from "@/lib/public-buyer-wire";
import { resolveMockExamCheckoutLinks } from "@/lib/payments-client-checkout";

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

function renderLanding(slug: string) {
  const config = getMockExamConfig(slug);
  if (!config) throw new Error(`missing config for ${slug}`);
  const accessState = getMockAccessState(slug);
  if (!accessState) throw new Error(`missing access for ${slug}`);
  return renderToStaticMarkup(
    <MockExamClient
      {...resolveMockExamCheckoutLinks(slug)}
      accessState={deepScrubBuyerPayload(accessState)}
      config={deepScrubBuyerPayload(config)}
      hasQuestionBank
      linkedCheckout={null}
      paywallEnabled
      runnable
    />,
  );
}

describe("MockExamClient start card", () => {
  it("renders French mode labels on French civique mocks", () => {
    const html = renderLanding("naturalisation-francaise-readiness-check");
    expect(html).toContain("Mode examen");
    expect(html).toContain("Démarrage…");
    expect(html).not.toContain(">Exam mode<");
    expect(html).not.toContain("Start timed exam");
  });

  it("keeps English mode labels on English mocks", () => {
    const html = renderLanding("cfa-level-1-readiness-check");
    expect(html).toContain("Exam mode");
    expect(html).toContain("Starting…");
    expect(html).not.toContain("Mode examen");
  });
});