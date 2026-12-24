import type { ExamFactsFields } from "@/lib/exam-facts";
import { getExamFactsProfileForDeck } from "@/lib/exam-facts";
import type { MockExamConfig } from "./types";

export type OfficialFormatSpecs = {
  questionCount?: number;
  durationMinutes?: number;
  passPercent?: number;
  sourceHint: string;
};

const PLACEHOLDER_OFFICIAL_FORMAT_RE =
  /^Timed multiple-choice knowledge assessment;\s*verify/i;

export function isPlaceholderOfficialFormat(officialFormat: string | undefined): boolean {
  if (!officialFormat?.trim()) return true;
  const trimmed = officialFormat.trim();
  if (PLACEHOLDER_OFFICIAL_FORMAT_RE.test(trimmed)) return true;
  if (/verify the current official outline/i.test(trimmed) && !/\d/.test(trimmed)) return true;
  return false;
}

function parseFirstInteger(text: string | undefined): number | undefined {
  if (!text?.trim()) return undefined;
  const match = text.match(/(\d[\d,]*)/);
  if (!match) return undefined;
  const n = Number(match[1]!.replace(/,/g, ""));
  return Number.isFinite(n) ? n : undefined;
}

/** Parse minutes from official time_limit strings; returns undefined when ambiguous multi-session text can't be reduced safely. */
export function parseOfficialDurationMinutes(timeLimit: string | undefined): number | undefined {
  if (!timeLimit?.trim()) return undefined;
  const t = timeLimit.toLowerCase();
  const maximumMinutes = t.match(/maximum\s+(\d+)\s*minutes?/);
  if (maximumMinutes) {
    return Number(maximumMinutes[1]);
  }
  const totalHours = t.match(/(\d+(?:\.\d+)?)\s*hours?\s+(\d+)\s*minutes?/);
  if (totalHours) {
    return Math.round(Number(totalHours[1]) * 60 + Number(totalHours[2]));
  }
  const hoursOnly = t.match(/(\d+(?:\.\d+)?)\s*hours?(?!\s*\d)/);
  if (hoursOnly && !/two\s+\d+-minute sessions/i.test(timeLimit)) {
    return Math.round(Number(hoursOnly[1]) * 60);
  }
  const minutes = t.match(/(\d+)\s*minutes?/);
  if (minutes && !/two\s+\d+-minute sessions/i.test(timeLimit)) {
    return Number(minutes[1]);
  }
  return undefined;
}

function parseOfficialPassPercent(passingScore: string | undefined): number | undefined {
  if (!passingScore?.trim()) return undefined;
  const p = passingScore.trim();
  if (/no fixed|not published|scaled|mps|equated|varies|set by|cut score/i.test(p)) return undefined;
  const pct = p.match(/(\d{1,3})\s*%/);
  if (pct) {
    const n = Number(pct[1]);
    return n >= 1 && n <= 100 ? n : undefined;
  }
  const plain = p.match(/^(\d{2,3})$/);
  if (plain) {
    const n = Number(plain[1]);
    return n >= 50 && n <= 100 ? n : undefined;
  }
  const ofPattern = p.match(/(\d+)\s+of\s+(\d+)/i);
  if (ofPattern) {
    const num = Number(ofPattern[1]);
    const den = Number(ofPattern[2]);
    if (den > 0) return Math.round((num / den) * 100);
  }
  return undefined;
}

/**
 * Fact strings often append our own mock's numbers ("Set by the state; UniPrep
 * diagnostic is 75 minutes"). Parse only the official part before any UniPrep
 * mention, and skip fields that say there is no national form, so pages do not
 * claim "Matches the official format" from our own numbers.
 */
const NO_NATIONAL_FORM_RE = /\bno (single )?national\b|\bset by (the|each) state\b|\bvaries by state\b/i;

function officialOnly(value: string | undefined): string | undefined {
  if (!value) return undefined;
  const cut = value.search(/uniprep/i);
  const official = cut >= 0 ? value.slice(0, cut) : value;
  if (NO_NATIONAL_FORM_RE.test(official)) return undefined;
  return official.trim() || undefined;
}

