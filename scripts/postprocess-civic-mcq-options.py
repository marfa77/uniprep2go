#!/usr/bin/env python3
"""Rebuild civic mock MCQ distractors: same-topic pool, BAMF options (LiD), fixed number variants."""

from __future__ import annotations

import argparse
import hashlib
import json
import re
from collections import defaultdict
from pathlib import Path

ROOT = Path(__file__).resolve().parents[1]
BANK_DIR = ROOT / "src/data/mock-exams"
STUDY_DIR = ROOT / "src/data/study"
BAMF_CATALOG = ROOT / "scripts/data/bamf-lid-catalog.json"

CIVIC_SLUGS = [
    "leben-in-deutschland-readiness-check",
    "canadian-citizenship-readiness-check",
    "life-in-the-uk-readiness-check",
    "australian-citizenship-readiness-check",
    "ccse-espana-readiness-check",
    "us-citizenship-readiness-check",
    "naturalisation-francaise-readiness-check",
]

STUDY_BY_SLUG: dict[str, str] = {
    "leben-in-deutschland-readiness-check": "leben-in-deutschland-anki-deck",
    "canadian-citizenship-readiness-check": "canadian-citizenship-anki-deck",
    "life-in-the-uk-readiness-check": "life-in-the-uk-anki-deck",
    "australian-citizenship-readiness-check": "australian-citizenship-anki-deck",
    "us-citizenship-readiness-check": "us-citizenship-anki-deck",
    "naturalisation-francaise-readiness-check": "naturalisation-francaise-anki-deck",
}

# Other-country names that must not appear as distractors (lower case).
FORBIDDEN_COUNTRY: dict[str, tuple[str, ...]] = {
    "life-in-the-uk-readiness-check": (
        "australia",
        "australian",
        "canada",
        "canadian",
        "united states",
        "american",
    ),
    "canadian-citizenship-readiness-check": ("australia", "australian"),
    "australian-citizenship-readiness-check": (
        "canada",
        "canadian",
        "united states",
        "american",
    ),
    "us-citizenship-readiness-check": (
        "australia",
        "australian",
        "canada",
        "canadian",
        "united kingdom",
        "british",
        "england",
    ),
    "naturalisation-francaise-readiness-check": (
        "australia",
        "australian",
        "canada",
        "canadian",
        "united kingdom",
        "british",
        "united states",
        "american",
        "germany",
        "german",
    ),
    "leben-in-deutschland-readiness-check": (
        "australia",
        "australian",
        "united kingdom",
        "british",
        "united states",
        "american",
        "france",
        "français",
    ),
    "ccse-espana-readiness-check": (
        "australia",
        "canadian",
        "united kingdom",
        "british",
        "united states",
        "american",
        "germany",
        "german",
    ),
}

BROKEN_SPACED_NUM = re.compile(r"\d{1,3} \d(?!\d)")
CONTENT_WORD = re.compile(
    r"[a-zàâäáåãæçéèêëíìîïñóòôöõœúùûüýÿßąćęłńóśźż]{4,}", re.I
)
TOKEN_RE = re.compile(
    r"[a-zàâäáåãæçéèêëíìîïñóòôöõœúùûüýÿßąćęłńóśźż0-9]+", re.I
)
YEAR_TOKEN = re.compile(r"\b(1[0-9]{3}|[1-9][0-9]{0,2}\s*AD|[1-9][0-9]{0,2}\s*BC)\b", re.I)

YES_NO_RE = re.compile(
    r"^(ja|nein|oui|non|yes|no|s[ìi]|ano|ne|tak|nie)\b", re.I
)


def fold(text: str) -> str:
    return re.sub(r"\s+", " ", (text or "").strip().lower())


def norm_key(text: str) -> str:
    t = fold(text)
    t = t.replace("ß", "ss").replace("…", "...")
    t = re.sub(r"[^\w\s]", " ", t, flags=re.UNICODE)
    return re.sub(r"\s+", " ", t).strip()


def content_words(text: str) -> set[str]:
    return {w.lower() for w in CONTENT_WORD.findall(text or "")}


def stable_shuffle(items: list, seed: str) -> list:
    copy = list(items)
    h = hashlib.sha256(seed.encode()).digest()
    state = int.from_bytes(h[:8], "big")

    def rnd() -> float:
        nonlocal state
        state = (1664525 * state + 1013904223) & 0xFFFFFFFF
        return state / 0x100000000

    for i in range(len(copy) - 1, 0, -1):
        j = int(rnd() * (i + 1))
        copy[i], copy[j] = copy[j], copy[i]
    return copy


