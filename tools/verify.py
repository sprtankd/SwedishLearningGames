# Loads every game page headlessly, collects console/page errors,
# and exercises the core interaction of each game.
import sys
from pathlib import Path
from playwright.sync_api import sync_playwright

BASE = Path(__file__).resolve().parent.parent
SHOTS = BASE / "tools" / "hard" / "shots"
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
                    assert n == 8, f"expected 8 game cards, got {n}"
                    assert page.locator('a.game[href="hardwords.html"]').count() == 1, "missing hardwords.html card"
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

        # Verify hardwords.html?fixture=1 at desktop (1280x720) and mobile (390x844)
        SHOTS.mkdir(parents=True, exist_ok=True)
        for vw, vh in [(1280, 720), (390, 844)]:
            label = f"hardwords.html?fixture=1 [{vw}x{vh}]"
            ctx = browser.new_context(viewport={"width": vw, "height": vh})
            hp = ctx.new_page()
            herrors = []
            hp.on("console", lambda m: herrors.append(f"console.{m.type}: {m.text}")
                  if m.type == "error" else None)
            hp.on("pageerror", lambda e: herrors.append(f"pageerror: {e}"))
            try:
                hp.goto((BASE / "hardwords.html").as_uri() + "?fixture=1")
                hp.wait_for_selector("#start-btn")
                assert hp.locator("#demo-tag").is_visible(), "demo data tag not visible"
                ready_txt = hp.locator("#hw-ready-count").inner_text()
                assert "3 of 1000 words ready" in ready_txt, f"unexpected ready count: {ready_txt}"
                hp.wait_for_timeout(300)
                hp.screenshot(path=str(SHOTS / f"hard_home_{vw}x{vh}.png"), full_page=True)

                # Check no horizontal overflow
                overflow = hp.evaluate("document.documentElement.scrollWidth - window.innerWidth")
                assert overflow <= 2, f"horizontal overflow on home: {overflow}px"

                # Verify 'Why it works' includes Jag kan det retrieval proof note
                if vw == 1280:
                    hp.click("#nav-why")
                    hp.wait_for_selector(".hw-why-list")
                    why_txt = hp.locator(".hw-why-list").inner_text()
                    assert "Jag kan det" in why_txt and "retrieval proof" in why_txt.lower(), \
                        "Why it works missing Jag kan det retrieval proof line"
                    hp.click("#back-home")
                    hp.wait_for_selector("#start-btn")

                # Start new word -> test 'Jag kan det' PASS path on fixture word 1
                hp.click("#start-btn")
                hp.wait_for_selector("#guess-choices .hw-choice")
                assert hp.locator("#guess-choices .hw-choice").count() == 4, "expected 4 guess choices"
                assert hp.locator("#btn-known").is_visible(), "Jag kan det button missing on guess step"

                word1 = hp.evaluate("window.HARD_DEBUG.getCurrentWord()")
                hp.click("#btn-known")
                hp.wait_for_selector("#known-input")
                hp.fill("#known-input", word1["lemma"])
                hp.click("#btn-known-check")
                hp.wait_for_selector("#hw-bank .hw-tile")

                proof_sent = hp.evaluate("window.HARD_DEBUG.getCurrentSentence()")
                assert proof_sent["type"] in ("object_first", "bisats_neg"), \
                    f"expected object_first or bisats_neg in Jag kan det proof, got {proof_sent['type']}"
                has_roles_proof = hp.evaluate("document.querySelector('#builder-area').classList.contains('show-roles')")
                assert not has_roles_proof, "role colours should be hidden before attempt in Jag kan det proof"

                for norm in [c["t"].lower() for c in proof_sent["chunks"]]:
                    hp.locator(f'#hw-bank .hw-tile[data-norm="{norm}"]').first.click()
                hp.click("#btn-check")
                hp.wait_for_selector("#known-pass-box")
                pass_txt = hp.locator("#known-pass-box").inner_text()
                assert "see you in a few weeks" in pass_txt.lower(), f"missing pass note: {pass_txt}"

                # Verify FSRS Easy grade, +XP, and daily cap NOT consumed
                known_check = hp.evaluate("""wid => {
                    const st = window.HARD_DEBUG.getState();
                    const dayKey = Object.keys(st.days)[0];
                    const drec = st.days[dayKey] || {};
                    return {
                        card: st.cards[wid] || null,
                        xp: st.xp,
                        inNewStarted: (drec.newStarted || []).includes(wid),
                        inKnownSkipped: (drec.knownSkipped || []).includes(wid)
                    };
                }""", word1["id"])
                assert known_check["card"] is not None, "Jag kan det did not create FSRS card"
                assert known_check["card"]["interval"] >= 10, \
                    f"expected FSRS Easy interval >= 10d, got {known_check['card']['interval']}"
                assert known_check["xp"] >= 20, f"expected XP >= 20, got {known_check['xp']}"
                assert not known_check["inNewStarted"], "Jag kan det pass should NOT consume daily new-word cap"
                assert known_check["inKnownSkipped"], "Jag kan det pass should record in knownSkipped"

                # Advance to fixture word 2 -> test 'Jag kan det' MISS path -> normal card/lab flow
                hp.click("#btn-next-word")
                hp.wait_for_selector("#btn-known")
                word2 = hp.evaluate("window.HARD_DEBUG.getCurrentWord()")
                hp.click("#btn-known")
                hp.wait_for_selector("#known-input")
                hp.fill("#known-input", "felaktigtord")
                hp.click("#btn-known-check")
                hp.wait_for_selector("#btn-known-to-card")

                # Miss falls back to normal Word Card
                hp.click("#btn-known-to-card")
                hp.wait_for_selector("#btn-to-lab")
                assert hp.locator("#play-va").is_visible(), "Voice A button missing"
                assert hp.locator("#play-vb").is_visible(), "Voice B button missing"
                if vw == 1280:
                    hp.wait_for_timeout(200)
                    hp.screenshot(path=str(SHOTS / f"hard_card_{vw}x{vh}.png"), full_page=True)

                # Start Sentence Lab and build 1st sentence correctly
                hp.click("#btn-to-lab")
                hp.wait_for_selector("#hw-bank .hw-tile")
                has_roles = hp.evaluate("document.querySelector('#builder-area').classList.contains('show-roles')")
                assert not has_roles, "role colours should be hidden before any wrong try"

                chunks = hp.evaluate("window.HARD_DEBUG.getCurrentSentence().chunks.map(c => c.t.toLowerCase())")
                assert len(chunks) >= 3, f"expected chunks, got {chunks}"
                for norm in chunks:
                    hp.locator(f'#hw-bank .hw-tile[data-norm="{norm}"]').first.click()
                hp.click("#btn-check")
                hp.wait_for_selector("#hw-feedback .hw-slot-grid")
                fb = hp.locator("#hw-feedback").inner_text()
                assert "Perfekt" in fb, f"expected Perfekt feedback, got: {fb}"
                hp.wait_for_timeout(250)
                hp.screenshot(path=str(SHOTS / f"hard_lab_{vw}x{vh}.png"), full_page=True)

                if vw == 1280:
                    acount = hp.evaluate("Object.keys(window.HARD_AUDIO || {}).length")
                    assert acount >= 1, f"expected HARD_AUDIO clips mapped, got {acount}"
                    # Verify Prediction task fallback when clip is missing (never blocks)
                    opened = hp.evaluate('window.HARD_DEBUG.openPredictTask("hw0001")')
                    assert opened, "failed to open prediction task"
                    hp.wait_for_selector("#predict-card")
                    amode = hp.locator("#predict-card").get_attribute("data-audio-mode")
                    assert amode in ("clip", "tts", "text"), f"unexpected predict audio mode: {amode}"
                    if amode == "text":
                        assert hp.locator("#predict-text-fallback").is_visible(), \
                            "text fallback should be visible when no clip and no Swedish voice"
                    hp.click("#rev-choices .hw-choice >> nth=0")
                    hp.wait_for_selector("#hw-feedback .hw-slot-grid")

            except AssertionError as e:
                failures.append(f"{label}: ASSERT {e}")
            except Exception as e:
                failures.append(f"{label}: {type(e).__name__} {e}")
            if herrors:
                failures.extend(f"{label}: {e}" for e in herrors)
            print(("FAIL  " if (herrors or any(f.startswith(label) for f in failures)) else "OK    ") + label)
            ctx.close()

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
