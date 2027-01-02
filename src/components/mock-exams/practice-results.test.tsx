// @vitest-environment happy-dom
import { act, type ComponentProps } from "react";
import { createRoot } from "react-dom/client";
import { afterEach, beforeEach, describe, expect, it, vi } from "vitest";
import { trackClarityMockCheckoutClickFromSource } from "@/lib/clarity-mock";
import { getMockExamConfig } from "@/lib/mock-exams/configs";
import { gateMockReportQuestionReview } from "@/lib/mock-exams/question-review-gate";
import { scoreMockAttempt } from "@/lib/mock-exams/scoring";
import type { MockQuestion } from "@/lib/mock-exams/types";
import { postStripeCheckoutAndRedirect } from "@/lib/stripe/start-checkout-client";
import { trackMockEvent } from "./mock-analytics";
import { PracticeResults } from "./practice-results";

vi.mock("./mock-analytics", () => ({ trackMockEvent: vi.fn() }));
vi.mock("@/lib/clarity-mock", () => ({ trackClarityMockCheckoutClickFromSource: vi.fn() }));
vi.mock("@/lib/stripe/start-checkout-client", () => ({ postStripeCheckoutAndRedirect: vi.fn() }));

const config = getMockExamConfig("cfa-level-1-readiness-check")!;
const checkoutUrl = `/api/stripe/checkout?kind=exam_pass&examSlug=${config.slug}`;
const onRetake = vi.fn();

function makeReport(answers: string[], topics: string[] = []) {
  const questions = answers.map((_, index): MockQuestion => ({
    id: String(index),
    examSlug: config.slug,
    topicId: topics[index] ?? "ethics",
    prompt: `Question ${index}?`,
    options: [{ id: "A", text: "Yes" }, { id: "B", text: "No" }],
    correctOptionId: "A",
    explanation: `Answer note ${index}.`,
    distractorExplanations: {},
    difficulty: "medium",
    sourceNote: "",
  }));
  const report = scoreMockAttempt(config, questions, {
    examSlug: config.slug,
    attemptSeed: "test",
    answers: Object.fromEntries(
      answers.map((answer, index) => [String(index), answer]).filter(([, answer]) => answer),
    ),
    elapsedSeconds: 60,
    startedAt: "2026-12-19T12:00:00Z",
    completedAt: "2026-12-19T12:01:00Z",
  });
  return gateMockReportQuestionReview(report, false);
}