export function officialSpecsFromExamFacts(
  facts: ExamFactsFields | null | undefined,
): OfficialFormatSpecs | null {
  if (!facts) return null;
  const scoredCount = parseFirstInteger(officialOnly(facts.scored_count));
  const totalCount = parseFirstInteger(officialOnly(facts.question_count));
  const questionCountField = officialOnly(facts.question_count) ?? "";
  const hasPretestUnscored = /\b(pretest|unscored)\b/i.test(questionCountField);
  const questionCount =
    scoredCount !== undefined &&
    totalCount !== undefined &&
    totalCount > scoredCount &&
    hasPretestUnscored
      ? totalCount
      : (scoredCount ?? totalCount);
  const durationMinutes = parseOfficialDurationMinutes(officialOnly(facts.time_limit));
  const passPercent = parseOfficialPassPercent(officialOnly(facts.passing_score));
  if (!questionCount && !durationMinutes && passPercent === undefined) return null;
  const sourceHint = facts.administered_by?.trim() || facts.exam_name?.trim() || "official source";
  return { questionCount, durationMinutes, passPercent, sourceHint };
}

export function mockSessionMatchesOfficialFormat(
  config: Pick<MockExamConfig, "questionCount" | "durationMinutes" | "passRule">,
  specs: OfficialFormatSpecs,
): boolean {
  if (specs.questionCount !== undefined && specs.questionCount !== config.questionCount) return false;
  if (specs.durationMinutes !== undefined && specs.durationMinutes !== config.durationMinutes) return false;
  if (specs.passPercent !== undefined && specs.passPercent !== config.passRule.passPercent) return false;
  return (
    specs.questionCount !== undefined ||
    specs.durationMinutes !== undefined ||
    specs.passPercent !== undefined
  );
}

function formatOfficialSegment(specs: OfficialFormatSpecs): string {
  const parts: string[] = [];
  if (specs.questionCount !== undefined) parts.push(`${specs.questionCount} questions`);
  if (specs.durationMinutes !== undefined) parts.push(`${specs.durationMinutes} minutes`);
  if (specs.passPercent !== undefined) parts.push(`${specs.passPercent}%`);
  const core = parts.join(" / ");
  if (!specs.sourceHint) return core;
  return core ? `${core} (${specs.sourceHint})` : specs.sourceHint;
}

export function buildMockOfficialSourceTrustBody(input: {
  config: MockExamConfig;
  officialFormat?: string;
  examFacts?: ExamFactsFields | null;
  certifier?: string;
}): string {
  const { config } = input;
  const officialFormat = input.officialFormat;
  const specs = officialSpecsFromExamFacts(input.examFacts);

  if (isPlaceholderOfficialFormat(officialFormat) && !specs) {
    return (
      "Official format: not verified yet. Topic weights are modeled on published outlines where available. " +
      "Questions are original UniPrep2Go study aids — not leaked official items."
    );
  }

  if (specs && mockSessionMatchesOfficialFormat(config, specs)) {
    const certifier = input.certifier?.trim();
    return (
      "Matches the official format. " +
      (certifier
        ? `Topic weights, timing, and pass rules follow published ${certifier} outlines. `
        : "Topic weights, timing, and pass rules follow published exam outlines. ") +
      "Questions are original UniPrep2Go study aids — not leaked official items."
    );
  }

  if (specs) {
    const passPart =
      config.passRule.passPercent !== undefined
        ? ` with ${config.passRule.passPercent}% readiness target`
        : "";
    return (
      `Unofficial practice: our ${config.questionCount}-question, ${config.durationMinutes}-minute mock${passPart}; ` +
      (/varies by credential/i.test(input.examFacts?.passing_score ?? "")
        ? `official exams differ by credential (most are ${formatOfficialSegment({ ...specs, sourceHint: "" })}). `
        : `the official exam is ${formatOfficialSegment(specs)}. `) +
      "Questions are original UniPrep2Go study aids — not leaked official items."
    );
  }

  const certifier = input.certifier?.trim();
  return (
    `Unofficial practice: our ${config.questionCount}-question, ${config.durationMinutes}-minute mock` +
    ` with ${config.passRule.passPercent}% readiness target. ` +
    (certifier
      ? `Confirm official timing and pass rules on published ${certifier} outlines. `
      : "Confirm official timing and pass rules on the certifying body's site. ") +
    "Questions are original UniPrep2Go study aids — not leaked official items."
  );
}

export function buildMockOfficialSourceTrustStripForConfig(
  config: MockExamConfig,
  options: { officialFormat?: string; certifier?: string },
): string {
  const facts = config.linkedDeckSlug
    ? getExamFactsProfileForDeck(config.linkedDeckSlug)?.exam_facts
    : null;
  return buildMockOfficialSourceTrustBody({
    config,
    officialFormat: options.officialFormat,
    examFacts: facts,
    certifier: options.certifier,
  });
}