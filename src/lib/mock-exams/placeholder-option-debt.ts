/**
 * Known placeholder-option counts in git fallback banks (from `postprocess-civic-mcq-options.py` filler).
 * CI fails if actual counts drift — remove a slug from this map once distractors are fully rewritten.
 *
 * TODO: clear civic filler debt (FR examen civique rewrite PR and sibling civic banks).
 */
export const PLACEHOLDER_OPTION_DEBT_BY_SLUG: Readonly<Record<string, number>> = {
  "naturalisation-francaise-readiness-check": 136,
  "leben-in-deutschland-readiness-check": 2,
  "life-in-the-uk-readiness-check": 33,
  "ccse-espana-readiness-check": 39,
  "canadian-citizenship-readiness-check": 39,
  "us-citizenship-readiness-check": 1,
  "australian-citizenship-readiness-check": 75,
};