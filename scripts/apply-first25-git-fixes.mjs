#!/usr/bin/env node
/**
 * Apply ops/first25-fixes-*.json edits to git mock bank files.
 * Fails on any old_text mismatch or structural inconsistency (no partial apply).
 *
 * Usage: node scripts/apply-first25-git-fixes.mjs [--manifest path] [--dry-run]
 */

import { readFileSync, writeFileSync } from "node:fs";
import { resolve, dirname } from "node:path";
import { fileURLToPath } from "node:url";

const __dirname = dirname(fileURLToPath(import.meta.url));
const repoRoot = resolve(__dirname, "..");

const args = process.argv.slice(2);
let manifestPath = resolve(repoRoot, "ops/first25-fixes-2026-12-17.json");
let dryRun = false;
for (let i = 0; i < args.length; i++) {
  if (args[i] === "--manifest" && args[i + 1]) {
    manifestPath = resolve(repoRoot, args[++i]);
  } else if (args[i] === "--dry-run") {
    dryRun = true;
  }
}

const manifest = JSON.parse(readFileSync(manifestPath, "utf8"));
const edits = manifest.edits;
if (!Array.isArray(edits) || edits.length === 0) {
  console.error("No edits in manifest");
  process.exit(1);
}

/**
 * @param {Record<string, unknown>} question
 * @param {string} field
 * @param {string | null | undefined} expectedOld
 * @param {string | undefined} optionId
 * @param {string | undefined} op
 */
function readField(question, field, expectedOld, optionId, op) {
  if (field === "prompt" || field === "explanation" || field === "correctOptionId") {
    const v = question[field];
    if (typeof v !== "string") {
      throw new Error(`Expected string at ${field}, got ${typeof v}`);
    }
    return v;
  }
  if (field.startsWith("distractorExplanations.")) {
    const key = field.slice("distractorExplanations.".length);
    const de = question.distractorExplanations;
    const record =
      de && typeof de === "object" ? /** @type {Record<string, unknown>} */ (de) : {};
    const v = record[key];
    if (op === "add" || expectedOld === null) {
      if (v !== undefined && v !== null) {
        throw new Error(`Expected absent ${field}, got ${JSON.stringify(v)}`);
      }
      return null;
    }
    if (op === "remove" || expectedOld !== null) {
      if (typeof v !== "string") {
        throw new Error(`Expected string at ${field}, got ${typeof v}`);
      }
      return v;
    }
    if (typeof v !== "string") {
      throw new Error(`Expected string at ${field}, got ${typeof v}`);
    }
    return v;
  }
  const optMatch = /^options\[([a-d])\]\.text$/.exec(field);
  if (optMatch) {
    const letter = optMatch[1];
    if (optionId && optionId !== letter) {
      throw new Error(`field ${field} disagrees with option_id ${optionId}`);
    }
    const options = question.options;
    if (!Array.isArray(options)) {
      throw new Error("Missing options array");
    }
    const opt = options.find(
      (o) => o && typeof o === "object" && /** @type {{ id?: string }} */ (o).id === letter,
    );
    if (!opt || typeof opt !== "object") {
      throw new Error(`Option ${letter} not found`);
    }
    const text = /** @type {{ text?: unknown }} */ (opt).text;
    if (typeof text !== "string") {
      throw new Error(`Expected string at options[${letter}].text`);
    }
    return text;
  }
  throw new Error(`Unsupported field: ${field}`);
}

/**
 * @param {Record<string, unknown>} question
 * @param {string} field
 * @param {string | null} newText
 * @param {string | undefined} optionId
 * @param {string | undefined} op
 */
