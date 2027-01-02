#!/usr/bin/env node
/** Remove em-dash/appended distractor rationales and truncated ellipsis tails from option text. */
export function stripOptionLeak(text) {
  if (!text || typeof text !== "string") return text;
  let t = text.trim();
  const dash = t.search(/\s[—–]\s/);
  if (dash >= 0) t = t.slice(0, dash).trim();
  if (t.includes("…")) {
    const cut = t.indexOf("…");
    const head = t.slice(0, cut).trim();
    if (head.length >= 8) t = head.replace(/\s[—–-]\s*$/, "").trim();
  }
  return t;
}

export function stripQuestionOptions(q) {
  return {
    ...q,
    options: q.options.map((o) => ({ ...o, text: stripOptionLeak(o.text) })),
  };
}