"""Select the 1000 hardest Swedish words from the 3000 annotated Kelly entries.

Reads:
- tools/hard/kelly_top3000.json
- tools/hard/annot/batch_00.json .. batch_29.json
- tools/hard/artifacts.json (optional; flags Kelly artifacts and duplicates to drop)
- swedish-data.js (to compute `in_site`)

Writes:
- tools/hard/selected_1000.json
- hard/data/index.js
"""
import json
import re
import sys
from collections import Counter
from pathlib import Path

ROOT = Path(__file__).resolve().parents[2]
KELLY_PATH = ROOT / "tools" / "hard" / "kelly_top3000.json"
ANNOT_DIR = ROOT / "tools" / "hard" / "annot"
ARTIFACTS_PATH = ROOT / "tools" / "hard" / "artifacts.json"
SITE_DATA = ROOT / "swedish-data.js"
OUT_SELECTED = ROOT / "tools" / "hard" / "selected_1000.json"
HARD_DATA_DIR = ROOT / "hard" / "data"
OUT_INDEX = HARD_DATA_DIR / "index.js"

CEFR_BONUS = {"A1": 0, "A2": 1, "B1": 2, "B2": 3, "C1": 4, "C2": 4}

SOUND_REASON = {
    "sj": "tricky Swedish sj-sound",
    "tj": "tricky Swedish tj-sound",
    "soft-k": "soft k before a front vowel",
    "soft-g": "soft g/j-sound trap",
    "retroflex": "blended r-cluster sound",
    "long-short": "vowel/consonant length changes the word",
    "pitch-accent": "Swedish pitch-accent trap",
}


def normalize_pos(kelly_pos: str) -> str:
    p = kelly_pos.strip().lower()
    if p in ("noun-en", "noun-ett", "noun", "noun-en/-ett"):
        return "noun"
    if p in ("verb", "aux verb"):
        return "verb"
    return p


def load_site_lemmas() -> set:
    txt = SITE_DATA.read_text(encoding="utf-8")
    m = re.search(r"const\s+SWEDISH_DATA\s*=\s*(\{.*\});", txt, re.S)
    if not m:
        raise RuntimeError("Could not parse SWEDISH_DATA from swedish-data.js")
    data = json.loads(m.group(1))
    return {str(w.get("sv", "")).strip().lower() for w in data.get("words", []) if w.get("sv")}


def build_reasons(a: dict, kelly: dict) -> list:
    reasons = []
    pos_norm = normalize_pos(kelly["pos"])
    lemma = kelly["lemma"]

    if a["false_friend"] and a.get("false_friend_note"):
        reasons.append(a["false_friend_note"].strip())

    if a["particle_verb"]:
        if kelly["pos"] == "particle":
            reasons.append("verb particle: changes the meaning of verbs it joins")
        elif " " in lemma:
            reasons.append("reflexive/particle verb: the small word changes the meaning")
        else:
            reasons.append("particle verb: the small word changes the meaning")

    if a["cognate"] == 0:
        reasons.append("no English look-alike")
    elif a["cognate"] == 1:
        reasons.append("only a faint English link")

    if a["irregular"]:
        if pos_norm == "verb":
            reasons.append("irregular verb forms to learn")
        elif pos_norm == "noun":
            reasons.append("irregular plural form")
        elif pos_norm == "adjective":
            reasons.append("irregular forms and comparison")
        else:
            reasons.append("irregular grammar forms")

    if a["function_word"]:
        if pos_norm == "adverb":
            reasons.append("small word with a big job in speech")
        else:
            reasons.append("grammar glue word that shapes the clause")

    if a["multi_meaning"]:
        reasons.append("multiple meanings depending on context")

    if a["abstract"] == 2:
        reasons.append("abstract nuance with no one-to-one English match")
    elif a["abstract"] == 1:
        reasons.append("abstract idea used differently than in English")

    trap = a.get("sound_trap")
    if trap and trap in SOUND_REASON:
        reasons.append(SOUND_REASON[trap])

    if len(reasons) < 2:
        reasons.append(f"{kelly['cefr']} vocabulary beyond basic everyday Swedish")
    if len(reasons) < 2:
        reasons.append("common in Swedish speech and writing")

    return reasons[:3]


def score_entry(a: dict, kelly: dict) -> int:
    return (
        3 * (3 - int(a["cognate"]))
        + 3 * (1 if a["false_friend"] else 0)
        + 2 * (1 if a["particle_verb"] else 0)
        + 2 * (1 if a["irregular"] else 0)
        + 2 * int(a["abstract"])
        + 2 * (1 if a["function_word"] else 0)
        + 2 * (1 if a["multi_meaning"] else 0)
        + (1 if a.get("sound_trap") else 0)
        + CEFR_BONUS.get(kelly["cefr"], 0)
    )


