# Parses the extracted 1000-word PDF text into structured JSON.
# PDF layout per entry: word / meaning / "Sentence. — Translation." / pos / #rank
# Rank markers may carry the next word on the same line ("#15 din").
import json
import re
import sys

SRC = r"C:\Workspace\Workbench\Swedish Guide\extracted\1000_Swedish_Words_EnhancedWithSetences_pdf.txt"
OUT = r"C:\Workspace\Workbench\SwedishGames\tools\words_parsed.json"

POS_TAGS = {"noun", "verb", "adj", "adv", "expr", "pron", "num", "prep", "conj", "other"}
THEME_RE = re.compile(r"^(.*?)\s+(\d+)\s+words\s*$")
RANK_RE = re.compile(r"^#(\d+)(?:\s+(.*))?$")
DASH = " — "  # " — " separates sentence from translation


def clean_theme(s):
    # strip leading emoji/symbols
    return re.sub(r"^[^A-Za-zÅÄÖåäö]+", "", s).strip()


def main():
    raw = open(SRC, encoding="utf-8").read()
    lines = []
    for line in raw.split("\n"):
        line = line.strip()
        if not line or line == "--- PAGE BREAK ---":
            continue
        if "1000 Most Common Swedish Words" in line:
            continue
        lines.append(line)

    # Split "#N word" lines into two
    split_lines = []
    for line in lines:
        m = RANK_RE.match(line)
        if m:
            split_lines.append("#" + m.group(1))
            if m.group(2):
                split_lines.append(m.group(2).strip())
        else:
            split_lines.append(line)
    lines = split_lines

    themes = []          # ordered theme names
    theme_tips = {}      # theme -> tip text
    words = []
    cur_theme = None
    started = False
    buf = []
    pending_no_sentence = []  # entries awaiting displaced sentences
    pending_stacked = []      # second word of a "w1 #N w2 #M" stacked line

    def flush(pos_tag):
        nonlocal buf
        b = [x for x in buf if not RANK_RE.match(x)]
        buf = []
        if not b:
            return
        # Orphan sentence block: starts with a sentence (has the em-dash separator)
        if DASH in b[0]:
            if pending_no_sentence:
                entry = pending_no_sentence.pop(0)
                sent = " ".join(b)
                sv, _, en = sent.partition(DASH)
                entry["sentence"] = sv.strip()
                entry["sentence_en"] = en.strip()
            return
        # Stacked-words glitch: "hiss #17 bord #18" on one line, meanings follow
        sm = re.match(r"^(.+?) #\d+ (.+?) #\d+$", b[0])
        if sm:
            pending_stacked.append(sm.group(2))
            b[0] = sm.group(1)
        elif pending_stacked:
            b.insert(0, pending_stacked.pop(0))
        if len(b) < 2:
            return
        word = b[0]
        meaning = b[1]
        rest = " ".join(b[2:]).strip()
        sentence = sentence_en = None
        if rest:
            if DASH in rest:
                sv, _, en = rest.partition(DASH)
                sentence, sentence_en = sv.strip(), en.strip()
            else:
                # wrapped meaning continuation
                meaning = (meaning + " " + rest).strip()
        entry = {
            "sv": word,
            "en": meaning,
            "pos": pos_tag,
            "theme": cur_theme,
            "sentence": sentence,
            "sentence_en": sentence_en,
        }
        words.append(entry)
        if sentence is None:
            pending_no_sentence.append(entry)

    i = 0
    while i < len(lines):
        line = lines[i]
        tm = THEME_RE.match(line)
        if tm and not RANK_RE.match(line):
            cur_theme = clean_theme(tm.group(1))
            themes.append(cur_theme)
            started = True
            buf = []
            pending_no_sentence.clear()
            pending_stacked.clear()
            i += 1
            continue
        if not started:
            i += 1
            continue
        if line.startswith("\U0001f4a1"):  # 💡 memory tip, may wrap
            tip = re.sub(r"^\W*Memory Tip:\s*", "", line.lstrip("\U0001f4a1").strip())
            while not re.search(r"[.!?]$", tip) and i + 1 < len(lines):
                nxt = lines[i + 1]
                if THEME_RE.match(nxt) or nxt in POS_TAGS or RANK_RE.match(nxt):
                    break
                tip += " " + nxt
                i += 1
            theme_tips[cur_theme] = tip.strip()
            i += 1
            continue
        if line in POS_TAGS:
            flush(line)
            i += 1
            continue
        buf.append(line)
        i += 1

    # Report
    seen = {}
    dupes = []
    for w in words:
        key = w["sv"]
        if key in seen:
            dupes.append(key)
        seen[key] = w
    no_sent = [w["sv"] for w in words if not w["sentence"]]
    print(f"themes: {len(themes)}")
    print(f"words: {len(words)}  unique: {len(seen)}  dupes: {len(dupes)}")
    print(f"no sentence: {len(no_sent)} -> {no_sent[:20]}")
    from collections import Counter
    tc = Counter(w["theme"] for w in words)
    for t in themes:
        print(f"  {tc[t]:3d}  {t}")
    # Sanity: suspicious 'words' (too long = likely misparse)
    bad = [w["sv"] for w in words if len(w["sv"]) > 25 or DASH in w["sv"]]
    print(f"suspicious: {bad[:10]}")

    json.dump(
        {"themes": themes, "tips": theme_tips, "words": words},
        open(OUT, "w", encoding="utf-8"),
        ensure_ascii=False,
        indent=1,
    )
    print(f"wrote {OUT}")


if __name__ == "__main__":
    sys.stdout.reconfigure(encoding="utf-8")
    main()
