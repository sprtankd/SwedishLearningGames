# Editor Pass Log — `words_05.js`

Total fixes logged: **17** (4 validator fixes + 13 editor-pass quality fixes across all 49 words).

1. `hw0215 konstatera [subject_first]`: chunks `går ner[V]` → `går[V] | ner[P]` (particle `ner` split into its own `P` chunk).
2. `hw0216 klart [perfect]`: `Vi har tänkt klart på det nya förslaget.` → `De har uttryckt sig väldigt klart i brevet.` (natural Swedish collocation for "clearly"; `tänka klart på` sounded like "finish thinking").
3. `hw0216 klart [future]`: `Det kommer så klart att regna på festen.` → `Vi ska så klart fira hennes nya jobb.` (validator requires `ska` or adjacent `kommer att`).
4. `hw0219 avse [object_first]`: `Den nya regeln avser främst stora företag.` (with `explain: "WAIT_FIX"`) → `Stora företag avser den nya regeln främst.` (true object-first order + complete explanation).
5. `hw0222 ond [future]`: `Det kommer inte att göra ont hos tandläkaren.` → `Det ska inte göra ont hos tandläkaren.` (validator requires `ska` or adjacent `kommer att`).
6. `hw0222 ond [bisats_neg]`: chunks `ont längre[O]` → `ont[O] | längre[X]` (cleanly separate object `ont` from adverbial `längre`).
7. `hw0223 utom [bisats_neg]`: `Amina vet att ingen utom hon inte svarade.` (broken double negative + `explain: "WAIT_FIX_UTOM"`) → `Amina vet att affären inte har öppet utom på lördagar.` (natural Swedish + complete BIFF explanation).
8. `hw0229 åtminstone [object_first]`: `I dag skiner solen åtminstone över staden.` → `I morgon får vi åtminstone lite sol.` (more natural adverb placement).
9. `hw0233 lösa [past]`: `Teknikern löste felet med internet ganska snabbt.` → `Teknikern löste problemet med internet ganska snabbt.` (natural collocation `lösa problemet`).
10. `hw0236 drabba [object_first]`: `Hela kusten drabbade stormen i natt.` → `Oss drabbade stormen inte alls i natt.` (unambiguous object pronoun `Oss` in 1st place).
11. `hw0241 ställning [bisats_neg]`: chunks `ställning än[O]` → `ställning[O] | än[X]` (separate object `ställning` from time adverb `än`).
12. `hw0242 främst [bisats_neg]`: `Erik sa att han främst inte vill flytta.` → `Erik sa att han inte främst tänker på pengarna.` (natural Swedish `inte främst`).
13. `hw0247 emellertid [future]`: `Arbetet kommer emellertid att ta lite längre tid.` → `Vi ska emellertid diskutera frågan nästa vecka.` (validator requires `ska` or adjacent `kommer att`).
14. `hw0247 emellertid [bisats_neg]`: `Rapporten visar att metoden emellertid inte fungerar överallt.` → `Rapporten visar emellertid att metoden inte fungerar överallt.` (natural placement of `emellertid` in main clause).
15. `hw0253 samtidigt som [bisats_neg]`: `Han kör bil samtidigt som han inte tittar framåt.` → `Han kollar mobilen samtidigt som han inte lyssnar på oss.` (more natural everyday Swedish).
16. `hw0255 i samband med [bisats_neg]`: `Chefen sa att vi inte får resa i samband med mässan.` (11 words) → `Chefen sa att vi inte reser i samband med mässan.` (10 words, within 5–10 word target).
17. `hw0259 omfatta [object_first]`: `Hela landet omfattar den nya regeln.` → `Den här delen omfattar kursen inte ännu.` (clearer subject/object distinction and more natural fronting).

## Claude review 2026-12-06 (edits in hard/data only)
- hw0219 avse [object_first]: "Stora företag avser den nya regeln främst." → "Den frågan avser jag att ta upp på mötet."
- hw0242 främst [bisats_neg]: "Erik sa att han inte främst tänker på pengarna." → "Erik säger att det inte främst handlar om pengar."
