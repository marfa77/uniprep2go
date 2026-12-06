#!/usr/bin/env python3
"""Parse BAMF Gesamtfragenkatalog PDF into JSON for LiD MCQ option repair."""

from __future__ import annotations

import json
import re
import sys
from pathlib import Path

ROOT = Path(__file__).resolve().parents[1]
OUT = ROOT / "scripts/data/bamf-lid-catalog.json"
PDF_URL = (
    "https://www.bamf.de/SharedDocs/Anlagen/DE/Integration/"
    "Einbuergerung/gesamtfragenkatalog-lebenindeutschland.pdf?__blob=publicationFile&v=23"
)
OPTION_MARK = "\uf0a3"


def parse_pdf(path: Path) -> list[dict]:
    from pypdf import PdfReader

    reader = PdfReader(str(path))
    full = "\n".join((page.extract_text() or "") for page in reader.pages)
    parts = re.split(r"\nAufgabe\s+(\d+)\s*\n", full)
    entries: list[dict] = []
    for i in range(1, len(parts), 2):
        num = int(parts[i])
        body = parts[i + 1]
        lines = [
            ln.strip()
            for ln in body.split("\n")
            if ln.strip() and not re.match(r"Seite\s+\d+", ln.strip())
        ]
        prompt_lines: list[str] = []
        options: list[str] = []
        mode = "prompt"
        for ln in lines:
            if ln.startswith(OPTION_MARK):
                mode = "opt"
                options.append(ln[len(OPTION_MARK) :].strip())
            elif mode == "prompt":
                prompt_lines.append(ln)
            elif options:
                options[-1] += " " + ln
        prompt = re.sub(r"\s+", " ", " ".join(prompt_lines)).strip()
        options = [re.sub(r"\s+", " ", o).strip() for o in options if o.strip()][:4]
        if prompt and len(options) == 4:
            entries.append({"num": num, "prompt": prompt, "options": options})
    return entries


def main() -> None:
    pdf = Path(sys.argv[1]) if len(sys.argv) > 1 else Path("/tmp/bamf-lid.pdf")
    if not pdf.exists():
        import urllib.request

        print(f"Downloading {PDF_URL} …", file=sys.stderr)
        urllib.request.urlretrieve(PDF_URL, pdf)
    entries = parse_pdf(pdf)
    OUT.parent.mkdir(parents=True, exist_ok=True)
    OUT.write_text(
        json.dumps(
            {
                "source": PDF_URL,
                "stand": "BAMF Gesamtfragenkatalog PDF (parsed in-repo)",
                "count": len(entries),
                "entries": entries,
            },
            ensure_ascii=False,
            indent=2,
        )
        + "\n",
        encoding="utf-8",
    )
    print(f"Wrote {len(entries)} entries → {OUT}")


if __name__ == "__main__":
    main()