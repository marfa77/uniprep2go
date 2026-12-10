import { renderToStaticMarkup } from "react-dom/server";
import { describe, expect, it } from "vitest";
import { MockReviewSubmitBar } from "./mock-session-chrome";

describe("MockReviewSubmitBar", () => {
  it("renders one-tap results CTA without a competing back button", () => {
    const html = renderToStaticMarkup(
      <MockReviewSubmitBar
        answeredCount={18}
        onContinueExam={() => undefined}
        onSubmit={() => undefined}
        questionCount={60}
      />,
    );

    expect(html).toContain("See my results");
    expect(html).toContain("Continue exam");
    expect(html).not.toContain("Back to exam");
    expect(html).not.toContain("Confirm submit");
  });
});