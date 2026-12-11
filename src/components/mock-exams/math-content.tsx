"use client";

import { useEffect, useMemo, useState, type ReactNode } from "react";
import { needsMathRendering, normalizeDisplayMath } from "@/lib/mock-exams/question-content";

type MathContentProps = {
  text: string;
  className?: string;
};

function typesetWithKatex(katex: typeof import("katex").default, tex: string, displayMode: boolean) {
  return katex.renderToString(tex.trim(), {
    displayMode,
    throwOnError: false,
    output: "html",
  });
}

function buildMathNodes(normalized: string, typeset: (tex: string, displayMode: boolean) => string): ReactNode[] {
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
  return parts;
}

function MathContentTypeset({ text, className }: { text: string; className?: string }) {
  const [parts, setParts] = useState<ReactNode[] | null>(null);

  useEffect(() => {
    let cancelled = false;
    void (async () => {
      const katex = (await import("katex")).default;
      await import("katex/dist/katex.min.css");
      const nodes = buildMathNodes(text, (tex, displayMode) =>
        typesetWithKatex(katex, tex, displayMode),
      );
      if (!cancelled) setParts(nodes);
    })();
    return () => {
      cancelled = true;
    };
  }, [text]);

  if (!parts) {
    return <span className={className}>{text}</span>;
  }

  return <span className={className}>{parts}</span>;
}

/** Typeset on the server when possible; civic/text mocks lazy-load KaTeX only when needed. */
export function MathContent({ text, className }: MathContentProps) {
  const normalized = useMemo(() => normalizeDisplayMath(text), [text]);
  if (!needsMathRendering(normalized)) {
    return <span className={className}>{normalized}</span>;
  }

  return <MathContentTypeset className={className} text={normalized} />;
}