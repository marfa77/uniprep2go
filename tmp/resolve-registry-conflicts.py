#!/usr/bin/env python3
"""Resolve git merge conflicts in index/registry files by union of both sides."""
from __future__ import annotations

import re
import sys
from pathlib import Path

CONFLICT_START = re.compile(r"^<<<<<<< ")
CONFLICT_MID = re.compile(r"^=======\s*$")
CONFLICT_END = re.compile(r"^>>>>>>> ")


def dedupe_preserve_order(lines: list[str]) -> list[str]:
    seen: set[str] = set()
    out: list[str] = []
    for line in lines:
        key = line.strip()
        if key in seen:
            continue
        seen.add(key)
        out.append(line)
    return out


def resolve_content(text: str) -> str:
    lines = text.splitlines(keepends=True)
    out: list[str] = []
    i = 0
    while i < len(lines):
        line = lines[i]
        if CONFLICT_START.match(line):
            ours: list[str] = []
            i += 1
            while i < len(lines) and not CONFLICT_MID.match(lines[i]):
                ours.append(lines[i])
                i += 1
            if i >= len(lines):
                raise ValueError("Unterminated conflict (missing =======)")
            i += 1  # skip =======
            theirs: list[str] = []
            while i < len(lines) and not CONFLICT_END.match(lines[i]):
                theirs.append(lines[i])
                i += 1
            if i >= len(lines):
                raise ValueError("Unterminated conflict (missing >>>>>>>)")
            i += 1  # skip >>>>>>>
            merged = dedupe_preserve_order(ours + theirs)
            out.extend(merged)
        else:
            out.append(line)
            i += 1
    return "".join(out)


def main() -> int:
    paths = sys.argv[1:] or []
    changed = 0
    for p in paths:
        path = Path(p)
        if not path.exists():
            continue
        raw = path.read_text(encoding="utf-8")
        if "<<<<<<< " not in raw:
            continue
        fixed = resolve_content(raw)
        if fixed != raw:
            path.write_text(fixed, encoding="utf-8")
            changed += 1
            print(f"resolved: {p}")
    return 0 if changed >= 0 else 1


if __name__ == "__main__":
    raise SystemExit(main())