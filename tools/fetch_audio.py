# Downloads native-speaker pronunciation recordings (Sv-<word>.ogg) from
# Wikimedia Commons for every word in the games, and writes audio-map.js.
import json
import re
import sys
import time
import urllib.parse
import urllib.request
from concurrent.futures import ThreadPoolExecutor, as_completed
from pathlib import Path

BASE = Path(r"C:\Workspace\Workbench\SwedishGames")
AUDIO = BASE / "audio"
API = "https://commons.wikimedia.org/w/api.php"
UA = {"User-Agent": "SwedishLearningGames/1.0 (personal offline language tool)"}
WORD_RE = re.compile(r"^[a-zåäöé\- ]{1,40}$")


def candidates():
    """All Swedish strings the games might speak as single units."""
    words = set()
    data = json.loads(re.search(r"const SWEDISH_DATA = (\{.*\});",
                                (BASE / "swedish-data.js").read_text(encoding="utf-8"),
                                re.S).group(1))
    for w in data["words"]:
        words.add(w["sv"].lower().strip())
    gtxt = (BASE / "grammar-data.js").read_text(encoding="utf-8")
    # pronunciation game words
    for m in re.finditer(r'\{ w: "([^"]+)"', gtxt):
        words.add(m.group(1).lower())
    # verb/noun/adjective forms (quoted strings inside the form arrays)
    for m in re.finditer(r'^\s*\["([^"]+)", "([^"]+)", "([^"]+)", "([^"]+)"',
                         gtxt, re.M):
        for g in m.groups():
            for part in re.split(r"[/,]| och ", g):
                words.add(part.strip().lower())
    # strip articles for noun forms like "en flicka"
    extra = set()
    for w in words:
        m = re.match(r"^(?:en|ett) (.+)$", w)
        if m:
            extra.add(m.group(1))
    words |= extra
    return sorted(w for w in words if WORD_RE.match(w))


def check_batch(batch):
    titles = "|".join(f"File:Sv-{w}.ogg" for w in batch)
    url = API + "?" + urllib.parse.urlencode({
        "action": "query", "titles": titles, "format": "json"})
    req = urllib.request.Request(url, headers=UA)
    for attempt in range(6):
        try:
            with urllib.request.urlopen(req, timeout=30) as r:
                pages = json.load(r)["query"]["pages"]
            break
        except urllib.error.HTTPError as e:
            if e.code == 429 and attempt < 5:
                wait = int(e.headers.get("Retry-After") or 0) or 10 * (attempt + 1)
                print(f"\n429 — backing off {wait}s")
                time.sleep(wait)
            else:
                raise
    found = []
    for pid, p in pages.items():
        if int(pid) > 0:  # negative ids = missing
            found.append(p["title"][len("File:"):])
    return found


def resolve_urls(fnames):
    """Batch-resolve File: pages to direct upload.wikimedia.org URLs."""
    urls = {}
    for i in range(0, len(fnames), 50):
        batch = fnames[i:i + 50]
        q = API + "?" + urllib.parse.urlencode({
            "action": "query", "titles": "|".join("File:" + f for f in batch),
            "prop": "imageinfo", "iiprop": "url", "format": "json"})
        req = urllib.request.Request(q, headers=UA)
        for attempt in range(6):
            try:
                with urllib.request.urlopen(req, timeout=30) as r:
                    pages = json.load(r)["query"]["pages"]
                break
            except urllib.error.HTTPError as e:
                if e.code == 429 and attempt < 5:
                    time.sleep(int(e.headers.get("Retry-After") or 0) or 10 * (attempt + 1))
                else:
                    raise
        for p in pages.values():
            if "imageinfo" in p:
                urls[p["title"][len("File:"):]] = p["imageinfo"][0]["url"]
        time.sleep(1.2)
        print(f"\rresolved urls {min(i + 50, len(fnames))}/{len(fnames)}", end="", flush=True)
    print()
    return urls


def download(fname, url):
    dest = AUDIO / fname
    if dest.exists() and dest.stat().st_size > 0:
        return fname, "cached"
    req = urllib.request.Request(url, headers=UA)
    for attempt in range(5):
        try:
            with urllib.request.urlopen(req, timeout=30) as r:
                dest.write_bytes(r.read())
            return fname, "ok"
        except urllib.error.HTTPError as e:
            if e.code == 429 and attempt < 4:
                time.sleep(int(e.headers.get("Retry-After") or 0) or 10 * (attempt + 1))
            else:
                if dest.exists():
                    dest.unlink()
                return fname, f"ERR {e}"
        except Exception as e:
            if dest.exists():
                dest.unlink()
            return fname, f"ERR {e}"


def main():
    AUDIO.mkdir(exist_ok=True)
    cands = candidates()
    print(f"candidate words: {len(cands)}")
    ckpt = BASE / "tools" / "audio_checkpoint.json"
    state = json.loads(ckpt.read_text()) if ckpt.exists() else {"done": 0, "found": []}
    found = state["found"]
    for i in range(state["done"], len(cands), 50):
        batch = cands[i:i + 50]
        found += check_batch(batch)
        state.update(done=i + 50, found=found)
        ckpt.write_text(json.dumps(state))
        time.sleep(1.5)  # be polite
        print(f"\rchecked {min(i + 50, len(cands))}/{len(cands)} — found {len(found)}",
              end="", flush=True)
    print()

    todo = sorted(f for f in set(found)
                  if not (AUDIO / f).exists() or (AUDIO / f).stat().st_size == 0)
    print(f"already on disk: {len(set(found)) - len(todo)}, to download: {len(todo)}")
    urls = resolve_urls(todo)
    ok = err = 0
    for n, f in enumerate(todo, 1):
        if f not in urls:
            err += 1
            continue
        fname, status = download(f, urls[f])
        if status.startswith("ERR"):
            err += 1
            print(f"\n{fname}: {status}")
        elif status == "ok":
            ok += 1
            time.sleep(0.15)
        print(f"\rdownloaded {n}/{len(todo)} (new: {ok}, errors: {err})",
              end="", flush=True)
    print()

    # word -> filename map (file Sv-hund.ogg -> key 'hund')
    amap = {}
    for f in sorted(AUDIO.glob("Sv-*.ogg")):
        key = f.stem[3:].lower()
        amap[key] = f.name
    js = ("// Generated by tools/fetch_audio.py — native-speaker recordings "
          "from Wikimedia Commons (CC-licensed).\n"
          f"const AUDIO_FILES = {json.dumps(amap, ensure_ascii=False)};\n")
    (BASE / "audio-map.js").write_text(js, encoding="utf-8")
    total_kb = sum(f.stat().st_size for f in AUDIO.glob("*.ogg")) // 1024
    print(f"map: {len(amap)} recordings, {total_kb} KB total -> audio-map.js")


if __name__ == "__main__":
    sys.stdout.reconfigure(encoding="utf-8")
    main()
