#!/usr/bin/env python3
"""Build src/data/civic-locale-exam-facts-overrides.json — run: python3 scripts/build-civic-locale-exam-facts-overrides.py"""
import json
from pathlib import Path

ROOT = Path(__file__).resolve().parents[1]
SRC = json.loads((Path("/tmp/civic-exam-profiles-en.json")).read_text())

LOCALE = {
    "czech-citizenship": "cs",
    "belgium-flanders-mo": "nl",
    "leben-in-deutschland": "de",
    "luxembourg-vivre-ensemble": "fr",
    "finland-kansalaisuuskoe": "fi",
    "polish-citizenship": "pl",
    "portugal-nacionalidade": "pt",
    "naturalisation-francaise": "fr",
    "ccse-espana": "es",
    "belgium-wallonie-citoyennete": "fr",
    "naturalisation-suisse": "fr",
    "swiss-citizenship": "de",
    "denmark-indfoedsretsproven": "da",
    "norway-statsborgerproven": "nb",
    "sweden-medborgarskapsprov": "sv",
    "naturalizzazione-svizzera": "it",
}

# Locale-specific overrides (exam_facts, domain_weights weights/domains, high_yield_facts, candidate_qa, whats_changed)
T = {}

def put(key, locale, body):
    T.setdefault(key, {})[locale] = body

# --- czech ---
put("czech-citizenship", "cs", {
    "exam_facts": {
        "administered_by": "Zkušební centra pod Ministerstvem vnitra ČR / rámcem NPI ČR (např. ÚJOP UK a krajská centra)",
        "question_count": "30 otázek s výběrem odpovědi (jedna z každého oficiálního tématu)",
        "time_limit": "30 minut",
        "passing_score": "60 % (18 z 30)",
        "delivery": "Písemný test v brožurce + odpovědním archu ve schválených centrech",
    },
    "domain_weights": [
        {"weight": "16 z 30 témat ve skutečné zkoušce"},
        {"domain": "Geografie České republiky", "weight": "7 z 30 témat"},
        {"domain": "Historie a kultura", "weight": "7 z 30 témat"},
    ],
    "high_yield_facts": [
        "Občanství obvykle vyžaduje češtinu na úrovni B1 a zároveň reálie — jde o dva oddělené termíny.",
        "Trvalý pobyt obvykle vyžaduje jazyk (často A2), ne reálie.",
        "Všechny živé otázky reálií vycházejí z publikované databanky NPI (~300 položek) — pro shodu s examenem studujte tento fond.",
        "Typický poplatek za reálie je cca 2 000 Kč za pokus — ověřte u zkušebního centra.",
        "Kontrola UniPrep2Go je delší diagnostika 60 otázek / 45 minut / 70 % (bezplatná 25 otázek) — není to oficiální formát 30/30/60 %.",
    ],
    "candidate_qa": [
        {"q": "Kolik otázek má oficiální zkouška z reálií?", "a": "30 otázek s výběrem odpovědi za 30 minut, úspěch 60 % (18/30), jedna otázka z každého z 30 oficiálních témat."},
        {"q": "Potřebuji reálie k trvalému pobytu?", "a": "Obvykle ne. Trvalý pobyt typicky vyžaduje důkaz o jazyce (často A2). Občanství obvykle B1 plus reálie — ověřte výjimky na oficiálních stránkách MV ČR."},
        {"q": "Je kontrola českého občanství UniPrep2Go oficiální zkouškou?", "a": "Ne. Jde o nezávislou diagnostiku 60 otázek / 45 minut. Pro shodu s formátem použijte oficiální modelový test a databanku NPI."},
    ],
})

# Continue in next part - file too long, import from json data file
DATA_FILE = ROOT / "scripts" / "civic-locale-exam-facts-translations.json"
if DATA_FILE.exists():
    extra = json.loads(DATA_FILE.read_text())
    for k, locs in extra.items():
        for loc, body in locs.items():
            put(k, loc, body)

out = {}
for exam_key, loc in LOCALE.items():
    body = T.get(exam_key, {}).get(loc)
    if not body:
        print("MISSING", exam_key, loc)
        continue
    out[exam_key] = {loc: body}

target = ROOT / "src/data/civic-locale-exam-facts-overrides.json"
target.write_text(json.dumps(out, ensure_ascii=False, indent=2) + "\n")
print("wrote", target, "keys", len(out))