function writeField(question, field, newText, optionId, op) {
  if (field === "prompt" || field === "explanation" || field === "correctOptionId") {
    question[field] = newText;
    return;
  }
  if (field.startsWith("distractorExplanations.")) {
    const key = field.slice("distractorExplanations.".length);
    if (!question.distractorExplanations || typeof question.distractorExplanations !== "object") {
      if (op === "add" && newText) {
        question.distractorExplanations = { [key]: newText };
        return;
      }
      throw new Error("Missing distractorExplanations");
    }
    const record = /** @type {Record<string, string>} */ (question.distractorExplanations);
    if (op === "remove" || newText === null) {
      delete record[key];
      return;
    }
    record[key] = newText;
    return;
  }
  const optMatch = /^options\[([a-d])\]\.text$/.exec(field);
  if (optMatch) {
    const letter = optMatch[1];
    if (optionId && optionId !== letter) {
      throw new Error(`field ${field} disagrees with option_id ${optionId}`);
    }
    const options = question.options;
    if (!Array.isArray(options)) {
      throw new Error("Missing options array");
    }
    const opt = options.find(
      (o) => o && typeof o === "object" && /** @type {{ id?: string }} */ (o).id === letter,
    );
    if (!opt || typeof opt !== "object") {
      throw new Error(`Option ${letter} not found`);
    }
    /** @type {{ text: string }} */ (opt).text = newText;
    return;
  }
  throw new Error(`Unsupported field: ${field}`);
}

/** @type {Map<string, typeof edits>} */
const byFile = new Map();
for (const edit of edits) {
  const list = byFile.get(edit.file) ?? [];
  list.push(edit);
  byFile.set(edit.file, list);
}

/** @type {Map<string, unknown[]>} */
const bankCache = new Map();
function loadBank(relPath) {
  let bank = bankCache.get(relPath);
  if (!bank) {
    const absPath = resolve(repoRoot, relPath);
    bank = JSON.parse(readFileSync(absPath, "utf8"));
    if (!Array.isArray(bank)) {
      throw new Error(`${relPath} is not a JSON array`);
    }
    bankCache.set(relPath, bank);
  }
  return bank;
}

const mismatches = [];

for (const edit of edits) {
  const { file: relPath, question_id, git_index, field, old: oldText, option_id, op } = edit;
  try {
    const bank = loadBank(relPath);
    if (git_index < 0 || git_index >= bank.length) {
      mismatches.push(`${relPath} git_index ${git_index} out of range for ${question_id}`);
      continue;
    }
    const question = /** @type {Record<string, unknown>} */ (bank[git_index]);
    if (!question || typeof question !== "object") {
      mismatches.push(`${relPath} git_index ${git_index}: not an object`);
      continue;
    }
    if (question.id !== question_id) {
      mismatches.push(
        `${relPath} git_index ${git_index}: expected id ${question_id}, got ${question.id}`,
      );
      continue;
    }
    const current = readField(question, field, oldText, option_id, op);
    if (current !== oldText) {
      mismatches.push(
        `${relPath} ${question_id} ${field}: old text mismatch.\n  expected old: ${JSON.stringify(oldText)}\n  git has:      ${JSON.stringify(current)}`,
      );
    }
  } catch (err) {
    const message = err instanceof Error ? err.message : String(err);
    mismatches.push(`${relPath} ${question_id} ${field}: ${message}`);
  }
}

if (mismatches.length > 0) {
  console.error(`ABORT: ${mismatches.length} mismatch(es). No files written.\n`);
  for (const m of mismatches) {
    console.error(m);
    console.error("---");
  }
  process.exit(2);
}

let applied = 0;
const changedFiles = new Set();

for (const edit of edits) {
  const { file: relPath, git_index, field, new: newText, option_id, op } = edit;
  const bank = loadBank(relPath);
  const question = /** @type {Record<string, unknown>} */ (bank[git_index]);
  if (!dryRun) {
    writeField(question, field, newText, option_id, op);
  }
  applied++;
  changedFiles.add(relPath);
}

if (!dryRun) {
  for (const relPath of changedFiles) {
    const bank = bankCache.get(relPath);
    const absPath = resolve(repoRoot, relPath);
    writeFileSync(absPath, `${JSON.stringify(bank, null, 2)}\n`, "utf8");
  }
}

console.log(
  JSON.stringify(
    {
      dryRun,
      editsInManifest: edits.length,
      applied,
      mismatchCount: 0,
      changedFileCount: changedFiles.size,
      changedFiles: [...changedFiles].sort(),
    },
    null,
    2,
  ),
);