def answer_shape(text: str) -> str:
    t = (text or "").strip()
    if YES_NO_RE.search(t):
        return "yes_no"
    if re.search(r"\d", t):
        return "numeric"
    if len(t) <= 48 and "," not in t:
        return "short"
    return "long"


def format_thousands(n: int, template: str) -> str:
    """Match spacing style from template (e.g. 8 000 vs 8000)."""
    if re.search(r"\d{1,3} \d{3}", template):
        return f"{n:,}".replace(",", " ")
    return str(n)


def whole_numbers_in(text: str) -> list[tuple[str, int]]:
    """Return (matched substring, int value) for spaced or plain integers."""
    found: list[tuple[str, int]] = []
    for m in re.finditer(r"\d{1,3}(?: \d{3})+|\d+", text):
        raw = m.group(0)
        val = int(raw.replace(" ", ""))
        if val > 1:
            found.append((raw, val))
    return found


def perturb_value(val: int, salt: str) -> int:
    h = int(hashlib.sha256(salt.encode()).hexdigest()[:8], 16)
    deltas = [0.85, 0.9, 1.1, 1.15, 0.75, 1.25]
    d = deltas[h % len(deltas)]
    alt = max(2, int(round(val * d)))
    if alt == val:
        alt = val + (3 if h % 2 else -3)
    if alt <= 0:
        alt = val + 5
    return alt


def fix_broken_spaced_numbers(text: str, correct: str, qid: str) -> str:
    if not BROKEN_SPACED_NUM.search(text):
        return text
    nums = whole_numbers_in(correct)
    if not nums:
        return text
    raw, val = nums[0]
    alt = perturb_value(val, f"{qid}:fix:{text}")
    repl = format_thousands(alt, raw)
    return BROKEN_SPACED_NUM.sub(repl, text, count=1)


def near_miss_distractors(correct: str, qid: str, pool: list[str]) -> list[str]:
    out: list[str] = []
    text = correct
    if YES_NO_RE.search(text):
        for pattern, flip in (
            (re.compile(r"^(ja)\b", re.I), "Nein"),
            (re.compile(r"^(nein)\b", re.I), "Ja"),
            (re.compile(r"^(oui)\b", re.I), "Non"),
            (re.compile(r"^(non)\b", re.I), "Oui"),
            (re.compile(r"^(yes)\b", re.I), "No"),
            (re.compile(r"^(no)\b", re.I), "Yes"),
        ):
            if pattern.search(text):
                rest = re.sub(r"^\S+\s*", "", text, count=1).strip()
                out.append(f"{flip} {rest}".strip() if rest else flip)
                break
    for raw, val in whole_numbers_in(text):
        for i in range(3):
            alt = perturb_value(val, f"{qid}:num:{i}:{raw}")
            cand = text.replace(raw, format_thousands(alt, raw), 1)
            if cand != text:
                out.append(cand)
    for year in YEAR_TOKEN.findall(text):
        parsed = int(re.search(r"\d+", year).group())  # type: ignore[union-attr]
        for delta in (-11, -7, 7, 11, 15):
            alt = str(parsed + delta)
            cand = re.sub(rf"\b{re.escape(year)}\b", alt, text, count=1)
            if cand != text:
                out.append(cand)
    for p in pool:
        if p != correct and answer_shape(p) == answer_shape(correct):
            out.append(p)
        if len(out) >= 8:
            break
    seen = {fold(correct)}
    unique: list[str] = []
    for item in out:
        k = fold(item)
        if k in seen:
            continue
        seen.add(k)
        unique.append(item.strip())
    return unique


def load_study_pool(slug: str) -> dict[str, list[str]]:
    deck_slug = STUDY_BY_SLUG.get(slug)
    if not deck_slug:
        return {}
    path = STUDY_DIR / f"{deck_slug}.json"
    if not path.exists():
        return {}
    data = json.loads(path.read_text(encoding="utf-8"))
    by_topic: dict[str, list[str]] = defaultdict(list)
    for card in data.get("cards") or []:
        topic = fold((card.get("topic") or "general").replace("-", " "))
        back = (card.get("back") or card.get("example") or "").strip()
        if back:
            by_topic[topic].append(back)
    return by_topic


def topic_key(slug: str, topic_id: str) -> str:
    return fold(topic_id.replace("-", " "))


def load_bamf_index() -> list[dict]:
    if not BAMF_CATALOG.exists():
        return []
    return json.loads(BAMF_CATALOG.read_text(encoding="utf-8")).get("entries") or []


