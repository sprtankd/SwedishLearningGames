"""Validate every hard/data/words_*.js file against the Svåra ord spec.

Run with:
    python -I tools/hard/validate.py [words_XX.js ...]

Exit code 0 if all checks pass, 1 on any error.
"""
import json
import re
import sys
from pathlib import Path

ROOT = Path(__file__).resolve().parents[2]
DATA_DIR = ROOT / "hard" / "data"
INDEX_JS = DATA_DIR / "index.js"

REQUIRED_WORD_FIELDS = [
    "id", "rank", "lemma", "pos", "cefr", "en", "en_more",
    "forms", "why_hard", "hook", "false_friend", "sound", "sentences",
]
REQUIRED_SENT_FIELDS = [
    "type", "sv", "en", "chunks", "end", "target",
    "no_target_reason", "tense", "explain",
]
EXPECTED_TYPES = [
    "subject_first",
    "object_first",
    "question",
    "past",
    "perfect",
    "future",
    "bisats_neg",
]
VALID_ROLES = {"S", "V", "v", "O", "F", "A", "P", "C", "Q", "X"}
VALID_TRAPS = {"sj", "tj", "soft-k", "soft-g", "retroflex", "long-short", "pitch-accent", None}
VALID_TENSES = {"present", "past", "perfect", "future"}
VALID_ENDS = {".", "?", "!"}
V2_TYPES = {"subject_first", "object_first", "past", "perfect", "future"}
STRICT_TENSE_MAP = {
    "subject_first": "present",
    "past": "past",
    "perfect": "perfect",
    "future": "future",
}
MOJIBAKE_MARKERS = ("Ã¥", "Ã¤", "Ã¶", "Ã…", "Ã„", "Ã–", "\ufffd")


def parse_js_array(path: Path) -> tuple[str, list]:
    raw = path.read_text(encoding="utf-8")
    m = re.search(r"push\(\s*\.\.\.\s*(\[.*\])\s*\)\s*;?\s*$", raw, re.S)
    if not m:
        raise ValueError(f"{path.name}: does not match expected push(...[...]) wrapper")
    return raw, json.loads(m.group(1))


def parse_index_js(path: Path) -> dict:
    raw = path.read_text(encoding="utf-8")
    m = re.search(r"window\.HARD_INDEX\s*=\s*(\{.*\})\s*;?\s*$", raw, re.S)
    if not m:
        raise ValueError(f"{path.name}: does not match window.HARD_INDEX = {{...}};")
    return json.loads(m.group(1))


def check_target_in_sv(target: str, sv: str) -> bool:
    """Case-insensitive check that target (single word or multiword phrase) appears in sv."""
    sv_low = sv.lower()
    t_low = target.strip().lower()
    if not t_low:
        return False
    # Direct substring with word-boundary-like check
    if re.search(r"(?<!\w)" + re.escape(t_low) + r"(?!\w)", sv_low):
        return True
    # Allow split particle/reflexive target like "bryr ... sig" or "håller ... med" if target has spaces
    parts = t_low.split()
    if len(parts) >= 2:
        pos = 0
        for p in parts:
            m = re.search(r"(?<!\w)" + re.escape(p) + r"(?!\w)", sv_low[pos:])
            if not m:
                return False
            pos += m.end()
        return True
    return False


