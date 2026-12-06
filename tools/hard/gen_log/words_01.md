# Editor Pass Log — `words_01.js`

11 fixes applied across the 49 words (7 on kept words from p1/p2, 4 on newly written words):

1. `hw0021 ingen [bisats_neg]`: incomplete draft note `"Lina vet att ingen inte vill ha semester."` (missing chunks/fields) → `"Ingen vet varför bussen inte kommer."` (natural Swedish, no double negative, complete schema).
2. `hw0014 då [future]`: `"Vi ska fira ordentligt då på lördag."` (clunky `då på lördag`) → `"Vi ska fira hemma hos oss då."`
3. `hw0016 mot [question]`: `"Har du något mot att vänta här?"` (idiomatic Swedish requires `emot` here, not `mot`) → `"Går det här tåget mot Uppsala?"`
4. `hw0022 även [bisats_neg]`: `"Han sa att priset inte gäller även på helgen."` (awkward `inte gäller även`) → `"Han sa även att priset inte gäller på helgen."`
5. `hw0024 sedan [perfect]`: `"Vi har ätit frukost och handlat sedan."` (stiff trailing `sedan`) → `"Vi har ätit frukost och sedan handlat mat."`
6. `hw0029 sådan [past]`: `"Vi hade ett sådant fint väder i juni."` (uncountable `väder` does not take `ett`) → `"Vi hade sådant fint väder i juni."`
7. `hw0030 inom [bisats_neg]`: `"De säger att vägen inte blir klar inom maj."` (`inom` takes a duration, not a month name) → `"De säger att vägen inte blir klar inom en månad."`
8. `hw0044 anse [future]`: chunking `att[C] | anse[v]` → `att anse[v]` (matches all other `kommer att` sentences in the file).
9. `hw0048 därför [bisats_neg]`: `"Hon vet därför att hon inte hinner."` (adjacent `därför att` risks misreading as "because") → `"Därför tror jag att han inte kommer i tid."`
10. `hw0051 samt [bisats_neg]`: `"Hon märker att hon inte har nycklar samt plånbok."` (unnatural `samt` under negation) → `"Läraren samt eleverna ser att bussen inte kommer."`
11. `hw0054 ur [future]`: `"Jag ska lyfta ur väskorna från bilen."` (redundant `ur` particle + `från`) → `"Jag ska lyfta ut väskorna ur bilen."`

## Claude review 2026-12-06 (edits in hard/data/words_01.js only)
- hw0015 böra [perfect]: "Han hade bort ringa läkaren i går." → "Han borde ha ringt läkaren i går."
- hw0015 böra [future]: "Vi ska börja träna två gånger i veckan." → "Vi ska se vad vi bör göra."
- hw0038 dock [question]: "Kan du dock skicka mejlet i dag?" → "Vill du ändå följa med?"
- hw0045 slag [object_first]: "Det slaget räddade målvakten lätt." → "Det slaget kände jag i hela armen."
- hw0045 slag [question]: "Vilket slag av kaffe gillar du bäst?" → "Vilket slags kaffe gillar du bäst?"
- hw0053 som [perfect]: "Det har varit som kallast i januari." → "Vädret har varit som finast den här veckan."
