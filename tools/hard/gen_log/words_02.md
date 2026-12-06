# Editor Pass Log — `words_02.js`

Each line records a before → after fix made during the native-Swedish + English-teacher editor pass.

- `hw0068 gärna [question]`: `Vill du gärna följa med på bio?` → `Vad gör du gärna på helgen?` (more natural Swedish question with 'gärna' (avoid awkward yes/no 'Vill du gärna...') and removed merged particle chunk)
- `hw0071 område [future]` (chunks): `Vi[S] | ska[V] | titta på[v] | två nya områden[O] | i morgon[X]` → `Vi[S] | ska[V] | titta[v] | på[P] | två nya områden[O] | i morgon[X]` (split particle 'på' into its own P chunk)
- `hw0073 väldigt [bisats_neg]`: `Hon säger att boken inte är väldigt svår.` → `Läraren säger att provet inte är lätt men väldigt nyttigt.` (replaced unnatural 'inte är väldigt svår' with natural contrast 'inte är lätt men väldigt nyttigt')
- `hw0078 verkligen [question]` (chunks): `Behöver[V] | du[S] | verkligen[A] | ta med[v] | allt det där[O]` → `Behöver[V] | du[S] | verkligen[A] | ta[v] | med[P] | allt det där[O]` (split particle 'med' into its own P chunk)
- `hw0079 fortfarande [future]` (chunks): `Hon[S] | ska[V] | fortfarande[A] | bo kvar[v] | i Uppsala i höst[X]` → `Hon[S] | ska[V] | fortfarande[A] | bo[v] | kvar[P] | i Uppsala i höst[X]` (split particle 'kvar' into its own P chunk)
- `hw0087 ganska [bisats_neg]`: `Sofia säger att hon inte hinner fast det är ganska nära.` → `Sofia säger att hon inte badar trots ganska varmt vatten.` (trimmed from 11 words to 10 words for spec length (5-10 words))
- `hw0089 istället [bisats_neg]`: `Erik säger att han inte vill åka bil utan gå istället.` → `Erik säger att han inte kör utan går istället.` (trimmed from 11 words to 9 words for spec length and cleaner phrasing)
- `hw0093 val [future]` (chunks): `Vi[S] | kommer[V] | att stå inför[v] | ett viktigt val[O]` → `Vi[S] | kommer[V] | att stå[v] | inför ett viktigt val[X]` (separated preposition 'inför' out of infinitive v chunk)
- `hw0096 flest [object_first]`: `Flest poäng får laget med bäst försvar.` → `Flest poäng får de nästan varje säsong.` (used unambiguous pronoun subject 'de' in object_first)
- `hw0099 medan [subject_first]` (chunks): `Jag[S] | lyssnar på musik[V] | medan[C] | jag städar[X]` → `Jag[S] | lyssnar[V] | på musik[X] | medan[C] | jag städar[X]` (separated prepositional phrase 'på musik' out of V chunk)
- `hw0103 emot [future]` (chunks): `Jag[S] | kommer[V] | att se fram emot[v] | vår resa i sommar[O]` → `Jag[S] | kommer[V] | att se[v] | fram emot[P] | vår resa i sommar[O]` (split particle 'fram emot' into its own P chunk)
- `hw0107 när det gäller [past]`: `Vi kom överens snabbt när det gäller priset.` → `Vi kom överens snabbt när det gällde priset.` (matched past tense 'gällde' with 'kom' and split adverb 'snabbt' out of P chunk)

## Claude review 2026-12-06 (edits in hard/data only)
- hw0068 gärna [perfect]: "Vi har gärna haft gäster på sommaren." → "Vi hade gärna kommit, men vi var sjuka."
- hw0097 en [perfect]: "Kursen har gett en mycket nytt mod." → "Sådana dagar har alltid gjort en glad."
- hw0076 bruka [future]: "Vi kommer att handla här varje vecka." → "Vi ska äta där vi brukar."
- hw0090 heller [past]: "Hon såg inte bussen heller i går." → "Hon såg inte bussen i går heller."
