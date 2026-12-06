# Editor Pass Log — `words_15.js`

16 fixes applied (1 structural fix during initial validation + 15 native Swedish / editor-pass improvements):

1. `hw0749 lämpa sig` (`object_first`): `För nybörjare lämpar sig den här boken utmärkt.` → `För nybörjare lämpar den sig utmärkt.` (pronoun subject `den` in 3rd slot so `S` precedes reflexive `sig` cleanly)
2. `hw0710 tillvaro` (`question`): `Hur trivs du med tillvaron i nya staden?` → `Hur trivs du med tillvaron i den nya staden?` (added required definite article `den` before `nya staden`)
3. `hw0712 strax` (`bisats_neg`): `Fatima säger att hon inte hinner strax.` → `Fatima säger att hon inte kan komma strax efter lunch.` (more idiomatic pairing of negation with `strax`)
4. `hw0714 angelägen` (`object_first`): `Ett så angeläget beslut tar vi genast.` → `Ett så angeläget beslut fattar vi genast.` (more natural collocation `fatta beslut`)
5. `hw0720 mått` (`perfect`): `Vi har mätt alla mått i hallen.` → `Vi har tagit alla mått i hallen.` (avoided redundant `mätt ... mått`; idiomatic `ta mått`)
6. `hw0722 försäkring` (`object_first`): `En bra försäkring behöver alla som hyr.` → `En bra försäkring behöver man alltid här.` (clear pronoun subject `man` to prevent subject-first misreading)
7. `hw0727 uppgå` (`subject_first`): `Hyran uppgår till niotusen kronor i månaden.` → `Hyran uppgår till nio tusen kronor i månaden.` (consistent spacing for thousands)
8. `hw0736 jämställdhet` (`future`): `Företaget ska göra en plan för jämställdhet.` → `Företaget ska arbeta mer för jämställdhet.` (more natural Swedish collocation)
9. `hw0738 föreställa` (`object_first`): `En gammal bro föreställer det här fotot.` → `En gammal bro föreställer det inte alls.` (replaced second noun with pronoun subject `det` so it cannot read as subject-first)
10. `hw0738 föreställa` (`future`): `Statyn ska föreställa stadens första borgmästare.` → `Den nya statyn kommer att föreställa en sjöman.` (switched to `kommer att` for true future with a non-agentive subject)
11. `hw0745 sinne` (`future`): `Vi ska hålla ett öppet sinne på mötet.` → `Vi ska ha ett öppet sinne på mötet.` (idiomatic Swedish `ha ett öppet sinne` instead of anglicism `hålla`)
12. `hw0748 i huvudsak` (`bisats_neg`): `Hon säger att boken inte i huvudsak är för barn.` → `Hon säger att mötet i huvudsak inte handlar om lön.` (more natural Swedish adverb order in subordinate clause)
13. `hw0749 lämpa sig` (`question`): `Lämpar sig rummet för ett mindre möte?` → `Lämpar rummet sig för ett litet möte?` (smoother `V S sig` order matching `object_first`)
14. `hw0750 lura` (`object_first`): `Mig lurar du inte så lätt.` → `Den gamle hunden lurar man inte så lätt.` (removed emphatic fronted pronoun `Mig`, using unambiguous pronoun subject `man`)
15. `hw0753 trygg` (`object_first`): `Ett tryggt hem vill alla föräldrar ge.` → `Ett tryggt hem vill vi ge våra barn.` (added indirect object `våra barn` and pronoun subject `vi`)
16. `hw0753 trygg` (`bisats_neg`): `Hon säger att hunden inte är trygg ensam.` → `Hon säger att hunden inte känner sig trygg ensam.` (more idiomatic `känna sig trygg`)

## Claude review 2026-12-06 (edits in hard/data only)
- hw0715 skylla [object_first]: "Trafiken skyller jag inte på i dag." → "Den här gången skyller jag inte på trafiken."
- hw0724 avsedd [object_first]: "För cyklister är den nya banan avsedd." → "Enligt skylten är banan avsedd för cyklister."
- hw0728 bön [object_first]: "En stilla bön ber han före maten." → "Före maten ber han alltid en stilla bön."
- hw0738 föreställa [object_first]: "En gammal bro föreställer det inte alls." → "Enligt guiden föreställer tavlan en gammal bro."
- hw0740 förtryck [object_first]: "Allt förtryck måste vi säga emot." → "Allt förtryck måste vi stå upp mot."
- hw0743 syssla [object_first]: "Med musik sysslar han varje kväll." → "På fritiden sysslar han mest med musik."
- hw0748 i huvudsak [bisats_neg]: "Hon säger att mötet i huvudsak inte handlar om lön." → "Hon säger att mötet inte i huvudsak handlar om lön."
