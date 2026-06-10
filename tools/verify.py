# Loads every game page headlessly, collects console/page errors,
# and exercises the core interaction of each game.
import sys
from pathlib import Path
from playwright.sync_api import sync_playwright

BASE = Path(r"C:\Workspace\Workbench\SwedishGames")
PAGES = ["index.html", "flashcards.html", "quiz.html", "match.html",
         "wordrain.html", "sentence.html", "pronounce.html", "grammar.html"]

def main():
    failures = []
    with sync_playwright() as p:
        browser = p.chromium.launch()
        page = browser.new_page()
        errors = []
        page.on("console", lambda m: errors.append(f"console.{m.type}: {m.text}")
                if m.type == "error" else None)
        page.on("pageerror", lambda e: errors.append(f"pageerror: {e}"))

        for name in PAGES:
            errors.clear()
            page.goto((BASE / name).as_uri())
            page.wait_for_timeout(700)

            try:
                if name == "index.html":
                    n = page.locator("a.game").count()
                    assert n == 7, f"expected 7 game cards, got {n}"
                    wc = page.locator("#wordcount").inner_text()
                    assert int(wc) >= 1500, f"word count {wc} < 1500"
                    # authentic audio layer
                    nrec = page.evaluate("Object.keys(AUDIO_FILES).length")
                    assert nrec > 500, f"only {nrec} recordings mapped"
                    f = page.evaluate("Speech.fileFor('hund')")
                    assert f, "no recording resolved for 'hund'"
                    assert (BASE / "audio" / f).exists(), f"mapped file missing: {f}"
                    playable = page.evaluate("""f => new Promise(res => {
                        const a = new Audio('audio/' + f);
                        a.oncanplaythrough = () => res(true);
                        a.onerror = () => res(false);
                        setTimeout(() => res(false), 5000);
                    })""", f)
                    assert playable, f"browser cannot decode {f}"

                elif name == "flashcards.html":
                    # audio settings panel opens from header
                    page.click("#audiobtn")
                    page.wait_for_selector("#audiopanel")
                    page.click("#closeap")
                    page.click("#start")
                    page.wait_for_selector("#stage", state="visible")
                    page.click("#flip")
                    page.wait_for_timeout(300)
                    front = page.locator("#front .word").inner_text()
                    assert front.strip(), "empty card front"
                    page.click("#gotBtn")
                    page.wait_for_timeout(200)
                    prog = page.locator("#prog").inner_text()
                    assert prog.startswith("2/"), f"progress not advancing: {prog}"

                elif name == "quiz.html":
                    page.click("#start")
                    page.wait_for_selector(".choice")
                    assert page.locator(".choice").count() == 4
                    page.click(".choice >> nth=0")
                    page.wait_for_timeout(200)
                    after = page.locator("#after").inner_text()
                    assert after.strip(), "no feedback after answering"

                elif name == "match.html":
                    page.click("#start")
                    page.wait_for_selector(".mcard")
                    assert page.locator(".mcard").count() == 12  # 6 pairs
                    page.click(".mcard >> nth=0")
                    page.click(".mcard >> nth=1")
                    page.wait_for_timeout(200)
                    moves = page.locator("#moves").inner_text()
                    assert moves.startswith("1"), f"moves not counting: {moves}"

                elif name == "wordrain.html":
                    page.click("#start")
                    page.wait_for_timeout(1800)
                    n = page.locator(".fall").count()
                    assert n >= 1, "no words falling"
                    # solve the first falling word via its dataset
                    sv = page.locator(".fall >> nth=0").inner_text()
                    en = page.evaluate(
                        "sv => { const w = SWEDISH_DATA.words.find(x => x.sv === sv);"
                        "return w ? w.en : null; }", sv)
                    assert en, f"falling word '{sv}' not found in data"
                    ans = en.split("/")[0].split(",")[0]
                    page.fill("#typer", ans)
                    page.press("#typer", "Enter")
                    page.wait_for_timeout(300)
                    score = page.locator("#score").inner_text()
                    assert not score.startswith("0"), f"catch did not score: {score} (typed '{ans}' for '{sv}')"

                elif name == "sentence.html":
                    page.click(".lvl >> nth=0")
                    page.wait_for_selector("#tiles .tile")
                    # place tiles in correct order using the known answer
                    answer = page.evaluate("() => items[qi].sv").split(" ")
                    for tok in answer:
                        page.click(f'#tiles .tile >> text="{tok}" >> nth=0')
                    page.click("#checkBtn")
                    page.wait_for_timeout(300)
                    fb = page.locator("#feedback").inner_text()
                    assert "Perfekt" in fb, f"correct order rejected: {fb}"

                elif name == "pronounce.html":
                    page.click(".gmode >> nth=0")
                    page.wait_for_selector(".sndbtn")
                    assert page.locator(".sndbtn").count() == 2
                    page.click(".sndbtn >> nth=0")
                    page.wait_for_timeout(300)
                    fb = page.locator("#fb").inner_text()
                    assert fb.strip(), "no pronunciation feedback"

                elif name == "grammar.html":
                    page.click(".gmode >> nth=0")
                    page.wait_for_selector(".choice")
                    correct = page.evaluate("() => qs[qi].correct")
                    page.click(f'.choice >> text="{correct}" >> nth=0')
                    page.wait_for_timeout(300)
                    fb = page.locator("#fb").inner_text()
                    assert "✅" in fb, f"correct answer rejected: {fb}"

            except AssertionError as e:
                failures.append(f"{name}: ASSERT {e}")
            except Exception as e:
                failures.append(f"{name}: {type(e).__name__} {e}")
            if errors:
                failures.extend(f"{name}: {e}" for e in errors)
            print(("FAIL  " if (errors or any(f.startswith(name) for f in failures)) else "OK    ") + name)

        browser.close()
    if failures:
        print("\n--- FAILURES ---")
        for f in failures:
            print(f)
        sys.exit(1)
    print("\nAll pages verified clean.")

if __name__ == "__main__":
    sys.stdout.reconfigure(encoding="utf-8")
    main()
