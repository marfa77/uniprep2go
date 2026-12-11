"use client";

import katex from "katex";
import "katex/dist/katex.min.css";
import { FormulaContent, isFormulaTable } from "@/lib/mock-exams/formula-content";
import { needsMathRendering, normalizeDisplayMath } from "@/lib/mock-exams/question-content";

type FormulaBlockProps = {
  text: string;
  className?: string;
};

function typesetFormulaTex(tex: string, displayMode: boolean) {
  return katex.renderToString(tex.trim(), {
    displayMode,
    throwOnError: false,
    output: "html",
  });
}

function renderFormulaHtml(text: string): string {
  const normalized = normalizeDisplayMath(text);
  if (!needsMathRendering(normalized)) {
    return normalized;
  }
  const pattern = /\\\[([\s\S]+?)\\\]|\\\(([\s\S]+?)\\\)/g;
  let last = 0;
  let match: RegExpExecArray | null;
  let html = "";
  while ((match = pattern.exec(normalized))) {
    if (match.index > last) {
      html += normalized.slice(last, match.index);
    }
    const tex = match[1] ?? match[2] ?? "";
    html += typesetFormulaTex(tex, match[1] !== undefined);
    last = match.index + match[0].length;
  }
  if (last < normalized.length) html += normalized.slice(last);
  return html;
}

export function FormulaBlock({ text, className }: FormulaBlockProps) {
  if (isFormulaTable(text)) {
    return <FormulaContent text={text} className={className} />;
  }
  const html = renderFormulaHtml(text);
  return (
    <span
      className={className}
      dangerouslySetInnerHTML={{ __html: html }}
    />
  );
}