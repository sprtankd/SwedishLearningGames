# Editor pass log — `words_11.js`

Total fixes: 22

- `hw0511` (object_first): `Henne litar jag helt på.` → `Den nya läkaren litar jag helt på.` — avoid literary emphatic fronted pronoun 'Henne'
- `hw0513` (perfect): `Barnet har blivit övertygat om att sova.` → `Teamet har blivit övertygat om den nya idén.` — more natural collocation than 'övertygat om att sova'
- `hw0515` (bisats_neg): `Maja klagar på att de inte granskar fakta.` → `Maja påpekar att de inte granskar fakta.` — avoid merging verb+prep 'klagar på' into one V chunk
- `hw0516` (bisats_neg): `Omar säger att han inte gillar kyla, i synnerhet inte blåst.` → `Omar säger att han inte gillar kyla, i synnerhet blåst.` — trim from 11 to 10 words and tighten phrasing
- `hw0522` (object_first): `Utsatta familjer vill kommunen hjälpa snabbt.` → `Utsatta familjer vill vi hjälpa snabbt.` — use pronoun subject 'vi' so object-first cannot read as subject-first
- `hw0522` (future): `Mötet ska börja på utsatt tid i morgon.` → `Vi ska börja mötet på utsatt tid i morgon.` — use human planner 'Vi' with 'ska' instead of inanimate 'Mötet'
- `hw0523` (question): `Är den nya metoden ytterst ovanlig?` → `Är det ytterst bråttom med svaret i dag?` — more natural everyday question
- `hw0526` (question): `Är adressen fortfarande hemlig?` → `Är hans nya adress fortfarande hemlig?` — expand from 4 words to 6 words (5-10 word target)
- `hw0527` (future): `Kursen ska ge tid för andlig vila.` → `Kursen kommer att ge tid för andlig vila.` — use 'kommer att' for inanimate subject 'Kursen' instead of 'ska'
- `hw0531` (past): `Det var jättesnällt av dig att ringa.` → `Det var väldigt snällt av dig att ringa.` — separate 'snällt' from compound 'jättesnällt' so target matches word boundary
- `hw0532` (future): `att ligga kvar[v]` → `att ligga[v] | kvar[P]` — split particle 'kvar' into its own P chunk
- `hw0538` (question): `Kan du någon svensk visa på gitarr?` → `Kan du spela någon svensk visa på gitarr?` — add 'spela' for more natural Swedish phrasing
- `hw0540` (object_first): `Stort engagemang uppskattar alla chefer.` → `Stort engagemang uppskattar vi verkligen här.` — use pronoun subject 'vi' instead of second noun 'alla chefer'
- `hw0544` (sound): `trap=null, rhetorical question tip` → `trap='soft-g', direct tip` — mark soft-g trap accurately and clarify tip
- `hw0545` (object_first): `Mina förväntningar motsvarar kursen helt och hållet.` → `Mina förväntningar motsvarar den helt och hållet.` — use pronoun subject 'den' to prevent two-noun subject-first reading
- `hw0547` (future): `Vi ska skicka pengarna omedelbart i morgon.` → `Vi ska skicka pengarna omedelbart efter mötet.` — replace contradictory 'omedelbart i morgon' with 'omedelbart efter mötet'
- `hw0549` (bisats_neg): `sv 'tror' vs chunk 'tycker'` → `sv & chunk both 'tycker'` — align sv with chunks
- `hw0550` (future): `Reglerna ska skydda integriteten i vården.` → `De nya reglerna kommer att skydda integriteten i vården.` — use 'kommer att' for inanimate subject 'reglerna' instead of 'ska'
- `hw0554` (subject_first): `Tillsammans åstadkommer vi mycket mer än ensamma.` → `Vi åstadkommer mycket mer tillsammans.` — make true subject-first and align sv with chunks
- `hw0554` (past): `Laget åstadkom en stor skräll i finalen.` → `Laget åstadkom ett bra resultat i finalen.` — replace rare 'skräll' with SFI C/D vocabulary 'ett bra resultat'
- `hw0556` (bisats_neg): `Erik säger att schemat inte ligger fast beroende på vädret.` → `Hon säger att vi inte åker ut beroende på vädret.` — clearer, more natural Swedish sentence
- `hw0557` (bisats_neg): `Hon tycker att ett betyg inte säger allt om en elev.` → `Hon tycker att betyg inte säger allt om en elev.` — trim from 11 to 10 words and make more idiomatic

## Claude review 2026-12-06 (edits in hard/data only)
- hw0545 motsvara [object_first]: "Mina förväntningar motsvarar den helt och hållet." → "På papperet motsvarar kursen ett års studier."
- hw0518 bana [future]: "Henrik ska börja på en ny bana i höst." → "Klubben ska rusta upp banan inför tävlingen."
- hw0536 avsikt [future]: "Jag ska skriva ner min avsikt i mejlet." → "Jag ska göra min avsikt tydlig på mötet."
- hw0546 i allmänhet [future]: "Priserna kommer i allmänhet att stiga i höst." → "Folk i allmänhet kommer att märka skillnaden."
- hw0514 bruk [bisats_neg]: "Läkaren säger att regeln inte är i bruk längre." → "Guiden berättar att kvarnen inte är i bruk längre."
- hw0521 huruvida [bisats_neg]: "Sara undrar huruvida bussen inte går i kväll." → "Polisen utreder huruvida mannen inte stannade vid rött ljus."
- hw0523 ytterst [bisats_neg]: "Erik säger att han ytterst inte ansvarar för felet." → "Erik säger att det inte är han som ytterst ansvarar för felet."
- hw0556 beroende på [bisats_neg]: "Hon säger att vi inte åker ut beroende på vädret." → "Hon säger att priset inte varierar beroende på säsong."
- hw0523 ytterst [question]: "Är det ytterst bråttom med svaret i dag?" → "Vem är ytterst ansvarig för säkerheten?"
