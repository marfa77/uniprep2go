"use client";

import katex from "katex";
import "katex/dist/katex.min.css";

function latexSource(text: string): { tex: string; displayMode: boolean } {
  const trimmed = text.trim();
  const display = trimmed.match(/^\$\$([\s\S]+)\$\$$/);
  if (display) return { tex: display[1].trim(), displayMode: true };
  const bracket = trimmed.match(/^\\\[([\s\S]+)\\\]$/);
  if (bracket) return { tex: bracket[1].trim(), displayMode: true };
  const inline = trimmed.match(/^\\\(([\s\S]+)\\\)$/);
  if (inline) return { tex: inline[1].trim(), displayMode: false };
  return { tex: trimmed, displayMode: false };
}

/** Draw a stored LaTeX formula. The carousel must not print the source. */
export function TypesetFormula({ text }: { text: string }) {
  const { tex, displayMode } = latexSource(text);
  const html = katex.renderToString(tex, {
    displayMode,
    throwOnError: false,
    output: "html",
  });
  return (
    <div
      className="mt-3 overflow-x-auto text-[#1F3A5F]"
      dangerouslySetInnerHTML={{ __html: html }}
    />
  );
}
