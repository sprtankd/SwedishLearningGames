"""Extract top 3000 corpus-ranked entries from Swedish-Kelly_M3_CEFR.xls.

Reads the untrusted XLS with `python.exe -I` and writes `tools/hard/kelly_top3000.json`.

Handling notes:
- Skips the 86 rows with synthetic WPM = 1,000,000.0 (85 Source='manual' rows sorted
  alphabetically + Stockholm), which have no corpus frequency rank; ranks the top 3000
  corpus-ranked entries (Kelly IDs 87..3086) as rank 1..3000 by descending WPM.
- Preserves Kelly's (lemma, pos) pairs as-is, including multiword expressions (e.g.
  'bry sig', 'i och för sig', 'trots att').
- Strips trailing parenthetical glosses/variants (e.g. 'ta (el. taga)' -> 'ta',
  'och (vardagl. å; förk. o.)' -> 'och') into `lemma`, keeping the raw string in `raw_lemma`
  when modified. Fixes Kelly's find-and-replace typo 'Bproper name (bruttonationalprodukt)' -> 'BNP'.
- Deduplicates exact (lemma.lower(), pos) pairs if any occur after cleaning (keeping best rank).
"""
import json
import re
import sys
from collections import Counter
from pathlib import Path
import xlrd

ROOT = Path(__file__).resolve().parents[2]
RAW_XLS = ROOT / "tools" / "hard" / "raw" / "Swedish-Kelly_M3_CEFR.xls"
OUT_JSON = ROOT / "tools" / "hard" / "kelly_top3000.json"

PAREN_RE = re.compile(r"\s*\([^)]*\)\s*$")


def clean_lemma(raw: str) -> str:
    s = str(raw).strip()
    if s.startswith("Bproper name "):
        return "BNP"
    s = PAREN_RE.sub("", s).strip()
    # Collapse any internal multiple spaces
    s = re.sub(r"\s+", " ", s)
    return s


def main():
    sys.stdout.reconfigure(encoding="utf-8")
    wb = xlrd.open_workbook(str(RAW_XLS))
    sh = wb.sheet_by_name("Swedish_M3_CEFR")
    headers = [str(sh.cell_value(0, c)).replace("\n", " ").strip() for c in range(sh.ncols)]
    print("Sheet:", sh.name, f"({sh.nrows - 1} data rows, {sh.ncols} cols)")
    print("Headers:", headers)

    # Columns: 0=ID, 1=Raw freq, 2=WPM, 3=CEFR levels, 4=Source, 5=Grammar, 6=Swedish items, 7=Word classes, 8=Examples
    skipped_synthetic = 0
    deduped = []
    seen_lp = set()
    entries = []
    paren_cleaned = 0
    multiword_count = 0

    for r in range(1, sh.nrows):
        kelly_id = int(sh.cell_value(r, 0))
        wpm = float(sh.cell_value(r, 2))
        cefr = str(sh.cell_value(r, 3)).strip()
        source = str(sh.cell_value(r, 4)).strip()
        grammar = str(sh.cell_value(r, 5)).strip()
        raw_lemma = str(sh.cell_value(r, 6)).strip()
        pos = str(sh.cell_value(r, 7)).strip()
        example = str(sh.cell_value(r, 8)).strip()

        # Skip synthetic WPM=1,000,000 manual rows
        if wpm >= 100000.0 or source == "manual":
            skipped_synthetic += 1
            continue

        lemma = clean_lemma(raw_lemma)
        if lemma != raw_lemma:
            paren_cleaned += 1

        key = (lemma.lower(), pos)
        if key in seen_lp:
            deduped.append((kelly_id, lemma, pos, wpm))
            continue
        seen_lp.add(key)

        rank = len(entries) + 1
        if " " in lemma:
            multiword_count += 1

        entry = {
            "rank": rank,
            "kelly_id": kelly_id,
            "lemma": lemma,
            "pos": pos,
            "cefr": cefr,
            "wpm": round(wpm, 4),
        }
        if grammar:
            entry["grammar"] = grammar
        if lemma != raw_lemma:
            entry["raw_lemma"] = raw_lemma
        if example:
            entry["kelly_note"] = example

        entries.append(entry)
        if len(entries) == 3000:
            break

    assert len(entries) == 3000, f"Expected 3000 entries, got {len(entries)}"

    OUT_JSON.parent.mkdir(parents=True, exist_ok=True)
    with open(OUT_JSON, "w", encoding="utf-8") as f:
        json.dump(entries, f, ensure_ascii=False, indent=2)

    pos_counts = Counter(e["pos"] for e in entries)
    cefr_counts = Counter(e["cefr"] for e in entries)
    lemma_dups = Counter(e["lemma"].lower() for e in entries)
    same_lemma_diff_pos = sum(1 for v in lemma_dups.values() if v > 1)

    print(f"Wrote {len(entries)} entries to {OUT_JSON}")
    print(f"Skipped synthetic WPM=1e6 rows: {skipped_synthetic}")
    print(f"Parenthetical lemmas cleaned: {paren_cleaned}")
    print(f"Duplicate (lemma, pos) dropped: {len(deduped)} -> {deduped}")
    print(f"Multiword entries retained: {multiword_count}")
    print(f"Lemmas appearing with >1 POS: {same_lemma_diff_pos}")
    print(f"WPM range: {entries[0]['wpm']} (rank 1: {entries[0]['lemma']}) .. {entries[-1]['wpm']} (rank 3000: {entries[-1]['lemma']})")
    print("POS counts:", dict(pos_counts.most_common()))
    print("CEFR counts:", dict(cefr_counts))


if __name__ == "__main__":
    main()
