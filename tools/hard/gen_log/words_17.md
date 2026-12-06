# Editor pass log — `words_17.js`

Reviewed all 49 words (343 sentences): 16 kept from `words_17_a.json` (`hw0805`–`hw0820`) + 33 newly written (`hw0821`–`hw0853`).

- `hw0814` [past] `en`: 'The decision consequently became valid already in March.' → 'Consequently, the decision took effect as early as March.' (natural English)
- `hw0815` [question] `en`: 'Does it amuse you to solve crosswords?' → 'Do you enjoy doing crosswords?' (natural English)
- `hw0826` [question] `en`: 'May I have permission to open the window a little?' → 'May I open the window a little?' (natural English)
- `hw0826` [future] `en`: 'We will travel away during the break in October.' → 'We will go away during the October break.' (natural English)
- `hw0827` [subject_first] `sv`: 'Tåget åker i motsatt riktning mot centrum.' → 'Tåget åker i motsatt riktning från centrum.' (avoid ambiguity of 'mot centrum')
- `hw0829` [past] `en`: 'The team lost by merely one goal yesterday.' → 'The team lost by just a single goal yesterday.' (natural English)
- `hw0833` [question] `chunks[3]`: "{'t': 'i Sverige', 'r': 'X', 'pn': True}" → "{'t': 'i Sverige', 'r': 'X'}" (chunk starts with lowercase preposition)
- `hw0834` [bisats_neg] `sv`: 'Chefen säger att problemet inte huvudsakligen gäller pengar.' → 'Chefen säger att felet inte huvudsakligen beror på oss.' (more natural Swedish collocation)
- `hw0838` [object_first] `sv`: 'Höga anspråk har inte alla gäster.' → 'Så höga anspråk har vi inte längre.' (more natural Swedish and clean 'inte' chunk)
- `hw0840` [subject_first] `chunks[3]`: "{'t': 'i Lund', 'r': 'X', 'pn': True}" → "{'t': 'i Lund', 'r': 'X'}" (chunk starts with lowercase preposition)
- `hw0840` [future] `sv`: 'Vi ska göra bytet av däck på lördag.' → 'Vi ska planera bytet av lägenhet i höst.' (more idiomatic than 'göra bytet av däck')
- `hw0844` [bisats_neg] `sv`: 'Sara märker att jobbet inte känns tungt ju mer hon lär sig.' → 'Det märks att priset inte sjunker ju längre vi väntar.' (shorten to 10 words and clearer sense)
- `hw0845` [bisats_neg] `sv`: 'Jonas tycker att boken inte är tämligen ny längre.' → 'Jonas tycker att det tämligen nya systemet inte fungerar.' (avoid awkward 'inte är tämligen ny')
- `hw0846` [object_first] `chunks[3]`: "{'t': 'från Göteborg', 'r': 'X', 'pn': True}" → "{'t': 'från Göteborg', 'r': 'X'}" (chunk starts with lowercase preposition)
- `hw0846` [bisats_neg] `sv`: 'Karin säger att hon inte hinner fika då och då.' → 'Ali märker att nätet inte fungerar bra då och då.' (more natural Swedish)
- `hw0848` [future] `en`: 'I will write a polite reply tonight.' → 'I will write a friendly reply tonight.' (align with primary meaning)
- `hw0851` [question] `sv`: 'Vilken station kliver ni på tåget vid?' → 'Vid vilken station kliver ni på tåget?' (cleaner Swedish without trailing 'vid')

## Claude review 2026-12-06 (edits in hard/data only)
- hw0836 hylla [object_first]: "Den nya boken hyllar alla recensenter i dag." → "Hennes nya bok hyllar jag gärna på min blogg."
- hw0821 hemsk [bisats_neg]: "Ali tycker att kaffet inte smakar hemskt." → "Ali tycker att vädret inte är så hemskt."
- hw0815 roa [object_first]: "Barnen roar farfar med roliga sagor." → "Barnen roar han med roliga sagor."
- hw0842 företagare [object_first]: "Unga företagare stödjer kommunen med kurser." → "Unga företagare stödjer vi med kurser och lån."
- hw0817 möjliggöra [object_first]: "Distansarbete möjliggör modern teknik på många kontor." → "Distansarbete möjliggör vi med bra teknik."