def main():
    sys.stdout.reconfigure(encoding="utf-8")
    kelly_list = json.loads(KELLY_PATH.read_text(encoding="utf-8"))
    assert len(kelly_list) == 3000, f"Expected 3000 Kelly entries, got {len(kelly_list)}"

    annots = []
    for i in range(30):
        p = ANNOT_DIR / f"batch_{i:02d}.json"
        if not p.exists():
            raise FileNotFoundError(f"Missing annotation batch: {p}")
        batch = json.loads(p.read_text(encoding="utf-8"))
        assert len(batch) == 100, f"{p.name} has {len(batch)} entries, expected 100"
        annots.extend(batch)

    assert len(annots) == 3000

    site_lemmas = load_site_lemmas()
    print(f"Loaded {len(site_lemmas)} unique Swedish lemmas from swedish-data.js")

    flagged_by_rank = {}
    if ARTIFACTS_PATH.exists():
        art_list = json.loads(ARTIFACTS_PATH.read_text(encoding="utf-8"))
        for rec in art_list:
            assert rec["flag"] in ("artifact", "dup"), f"Invalid flag in artifacts.json: {rec}"
            flagged_by_rank[int(rec["rank"])] = rec
        print(f"Loaded {len(flagged_by_rank)} flagged entries from {ARTIFACTS_PATH.name}")

    candidates = []
    skipped = 0
    flagged_dropped = 0
    for idx, (k, a) in enumerate(zip(kelly_list, annots)):
        assert a["rank"] == k["rank"], f"Rank mismatch at {idx}: {a['rank']} != {k['rank']}"
        assert a["lemma"] == k["lemma"], f"Lemma mismatch at {idx}: {a['lemma']} != {k['lemma']}"
        assert a["pos"] == k["pos"], f"POS mismatch at {idx}: {a['pos']} != {k['pos']}"
        if k["rank"] in flagged_by_rank:
            frec = flagged_by_rank[k["rank"]]
            assert frec["lemma"] == k["lemma"], f"Artifact lemma mismatch at rank {k['rank']}: {frec['lemma']} != {k['lemma']}"
            assert frec["pos"] == k["pos"], f"Artifact POS mismatch at rank {k['rank']}: {frec['pos']} != {k['pos']}"
            flagged_dropped += 1
            continue
        if a["skip"]:
            skipped += 1
            continue
        sc = score_entry(a, k)
        candidates.append((k, a, sc))

    assert flagged_dropped == len(flagged_by_rank), f"Expected to drop {len(flagged_by_rank)} flagged entries, dropped {flagged_dropped}"
    print(f"Total annotated: 3000 | Skipped: {skipped} | Flagged (artifacts/dups): {flagged_dropped} | Candidates: {len(candidates)}")
    assert len(candidates) >= 1000, f"Only {len(candidates)} non-skipped candidates!"

    # Top 1000 by score desc, ties -> better frequency rank (lower rank number)
    candidates.sort(key=lambda x: (-x[2], x[0]["rank"]))
    top1000 = candidates[:1000]
    cutoff_score = top1000[-1][2]
    max_score = top1000[0][2]

    # Order the 1000 by frequency rank ascending (most frequent first)
    top1000.sort(key=lambda x: x[0]["rank"])

    selected = []
    index_words = []
    for i, (k, a, sc) in enumerate(top1000, start=1):
        wid = f"hw{i:04d}"
        pos_norm = normalize_pos(k["pos"])
        reasons = build_reasons(a, k)
        in_site = k["lemma"].strip().lower() in site_lemmas

        full_rec = {
            "id": wid,
            "rank": k["rank"],
            "kelly_id": k["kelly_id"],
            "lemma": k["lemma"],
            "pos": pos_norm,
            "kelly_pos": k["pos"],
            "cefr": k["cefr"],
            "wpm": k["wpm"],
            "en": a["en"],
            "score": sc,
            "reasons": reasons,
            "in_site": in_site,
            "flags": {
                "cognate": a["cognate"],
                "false_friend": a["false_friend"],
                "false_friend_note": a.get("false_friend_note"),
                "particle_verb": a["particle_verb"],
                "irregular": a["irregular"],
                "abstract": a["abstract"],
                "function_word": a["function_word"],
                "multi_meaning": a["multi_meaning"],
                "sound_trap": a.get("sound_trap"),
            },
        }
        selected.append(full_rec)

        index_words.append({
            "id": wid,
            "rank": k["rank"],
            "lemma": k["lemma"],
            "pos": pos_norm,
            "cefr": k["cefr"],
            "en": a["en"],
            "score": sc,
            "reasons": reasons,
            "in_site": in_site,
        })

    OUT_SELECTED.write_text(json.dumps(selected, ensure_ascii=False, indent=2), encoding="utf-8")

    HARD_DATA_DIR.mkdir(parents=True, exist_ok=True)
    existing_files = sorted(p.name for p in HARD_DATA_DIR.glob("words_*.js"))

    index_obj = {
        "version": 1,
        "source": "Kelly list (Språkbanken, CC BY 4.0) — see README",
        "files": existing_files,
        "words": index_words,
    }
    index_js = (
        "// Generated by tools/hard/select.py — do not edit by hand.\n"
        f"window.HARD_INDEX = {json.dumps(index_obj, ensure_ascii=False, indent=2)};\n"
    )
    OUT_INDEX.write_text(index_js, encoding="utf-8")

    # Summary stats
    pos_counts = Counter(w["pos"] for w in selected)
    kelly_pos_counts = Counter(w["kelly_pos"] for w in selected)
    cefr_counts = Counter(w["cefr"] for w in selected)
    score_hist = Counter(w["score"] for w in selected)
    in_site_count = sum(1 for w in selected if w["in_site"])
    ff_count = sum(1 for w in selected if w["flags"]["false_friend"])
    pv_count = sum(1 for w in selected if w["flags"]["particle_verb"])
    irr_count = sum(1 for w in selected if w["flags"]["irregular"])

    print(f"Wrote {OUT_SELECTED} and {OUT_INDEX} (existing content files: {existing_files})")
    print(f"Score range in top 1000: {cutoff_score} .. {max_score}")
    print(f"in_site: {in_site_count} / 1000")
    print(f"false_friend: {ff_count} | particle_verb: {pv_count} | irregular: {irr_count}")
    print("POS (normalized):", dict(pos_counts.most_common()))
    print("POS (Kelly):", dict(kelly_pos_counts.most_common()))
    print("CEFR:", dict(sorted(cefr_counts.items())))
    print("Score histogram:", dict(sorted(score_hist.items())))


if __name__ == "__main__":
    main()
