/** MCQ distractor filler from `scripts/postprocess-civic-mcq-options.py` when the pool runs dry. */
export const PLACEHOLDER_OPTION_TEXT_RE = /Not this fact|variant \d+ for item/i;

export function optionTextHasPlaceholder(text: string): boolean {
  return PLACEHOLDER_OPTION_TEXT_RE.test(text);
}