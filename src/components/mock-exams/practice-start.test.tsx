import type { ComponentProps } from "react";
import { renderToStaticMarkup } from "react-dom/server";
import { describe, expect, it } from "vitest";
import { getMockExamConfig } from "@/lib/mock-exams/configs";
import { PracticeStart } from "./practice-start";

function render(overrides: Partial<ComponentProps<typeof PracticeStart>>) {
  return renderToStaticMarkup(
    <PracticeStart
      practice={{ title: "CDA Childcare", headline: "Free CDA Practice Test", hasDeck: false }}
      config={getMockExamConfig("cda-childcare-readiness-check")!}
      mode="exam"
      setMode={() => undefined}
      onStart={() => undefined}
      onRedeemed={() => undefined}
      disabled={false}
      starting={false}
      resume={false}
      fullAccess={false}
      accessNote={null}
      error={null}
      checkoutUrl=""
      {...overrides}
    />,
  );
}

describe("PracticeStart button", () => {
  it("says Starting only after the reader has pressed it", () => {
    expect(render({ disabled: true })).toContain("Start free practice");
    expect(render({ disabled: true })).not.toContain("Starting…");
    expect(render({ starting: true })).toContain("Starting…");
  });

  it("accepts a click while the pass check is still running", () => {
    const button = render({}).match(/<button type="button"[^>]*>/)?.[0] ?? "";
    expect(button).not.toContain("disabled=\"\"");
  });
});