def validate_word_file(path: Path, index_by_id: dict) -> tuple[int, list[str]]:
    errors = []
    try:
        raw, words = parse_js_array(path)
    except Exception as exc:
        return 0, [f"{path.name}: failed to parse: {exc}"]

    # UTF-8 / å ä ö integrity
    for bad in MOJIBAKE_MARKERS:
        if bad in raw:
            errors.append(f"{path.name}: mojibake detected ({bad!r})")
    if not any(ch in raw for ch in ("å", "ä", "ö", "Å", "Ä", "Ö")):
        errors.append(f"{path.name}: no Swedish characters å/ä/ö found (encoding issue?)")

    seen_sv = {}
    seen_ids = set()

    for idx, w in enumerate(words):
        wid = w.get("id", f"<idx {idx}>")
        prefix = f"{path.name} [{wid} {w.get('lemma', '?')}]"

        if wid in seen_ids:
            errors.append(f"{prefix}: duplicate word id")
        seen_ids.add(wid)

        # Required top-level fields
        for field in REQUIRED_WORD_FIELDS:
            if field not in w:
                errors.append(f"{prefix}: missing field '{field}'")

        # Cross-check against index.js if available
        if index_by_id and wid in index_by_id:
            ix = index_by_id[wid]
            if w.get("lemma") != ix["lemma"]:
                errors.append(f"{prefix}: lemma {w.get('lemma')!r} != index {ix['lemma']!r}")
            if w.get("rank") != ix["rank"]:
                errors.append(f"{prefix}: rank {w.get('rank')} != index {ix['rank']}")
        elif index_by_id:
            errors.append(f"{prefix}: id not found in hard/data/index.js")

        # Non-empty strings
        for sfield in ("lemma", "pos", "cefr", "en", "why_hard", "hook"):
            val = w.get(sfield)
            if not isinstance(val, str) or not val.strip():
                errors.append(f"{prefix}: '{sfield}' must be a non-empty string")

        if not isinstance(w.get("en_more"), list):
            errors.append(f"{prefix}: 'en_more' must be a list")

        # Forms check by POS
        forms = w.get("forms")
        pos = w.get("pos")
        if not isinstance(forms, dict):
            errors.append(f"{prefix}: 'forms' must be an object")
        else:
            if pos == "verb":
                vf = forms.get("verb")
                if not isinstance(vf, dict):
                    errors.append(f"{prefix}: verb must have forms.verb object")
                else:
                    for k in ("inf", "pres", "past", "supine", "imper", "group", "particle"):
                        if k not in vf:
                            errors.append(f"{prefix}: forms.verb missing '{k}'")
            elif pos == "noun":
                nf = forms.get("noun")
                if not isinstance(nf, dict):
                    errors.append(f"{prefix}: noun must have forms.noun object")
                else:
                    for k in ("gender", "indef_sg", "def_sg", "indef_pl", "def_pl"):
                        if k not in nf:
                            errors.append(f"{prefix}: forms.noun missing '{k}'")
                    if nf.get("gender") not in ("en", "ett"):
                        errors.append(f"{prefix}: forms.noun.gender must be 'en' or 'ett'")
            elif pos in ("adjective", "adj"):
                af = forms.get("adj")
                if not isinstance(af, dict):
                    errors.append(f"{prefix}: adjective must have forms.adj object")
                else:
                    for k in ("utr", "neu", "pl_def", "comp", "sup"):
                        if k not in af:
                            errors.append(f"{prefix}: forms.adj missing '{k}'")

        # false_friend check
        ff = w.get("false_friend")
        if ff is not None:
            if not isinstance(ff, dict) or not ff.get("looks_like") or not ff.get("actually"):
                errors.append(f"{prefix}: false_friend must be null or {{looks_like, actually}}")

        # sound check
        snd = w.get("sound")
        if not isinstance(snd, dict):
            errors.append(f"{prefix}: 'sound' must be an object")
        else:
            if snd.get("trap") not in VALID_TRAPS:
                errors.append(f"{prefix}: invalid sound.trap {snd.get('trap')!r}")
            if not isinstance(snd.get("tip"), str) or not snd["tip"].strip():
                errors.append(f"{prefix}: sound.tip must be non-empty")
            if snd.get("accent") not in (1, 2, None):
                errors.append(f"{prefix}: sound.accent must be 1, 2, or null")

        # Sentences check
        sents = w.get("sentences")
        if not isinstance(sents, list):
            errors.append(f"{prefix}: 'sentences' must be a list")
            continue

        actual_types = [s.get("type") for s in sents if isinstance(s, dict)]
        if actual_types != EXPECTED_TYPES:
            errors.append(f"{prefix}: sentence types {actual_types} != expected {EXPECTED_TYPES}")

        for s_idx, s in enumerate(sents):
            st = s.get("type", f"#{s_idx}")
            sp = f"{prefix} [{st}]"

            for field in REQUIRED_SENT_FIELDS:
                if field not in s:
                    errors.append(f"{sp}: missing field '{field}'")

            sv = s.get("sv", "")
            en = s.get("en", "")
            explain = s.get("explain", "")
            chunks = s.get("chunks", [])
            end = s.get("end", "")
            target = s.get("target")
            no_target_reason = s.get("no_target_reason")
            tense = s.get("tense")

            # en and explain non-empty, explain <= 60 words
            if not isinstance(en, str) or not en.strip():
                errors.append(f"{sp}: 'en' is empty")
            if not isinstance(explain, str) or not explain.strip():
                errors.append(f"{sp}: 'explain' is empty")
            else:
                wc = len(explain.split())
                if wc > 60:
                    errors.append(f"{sp}: 'explain' has {wc} words (max 60)")

            # No duplicate sv across file
            sv_key = sv.strip()
            if sv_key in seen_sv:
                errors.append(f"{sp}: duplicate sv {sv_key!r} (already seen in {seen_sv[sv_key]})")
            else:
                seen_sv[sv_key] = sp

            # end check
            if end not in VALID_ENDS:
                errors.append(f"{sp}: invalid end {end!r}")

            # chunks check & sv reconstruction
            if not isinstance(chunks, list) or len(chunks) < 2:
                errors.append(f"{sp}: 'chunks' must be a list of >= 2 chunks")
                continue

            reconstructed = " ".join(c.get("t", "") for c in chunks) + end
            if reconstructed != sv:
                errors.append(f"{sp}: sv mismatch: chunks+end={reconstructed!r} != sv={sv!r}")

            for ci, c in enumerate(chunks):
                if not isinstance(c.get("t"), str) or not c["t"].strip():
                    errors.append(f"{sp}: chunk {ci} has empty text")
                if c.get("r") not in VALID_ROLES:
                    errors.append(f"{sp}: chunk {ci} has invalid role {c.get('r')!r}")

            # target or no_target_reason
            if target is None:
                if not isinstance(no_target_reason, str) or not no_target_reason.strip():
                    errors.append(f"{sp}: target is null but no_target_reason is missing/empty")
            else:
                if not isinstance(target, str) or not target.strip():
                    errors.append(f"{sp}: target must be non-empty string or null")
                elif not check_target_in_sv(target, sv):
                    errors.append(f"{sp}: target {target!r} not found in sv {sv!r}")

            # tense check
            if tense not in VALID_TENSES:
                errors.append(f"{sp}: invalid tense {tense!r}")
            elif st in STRICT_TENSE_MAP and tense != STRICT_TENSE_MAP[st]:
                errors.append(f"{sp}: tense {tense!r} does not match type {st!r} (expected {STRICT_TENSE_MAP[st]!r})")

            roles = [c.get("r") for c in chunks]
            texts_low = [c.get("t", "").lower() for c in chunks]

            # Main clause V2 check: 2nd chunk has role V
            if st in V2_TYPES:
                if len(roles) < 2 or roles[1] != "V":
                    errors.append(f"{sp}: V2 violation — 2nd chunk role is {roles[1] if len(roles)>1 else None!r}, expected 'V' (roles={roles})")

            # object_first: 1st chunk O or F, 3rd chunk S
            if st == "object_first":
                if roles[0] not in ("O", "F"):
                    errors.append(f"{sp}: object_first 1st chunk role must be 'O' or 'F', got {roles[0]!r}")
                if len(roles) < 3 or roles[2] != "S":
                    errors.append(f"{sp}: object_first 3rd chunk role must be 'S', got {roles[2] if len(roles)>2 else None!r}")

            # question: starts with V, or Q then V
            if st == "question":
                starts_ok = (roles[0] == "V") or (len(roles) >= 2 and roles[0] == "Q" and roles[1] == "V")
                if not starts_ok:
                    errors.append(f"{sp}: question must start with V or Q then V, got roles={roles}")
                if end != "?":
                    errors.append(f"{sp}: question should end with '?', got {end!r}")

            # perfect: has har/hade + a 'v' chunk
            if st == "perfect":
                has_aux = any(t in ("har", "hade", "ha") for t in texts_low)  # "ha": modal perfect, e.g. "borde ha ringt"
                has_v = "v" in roles
                if not has_aux:
                    errors.append(f"{sp}: perfect must have a 'har', 'hade' or 'ha' chunk (got {texts_low})")
                if not has_v:
                    errors.append(f"{sp}: perfect must have a 'v' (supine) chunk (roles={roles})")

            # future: has ska or "kommer att" (adverbs may sit between: "kommer inte/nog/knappast att")
            if st == "future":
                sv_low = sv.lower()
                has_fut = bool(re.search(r"\bska\b", sv_low)) or bool(re.search(r"\bkommer(\s+\w+){0,2}\s+att\b", sv_low))
                if not has_fut:
                    errors.append(f"{sp}: future must contain 'ska' or 'kommer att' (sv={sv!r})")

            # bisats_neg: some chunk role C, and after it S, then A (inte), then V
            if st == "bisats_neg":
                c_indices = [i for i, r in enumerate(roles) if r == "C"]
                if not c_indices:
                    errors.append(f"{sp}: bisats_neg missing a 'C' (subjunction) chunk (roles={roles})")
                else:
                    biff_ok = False
                    for ci in c_indices:
                        # Look for S -> A(inte) -> V in order after ci
                        s_pos = None
                        a_pos = None
                        v_pos = None
                        for j in range(ci + 1, len(chunks)):
                            r_j = roles[j]
                            t_j = texts_low[j]
                            if s_pos is None and r_j == "S":
                                s_pos = j
                            elif s_pos is not None and a_pos is None and r_j == "A" and "inte" in t_j.split():
                                a_pos = j
                            elif a_pos is not None and v_pos is None and r_j == "V":
                                v_pos = j
                                break
                        if s_pos is not None and a_pos is not None and v_pos is not None:
                            biff_ok = True
                            break
                    if not biff_ok:
                        errors.append(
                            f"{sp}: bisats_neg must have C then S then A('inte') then V "
                            f"(chunks={[(c['t'], c['r']) for c in chunks]})"
                        )

    return len(words), errors


