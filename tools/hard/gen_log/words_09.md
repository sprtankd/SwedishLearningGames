# Editor pass log — `words_09.js`

Total fixes logged: 14 (3 initial validation fixes + 11 native-Swedish/English editor pass fixes).

1. `hw0413 knappt` [future]: `"Vi kommer knappt att hinna med sista bussen."` → `"Hon kommer att sova knappt fem timmar i natt."` (keeps literal `kommer att` for validator and demonstrates `knappt` before a number).
2. `hw0425 i slutet` [bisats_neg]: `"Jag märker att boken inte slutar bra i slutet."` → `"Jag märker att boken inte blir tråkig i slutet."` (fixed `sv`/`en` mismatch with chunks and removed clumsy "slutar ... i slutet").
3. `hw0435 rädd` [future]: `"Du kommer inte att bli rädd i flyget."` → `"Du ska inte behöva bli rädd på flyget."` (fixed preposition `på flyget` and future marker `ska`).
4. `hw0414 enkelt` [perfect]: `"Nils har enkelt lagat cykeln själv."` → `"Nils har löst uppgiften väldigt enkelt."` (more natural Swedish position for manner adverb `enkelt`).
5. `hw0417 begära` [object_first]: `"Ett nytt pass begär man hos polisen."` → `"Ett kvitto begär man direkt i kassan."` (natural collocation: you `ansöker om` a passport, you `begär` a receipt).
6. `hw0420 akta` [bisats_neg]: `"Mamma varnar att du inte aktar dig på trappan."` → `"Pappa säger att du inte aktar dig på isen."` (natural Swedish verb choice and natural English translation).
7. `hw0424 orsaka` [object_first]: `"Stora problem orsakar det sena tåget ofta."` → `"Många förseningar orsakar snön varje vinter."` (smoother Swedish O-V-S phrasing).
8. `hw0426 drygt` [bisats_neg]: `"Lukas säger att väskan inte väger drygt tio kilo."` → `"Lukas säger att tåget inte stannar på drygt en timme."` (avoids unnatural direct negation of `drygt`).
9. `hw0428 otroligt` [bisats_neg]: `"Jonas tycker att boken inte är otroligt spännande."` → `"Hon blir otroligt glad när du inte glömmer henne."` (avoids unnatural `inte är otroligt`; keeps BIFF order in the `när`-clause).
10. `hw0431 reda` [bisats_neg]: English `"She says that she does not have track of the keys."` → `"She says that she can't keep track of the keys."` (more natural English).
11. `hw0447 återkomma` [bisats_neg]: `"Hon hoppas att felet inte återkommer igen."` → `"Hon hoppas att felet inte återkommer i morgon."` (removed pleonasm `återkommer igen`).
12. `hw0449 anställd` [future]: `"Butiken ska ta in en ny anställd i maj."` → `"Butiken ska söka en ny anställd i maj."` (more natural Swedish verb and avoids unsplit particle chunk).
13. `hw0451 förr` [future]: `"Sanningen ska visas förr eller senare."` → `"Sanningen kommer att bli känd förr eller senare."` (more idiomatic Swedish).
14. `hw0453 beröra` [object_first]: `"Många familjer berör den här ändringen direkt."` → `"Den här frågan berör vi inte på mötet."` (unambiguous O-V-S order using pronoun subject `vi`).

## Claude review 2026-12-06 (edits in hard/data only)
- hw0431 reda [perfect]: "Du har fått reda på tiden nu." → "Vi har äntligen fått reda på vem som vann."
- hw0431 reda [bisats_neg]: "Hon säger att hon inte har reda på nycklarna." → "Hon säger att hon inte kan hålla reda på nycklarna."
- hw0448 bevisa [object_first]: "Sin oskuld bevisar han med nya bilder." → "Det påståendet kan ingen bevisa."
- hw0423 allmänhet [object_first]: "Allmänheten varnar polisen via radion i dag." → "Allmänheten varnar vi via radion i dag."
- hw0433 uppmana [object_first]: "Alla gäster uppmanar hotellet att spara vatten." → "Alla gäster uppmanar vi att spara vatten."
