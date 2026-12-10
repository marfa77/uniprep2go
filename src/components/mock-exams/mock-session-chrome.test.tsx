import { renderToStaticMarkup } from "react-dom/server";
import { describe, expect, it } from "vitest";
import { getMockRunnerCopy } from "@/lib/mock-exams/mock-runner-copy";
import { MockProgressBar, MockSessionChrome, MockStickyToolbar } from "./mock-session-chrome";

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

describe("MockStickyToolbar exam CTA hierarchy", () => {
  const fr = getMockRunnerCopy("fr");
  const noop = () => {};

  it("renders Next as filled primary and See results as outline when not promoted", () => {
    const html = renderToStaticMarkup(
      <MockStickyToolbar
        copy={fr}
        examNextDisabled={false}
        examSeeResultsPrimary={false}
        learnPrimaryLabel="ignored"
        mode="exam"
        onExamNext={noop}
        onExamSeeResults={noop}
        onExit={noop}
        onLearnPrimary={noop}
        onPrevious={noop}
        previousDisabled
      />,
    );

    const nextIdx = html.indexOf(`>${fr.next}<`);
    const seeIdx = html.indexOf(`>${fr.seeResults}<`);
    expect(nextIdx).toBeGreaterThan(-1);
    expect(seeIdx).toBeGreaterThan(-1);
    const nextButtonOpen = html.lastIndexOf("<button", nextIdx);
    expect(html.slice(nextButtonOpen, nextIdx)).toContain("bg-navy");
    const seeButtonOpen = html.lastIndexOf("<button", seeIdx);
    expect(html.slice(seeButtonOpen, seeIdx)).toContain("bg-transparent");
  });

  it("renders See results as primary on the last question", () => {
    const html = renderToStaticMarkup(
      <MockStickyToolbar
        copy={fr}
        examNextDisabled
        examSeeResultsPrimary
        learnPrimaryLabel="ignored"
        mode="exam"
        onExamNext={noop}
        onExamSeeResults={noop}
        onExit={noop}
        onLearnPrimary={noop}
        onPrevious={noop}
        previousDisabled
      />,
    );

    expect(html).toContain(fr.seeResults);
    expect(html).not.toContain(`>${fr.next}<`);
  });
});

describe("MockSessionChrome French", () => {
  it("shows French answered progress when copy is French", () => {
    const copy = getMockRunnerCopy("fr");
    const html = renderToStaticMarkup(
      <MockSessionChrome
        answeredCount={3}
        copy={copy}
        durationSeconds={1800}
        elapsedSeconds={60}
        mode="exam"
        questionCount={25}
        questionIndex={2}
        shortTitle="Naturalisation"
        topicLabel="Institutions"
      />,
    );

    expect(html).toContain("3 sur 25 répondues");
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