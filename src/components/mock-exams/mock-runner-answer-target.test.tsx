// @vitest-environment happy-dom
import { describe, expect, it } from "vitest";
import { readFileSync } from "node:fs";
import { join } from "node:path";

describe("mock runner answer option tap target", () => {
  it("uses a full-width 48px button with pointer-events disabled on inner content", () => {
    const source = readFileSync(join(__dirname, "mock-runner.tsx"), "utf8");
    expect(source).toContain("min-h-[48px]");
    expect(source).toContain("w-full");
    expect(source).toContain("pointer-events-none");
    expect(source).toContain('touchAction: "manipulation"');
  });
});