def match_bamf(
    question: dict, correct: str, bamf_entries: list[dict]
) -> dict | None:
    nc = norm_key(correct)
    prompt_f = norm_key(question["prompt"])
    cands = []
    for entry in bamf_entries:
        opts = [norm_key(o) for o in entry["options"]]
        if nc not in opts and not any(nc in o or o in nc for o in opts if len(o) > 5):
            continue
        ep = norm_key(entry["prompt"])
        score = 0
        if prompt_f == ep:
            score += 100
        elif prompt_f[:35] in ep or ep[:35] in prompt_f:
            score += 40
        pw = content_words(question["prompt"])
        ew = content_words(entry["prompt"])
        score += len(pw & ew)
        cands.append((score, entry))
    if not cands:
        return None
    cands.sort(key=lambda x: x[0], reverse=True)
    best_score, best = cands[0]
    if best_score < 8 and len(cands) > 1:
        return None
    return best


def forbidden_country_hit(slug: str, text: str) -> bool:
    low = text.lower()
    for term in FORBIDDEN_COUNTRY.get(slug, ()):
        if term in low:
            return True
    return False


def guard_violations(
    slug: str, question: dict, correct_map: dict[str, str]
) -> list[str]:
    """Mirror src/lib/civic-mcq-guards.ts for one question."""
    issues: list[str] = []
    if question.get("officialOptions"):
        return issues
    prompt_w = content_words(question["prompt"])
    for o in question["options"]:
        if o["id"] == question["correctOptionId"]:
            continue
        nk = norm_key(o["text"])
        src = correct_map.get(nk) if len(nk) >= 12 else None
        if src and src != question["id"]:
            if not (content_words(o["text"]) & prompt_w):
                issues.append(f"borrowed<{src}>")
        if BROKEN_SPACED_NUM.search(o["text"]):
            issues.append("broken-number")
        if forbidden_country_hit(slug, o["text"]):
            issues.append("wrong-country")
    folded = [fold(o["text"]) for o in question["options"]]
    if len(set(folded)) < len(folded):
        issues.append("duplicate-option")
    return issues


def pick_distractors(
    slug: str,
    question: dict,
    correct: str,
    topic_pool: list[str],
    bank_correct_by_topic: dict[str, list[str]],
    forbidden_correct_keys: set[str],
    correct_map: dict[str, str],
    attempt: int = 0,
) -> list[str]:
    shape = answer_shape(correct)
    prompt_w = content_words(question["prompt"])
    # Never pull distractors from other questions' correct answers — study deck + near-miss only.
    filtered: list[str] = []
    for text in topic_pool:
        if fold(text) == fold(correct):
            continue
        nk = norm_key(text)
        if nk in forbidden_correct_keys:
            continue
        if len(nk) >= 12 and nk in correct_map and correct_map[nk] != question["id"]:
            if not (content_words(text) & prompt_w):
                continue
        if answer_shape(text) != shape and shape in ("yes_no", "numeric"):
            continue
        if forbidden_country_hit(slug, text):
            continue
        filtered.append(text)
    raw_pool = list(dict.fromkeys(filtered))
    chosen: list[str] = []
    for try_i in range(12):
        seed_id = f"{question['id']}:a{attempt}:{try_i}"
        pool = near_miss_distractors(correct, seed_id, raw_pool) + raw_pool
        chosen = []
        seen = {fold(correct), norm_key(correct)}
        for text in stable_shuffle(pool, f"{seed_id}:topic"):
            if norm_key(text) in forbidden_correct_keys:
                continue
            nk = norm_key(text)
            if len(nk) >= 12 and correct_map.get(nk) and correct_map[nk] != question["id"]:
                if not (content_words(text) & prompt_w):
                    continue
            k = fold(text)
            if k in seen:
                continue
            seen.add(k)
            seen.add(norm_key(text))
            chosen.append(text)
            if len(chosen) == 3:
                break
        if len(chosen) == 3:
            break
    if not chosen:
        seen = {fold(correct), norm_key(correct)}
    extra_salt = 0
    while len(chosen) < 3 and extra_salt < 20:
        extra_salt += 1
        for text in near_miss_distractors(correct, f"{question['id']}:pad{extra_salt}", raw_pool):
            if norm_key(text) in forbidden_correct_keys:
                continue
            if fold(text) in seen:
                continue
            seen.add(fold(text))
            chosen.append(text)
            if len(chosen) == 3:
                break
    while len(chosen) < 3:
        # Do not ship new fillers — `npm run check:live-mock-placeholders` fails on this pattern.
        filler = f"(Not this fact.) variant {len(chosen) + 1} for item {question['id'][-4:]}"
        if fold(filler) not in seen and norm_key(filler) not in forbidden_correct_keys:
            chosen.append(filler)
            seen.add(fold(filler))
    return chosen[:3]


