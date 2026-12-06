# Generates Swedish neural TTS clips for Svåra ord (hard/data/words_*.js and hard/fixture/words_*.js).
# Voice A: sv-SE-SofieNeural, Voice B: sv-SE-MattiasNeural, rate -10%.
# Output: audio/tts/<12-hex>.mp3 + hard/audio-map-hard.js
import asyncio
import hashlib
import json
import re
import subprocess
import sys
from pathlib import Path

import edge_tts

BASE = Path(__file__).resolve().parent.parent.parent
TTS = BASE / "audio" / "tts"
OUT_MAP = BASE / "hard" / "audio-map-hard.js"

VOICE_A = "sv-SE-SofieNeural"
VOICE_B = "sv-SE-MattiasNeural"
RATE = "-10%"
CONCURRENCY = 6          # measured 2026-12-06: ~1 s per clip when the service answers
ATTEMPTS = 5
ATTEMPT_TIMEOUT = 12     # seconds per try; stuck connections otherwise hang 10-50 s


def fname(key: str) -> str:
    return hashlib.sha1(key.encode("utf-8")).hexdigest()[:12] + ".mp3"


def parse_words_file(path: Path):
    text = path.read_text(encoding="utf-8")
    m = re.search(r"\.push\(\s*\.\.\.\s*(\[.*\])\s*\)\s*;?", text, re.S)
    if not m:
        raise ValueError(f"Could not find push(...[...]) array in {path}")
    arr_str = m.group(1)
    try:
        return json.loads(arr_str)
    except json.JSONDecodeError:
        code = (
            "const fs=require('fs');const window={};"
            "eval(fs.readFileSync(process.argv[1],'utf8'));"
            "process.stdout.write(JSON.stringify(window.HARD_WORDS||[]));"
        )
        res = subprocess.run(
            ["node", "-e", code, str(path)],
            capture_output=True, text=True, encoding="utf-8", check=True
        )
        return json.loads(res.stdout)


def shown_form(word: dict) -> str:
    lemma = str(word.get("lemma", "")).strip()
    if word.get("pos") == "noun":
        noun = (word.get("forms") or {}).get("noun") or {}
        sg = str(noun.get("indef_sg") or lemma).strip()
        if re.match(r"^(en|ett)\s+", sg, re.I):
            return sg
        gender = str(noun.get("gender") or "").strip()
        if gender:
            return f"{gender} {sg}"
        return sg
    return lemma


def collect_clips():
    """Returns (files, word_count, clips_dict) where clips_dict maps map_key -> (spoken_text, voice_name)."""
    files = []
    for folder in (BASE / "hard" / "data", BASE / "hard" / "fixture"):
        if folder.exists():
            files.extend(sorted(folder.glob("words_*.js")))

    clips = {}  # map_key -> (text, voice)
    word_count = 0
    all_words = []
    for f in files:
        words = parse_words_file(f)
        word_count += len(words)
        all_words.extend(words)
    # Learning order: hw0001 first (the game introduces words by frequency), demo words last.
    all_words.sort(key=lambda w: str(w.get("id", "zzzz")))
    global PRIORITY
    PRIORITY = {}
    for seq, w in enumerate(all_words):
        before = set(clips)
        if w:
            forms = set()
            lemma = str(w.get("lemma", "")).strip()
            if lemma:
                forms.add(lemma)
            sf = shown_form(w)
            if sf:
                forms.add(sf)

            for txt in forms:
                k_a = txt.lower()
                k_b = "B|" + txt.lower()
                clips[k_a] = (txt, VOICE_A)
                clips[k_b] = (txt, VOICE_B)

            for s in (w.get("sentences") or []):
                sv = str(s.get("sv", "")).strip()
                if sv:
                    clips[sv.lower()] = (sv, VOICE_A)
                chunks = s.get("chunks") or []
                if len(chunks) >= 2:
                    prefix = " ".join(str(c.get("t", "")).strip() for c in chunks[:-1]).strip()
                    if prefix:
                        clips[prefix.lower()] = (prefix, VOICE_A)
                        # "Missing end" clips are only for one review task: make them after every word's
                        # own clips (tier 1), the game falls back to the browser voice meanwhile.
                        PRIORITY.setdefault(prefix.lower(), (1, seq))
        for k in set(clips) - before:
            PRIORITY.setdefault(k, (0, seq))

    return files, word_count, clips


