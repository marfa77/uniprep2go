#!/usr/bin/env python3
"""Replace broken near-duplicate MCQ distractors in the French civic bank."""

from __future__ import annotations

import json
import re
from pathlib import Path

ROOT = Path(__file__).resolve().parents[1]
BANK = ROOT / "src/data/mock-exams/naturalisation-francaise-readiness-check.json"


def correct_text(question: dict) -> str:
    cid = question["correctOptionId"]
    return next(o["text"] for o in question["options"] if o["id"] == cid).strip()


def is_broken_options(options: list[dict]) -> bool:
    texts = [o["text"].strip() for o in options]
    if len(set(texts)) < len(texts):
        return True
    prefixes = [t.split("(")[0].strip() for t in texts if "(" in t]
    if len(prefixes) >= 3 and len(set(prefixes)) == 1:
        return True
    return False


def replacement_pool(question: dict, bank: list[dict]) -> list[str]:
    correct = correct_text(question)
    topic = question.get("topicId", "")
    out: list[str] = []
    for other in bank:
        if other["id"] == question["id"]:
            continue
        if topic and other.get("topicId") != topic:
            continue
        text = correct_text(other)
        if text == correct or text in out:
            continue
        if len(text) > 160:
            continue
        out.append(text)
    for other in bank:
        if other["id"] == question["id"]:
            continue
        text = correct_text(other)
        if text == correct or text in out:
            continue
        if len(text) > 160:
            continue
        out.append(text)
    return out


def rebuild_options(question: dict, pool: list[str]) -> None:
    correct = correct_text(question)
    distractors: list[str] = []
    for text in pool:
        if text == correct or text in distractors:
            continue
        distractors.append(text)
        if len(distractors) == 3:
            break
    while len(distractors) < 3:
        filler = f"Autre réponse — ne correspond pas à « {question['prompt'][:60]}… »"
        if filler not in distractors:
            distractors.append(filler)
    letters = ["a", "b", "c", "d"]
    import hashlib

    seed = int(hashlib.sha256(question["id"].encode()).hexdigest()[:8], 16)
    payload = [correct] + distractors
    for i in range(len(payload) - 1, 0, -1):
        seed = (seed * 1103515245 + 12345) & 0x7FFFFFFF
        j = seed % (i + 1)
        payload[i], payload[j] = payload[j], payload[i]
    question["options"] = [{"id": letters[i], "text": payload[i]} for i in range(4)]
    question["correctOptionId"] = next(
        letters[i] for i, t in enumerate(payload) if t == correct
    )


def main() -> None:
    bank: list[dict] = json.loads(BANK.read_text(encoding="utf-8"))
    fixed = 0
    for question in bank:
        if not is_broken_options(question["options"]):
            continue
        pool = replacement_pool(question, bank)
        if len(pool) < 3:
            continue
        rebuild_options(question, pool)
        fixed += 1
    BANK.write_text(json.dumps(bank, ensure_ascii=False, indent=2) + "\n", encoding="utf-8")
    print(json.dumps({"fixed": fixed, "total": len(bank)}))


if __name__ == "__main__":
    main()