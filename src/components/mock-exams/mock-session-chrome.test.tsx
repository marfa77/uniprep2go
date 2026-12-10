import { renderToStaticMarkup } from "react-dom/server";
import { describe, expect, it } from "vitest";
import { MockProgressBar, MockSessionChrome } from "./mock-session-chrome";

describe("MockSessionChrome", () => {
  it("shows answered progress in exam mode", () => {
    const html = renderToStaticMarkup(
      <MockSessionChrome
        answeredCount={12}
        durationSeconds={3600}
        elapsedSeconds={900}
        mode="exam"
        questionCount={60}
        questionIndex={11}
        shortTitle="Naturalisation"
        topicLabel="Institutions"
      />,
    );

    expect(html).toContain("12 of 60 answered");
    expect(html).toContain('aria-valuenow="12"');
    expect(html).toContain('aria-label="12 of 60 answered"');
  });

  it("tracks question position in learn mode progress", () => {
    const html = renderToStaticMarkup(
      <MockSessionChrome
        answeredCount={3}
        durationSeconds={0}
        elapsedSeconds={120}
        mode="learn"
        questionCount={25}
        questionIndex={2}
        shortTitle="SIE"
        topicLabel="Products"
      />,
    );

    expect(html).toContain('aria-valuenow="3"');
    expect(html).toContain('aria-label="Question 3 of 25"');
  });
});

describe("MockProgressBar", () => {
  it("clamps percent at 100", () => {
    const html = renderToStaticMarkup(
      <MockProgressBar current={80} label="80 of 60 answered" total={60} />,
    );
    expect(html).toContain("width:100%");
  });
});