def distractor_note(slug: str, prompt: str, wrong: str, correct: str) -> str:
    if "leben" in slug:
        return f"„{wrong}“ beantwortet diese Frage nicht. Gemeint ist: {correct}."
    if "francaise" in slug:
        return f"« {wrong} » ne répond pas à la question. Bonne réponse : {correct}."
    if "ccse" in slug or "espana" in slug:
        return f"«{wrong}» no responde a esta pregunta. La respuesta correcta es: {correct}."
    return f"“{wrong}” does not answer: “{prompt[:80]}…”. The handbook fact is: {correct}."


def rebuild_question(
    slug: str,
    question: dict,
    *,
    topic_study_pool: dict[str, list[str]],
    bank_correct_by_topic: dict[str, list[str]],
    bamf_entries: list[dict],
    correct_map: dict[str, str],
    attempt: int = 0,
) -> tuple[dict, bool]:
    correct = next(o["text"] for o in question["options"] if o["id"] == question["correctOptionId"])
    topic_k = topic_key(slug, question.get("topicId") or "general")
    study_pool = topic_study_pool.get(topic_k, [])

    bamf = match_bamf(question, correct, bamf_entries) if slug == "leben-in-deutschland-readiness-check" else None
    used_bamf = False
    texts: list[str]
    nc = norm_key(correct)
    if bamf and any(norm_key(t) == nc or nc in norm_key(t) or norm_key(t) in nc for t in bamf["options"]):
        texts = list(bamf["options"])
        used_bamf = True
    else:
        forbidden_keys = {
            k for k, qid in correct_map.items() if qid != question["id"]
        }
        texts = [correct] + pick_distractors(
            slug,
            question,
            correct,
            study_pool,
            bank_correct_by_topic,
            forbidden_keys,
            correct_map,
            attempt,
        )

    texts = [fix_broken_spaced_numbers(t, correct, question["id"]) for t in texts]

    seen_norm = set()
    deduped: list[str] = []
    for t in texts:
        k = fold(t)
        if k in seen_norm:
            continue
        seen_norm.add(k)
        deduped.append(t.strip())
    if len(deduped) < 4:
        return question, False

    letters = ["a", "b", "c", "d"]
    payload = deduped[:4]
    shuffled = stable_shuffle(payload, f"{slug}:{question['id']}:opts-v4")
    options = [{"id": letters[i], "text": shuffled[i]} for i in range(4)]
    nc = norm_key(correct)
    correct_idx = next(
        (
            i
            for i, t in enumerate(shuffled)
            if norm_key(t) == nc or nc in norm_key(t) or norm_key(t) in nc
        ),
        None,
    )
    if correct_idx is None:
        return question, False
    correct_id = letters[correct_idx]

    rebuilt = {k: v for k, v in question.items() if k != "officialOptions"}
    rebuilt.update({
        "options": options,
        "correctOptionId": correct_id,
    })
    if used_bamf:
        rebuilt["officialOptions"] = True
    rebuilt.update({
        "explanation": question.get("explanation") or correct,
        "distractorExplanations": {
            o["id"]: distractor_note(slug, question["prompt"], o["text"], correct)
            for o in options
            if o["id"] != correct_id
        },
        "sourceNote": (
            "Prep2Go Naturalization banks — MCQ distractors rebuilt 2026-12-06 "
            "(same-topic / BAMF Gesamtfragenkatalog for LiD where matched). Independent diagnostic."
        ),
    })
    if guard_violations(slug, rebuilt, correct_map):
        return question, False
    return rebuilt, True


def needs_rebuild(
    slug: str, question: dict, correct_map: dict[str, str]
) -> bool:
    prompt_w = content_words(question["prompt"])
    for o in question["options"]:
        if o["id"] == question["correctOptionId"]:
            continue
        if forbidden_country_hit(slug, o["text"]):
            return True
        if BROKEN_SPACED_NUM.search(o["text"]):
            return True
        nk = norm_key(o["text"])
        if len(nk) >= 12 and nk in correct_map and correct_map[nk] != question["id"]:
            if not (prompt_w & content_words(o["text"])):
                return True
    texts = [fold(o["text"]) for o in question["options"]]
    if len(set(texts)) < len(texts):
        return True
    return False


def bank_guard_count(slug: str, bank: list[dict]) -> tuple[int, list[str]]:
    correct_map: dict[str, str] = {}
    for q in bank:
        correct = next(
            o["text"] for o in q["options"] if o["id"] == q["correctOptionId"]
        )
        nk = norm_key(correct)
        if len(nk) >= 12:
            correct_map.setdefault(nk, q["id"])
    bad: list[str] = []
    for q in bank:
        if guard_violations(slug, q, correct_map):
            bad.append(q["id"])
    return len(bad), bad


