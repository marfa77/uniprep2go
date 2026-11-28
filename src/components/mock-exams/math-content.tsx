"use client";

import type { ReactNode } from "react";
import katex from "katex";
import "katex/dist/katex.min.css";
import { needsMathRendering, normalizeDisplayMath } from "@/lib/mock-exams/question-content";

type MathContentProps = {
  text: string;
  className?: string;
};

function typeset(tex: string, displayMode: boolean) {
  return katex.renderToString(tex.trim(), {
    displayMode,
    throwOnError: false,
    output: "html",
  });
}

/** Typeset on the server. The page must not contain the LaTeX source. */
export function MathContent({ text, className }: MathContentProps) {
  const normalized = normalizeDisplayMath(text);
  if (!needsMathRendering(normalized)) {
    return <span className={className}>{normalized}</span>;
  }

  const parts: ReactNode[] = [];
  const pattern = /\\\[([\s\S]+?)\\\]|\\\(([\s\S]+?)\\\)/g;
  let last = 0;
  let match: RegExpExecArray | null;
  let index = 0;
  while ((match = pattern.exec(normalized))) {
    if (match.index > last) parts.push(normalized.slice(last, match.index));
    const tex = match[1] ?? match[2] ?? "";
    parts.push(
      <span
        dangerouslySetInnerHTML={{ __html: typeset(tex, match[1] !== undefined) }}
        key={index}
      />,
    );
    index += 1;
    last = match.index + match[0].length;
  }
  if (last < normalized.length) parts.push(normalized.slice(last));

  return <span className={className}>{parts}</span>;
}