def main():
    sys.stdout.reconfigure(encoding="utf-8")
    all_errors = []

    index_by_id = {}
    if INDEX_JS.exists():
        try:
            idx_obj = parse_index_js(INDEX_JS)
            index_by_id = {w["id"]: w for w in idx_obj.get("words", [])}
            for fname in idx_obj.get("files", []):
                if not (DATA_DIR / fname).exists():
                    all_errors.append(f"index.js lists missing file: {fname}")
        except Exception as exc:
            all_errors.append(f"index.js parse error: {exc}")
    else:
        all_errors.append(f"Missing {INDEX_JS}")

    # Optional: validate only the named files (e.g. `validate.py words_05.js words_06.js`),
    # so parallel content runs do not trip over each other's half-written files.
    only = [a for a in sys.argv[1:] if a.endswith(".js")]
    if only:
        word_files = [DATA_DIR / Path(a).name for a in only]
        missing = [str(p.name) for p in word_files if not p.exists()]
        if missing:
            all_errors.append(f"Requested file(s) not found: {', '.join(missing)}")
        word_files = [p for p in word_files if p.exists()]
    else:
        word_files = sorted(DATA_DIR.glob("words_*.js"))
    if not word_files:
        all_errors.append(f"No words_*.js files found in {DATA_DIR}")

    total_words = 0
    total_sentences = 0
    for wf in word_files:
        n_words, errs = validate_word_file(wf, index_by_id)
        total_words += n_words
        total_sentences += n_words * 7
        all_errors.extend(errs)
        status = "PASS" if not errs else f"FAIL ({len(errs)} errors)"
        print(f"{wf.name}: {n_words} words — {status}")

    if all_errors:
        print(f"\nVALIDATION FAILED with {len(all_errors)} error(s):")
        for e in all_errors:
            print(f"  - {e}")
        sys.exit(1)

    print(f"\nALL CHECKS PASSED: {len(word_files)} file(s), {total_words} words, {total_sentences} sentences, 0 errors.")
    sys.exit(0)


if __name__ == "__main__":
    main()
