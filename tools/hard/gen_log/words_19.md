# Editor pass log — `words_19.js`

18 fixes applied during native Swedish & English teacher editor pass:

- `hw0905 krets` (`bisats_neg`): `Hon vet att kretsen inte är sluten.` → `Hon säger att hon inte känner hela kretsen.` (keep main 'social circle' meaning instead of unglossed circuit sense)
- `hw0908 förnuft` (`bisats_neg`): `Jonas tycker att beslutet inte har något förnuft.` → `Jonas tycker att de inte lyssnar på förnuftet.` (natural Swedish collocation: people listen to reason, decisions don't "have reason")
- `hw0909 därav` (`subject_first`): `Vi har tio platser och därav tre lediga.` → `Vi har tio platser, därav tre lediga.` (idiomatic comma-separated `därav` without redundant `och`)
- `hw0909 därav` (`question`): `Följer inte ett stort problem därav?` → `Kommer inte stadens namn därav?` (more natural everyday Swedish question with `därav`)
- `hw0909 därav` (`past`): `Tjugo gäster kom och därav fem barn.` → `Tjugo gäster kom, därav fem barn.` (idiomatic `därav` apposition without `och`)
- `hw0917 därpå` (`perfect`): `Hon har inte hört av honom veckan därpå.` → `Hon hade inte hört av honom veckan därpå.` (past perfect `hade` required with finished past time phrase `veckan därpå`)
- `hw0920 yttersta` (`object_first`): `Det yttersta ansvaret bär vi tillsammans.` → `På den yttersta kanten ställer vi lampan.` (avoid repeating `det yttersta ansvaret` 3 times; add physical 'outermost' example)
- `hw0922 ledsen` (`bisats_neg`): `Jag är ledsen att jag inte hinner komma.` → `Hon säger att hon inte är ledsen längre.` (move target `ledsen` inside the `att`-clause with BIFF order per Extra Rule 7)
- `hw0925 hals` (`past`): `Hon fick ett guldhalsband runt halsen.` → `Hon bar ett vackert halsband runt halsen.` (`bära ... runt halsen` is much more natural than `få ... runt halsen`)
- `hw0928 antagande` (`future`): `Riksdagen ska fira antagandet av den nya lagen.` → `Vi ska testa vårt antagande i morgon.` (Parliament doesn't "celebrate" adopting a law; natural everyday main-meaning sentence)
- `hw0931 åtal` (`object_first`): `Ett nytt åtal väcker åklagaren i dag.` → `Ett nytt åtal väcker hon i dag.` (use pronoun subject `hon` in `object_first` per Extra Rule 3)
- `hw0932 hållning` (`perfect`): `Sverige har behållit en neutral hållning länge.` → `Föreningen har behållit en lugn hållning länge.` (keep example timeless/everyday)
- `hw0937 trist` (`bisats_neg`): `Karin tycker att jobbet inte är trist alls.` → `Karin säger att jobbet inte är trist alls.` (`säger att ... inte` avoids Swedish neg-raising preference on `tycker inte att`)
- `hw0941 brand` (`past`): `Sommaren bjöd på ovanligt många bränder.` → `Det utbröt ovanligt många bränder i somras.` (`bjuda på` sounds too upbeat for wildfires; `utbryta` is the natural verb for fires)
- `hw0946 i och med` (`bisats_neg`): `Hon säger att vi inte stressar i och med pausen.` → `Hon säger att vi inte förlorar tid i och med bytet.` (more natural everyday phrasing with `i och med`)
- `hw0947 oj` (`object_first`): `När priset syns ropar han bara oj.` → `När dörren öppnas ropar alla oj.` (more natural Swedish trigger clause)
- `hw0947 oj` (`perfect`): `Vi har ofta tänkt oj över vädret här.` → `Vi har ofta ropat oj åt priserna.` (`ropa oj åt` is more idiomatic than `tänka oj över`)
- `hw0951 snarast` (`future` + `bisats_neg`): `Teknikern ska laga felet snarast i morgon.` → `Teknikern ska laga felet snarast möjligt.` and `Hon säger att problemet snarast inte är stort.` → `Hon säger att hon inte kan svara snarast.` (remove redundant `snarast i morgon` and awkward `snarast inte`)

## Claude review 2026-12-06 (edits in hard/data only)
- hw0920 yttersta [object_first]: "På den yttersta kanten ställer vi lampan." → "I yttersta nödfall ringer vi polisen."
- hw0931 åtal [object_first]: "Ett nytt åtal väcker hon i dag." → "I dag väcker åklagaren åtal mot mannen."
- hw0924 kränka [future]: "Det beslutet kommer inte att kränka avtalet." → "Det nya förslaget kommer att kränka de boendes integritet."
- hw0924 kränka [bisats_neg]: "Domstolen säger att regeln inte kränker lagen." → "Hon säger att skämtet inte var menat att kränka någon."
- hw0939 dåvarande [future]: "Jag ska fika med min dåvarande chef i morgon." → "I föreläsningen ska jag berätta om den dåvarande regeringen."
- hw0943 minskning [future]: "Det nya priset kommer att ge en minskning." → "Den nya regeln kommer att ge en tydlig minskning av utsläppen."
- hw0907 inneha [bisats_neg]: "Reglerna säger att han inte innehar tillståndet." → "Polisen säger att han inte innehar tillstånd för vapnet."
- hw0909 därav [bisats_neg]: "Rapporten visar att priset inte stiger därav." → "Läkaren tror att huvudvärken inte kommer därav."
- hw0951 snarast [bisats_neg]: "Hon säger att hon inte kan svara snarast." → "Chefen säger att ärendet inte behöver lösas snarast."
- hw0947 oj [perfect]: "Vi har ofta ropat oj åt priserna." → "Jag har sagt oj flera gånger i dag."
