# Editor pass log — `words_13.js`

Total fixes: 13

- `hw0610` (`bekämpa`, `bisats_neg`): `Många anser att landet inte bekämpar fusk nog.` → `Många anser att landet inte bekämpar fusk tillräckligt.` (more natural Swedish adverb; split `fusk[O]` and `tillräckligt[X]`).
- `hw0617` (`i själva verket`, `future`): `Det nya tåget kommer i själva verket att gå snabbare.` → `Det nya tåget ska i själva verket gå snabbare.` (avoids split `kommer ... att` validator failure while keeping natural V2 adverb placement).
- `hw0619` (`läsning`, `bisats_neg`): `Läraren märker att läsningen inte längre tar tid.` → `Läraren märker att läsningen inte längre tar lång tid.` (idiomatic Swedish to match "no longer takes a long time").
- `hw0625` (`återstå`, `perfect`): `Ett sista problem har alltid återstått att lösa.` → `Många frågor har återstått efter varje möte.` (simpler, more natural Swedish).
- `hw0627` (`framställa`, `bisats_neg`): chunk `fakta rätt[O]` → split into `fakta[O]` and `rätt[X]` (accurate role tagging).
- `hw0630` (`köp`, `past`): `en` `"Fatima regretted the purchase already the day after."` → `"Fatima regretted the purchase the very next day."` (natural English instead of literal Swedish `"already the day after"`).
- `hw0633` (`prägla`, `object_first`): `Hela samtalet präglar en lugn och vänlig ton.` → `Mig präglar barndomen fortfarande väldigt mycket.` (removed subject/object ambiguity by fronting unambiguous object pronoun `Mig`).
- `hw0641` (`främmande`, `object_first`): `Främmande människor pratar han sällan med på bussen.` → `Främmande språk förstår han lättare än förr.` (cleaner direct-object fronting without stranded preposition `med`).
- `hw0644` (`föreställning`, `object_first`): `En fantastisk föreställning ger cirkusen varje kväll.` → `Den nya föreställningen ser vi på lördag.` (more natural everyday Swedish).
- `hw0644` (`föreställning`, `bisats_neg`): `Eva sa att hon inte har någon tydlig föreställning om jobbet.` → `Eva sa att hon inte hade någon föreställning om jobbet.` (tightened from 11 to 10 words and aligned past tense `hade` with `sa`).
- `hw0651` (`varav`, `bisats_neg`): `Han sa att han inte läste alla texter, varav två var svåra.` → `Hon sa att hon inte behöll kläderna, varav hälften skänktes.` (tightened from 12 to 10 words).
- `hw0656` (`tillverka`, `question`): `Var tillverkar de de här varma jackorna?` → `Var tillverkar företaget de här varma jackorna?` (avoided double `de de`).
- `hw0656` (`tillverka`, `bisats_neg`): chunk `modellen längre[O]` → split into `modellen[O]` and `längre[X]` (accurate role tagging).

## Claude review 2026-12-06 (edits in hard/data only)
- hw0638 väsentlig [future]: "Det ska spela en väsentlig roll i valet." → "Frågan kommer att spela en väsentlig roll i valet."
- hw0645 lyda [future]: "Alla spelare ska lyda domaren på planen." → "Hunden kommer att lyda dig efter kursen."
- hw0626 självständig [object_first]: "Självständiga medarbetare uppskattar varje chef." → "Självständiga medarbetare uppskattar jag mycket."
- hw0640 fördrag [object_first]: "Ett gemensamt fördrag stöder båda länderna idag." → "Det fördraget skrev de under redan 1995."
