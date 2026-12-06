# 🇸🇪 Svenska Spel — Swedish Learning Games

Open **`index.html`** in any browser (double-click it). No server, no internet needed.
Keep all files in this folder together — the games share `swedish-data.js`, `grammar-data.js` and `shared.js`.

## The games

| Game | File | What it teaches |
|---|---|---|
| ⚡ Flashcards | `flashcards.html` | 1593 words with spaced repetition (Leitner boxes) — missed cards return sooner |
| 🎯 Quiz Quest | `quiz.html` | Multiple choice SV→EN, EN→SV, and listen-and-choose; streak multipliers |
| 🧠 Memory Match | `match.html` | Pair Swedish/English cards against the clock |
| 🌧️ Word Rain | `wordrain.html` | Arcade typing — translate falling words before they land |
| 🧩 Sentence Builder | `sentence.html` | Word order: SVO, **V2 inversion**, questions, **bisats & BIFF** — 5 levels + free practice |
| 🗣️ Sound Lab | `pronounce.html` | Hard/soft **K, G, SK**, the sj-sound [ɧ] and tje-sound [ɕ], with exceptions |
| ⚒️ Grammar Forge | `grammar.html` | Verb tenses (30 irregulars + 4 groups), noun forms (en/ett, plural, definite), adjective agreement |
| 🧠 Svåra ord | `hardwords.html` | The 1000 hardest frequent Swedish words for English speakers — 7 sentence patterns each, plain-English grammar notes, FSRS scheduling |

## Svåra ord
**Svåra ord** ("hard words") targets the 1000 hardest Swedish words for an English speaker out of the 3000 most frequent words, ordered by frequency rank and scheduled with FSRS. Each word comes with its key forms, why it trips English speakers, a memory hook, sound tips, and seven everyday sentence patterns (subject-first, object-first V2, question, past, perfect, future, and *bisats* with *inte*).

Word frequency and CEFR levels from the Swedish Kelly list (Volodina & Johansson Kokkinakis, Språkbanken, CC BY 4.0, https://doi.org/10.23695/6act-rs25).

## Content sources
- 964 words + example sentences parsed from *1000 Swedish Words — Enhanced with Sentences* (your PDF guide)
- 629 supplement words (animals, clothes, professions, verbs, phrases…) → **1593 words total**
- Grammar drills built from the Word Order, Verb, Noun, and Adjective guide PDFs

## Audio — how it works
1. **Pre-generated Swedish audio** (`audio/` folder, 44 MB): every word AND example sentence —
   3145 clips — spoken by Microsoft's native Swedish neural voice (Sofie), plus 49 real human
   recordings from Wiktionary that take priority. Fully offline, authentic in ANY browser.
2. Anything without a clip falls back to your browser's Swedish TTS voice — and never to an
   English voice (silence + a hint instead of garbled audio).
3. Click the **🔊 button** in any game's header to check audio status, pick a TTS voice, and test.
4. To regenerate clips (e.g. after adding words): `python tools/gen_tts.py` (needs `pip install edge-tts`).

## Tips
- Progress (XP, streak, word mastery) is saved in your browser's localStorage — same browser = progress kept.
- Flashcards: Space = flip, ←/1 = again, →/2 = got it.
- Suggested routine: 1 flashcard session + 1 quiz round daily, sentence builder level per day, Sound Lab twice a week.

## Rebuilding the dataset
`tools/parse_words.py` re-parses the PDF extract, `tools/build_data.py` regenerates `swedish-data.js`,
`tools/verify.py` runs a headless-browser smoke test of all pages (needs Python + Playwright).