async def synth(sem, text, voice, dest, stats):
    async with sem:
        if stats["abort_403"]:
            return
        for attempt in range(ATTEMPTS):
            try:
                # The voice service sometimes hangs a connection for 10-50 s before failing;
                # cap each try so one stuck request cannot stall the whole run.
                await asyncio.wait_for(
                    edge_tts.Communicate(text, voice, rate=RATE).save(str(dest)), ATTEMPT_TIMEOUT
                )
                if dest.exists() and dest.stat().st_size > 400:
                    stats["ok"] += 1
                    return
                if dest.exists():
                    dest.unlink()
            except Exception as e:
                if dest.exists():
                    dest.unlink()
                msg = str(e)
                if "403" in msg and "Invalid response status" in msg:
                    stats["err_403"] += 1
                    if stats["err_403"] >= 3:
                        stats["abort_403"] = True
                        stats["last_err"] = msg
                        return
                await asyncio.sleep(1 + attempt)
        stats["err"] += 1
        print(f"FAILED [{voice}]: {text[:60]}", flush=True)


async def main():
    TTS.mkdir(parents=True, exist_ok=True)
    files, word_count, clips = collect_clips()
    print(f"Scanned {len(files)} file(s), {word_count} word(s) -> {len(clips)} target clip(s)", flush=True)

    todo = []
    for key, (txt, voice) in sorted(clips.items(), key=lambda kv: (PRIORITY.get(kv[0], (9, 0)), kv[0])):
        dest = TTS / fname(key)
        if not (dest.exists() and dest.stat().st_size > 400):
            todo.append((key, txt, voice, dest))

    print(f"Already exist: {len(clips) - len(todo)}, to generate: {len(todo)}", flush=True)

    sem = asyncio.Semaphore(CONCURRENCY)
    stats = {"ok": 0, "err": 0, "err_403": 0, "abort_403": False, "last_err": ""}
    if todo and "--map-only" not in sys.argv:
        # No batch barrier: one slow clip no longer holds up the next 29.
        done = 0

        async def run_one(txt, voice, dest):
            nonlocal done
            await synth(sem, txt, voice, dest, stats)
            done += 1
            if done % 100 == 0 or done == len(todo):
                pct = 100.0 * done / max(1, len(todo))
                print(f"Processed {done}/{len(todo)} ({pct:.0f}%) | ok={stats['ok']} err={stats['err']}", flush=True)

        try:
            await asyncio.gather(*(run_one(txt, voice, dest) for _, txt, voice, dest in todo))
        finally:
            write_map(clips)  # keep what was made even if the run is stopped

    if stats["abort_403"]:
        print(
            f"STOPPED EARLY: edge-tts {getattr(edge_tts, '__version__', '?')} received HTTP 403 from Microsoft "
            f"Read Aloud API ({stats['last_err'][:140]}). Upgrade edge-tts (>=7.3.0) and re-run to synthesize remaining clips.",
            flush=True
        )

    write_map(clips)


def write_map(clips):
    amap = {}
    total_bytes = 0
    for key in sorted(clips.keys()):
        f = TTS / fname(key)
        if f.exists() and f.stat().st_size > 400:
            amap[key] = "tts/" + f.name
            total_bytes += f.stat().st_size

    OUT_MAP.parent.mkdir(parents=True, exist_ok=True)
    js = (
        "// Generated by tools/hard/gen_hard_tts.py — Microsoft sv-SE-SofieNeural (A) & sv-SE-MattiasNeural (B), rate -10%\n"
        f"window.HARD_AUDIO = {json.dumps(amap, ensure_ascii=False, indent=2)};\n"
    )
    OUT_MAP.write_text(js, encoding="utf-8")
    kb = total_bytes / 1024.0
    print(f"Wrote {OUT_MAP.relative_to(BASE)}: {len(amap)}/{len(clips)} clips mapped, total size {kb:.1f} KB ({total_bytes} bytes)", flush=True)


if __name__ == "__main__":
    sys.stdout.reconfigure(encoding="utf-8")
    asyncio.run(main())
