import katex from "katex";
import { renderToStaticMarkup } from "react-dom/server";
import { createElement } from "react";
import { describe, expect, it } from "vitest";
import { MathNote } from "@/components/decks/cfa-formula-sheet-page";
import { cfaFormulaSheets } from "./cfa-formula-sheets";

describe.each([1, 2] as const)("CFA Level %i formula sheet", (level) => {
  const sheet = cfaFormulaSheets[level];
  const formulas = sheet.topics.flatMap((topic) => topic.formulas);

  it("draws every formula", () => {
    for (const { latex } of formulas) expect(() => katex.renderToString(latex, { throwOnError: true })).not.toThrow();
  });

  it("leaves no raw TeX marks in the notes", () => {
    for (const formula of formulas) {
      for (const text of [formula.vars, formula.use, formula.trap]) {
        const drawn = renderToStaticMarkup(createElement(MathNote, { text: text ?? "" }));
        expect(drawn).not.toMatch(/[_^{}\\\\]/);
      }
    }
  });

  it("states its real size and keeps most of the paid PDF for the pass", () => {
    expect(new Set(formulas.map((formula) => formula.id)).size).toBe(formulas.length);
    expect(sheet.title).toContain(`${formulas.length} Key Formulas`);
    expect(formulas.length).toBeLessThan(sheet.pdfFormulaCount / 3);
  });
});