def process_slug(slug: str, *, force: bool = False) -> dict:
    path = BANK_DIR / f"{slug}.json"
    bank: list[dict] = json.loads(path.read_text(encoding="utf-8"))
    correct_map: dict[str, str] = {}
    for q in bank:
        for o in q["options"]:
            if o["id"] == q["correctOptionId"]:
                nk = norm_key(o["text"])
                if len(nk) >= 12:
                    correct_map.setdefault(nk, q["id"])

    topic_study = load_study_pool(slug)
    by_topic: dict[str, list[str]] = defaultdict(list)
    for q in bank:
        c = next(o["text"] for o in q["options"] if o["id"] == q["correctOptionId"])
        by_topic[topic_key(slug, q.get("topicId") or "general")].append(c)

    bamf_entries = load_bamf_index() if slug == "leben-in-deutschland-readiness-check" else []

    fixed = 0
    skipped = 0
    flagged: list[str] = []
    out: list[dict] = []
    for q in bank:
        if force or needs_rebuild(slug, q, correct_map):
            rebuilt = q
            ok = False
            for attempt in range(10):
                rebuilt, ok = rebuild_question(
                    slug,
                    q,
                    topic_study_pool=topic_study,
                    bank_correct_by_topic=by_topic,
                    bamf_entries=bamf_entries,
                    correct_map=correct_map,
                    attempt=attempt,
                )
                if ok:
                    break
            if ok:
                fixed += 1
                out.append(rebuilt)
            else:
                skipped += 1
                flagged.append(q["id"])
                out.append(q)
        else:
            out.append(q)

    for _round in range(12):
        n_bad, bad_ids = bank_guard_count(slug, out)
        if n_bad == 0:
            break
        bad_set = set(bad_ids)
        correct_map = {}
        for q in out:
            correct = next(
                o["text"] for o in q["options"] if o["id"] == q["correctOptionId"]
            )
            nk = norm_key(correct)
            if len(nk) >= 12:
                correct_map.setdefault(nk, q["id"])
        repaired: list[dict] = []
        for q in out:
            if q["id"] not in bad_set:
                repaired.append(q)
                continue
            rebuilt = q
            ok = False
            for attempt in range(20):
                rebuilt, ok = rebuild_question(
                    slug,
                    q,
                    topic_study_pool=topic_study,
                    bank_correct_by_topic=by_topic,
                    bamf_entries=bamf_entries,
                    correct_map=correct_map,
                    attempt=attempt + _round * 20,
                )
                if ok:
                    break
            repaired.append(rebuilt if ok else q)
        out = repaired

    path.write_text(json.dumps(out, ensure_ascii=False, indent=2) + "\n", encoding="utf-8")
    n_left, _ = bank_guard_count(slug, out)
    return {
        "slug": slug,
        "total": len(bank),
        "fixed": fixed,
        "skipped": skipped,
        "flagged_ids": flagged,
        "guard_violations_left": n_left,
    }


def main() -> None:
    parser = argparse.ArgumentParser()
    parser.add_argument("slugs", nargs="*", default=CIVIC_SLUGS)
    parser.add_argument("--force", action="store_true", help="Rebuild every question")
    parser.add_argument("--dry-run", action="store_true")
    args = parser.parse_args()
    reports = []
    for slug in args.slugs:
        if not (BANK_DIR / f"{slug}.json").exists():
            print(f"SKIP missing bank {slug}")
            continue
        if args.dry_run:
            bank = json.loads((BANK_DIR / f"{slug}.json").read_text(encoding="utf-8"))
            correct_map = {}
            for q in bank:
                for o in q["options"]:
                    if o["id"] == q["correctOptionId"]:
                        correct_map.setdefault(norm_key(o["text"]), q["id"])
            n = sum(1 for q in bank if needs_rebuild(slug, q, correct_map))
            print(f"{slug}: would rebuild {n}/{len(bank)}")
            continue
        reports.append(process_slug(slug, force=args.force))
    for r in reports:
        print(
            f"{r['slug']}: fixed {r['fixed']}/{r['total']} "
            f"(skipped {r['skipped']})"
        )
        if r["flagged_ids"]:
            print(f"  flagged: {', '.join(r['flagged_ids'][:12])}"
                  + (f" (+{len(r['flagged_ids'])-12})" if len(r['flagged_ids']) > 12 else ""))


if __name__ == "__main__":
    main()