describe("PracticeResults", () => {
  let container: HTMLDivElement;
  let root: ReturnType<typeof createRoot>;

  beforeEach(() => {
    vi.stubGlobal("IS_REACT_ACT_ENVIRONMENT", true);
    container = document.createElement("div");
    root = createRoot(container);
  });

  afterEach(() => {
    act(() => root.unmount());
    vi.unstubAllGlobals();
    vi.clearAllMocks();
  });

  function render(props: Partial<ComponentProps<typeof PracticeResults>> = {}) {
    act(() => root.render(
      <PracticeResults
        config={config}
        title="CFA Level 1"
        report={makeReport([...Array(17).fill("A"), ...Array(8).fill("B")])}
        checkoutUrl={checkoutUrl}
        hasDeck
        cardCount={348}
        onRetake={onRetake}
        startBusy={false}
        startError={null}
        {...props}
      />,
    ));
  }

  it("puts topic scores above the offer, weakest first, and folds long lists", () => {
    const ids = config.topics.slice(0, 5).map((topic) => topic.id);
    // Two questions per topic; the later the topic, the fewer correct.
    render({ report: makeReport(["A", "A", "A", "A", "A", "B", "A", "B", "B", "B"], ids.flatMap((id) => [id, id])) });
    const text = container.textContent!;
    expect(text.indexOf("Your topics, weakest first")).toBeLessThan(text.indexOf("Practice all 10 topics"));
    const rows = [...container.querySelectorAll("li")].map((row) => row.textContent!).filter((row) => / of 2$/.test(row));
    expect(rows).toHaveLength(5);
    expect(rows[0]).toBe(`${config.topics[4].label}0 of 2`);
    expect(text).toContain("2 more topics");
  });

  it("shows the sample score, one available mistake and only this exam's benefits", () => {
    render();
    const heading = container.querySelector("#mock-results-heading");
    expect(heading?.textContent).toBe("17 of 25 correct");
    expect(heading?.getAttribute("tabindex")).toBe("-1");
    expect(container.querySelector('[role="progressbar"]')?.getAttribute("aria-valuenow")).toBe("68");
    const text = container.textContent!;
    expect(text).toContain("8 missed · Ethics only. This is not a pass prediction.");
    expect(text).toContain("One mistake to reviewQuestion 17?Answer note 17.");
    expect(text.match(/Answer note/g)).toHaveLength(1);
    expect(text).toContain("Practice all 10 topics");
    expect(text).toContain("Unlimited 60-question mocks · 90 minutes");
    expect(text).toContain("348 Anki cards");
    expect(text).toContain("Formula reference PDF");
    expect(text).toContain("Study in Telegram");
    expect(text).toContain("14-day refund if unused");
    expect(text).not.toContain("Review all 8 mistakes");
  });

  it("distinguishes skipped, incorrect, perfect and unavailable reviews", () => {
    render({ report: makeReport(["", "B"], ["ethics", "quant"]) });
    expect(container.textContent).toContain("1 missed · 1 skipped · 2 of 10 topics");
    expect(container.textContent).toContain("One mistake to reviewQuestion 1?");
    render({ report: makeReport(["", ""]) });
    expect(container.textContent).toContain("2 skipped");
    expect(container.textContent).toContain("One skipped question");
    expect(container.textContent).not.toContain("missed");
    render({ report: makeReport(["A", "A"]) });
    expect(container.textContent).toContain("One answer you got right");
    expect(container.textContent).not.toContain("mistake");
    const report = makeReport(["B"]);
    report.questionReview[0].explanation = "";
    render({ report, config: { ...config, linkedDeckSlug: "no-deck" }, hasDeck: false });
    expect(container.textContent).not.toMatch(/Question 0\?|Anki|PDF|Telegram/);
  });

  it("tracks the list-price checkout once and does not trigger a retry", async () => {
    render();
    const checkout = [...container.querySelectorAll("button")].find(
      (button) => button.textContent === "Get Exam Pass — $25 · lifetime",
    )!;
    expect(checkout).toBeTruthy();
    await act(async () => checkout.click());
    expect(postStripeCheckoutAndRedirect).toHaveBeenCalledExactlyOnceWith(checkoutUrl);
    const source = `mock_result:${config.slug}:upsell:exam_pass`;
    expect(trackMockEvent).toHaveBeenCalledExactlyOnceWith({
      name: "mock_pass_checkout_click",
      deckSlug: config.linkedDeckSlug,
      mockSlug: config.slug,
      source,
      destinationUrl: checkoutUrl,
    });
    expect(trackClarityMockCheckoutClickFromSource).toHaveBeenCalledExactlyOnceWith(source);
    expect(onRetake).not.toHaveBeenCalled();
  });

  it("retakes free practice from the Free practice control and the retry link", () => {
    render({ report: makeReport(["A", "B"]) });
    const buttons = container.querySelectorAll("button");
    expect(buttons).toHaveLength(3);
    const freePractice = [...buttons].find((button) => button.textContent?.startsWith("Free practice"));
    expect(freePractice).toBeTruthy();
    freePractice!.click();
    expect(onRetake).toHaveBeenCalledTimes(1);
    expect(buttons[2].textContent).toBe("Retry the same 2 for free");
    buttons[2].click();
    expect(onRetake).toHaveBeenCalledTimes(2);
  });

  it("offers one free retry, blocks retries while busy and displays start failures", () => {
    render({ report: makeReport(["A", "B"]) });
    const buttons = container.querySelectorAll("button");
    expect(buttons[2].textContent).toBe("Retry the same 2 for free");
    buttons[2].click();
    render({ startBusy: true });
    const busyButtons = container.querySelectorAll("button");
    expect(busyButtons[0].disabled).toBe(true);
    expect(busyButtons[1].disabled).toBe(true);
    expect(busyButtons[2].disabled).toBe(true);
    busyButtons[2].click();
    expect(onRetake).toHaveBeenCalledTimes(1);
    expect(postStripeCheckoutAndRedirect).not.toHaveBeenCalled();
    expect(trackMockEvent).not.toHaveBeenCalled();
    render({ startError: "Please try again." });
    expect(container.querySelector('[role="alert"]')?.textContent).toBe("Please try again.");
    expect(container.querySelectorAll("button")[2].disabled).toBe(false);
  });
});
