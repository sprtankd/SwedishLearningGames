(window.HARD_WORDS = window.HARD_WORDS || []).push(...[
  {
    "id": "hw0005",
    "rank": 30,
    "lemma": "få",
    "pos": "verb",
    "cefr": "A1",
    "en": "to get / receive / be allowed to",
    "en_more": [
      "may (permission)",
      "to have to (with infinitive)",
      "to manage to (få tag på)"
    ],
    "forms": {
      "verb": {
        "inf": "få",
        "pres": "får",
        "past": "fick",
        "supine": "fått",
        "imper": "få",
        "group": "4",
        "particle": "tag på"
      }
    },
    "why_hard": "One tiny word covers 'get', 'receive', 'may', and 'have to', and its past tense 'fick' looks nothing like 'få'. With particles like 'få tag på' (get hold of), it shifts meaning again.",
    "hook": "Picture getting a ticket (fick) that says you are allowed (få) in.",
    "false_friend": null,
    "sound": {
      "trap": null,
      "tip": "Say a long, rounded 'aw' sound (like 'law'), then shorten it sharply in 'fått'.",
      "accent": 1
    },
    "sentences": [
      {
        "type": "subject_first",
        "sv": "Jag får ett nytt kort på måndag.",
        "en": "I am getting a new card on Monday.",
        "chunks": [
          { "t": "Jag", "r": "S" },
          { "t": "får", "r": "V" },
          { "t": "ett nytt kort", "r": "O" },
          { "t": "på måndag", "r": "X" }
        ],
        "end": ".",
        "target": "får",
        "no_target_reason": null,
        "tense": "present",
        "explain": "Normal order: subject 'Jag' first, then the present-tense verb 'får' in 2nd place (V2), followed by the object and time."
      },
      {
        "type": "object_first",
        "sv": "Det svaret får du i morgon.",
        "en": "That answer you will get tomorrow.",
        "chunks": [
          { "t": "Det svaret", "r": "O" },
          { "t": "får", "r": "V" },
          { "t": "du", "r": "S" },
          { "t": "i morgon", "r": "X" }
        ],
        "end": ".",
        "target": "får",
        "no_target_reason": null,
        "tense": "present",
        "explain": "The object 'Det svaret' moves to 1st place for emphasis, so V2 (the verb is always 2nd) pushes 'du' right after 'får'."
      },
      {
        "type": "question",
        "sv": "Får man parkera här på kvällen?",
        "en": "Is one allowed to park here in the evening?",
        "chunks": [
          { "t": "Får", "r": "V" },
          { "t": "man", "r": "S" },
          { "t": "parkera", "r": "v" },
          { "t": "här på kvällen", "r": "X" }
        ],
        "end": "?",
        "target": "Får",
        "no_target_reason": null,
        "tense": "present",
        "explain": "Yes/no questions start directly with the verb 'Får' (here meaning 'may / be allowed'), followed by subject 'man' and infinitive 'parkera'."
      },
      {
        "type": "past",
        "sv": "Hon fick tag på billiga biljetter i går.",
        "en": "She got hold of cheap tickets yesterday.",
        "chunks": [
          { "t": "Hon", "r": "S" },
          { "t": "fick", "r": "V" },
          { "t": "tag på", "r": "P" },
          { "t": "billiga biljetter", "r": "O" },
          { "t": "i går", "r": "X" }
        ],
        "end": ".",
        "target": "fick tag på",
        "no_target_reason": null,
        "tense": "past",
        "explain": "Irregular past 'fick' sits in 2nd place after 'Hon', and the particle phrase 'tag på' turns 'få' into 'get hold of'."
      },
      {
        "type": "perfect",
        "sv": "Vi har fått ett trevligt mejl från skolan.",
        "en": "We have received a nice email from the school.",
        "chunks": [
          { "t": "Vi", "r": "S" },
          { "t": "har", "r": "V" },
          { "t": "fått", "r": "v" },
          { "t": "ett trevligt mejl", "r": "O" },
          { "t": "från skolan", "r": "X" }
        ],
        "end": ".",
        "target": "fått",
        "no_target_reason": null,
        "tense": "perfect",
        "explain": "Perfect tense uses 'har' in 2nd place (V2) plus the supine 'fått' right after it to show a completed action."
      },
      {
        "type": "future",
        "sv": "Du ska få tillbaka pengarna nästa vecka.",
        "en": "You will get the money back next week.",
        "chunks": [
          { "t": "Du", "r": "S" },
          { "t": "ska", "r": "V" },
          { "t": "få", "r": "v" },
          { "t": "tillbaka", "r": "P" },
          { "t": "pengarna", "r": "O" },
          { "t": "nästa vecka", "r": "X" }
        ],
        "end": ".",
        "target": "få",
        "no_target_reason": null,
        "tense": "future",
        "explain": "Future tense pairs 'ska' in 2nd place with the infinitive 'få', and the particle 'tillbaka' adds the meaning 'back'."
      },
      {
        "type": "bisats_neg",
        "sv": "Läkaren säger att jag inte får lyfta tungt.",
        "en": "The doctor says that I am not allowed to lift heavy things.",
        "chunks": [
          { "t": "Läkaren", "r": "S" },
          { "t": "säger", "r": "V" },
          { "t": "att", "r": "C" },
          { "t": "jag", "r": "S" },
          { "t": "inte", "r": "A" },
          { "t": "får", "r": "V" },
          { "t": "lyfta", "r": "v" },
          { "t": "tungt", "r": "X" }
        ],
        "end": ".",
        "target": "får",
        "no_target_reason": null,
        "tense": "present",
        "explain": "Main clause follows V2 ('Läkaren säger'). After 'att', BIFF order puts 'inte' BEFORE the finite verb 'får'."
      }
    ]
  },
  {
    "id": "hw0023",
    "rank": 98,
    "lemma": "ju",
    "pos": "adverb",
    "cefr": "A1",
    "en": "as you know / of course",
    "en_more": [
      "you know",
      "after all"
    ],
    "forms": {},
    "why_hard": "English has no single word for 'ju'. Swedes slip it into everyday sentences to mean 'we both already know this', and it never belongs in a real question.",
    "hook": "Think of 'ju' as saying 'J-U: Just between Us, we both know this!'",
    "false_friend": null,
    "sound": {
      "trap": null,
      "tip": "Pronounced like a quick, unstressed 'yu' — let it glide softly after the verb.",
      "accent": 1
    },
    "sentences": [
      {
        "type": "subject_first",
        "sv": "Det är ju fredag i dag.",
        "en": "It is Friday today, as you know.",
        "chunks": [
          { "t": "Det", "r": "S" },
          { "t": "är", "r": "V" },
          { "t": "ju", "r": "A" },
          { "t": "fredag", "r": "O" },
          { "t": "i dag", "r": "X" }
        ],
        "end": ".",
        "target": "ju",
        "no_target_reason": null,
        "tense": "present",
        "explain": "Subject 'Det' is 1st, verb 'är' is 2nd (V2), and sentence adverb 'ju' sits right after the verb to signal shared knowledge."
      },
      {
        "type": "object_first",
        "sv": "I morgon har vi ju ledigt.",
        "en": "Tomorrow we have the day off, of course.",
        "chunks": [
          { "t": "I morgon", "r": "F" },
          { "t": "har", "r": "V" },
          { "t": "vi", "r": "S" },
          { "t": "ju", "r": "A" },
          { "t": "ledigt", "r": "O" }
        ],
        "end": ".",
        "target": "ju",
        "no_target_reason": null,
        "tense": "present",
        "explain": "Since 'ju' is an adverb and cannot take an object, time phrase 'I morgon' takes 1st place; V2 puts 'har' 2nd, 'vi' 3rd, then 'ju'."
      },
      {
        "type": "question",
        "sv": "Har du nyckeln med dig i dag?",
        "en": "Do you have the key with you today?",
        "chunks": [
          { "t": "Har", "r": "V" },
          { "t": "du", "r": "S" },
          { "t": "nyckeln", "r": "O" },
          { "t": "med dig i dag", "r": "X" }
        ],
        "end": "?",
        "target": null,
        "no_target_reason": "ju is not used in real questions because it assumes the listener already knows the fact; this shows the normal question pattern without it.",
        "tense": "present",
        "explain": "Real questions drop 'ju' completely and open directly with the verb 'Har', followed by subject 'du' and the object."
      },
      {
        "type": "past",
        "sv": "Vi träffades ju på tåget i fjol.",
        "en": "We met on the train last year, remember.",
        "chunks": [
          { "t": "Vi", "r": "S" },
          { "t": "träffades", "r": "V" },
          { "t": "ju", "r": "A" },
          { "t": "på tåget i fjol", "r": "X" }
        ],
        "end": ".",
        "target": "ju",
        "no_target_reason": null,
        "tense": "past",
        "explain": "Past-tense 'träffades' sits in 2nd place after 'Vi', and 'ju' comes right after the verb like other sentence adverbs."
      },
      {
        "type": "perfect",
        "sv": "Han har ju redan köpt kaffe.",
        "en": "He has already bought coffee, you know.",
        "chunks": [
          { "t": "Han", "r": "S" },
          { "t": "har", "r": "V" },
          { "t": "ju", "r": "A" },
          { "t": "redan", "r": "A" },
          { "t": "köpt", "r": "v" },
          { "t": "kaffe", "r": "O" }
        ],
        "end": ".",
        "target": "ju",
        "no_target_reason": null,
        "tense": "perfect",
        "explain": "Perfect tense puts 'har' in 2nd place and supine 'köpt' later; sentence adverbs 'ju' and 'redan' sit neatly between them."
      },
      {
        "type": "future",
        "sv": "Vi ska ju äta middag hos mamma.",
        "en": "We are going to eat dinner at Mom's, you know.",
        "chunks": [
          { "t": "Vi", "r": "S" },
          { "t": "ska", "r": "V" },
          { "t": "ju", "r": "A" },
          { "t": "äta", "r": "v" },
          { "t": "middag", "r": "O" },
          { "t": "hos mamma", "r": "X" }
        ],
        "end": ".",
        "target": "ju",
        "no_target_reason": null,
        "tense": "future",
        "explain": "Future 'ska' takes 2nd place (V2), 'ju' slots right after 'ska', and infinitive 'äta' follows."
      },
      {
        "type": "bisats_neg",
        "sv": "Hon vet att bussen ju inte går sent.",
        "en": "She knows that the bus obviously does not run late.",
        "chunks": [
          { "t": "Hon", "r": "S" },
          { "t": "vet", "r": "V" },
          { "t": "att", "r": "C" },
          { "t": "bussen", "r": "S" },
          { "t": "ju", "r": "A" },
          { "t": "inte", "r": "A" },
          { "t": "går", "r": "V" },
          { "t": "sent", "r": "X" }
        ],
        "end": ".",
        "target": "ju",
        "no_target_reason": null,
        "tense": "present",
        "explain": "After subjunction 'att', BIFF order moves both sentence adverbs ('ju' and 'inte') BEFORE the finite verb 'går'."
      }
    ]
  },
  {
    "id": "hw0026",
    "rank": 113,
    "lemma": "tycka",
    "pos": "verb",
    "cefr": "A1",
    "en": "to think / have an opinion",
    "en_more": [
      "to like (tycka om)",
      "to feel / find"
    ],
    "forms": {
      "verb": {
        "inf": "tycka",
        "pres": "tycker",
        "past": "tyckte",
        "supine": "tyckt",
        "imper": "tyck",
        "group": "2b",
        "particle": "om"
      }
    },
    "why_hard": "Swedish splits English 'think' into three verbs: 'tycka' is ONLY for personal opinions (not beliefs like 'tro' or mental effort like 'tänka'). Add the stressed particle 'om' and it flips to 'like'.",
    "hook": "TYCKA = your personal taste/tick; add OM ('tycka om') to say you like it.",
    "false_friend": null,
    "sound": {
      "trap": "long-short",
      "tip": "The 'y' is short and crisp (pursed lips like 'ee') because double consonant 'ck' follows.",
      "accent": 2
    },
    "sentences": [
      {
        "type": "subject_first",
        "sv": "Jag tycker om varmt kaffe på morgonen.",
        "en": "I like hot coffee in the morning.",
        "chunks": [
          { "t": "Jag", "r": "S" },
          { "t": "tycker", "r": "V" },
          { "t": "om", "r": "P" },
          { "t": "varmt kaffe", "r": "O" },
          { "t": "på morgonen", "r": "X" }
        ],
        "end": ".",
        "target": "tycker om",
        "no_target_reason": null,
        "tense": "present",
        "explain": "Subject 'Jag' is 1st, Group 2b verb 'tycker' is 2nd (V2), and stressed particle 'om' right after it turns 'think' into 'like'."
      },
      {
        "type": "object_first",
        "sv": "Den här boken tycker många om.",
        "en": "This book many people like.",
        "chunks": [
          { "t": "Den här boken", "r": "O" },
          { "t": "tycker", "r": "V" },
          { "t": "många", "r": "S" },
          { "t": "om", "r": "P" }
        ],
        "end": ".",
        "target": "tycker om",
        "no_target_reason": null,
        "tense": "present",
        "explain": "Object 'Den här boken' fronts to 1st place; V2 keeps 'tycker' 2nd, pushes subject 'många' 3rd, and leaves particle 'om' at the end."
      },
      {
        "type": "question",
        "sv": "Vad tycker du om nya planen?",
        "en": "What do you think of the new plan?",
        "chunks": [
          { "t": "Vad", "r": "Q" },
          { "t": "tycker", "r": "V" },
          { "t": "du", "r": "S" },
          { "t": "om nya planen", "r": "X" }
        ],
        "end": "?",
        "target": "tycker",
        "no_target_reason": null,
        "tense": "present",
        "explain": "Question word 'Vad' takes 1st place, verb 'tycker' stays 2nd (V2), and subject 'du' comes 3rd. Here unstressed 'om' means 'about'."
      },
      {
        "type": "past",
        "sv": "Vi tyckte att filmen var för lång.",
        "en": "We thought that the movie was too long.",
        "chunks": [
          { "t": "Vi", "r": "S" },
          { "t": "tyckte", "r": "V" },
          { "t": "att", "r": "C" },
          { "t": "filmen", "r": "S" },
          { "t": "var", "r": "V" },
          { "t": "för lång", "r": "X" }
        ],
        "end": ".",
        "target": "tyckte",
        "no_target_reason": null,
        "tense": "past",
        "explain": "Group 2b adds '-te' after voiceless 'k' to make past 'tyckte', sitting in 2nd place after subject 'Vi'."
      },
      {
        "type": "perfect",
        "sv": "Hon har alltid tyckt om stark mat.",
        "en": "She has always liked spicy food.",
        "chunks": [
          { "t": "Hon", "r": "S" },
          { "t": "har", "r": "V" },
          { "t": "alltid", "r": "A" },
          { "t": "tyckt", "r": "v" },
          { "t": "om", "r": "P" },
          { "t": "stark mat", "r": "O" }
        ],
        "end": ".",
        "target": "tyckt om",
        "no_target_reason": null,
        "tense": "perfect",
        "explain": "Perfect tense combines 'har' (2nd place) with supine 'tyckt' (Group 2b adds '-t'), while adverb 'alltid' sits between them."
      },
      {
        "type": "future",
        "sv": "Du kommer att tycka om hennes hus.",
        "en": "You are going to like her house.",
        "chunks": [
          { "t": "Du", "r": "S" },
          { "t": "kommer", "r": "V" },
          { "t": "att tycka", "r": "v" },
          { "t": "om", "r": "P" },
          { "t": "hennes hus", "r": "O" }
        ],
        "end": ".",
        "target": "tycka om",
        "no_target_reason": null,
        "tense": "future",
        "explain": "'kommer att' + infinitive 'tycka' predicts the future; 'kommer' holds the 2nd (V2) slot right after 'Du'."
      },
      {
        "type": "bisats_neg",
        "sv": "Han säger att han inte tycker om vintern.",
        "en": "He says that he does not like winter.",
        "chunks": [
          { "t": "Han", "r": "S" },
          { "t": "säger", "r": "V" },
          { "t": "att", "r": "C" },
          { "t": "han", "r": "S" },
          { "t": "inte", "r": "A" },
          { "t": "tycker", "r": "V" },
          { "t": "om", "r": "P" },
          { "t": "vintern", "r": "O" }
        ],
        "end": ".",
        "target": "tycker om",
        "no_target_reason": null,
        "tense": "present",
        "explain": "Inside the 'att' clause, BIFF order puts 'inte' before the finite verb 'tycker', while particle 'om' stays right after it."
      }
    ]
  },
  {
    "id": "hw0034",
    "rank": 143,
    "lemma": "väl",
    "pos": "adverb",
    "cefr": "A1",
    "en": "surely / I suppose / well",
    "en_more": [
      "right? (checking with listener)",
      "probably"
    ],
    "forms": {},
    "why_hard": "When stressed, 'väl' means 'well' (like English). When unstressed in a statement, it softens what you say into 'surely / I suppose / right?' — inviting the listener to agree.",
    "hook": "Unstressed 'väl' is a gentle Swedish tag question: '...I suppose, right?'",
    "false_friend": null,
    "sound": {
      "trap": null,
      "tip": "Sounds like 'vel' (short 'e' when unstressed as a particle; longer 'ä' when stressed as 'well').",
      "accent": 1
    },
    "sentences": [
      {
        "type": "subject_first",
        "sv": "Det går väl bra med tåget.",
        "en": "It will probably go fine with the train, right.",
        "chunks": [
          { "t": "Det", "r": "S" },
          { "t": "går", "r": "V" },
          { "t": "väl", "r": "A" },
          { "t": "bra", "r": "X" },
          { "t": "med tåget", "r": "X" }
        ],
        "end": ".",
        "target": "väl",
        "no_target_reason": null,
        "tense": "present",
        "explain": "Subject 'Det' is 1st, verb 'går' is 2nd (V2), and unstressed 'väl' sits right after the verb to invite agreement."
      },
      {
        "type": "object_first",
        "sv": "I dag hinner du väl fika.",
        "en": "Today you probably have time for fika, right.",
        "chunks": [
          { "t": "I dag", "r": "F" },
          { "t": "hinner", "r": "V" },
          { "t": "du", "r": "S" },
          { "t": "väl", "r": "A" },
          { "t": "fika", "r": "v" }
        ],
        "end": ".",
        "target": "väl",
        "no_target_reason": null,
        "tense": "present",
        "explain": "'väl' is an adverb so time phrase 'I dag' takes 1st place; V2 keeps 'hinner' 2nd, pushes 'du' 3rd, then 'väl'."
      },
      {
        "type": "question",
        "sv": "Hur väl känner du den här staden?",
        "en": "How well do you know this city?",
        "chunks": [
          { "t": "Hur väl", "r": "Q" },
          { "t": "känner", "r": "V" },
          { "t": "du", "r": "S" },
          { "t": "den här staden", "r": "O" }
        ],
        "end": "?",
        "target": "väl",
        "no_target_reason": null,
        "tense": "present",
        "explain": "Question phrase 'Hur väl' (stressed 'well') takes 1st place, verb 'känner' is 2nd (V2), and subject 'du' is 3rd."
      },
      {
        "type": "past",
        "sv": "Ni kom väl hem före midnatt.",
        "en": "You got home before midnight, I suppose.",
        "chunks": [
          { "t": "Ni", "r": "S" },
          { "t": "kom", "r": "V" },
          { "t": "väl", "r": "A" },
          { "t": "hem", "r": "X" },
          { "t": "före midnatt", "r": "X" }
        ],
        "end": ".",
        "target": "väl",
        "no_target_reason": null,
        "tense": "past",
        "explain": "Past-tense 'kom' sits in 2nd place after 'Ni', followed immediately by sentence adverb 'väl' softening the assumption."
      },
      {
        "type": "perfect",
        "sv": "Sara har väl redan skickat brevet.",
        "en": "Sara has surely sent the letter already.",
        "chunks": [
          { "t": "Sara", "r": "S", "pn": true },
          { "t": "har", "r": "V" },
          { "t": "väl", "r": "A" },
          { "t": "redan", "r": "A" },
          { "t": "skickat", "r": "v" },
          { "t": "brevet", "r": "O" }
        ],
        "end": ".",
        "target": "väl",
        "no_target_reason": null,
        "tense": "perfect",
        "explain": "Perfect tense uses 'har' (2nd place) + supine 'skickat', with sentence adverbs 'väl' and 'redan' tucked in between."
      },
      {
        "type": "future",
        "sv": "Vi ska väl ses på lördag.",
        "en": "We are going to meet on Saturday, aren't we.",
        "chunks": [
          { "t": "Vi", "r": "S" },
          { "t": "ska", "r": "V" },
          { "t": "väl", "r": "A" },
          { "t": "ses", "r": "v" },
          { "t": "på lördag", "r": "X" }
        ],
        "end": ".",
        "target": "väl",
        "no_target_reason": null,
        "tense": "future",
        "explain": "Future 'ska' sits in 2nd place (V2), 'väl' follows it to check confirmation, and infinitive 'ses' completes the verb."
      },
      {
        "type": "bisats_neg",
        "sv": "Hon säger att han inte mår så väl.",
        "en": "She says that he is not feeling so well.",
        "chunks": [
          { "t": "Hon", "r": "S" },
          { "t": "säger", "r": "V" },
          { "t": "att", "r": "C" },
          { "t": "han", "r": "S" },
          { "t": "inte", "r": "A" },
          { "t": "mår", "r": "V" },
          { "t": "så väl", "r": "X" }
        ],
        "end": ".",
        "target": "väl",
        "no_target_reason": null,
        "tense": "present",
        "explain": "Main clause is V2 ('Hon säger'). After 'att', BIFF order puts 'inte' before verb 'mår'; stressed 'väl' here means 'well'."
      }
    ]
  },
  {
    "id": "hw0047",
    "rank": 189,
    "lemma": "nog",
    "pos": "adverb",
    "cefr": "A1",
    "en": "probably / I think / enough",
    "en_more": [
      "likely",
      "surely (reassuring)"
    ],
    "forms": {},
    "why_hard": "Stressed 'nog' means 'enough' (related to English 'enough'), but unstressed 'nog' is Sweden's favorite polite hedge: 'probably / I reckon / it'll be fine'.",
    "hook": "Unstressed 'nog' = 'e-NOG-h of a chance' → 'probably / I think so'.",
    "false_friend": null,
    "sound": {
      "trap": null,
      "tip": "Long 'oo' vowel (as in 'moon'), with a soft 'g' that almost disappears in fast speech.",
      "accent": 1
    },
    "sentences": [
      {
        "type": "subject_first",
        "sv": "Det blir nog varmt i eftermiddag.",
        "en": "It will probably get warm this afternoon.",
        "chunks": [
          { "t": "Det", "r": "S" },
          { "t": "blir", "r": "V" },
          { "t": "nog", "r": "A" },
          { "t": "varmt", "r": "X" },
          { "t": "i eftermiddag", "r": "X" }
        ],
        "end": ".",
        "target": "nog",
        "no_target_reason": null,
        "tense": "present",
        "explain": "Subject 'Det' is 1st, present verb 'blir' is 2nd (V2), and 'nog' sits right after the verb to express a gentle guess."
      },
      {
        "type": "object_first",
        "sv": "På fredag åker vi nog bort.",
        "en": "On Friday we are probably going away.",
        "chunks": [
          { "t": "På fredag", "r": "F" },
          { "t": "åker", "r": "V" },
          { "t": "vi", "r": "S" },
          { "t": "nog", "r": "A" },
          { "t": "bort", "r": "P" }
        ],
        "end": ".",
        "target": "nog",
        "no_target_reason": null,
        "tense": "present",
        "explain": "Because 'nog' is an adverb without an object, time phrase 'På fredag' starts the sentence; V2 puts 'åker' 2nd and 'vi' 3rd."
      },
      {
        "type": "question",
        "sv": "Har vi nog med tid i dag?",
        "en": "Do we have enough time today?",
        "chunks": [
          { "t": "Har", "r": "V" },
          { "t": "vi", "r": "S" },
          { "t": "nog med tid", "r": "O" },
          { "t": "i dag", "r": "X" }
        ],
        "end": "?",
        "target": "nog",
        "no_target_reason": null,
        "tense": "present",
        "explain": "Yes/no question starts with verb 'Har', then subject 'vi'. Here stressed 'nog' means 'enough' ('nog med tid')."
      },
      {
        "type": "past",
        "sv": "Han glömde nog mobilen på jobbet.",
        "en": "He probably forgot his phone at work.",
        "chunks": [
          { "t": "Han", "r": "S" },
          { "t": "glömde", "r": "V" },
          { "t": "nog", "r": "A" },
          { "t": "mobilen", "r": "O" },
          { "t": "på jobbet", "r": "X" }
        ],
        "end": ".",
        "target": "nog",
        "no_target_reason": null,
        "tense": "past",
        "explain": "Past-tense 'glömde' is in 2nd place (V2) after 'Han', with 'nog' directly after the verb showing probability."
      },
      {
        "type": "perfect",
        "sv": "Bussen har nog redan åkt.",
        "en": "The bus has probably already left.",
        "chunks": [
          { "t": "Bussen", "r": "S" },
          { "t": "har", "r": "V" },
          { "t": "nog", "r": "A" },
          { "t": "redan", "r": "A" },
          { "t": "åkt", "r": "v" }
        ],
        "end": ".",
        "target": "nog",
        "no_target_reason": null,
        "tense": "perfect",
        "explain": "Perfect tense pairs 'har' (2nd place) with supine 'åkt'; both sentence adverbs 'nog' and 'redan' sit in between."
      },
      {
        "type": "future",
        "sv": "Vi ska nog stanna hemma i kväll.",
        "en": "We will probably stay home tonight.",
        "chunks": [
          { "t": "Vi", "r": "S" },
          { "t": "ska", "r": "V" },
          { "t": "nog", "r": "A" },
          { "t": "stanna", "r": "v" },
          { "t": "hemma i kväll", "r": "X" }
        ],
        "end": ".",
        "target": "nog",
        "no_target_reason": null,
        "tense": "future",
        "explain": "Future 'ska' sits in 2nd place (V2) after 'Vi', 'nog' softens the plan right after 'ska', and infinitive 'stanna' follows."
      },
      {
        "type": "bisats_neg",
        "sv": "Jag tror att han nog inte kommer.",
        "en": "I think that he probably will not come.",
        "chunks": [
          { "t": "Jag", "r": "S" },
          { "t": "tror", "r": "V" },
          { "t": "att", "r": "C" },
          { "t": "han", "r": "S" },
          { "t": "nog", "r": "A" },
          { "t": "inte", "r": "A" },
          { "t": "kommer", "r": "V" }
        ],
        "end": ".",
        "target": "nog",
        "no_target_reason": null,
        "tense": "present",
        "explain": "After subjunction 'att', BIFF order places sentence adverbs 'nog' and 'inte' before the verb 'kommer'."
      }
    ]
  },
  {
    "id": "hw0058",
    "rank": 217,
    "lemma": "samhälle",
    "pos": "noun",
    "cefr": "A1",
    "en": "society / community",
    "en_more": [
      "small town / settlement"
    ],
    "forms": {
      "noun": {
        "gender": "ett",
        "indef_sg": "samhälle",
        "def_sg": "samhället",
        "indef_pl": "samhällen",
        "def_pl": "samhällena"
      }
    },
    "why_hard": "No English look-alike, an 'ett' word ending in '-e' (plural '-en'), and used constantly in Swedish news, politics, and everyday talk about both 'society' and small local communities.",
    "hook": "Built from 'sam-' (together) + 'hålla' (hold): what holds people together = society.",
    "false_friend": null,
    "sound": {
      "trap": null,
      "tip": "Stress falls on 'sam-' with a short 'a' and short 'ä' before double 'll'; end with a soft 'eh'.",
      "accent": 2
    },
    "sentences": [
      {
        "type": "subject_first",
        "sv": "Samhället förändras snabbt varje år.",
        "en": "Society changes quickly every year.",
        "chunks": [
          { "t": "Samhället", "r": "S" },
          { "t": "förändras", "r": "V" },
          { "t": "snabbt", "r": "X" },
          { "t": "varje år", "r": "X" }
        ],
        "end": ".",
        "target": "Samhället",
        "no_target_reason": null,
        "tense": "present",
        "explain": "Definite ett-noun 'Samhället' (the society) is the subject in 1st place, followed by present verb 'förändras' in 2nd place (V2)."
      },
      {
        "type": "object_first",
        "sv": "Ett tryggt samhälle vill alla ha.",
        "en": "A safe society everyone wants to have.",
        "chunks": [
          { "t": "Ett tryggt samhälle", "r": "O" },
          { "t": "vill", "r": "V" },
          { "t": "alla", "r": "S" },
          { "t": "ha", "r": "v" }
        ],
        "end": ".",
        "target": "samhälle",
        "no_target_reason": null,
        "tense": "present",
        "explain": "The object 'Ett tryggt samhälle' fronts to 1st place (notice 'ett' + 'tryggt'), so V2 puts 'vill' 2nd and subject 'alla' 3rd."
      },
      {
        "type": "question",
        "sv": "Hur fungerar samhället i Sverige?",
        "en": "How does society work in Sweden?",
        "chunks": [
          { "t": "Hur", "r": "Q" },
          { "t": "fungerar", "r": "V" },
          { "t": "samhället", "r": "S" },
          { "t": "i Sverige", "r": "X" }
        ],
        "end": "?",
        "target": "samhället",
        "no_target_reason": null,
        "tense": "present",
        "explain": "Question word 'Hur' is 1st, finite verb 'fungerar' is 2nd (V2), and subject 'samhället' comes right after the verb."
      },
      {
        "type": "past",
        "sv": "De växte upp i ett litet samhälle.",
        "en": "They grew up in a small community.",
        "chunks": [
          { "t": "De", "r": "S" },
          { "t": "växte", "r": "V" },
          { "t": "upp", "r": "P" },
          { "t": "i ett litet samhälle", "r": "X" }
        ],
        "end": ".",
        "target": "samhälle",
        "no_target_reason": null,
        "tense": "past",
        "explain": "Past-tense 'växte' holds 2nd place after 'De', with particle 'upp' next; 'ett litet samhälle' shows ett-gender agreement."
      },
      {
        "type": "perfect",
        "sv": "Många små samhällen har fått ny busslinje.",
        "en": "Many small communities have gotten a new bus line.",
        "chunks": [
          { "t": "Många små samhällen", "r": "S" },
          { "t": "har", "r": "V" },
          { "t": "fått", "r": "v" },
          { "t": "ny busslinje", "r": "O" }
        ],
        "end": ".",
        "target": "samhällen",
        "no_target_reason": null,
        "tense": "perfect",
        "explain": "Plural 'samhällen' (ett-nouns ending in a vowel add '-n') is the subject; 'har' (2nd) + supine 'fått' builds the perfect tense."
      },
      {
        "type": "future",
        "sv": "Vi ska bygga ett bättre samhälle tillsammans.",
        "en": "We will build a better society together.",
        "chunks": [
          { "t": "Vi", "r": "S" },
          { "t": "ska", "r": "V" },
          { "t": "bygga", "r": "v" },
          { "t": "ett bättre samhälle", "r": "O" },
          { "t": "tillsammans", "r": "X" }
        ],
        "end": ".",
        "target": "samhälle",
        "no_target_reason": null,
        "tense": "future",
        "explain": "Future tense puts 'ska' in 2nd place (V2) after 'Vi', followed by infinitive 'bygga' and the object."
      },
      {
        "type": "bisats_neg",
        "sv": "Hon menar att samhället inte hjälper nog.",
        "en": "She thinks that society does not help enough.",
        "chunks": [
          { "t": "Hon", "r": "S" },
          { "t": "menar", "r": "V" },
          { "t": "att", "r": "C" },
          { "t": "samhället", "r": "S" },
          { "t": "inte", "r": "A" },
          { "t": "hjälper", "r": "V" },
          { "t": "nog", "r": "X" }
        ],
        "end": ".",
        "target": "samhället",
        "no_target_reason": null,
        "tense": "present",
        "explain": "Main clause is V2 ('Hon menar'). After subjunction 'att', BIFF order puts 'inte' before the verb 'hjälper'."
      }
    ]
  },
  {
    "id": "hw0063",
    "rank": 228,
    "lemma": "välja",
    "pos": "verb",
    "cefr": "A1",
    "en": "to choose / select / elect",
    "en_more": [
      "to pick",
      "to vote for"
    ],
    "forms": {
      "verb": {
        "inf": "välja",
        "pres": "väljer",
        "past": "valde",
        "supine": "valt",
        "imper": "välj",
        "group": "2 (irregular)",
        "particle": null
      }
    },
    "why_hard": "No obvious English look-alike, and the stem vowel jumps from 'ä' to 'a' (and drops the 'j') in the past and supine: välja → valde → valt.",
    "hook": "Think of a VAL-et letting you pick (valde/valt) your car — 'välja' = choose!",
    "false_friend": null,
    "sound": {
      "trap": null,
      "tip": "Pronounce the 'j' as an English 'y' in 'väljer' (VEL-yer), then drop it cleanly in 'valde' (VAHL-deh).",
      "accent": 2
    },
    "sentences": [
      {
        "type": "subject_first",
        "sv": "Jag väljer alltid tåget framför flyget.",
        "en": "I always choose the train over flying.",
        "chunks": [
          { "t": "Jag", "r": "S" },
          { "t": "väljer", "r": "V" },
          { "t": "alltid", "r": "A" },
          { "t": "tåget", "r": "O" },
          { "t": "framför flyget", "r": "X" }
        ],
        "end": ".",
        "target": "väljer",
        "no_target_reason": null,
        "tense": "present",
        "explain": "Subject 'Jag' is 1st, present verb 'väljer' is 2nd (V2), and frequency adverb 'alltid' comes right after the verb."
      },
      {
        "type": "object_first",
        "sv": "Den röda jackan väljer hon säkert.",
        "en": "The red jacket she will surely choose.",
        "chunks": [
          { "t": "Den röda jackan", "r": "O" },
          { "t": "väljer", "r": "V" },
          { "t": "hon", "r": "S" },
          { "t": "säkert", "r": "A" }
        ],
        "end": ".",
        "target": "väljer",
        "no_target_reason": null,
        "tense": "present",
        "explain": "Object 'Den röda jackan' moves to 1st place, so V2 keeps 'väljer' 2nd and pushes subject 'hon' into 3rd place."
      },
      {
        "type": "question",
        "sv": "Vilken kurs väljer du till hösten?",
        "en": "Which course are you choosing for autumn?",
        "chunks": [
          { "t": "Vilken kurs", "r": "Q" },
          { "t": "väljer", "r": "V" },
          { "t": "du", "r": "S" },
          { "t": "till hösten", "r": "X" }
        ],
        "end": "?",
        "target": "väljer",
        "no_target_reason": null,
        "tense": "present",
        "explain": "Question phrase 'Vilken kurs' fills slot 1, verb 'väljer' stays in slot 2 (V2), and subject 'du' follows in slot 3."
      },
      {
        "type": "past",
        "sv": "Vi valde en lugn restaurang vid vattnet.",
        "en": "We chose a quiet restaurant by the water.",
        "chunks": [
          { "t": "Vi", "r": "S" },
          { "t": "valde", "r": "V" },
          { "t": "en lugn restaurang", "r": "O" },
          { "t": "vid vattnet", "r": "X" }
        ],
        "end": ".",
        "target": "valde",
        "no_target_reason": null,
        "tense": "past",
        "explain": "Irregular past 'valde' (ä → a, no 'j') sits in 2nd place after subject 'Vi', followed by the object and place."
      },
      {
        "type": "perfect",
        "sv": "Erik har valt ett nytt yrke.",
        "en": "Erik has chosen a new profession.",
        "chunks": [
          { "t": "Erik", "r": "S", "pn": true },
          { "t": "har", "r": "V" },
          { "t": "valt", "r": "v" },
          { "t": "ett nytt yrke", "r": "O" }
        ],
        "end": ".",
        "target": "valt",
        "no_target_reason": null,
        "tense": "perfect",
        "explain": "Perfect tense pairs 'har' (2nd place) with irregular supine 'valt' (no 'j', vowel 'a'), then the object."
      },
      {
        "type": "future",
        "sv": "De ska välja en ny ordförande snart.",
        "en": "They will elect a new chairperson soon.",
        "chunks": [
          { "t": "De", "r": "S" },
          { "t": "ska", "r": "V" },
          { "t": "välja", "r": "v" },
          { "t": "en ny ordförande", "r": "O" },
          { "t": "snart", "r": "X" }
        ],
        "end": ".",
        "target": "välja",
        "no_target_reason": null,
        "tense": "future",
        "explain": "Future tense puts 'ska' in 2nd place (V2) after 'De' and uses the base infinitive 'välja' right after it."
      },
      {
        "type": "bisats_neg",
        "sv": "Jag förstår att du inte väljer den vägen.",
        "en": "I understand that you do not choose that way.",
        "chunks": [
          { "t": "Jag", "r": "S" },
          { "t": "förstår", "r": "V" },
          { "t": "att", "r": "C" },
          { "t": "du", "r": "S" },
          { "t": "inte", "r": "A" },
          { "t": "väljer", "r": "V" },
          { "t": "den vägen", "r": "O" }
        ],
        "end": ".",
        "target": "väljer",
        "no_target_reason": null,
        "tense": "present",
        "explain": "Main clause is V2 ('Jag förstår'). After 'att', BIFF order puts 'inte' before the finite verb 'väljer'."
      }
    ]
  },
  {
    "id": "hw0069",
    "rank": 242,
    "lemma": "ändå",
    "pos": "adverb",
    "cefr": "A1",
    "en": "still / anyway / nevertheless",
    "en_more": [
      "even so",
      "yet"
    ],
    "forms": {},
    "why_hard": "No English look-alike, and it can sit either right after the verb or at the end of a clause to signal 'despite all that, still/anyway'.",
    "hook": "Think of 'at the END (änd) of the day, THOUGH (då) — STILL / ANYWAY'.",
    "false_friend": null,
    "sound": {
      "trap": null,
      "tip": "Put the main stress on the second syllable '-då' (en-DAW) with a long rounded 'å'.",
      "accent": 1
    },
    "sentences": [
      {
        "type": "subject_first",
        "sv": "Vi går ändå ut i regnet.",
        "en": "We are going out in the rain anyway.",
        "chunks": [
          { "t": "Vi", "r": "S" },
          { "t": "går", "r": "V" },
          { "t": "ändå", "r": "A" },
          { "t": "ut", "r": "P" },
          { "t": "i regnet", "r": "X" }
        ],
        "end": ".",
        "target": "ändå",
        "no_target_reason": null,
        "tense": "present",
        "explain": "Subject 'Vi' is 1st, verb 'går' is 2nd (V2), and sentence adverb 'ändå' sits right after the verb before particle 'ut'."
      },
      {
        "type": "object_first",
        "sv": "Trots kylan cyklar han ändå dit.",
        "en": "Despite the cold he still cycles there.",
        "chunks": [
          { "t": "Trots kylan", "r": "F" },
          { "t": "cyklar", "r": "V" },
          { "t": "han", "r": "S" },
          { "t": "ändå", "r": "A" },
          { "t": "dit", "r": "X" }
        ],
        "end": ".",
        "target": "ändå",
        "no_target_reason": null,
        "tense": "present",
        "explain": "'ändå' is an adverb without an object, so 'Trots kylan' fronts to 1st place; V2 keeps 'cyklar' 2nd and 'han' 3rd."
      },
      {
        "type": "question",
        "sv": "Varför köpte du den ändå?",
        "en": "Why did you buy it anyway?",
        "chunks": [
          { "t": "Varför", "r": "Q" },
          { "t": "köpte", "r": "V" },
          { "t": "du", "r": "S" },
          { "t": "den", "r": "O" },
          { "t": "ändå", "r": "A" }
        ],
        "end": "?",
        "target": "ändå",
        "no_target_reason": null,
        "tense": "past",
        "explain": "Question word 'Varför' is 1st, past verb 'köpte' is 2nd (V2), subject 'du' is 3rd, and 'ändå' lands cleanly at the end."
      },
      {
        "type": "past",
        "sv": "Hon var trött men kom ändå.",
        "en": "She was tired but came anyway.",
        "chunks": [
          { "t": "Hon", "r": "S" },
          { "t": "var", "r": "V" },
          { "t": "trött", "r": "X" },
          { "t": "men", "r": "C" },
          { "t": "kom", "r": "V" },
          { "t": "ändå", "r": "A" }
        ],
        "end": ".",
        "target": "ändå",
        "no_target_reason": null,
        "tense": "past",
        "explain": "First clause is V2 ('Hon var trött'); after coordinating 'men', past verb 'kom' shares the subject and ends with 'ändå'."
      },
      {
        "type": "perfect",
        "sv": "De har ändå gjort ett bra jobb.",
        "en": "They have still done a good job.",
        "chunks": [
          { "t": "De", "r": "S" },
          { "t": "har", "r": "V" },
          { "t": "ändå", "r": "A" },
          { "t": "gjort", "r": "v" },
          { "t": "ett bra jobb", "r": "O" }
        ],
        "end": ".",
        "target": "ändå",
        "no_target_reason": null,
        "tense": "perfect",
        "explain": "Perfect tense uses 'har' (2nd place) + supine 'gjort', with 'ändå' placed neatly between the two verb parts."
      },
      {
        "type": "future",
        "sv": "Jag ska försöka en gång till ändå.",
        "en": "I will try one more time anyway.",
        "chunks": [
          { "t": "Jag", "r": "S" },
          { "t": "ska", "r": "V" },
          { "t": "försöka", "r": "v" },
          { "t": "en gång till", "r": "X" },
          { "t": "ändå", "r": "A" }
        ],
        "end": ".",
        "target": "ändå",
        "no_target_reason": null,
        "tense": "future",
        "explain": "Future 'ska' takes 2nd place (V2), infinitive 'försöka' follows, and 'ändå' at the end adds stubborn determination."
      },
      {
        "type": "bisats_neg",
        "sv": "Han sa att han inte ångrar sig ändå.",
        "en": "He said that he does not regret it anyway.",
        "chunks": [
          { "t": "Han", "r": "S" },
          { "t": "sa", "r": "V" },
          { "t": "att", "r": "C" },
          { "t": "han", "r": "S" },
          { "t": "inte", "r": "A" },
          { "t": "ångrar", "r": "V" },
          { "t": "sig", "r": "O" },
          { "t": "ändå", "r": "A" }
        ],
        "end": ".",
        "target": "ändå",
        "no_target_reason": null,
        "tense": "present",
        "explain": "After subjunction 'att', BIFF order puts 'inte' before the verb 'ångrar', while 'ändå' sits naturally at the end."
      }
    ]
  },
  {
    "id": "hw0072",
    "rank": 248,
    "lemma": "svår",
    "pos": "adjective",
    "cefr": "A1",
    "en": "difficult / hard / severe",
    "en_more": [
      "tough",
      "serious (illness/situation)"
    ],
    "forms": {
      "adj": {
        "utr": "svår",
        "neu": "svårt",
        "pl_def": "svåra",
        "comp": "svårare",
        "sup": "svårast"
      }
    },
    "why_hard": "No English look-alike, and it changes form to match the noun: 'svår' (en-words), 'svårt' (ett-words & adverbs), 'svåra' (plural/definite) — plus it also means 'severe'.",
    "hook": "You're already playing 'Svåra ord' (Hard words) — 'svår' is literally the star of this game!",
    "false_friend": null,
    "sound": {
      "trap": null,
      "tip": "Long 'å' (like 'aw') in 'svår' and 'svåra'; in 'svårt', the 'rt' blends into a slightly curled retroflex 't'.",
      "accent": 1
    },
    "sentences": [
      {
        "type": "subject_first",
        "sv": "Svensk grammatik är svår i början.",
        "en": "Swedish grammar is difficult at first.",
        "chunks": [
          { "t": "Svensk grammatik", "r": "S" },
          { "t": "är", "r": "V" },
          { "t": "svår", "r": "X" },
          { "t": "i början", "r": "X" }
        ],
        "end": ".",
        "target": "svår",
        "no_target_reason": null,
        "tense": "present",
        "explain": "Subject 'Svensk grammatik' (en-word) takes 1st place, 'är' is 2nd (V2), and 'svår' stays in its base en-form."
      },
      {
        "type": "object_first",
        "sv": "Den svåra frågan löste vi snabbt.",
        "en": "The difficult question we solved quickly.",
        "chunks": [
          { "t": "Den svåra frågan", "r": "O" },
          { "t": "löste", "r": "V" },
          { "t": "vi", "r": "S" },
          { "t": "snabbt", "r": "X" }
        ],
        "end": ".",
        "target": "svåra",
        "no_target_reason": null,
        "tense": "past",
        "explain": "Definite object 'Den svåra frågan' (using '-a' after 'Den') takes 1st place, so V2 puts verb 'löste' 2nd and 'vi' 3rd."
      },
      {
        "type": "question",
        "sv": "Är provet väldigt svårt i år?",
        "en": "Is the exam very difficult this year?",
        "chunks": [
          { "t": "Är", "r": "V" },
          { "t": "provet", "r": "S" },
          { "t": "väldigt svårt", "r": "X" },
          { "t": "i år", "r": "X" }
        ],
        "end": "?",
        "target": "svårt",
        "no_target_reason": null,
        "tense": "present",
        "explain": "Yes/no question opens with verb 'Är', then subject 'provet' (ett-word), so the adjective takes '-t': 'svårt'."
      },
      {
        "type": "past",
        "sv": "Vintern var ovanligt svår på landet.",
        "en": "The winter was unusually harsh in the countryside.",
        "chunks": [
          { "t": "Vintern", "r": "S" },
          { "t": "var", "r": "V" },
          { "t": "ovanligt svår", "r": "X" },
          { "t": "på landet", "r": "X" }
        ],
        "end": ".",
        "target": "svår",
        "no_target_reason": null,
        "tense": "past",
        "explain": "Past-tense 'var' holds 2nd place after subject 'Vintern' (en-word); here 'svår' means 'harsh/severe'."
      },
      {
        "type": "perfect",
        "sv": "Hon har lärt sig många svåra ord.",
        "en": "She has learned many difficult words.",
        "chunks": [
          { "t": "Hon", "r": "S" },
          { "t": "har", "r": "V" },
          { "t": "lärt", "r": "v" },
          { "t": "sig", "r": "O" },
          { "t": "många svåra ord", "r": "O" }
        ],
        "end": ".",
        "target": "svåra",
        "no_target_reason": null,
        "tense": "perfect",
        "explain": "Perfect tense uses 'har' (2nd place) + supine 'lärt'; plural 'ord' requires the '-a' adjective ending in 'svåra'."
      },
      {
        "type": "future",
        "sv": "Nästa kapitel kommer att bli svårare.",
        "en": "The next chapter is going to be harder.",
        "chunks": [
          { "t": "Nästa kapitel", "r": "S" },
          { "t": "kommer", "r": "V" },
          { "t": "att bli", "r": "v" },
          { "t": "svårare", "r": "X" }
        ],
        "end": ".",
        "target": "svårare",
        "no_target_reason": null,
        "tense": "future",
        "explain": "Future 'kommer att' + infinitive 'bli' puts 'kommer' in 2nd place (V2); '-are' makes the comparative 'svårare' (harder)."
      },
      {
        "type": "bisats_neg",
        "sv": "Jag märker att texten inte är svår.",
        "en": "I notice that the text is not difficult.",
        "chunks": [
          { "t": "Jag", "r": "S" },
          { "t": "märker", "r": "V" },
          { "t": "att", "r": "C" },
          { "t": "texten", "r": "S" },
          { "t": "inte", "r": "A" },
          { "t": "är", "r": "V" },
          { "t": "svår", "r": "X" }
        ],
        "end": ".",
        "target": "svår",
        "no_target_reason": null,
        "tense": "present",
        "explain": "Main clause is V2 ('Jag märker'). Inside the 'att' clause, BIFF order puts 'inte' before the verb 'är'."
      }
    ]
  },
  {
    "id": "hw0113",
    "rank": 392,
    "lemma": "skillnad",
    "pos": "noun",
    "cefr": "A1",
    "en": "difference / distinction",
    "en_more": [
      "contrast",
      "gap"
    ],
    "forms": {
      "noun": {
        "gender": "en",
        "indef_sg": "skillnad",
        "def_sg": "skillnaden",
        "indef_pl": "skillnader",
        "def_pl": "skillnaderna"
      }
    },
    "why_hard": "No English look-alike, and 'sk-' before 'i' triggers the famous Swedish sj-sound — not 'sk' as in English 'skill'.",
    "hook": "From 'skilja' (to separate): the space when two things separate = 'skillnad' (difference).",
    "false_friend": null,
    "sound": {
      "trap": "sj",
      "tip": "'sk' before 'i' makes the airy Swedish sj-sound [ɧ] from the back/middle of the mouth, never hard 'sk'.",
      "accent": 2
    },
    "sentences": [
      {
        "type": "subject_first",
        "sv": "Det är stor skillnad mellan priserna.",
        "en": "There is a big difference between the prices.",
        "chunks": [
          { "t": "Det", "r": "S" },
          { "t": "är", "r": "V" },
          { "t": "stor skillnad", "r": "O" },
          { "t": "mellan priserna", "r": "X" }
        ],
        "end": ".",
        "target": "skillnad",
        "no_target_reason": null,
        "tense": "present",
        "explain": "Subject 'Det' is 1st, verb 'är' is 2nd (V2), and 'stor skillnad' uses en-gender form without needing 'en' in this idiom."
      },
      {
        "type": "object_first",
        "sv": "Den skillnaden märker man direkt.",
        "en": "That difference one notices right away.",
        "chunks": [
          { "t": "Den skillnaden", "r": "O" },
          { "t": "märker", "r": "V" },
          { "t": "man", "r": "S" },
          { "t": "direkt", "r": "X" }
        ],
        "end": ".",
        "target": "skillnaden",
        "no_target_reason": null,
        "tense": "present",
        "explain": "Fronting the definite object 'Den skillnaden' puts verb 'märker' in 2nd place (V2) and pushes subject 'man' to 3rd."
      },
      {
        "type": "question",
        "sv": "Vad är skillnaden mellan tro och tycka?",
        "en": "What is the difference between tro and tycka?",
        "chunks": [
          { "t": "Vad", "r": "Q" },
          { "t": "är", "r": "V" },
          { "t": "skillnaden", "r": "S" },
          { "t": "mellan tro och tycka", "r": "X" }
        ],
        "end": "?",
        "target": "skillnaden",
        "no_target_reason": null,
        "tense": "present",
        "explain": "Question word 'Vad' takes slot 1, verb 'är' takes slot 2 (V2), and definite noun 'skillnaden' follows as subject."
      },
      {
        "type": "past",
        "sv": "Vi såg tydliga skillnader mellan städerna.",
        "en": "We saw clear differences between the cities.",
        "chunks": [
          { "t": "Vi", "r": "S" },
          { "t": "såg", "r": "V" },
          { "t": "tydliga skillnader", "r": "O" },
          { "t": "mellan städerna", "r": "X" }
        ],
        "end": ".",
        "target": "skillnader",
        "no_target_reason": null,
        "tense": "past",
        "explain": "Past-tense 'såg' sits in 2nd place after 'Vi'; nouns in '-nad' take '-er' in the plural ('skillnader')."
      },
      {
        "type": "perfect",
        "sv": "Det nya jobbet har gjort stor skillnad.",
        "en": "The new job has made a big difference.",
        "chunks": [
          { "t": "Det nya jobbet", "r": "S" },
          { "t": "har", "r": "V" },
          { "t": "gjort", "r": "v" },
          { "t": "stor skillnad", "r": "O" }
        ],
        "end": ".",
        "target": "skillnad",
        "no_target_reason": null,
        "tense": "perfect",
        "explain": "Perfect tense combines 'har' (2nd place) with supine 'gjort', followed by the fixed phrase 'stor skillnad'."
      },
      {
        "type": "future",
        "sv": "Träningen kommer att göra stor skillnad.",
        "en": "The exercise is going to make a big difference.",
        "chunks": [
          { "t": "Träningen", "r": "S" },
          { "t": "kommer", "r": "V" },
          { "t": "att göra", "r": "v" },
          { "t": "stor skillnad", "r": "O" }
        ],
        "end": ".",
        "target": "skillnad",
        "no_target_reason": null,
        "tense": "future",
        "explain": "Future 'kommer att' + infinitive 'göra' predicts a result; 'kommer' sits in 2nd place (V2) after 'Träningen'."
      },
      {
        "type": "bisats_neg",
        "sv": "Han tycker att det inte gör någon skillnad.",
        "en": "He thinks that it does not make any difference.",
        "chunks": [
          { "t": "Han", "r": "S" },
          { "t": "tycker", "r": "V" },
          { "t": "att", "r": "C" },
          { "t": "det", "r": "S" },
          { "t": "inte", "r": "A" },
          { "t": "gör", "r": "V" },
          { "t": "någon skillnad", "r": "O" }
        ],
        "end": ".",
        "target": "skillnad",
        "no_target_reason": null,
        "tense": "present",
        "explain": "Main clause follows V2 ('Han tycker'). After 'att', BIFF order puts 'inte' right before the verb 'gör'."
      }
    ]
  },
  {
    "id": "hw0136",
    "rank": 492,
    "lemma": "särskild",
    "pos": "adjective",
    "cefr": "A1",
    "en": "special / particular / specific",
    "en_more": [
      "separate",
      "especially (särskilt)"
    ],
    "forms": {
      "adj": {
        "utr": "särskild",
        "neu": "särskilt",
        "pl_def": "särskilda",
        "comp": "mer särskild",
        "sup": "mest särskild"
      }
    },
    "why_hard": "No English look-alike, drops its 'd' in the neuter/adverb form 'särskilt' (especially), and packs a tricky 'rsk' sound cluster right in the middle.",
    "hook": "'sär-' (apart) + 'skild' (separated) = set apart from the rest → special / particular.",
    "false_friend": null,
    "sound": {
      "trap": "retroflex",
      "tip": "The 'r' blends into the 'sk' (before 'i'), giving a smooth sh/sj sound — no hard 'k' at all.",
      "accent": 2
    },
    "sentences": [
      {
        "type": "subject_first",
        "sv": "Hon har ett särskilt intresse för historia.",
        "en": "She has a special interest in history.",
        "chunks": [
          { "t": "Hon", "r": "S" },
          { "t": "har", "r": "V" },
          { "t": "ett särskilt intresse", "r": "O" },
          { "t": "för historia", "r": "X" }
        ],
        "end": ".",
        "target": "särskilt",
        "no_target_reason": null,
        "tense": "present",
        "explain": "Subject 'Hon' is 1st, verb 'har' is 2nd (V2), and neuter 'intresse' turns 'särskild' into 'särskilt' (dropping the 'd')."
      },
      {
        "type": "object_first",
        "sv": "Någon särskild orsak har jag inte.",
        "en": "Any particular reason I do not have.",
        "chunks": [
          { "t": "Någon särskild orsak", "r": "O" },
          { "t": "har", "r": "V" },
          { "t": "jag", "r": "S" },
          { "t": "inte", "r": "A" }
        ],
        "end": ".",
        "target": "särskild",
        "no_target_reason": null,
        "tense": "present",
        "explain": "Object 'Någon särskild orsak' (en-word) moves to 1st place; V2 keeps 'har' 2nd and pushes subject 'jag' to 3rd."
      },
      {
        "type": "question",
        "sv": "Har du någon särskild plan i helgen?",
        "en": "Do you have any particular plan this weekend?",
        "chunks": [
          { "t": "Har", "r": "V" },
          { "t": "du", "r": "S" },
          { "t": "någon särskild plan", "r": "O" },
          { "t": "i helgen", "r": "X" }
        ],
        "end": "?",
        "target": "särskild",
        "no_target_reason": null,
        "tense": "present",
        "explain": "Yes/no question starts with verb 'Har', then subject 'du', then object 'någon särskild plan' (en-gender)."
      },
      {
        "type": "past",
        "sv": "Läraren gav oss särskilda övningar i går.",
        "en": "The teacher gave us special exercises yesterday.",
        "chunks": [
          { "t": "Läraren", "r": "S" },
          { "t": "gav", "r": "V" },
          { "t": "oss", "r": "O" },
          { "t": "särskilda övningar", "r": "O" },
          { "t": "i går", "r": "X" }
        ],
        "end": ".",
        "target": "särskilda",
        "no_target_reason": null,
        "tense": "past",
        "explain": "Irregular past 'gav' is 2nd after 'Läraren', and plural 'övningar' takes the '-a' form 'särskilda'."
      },
      {
        "type": "perfect",
        "sv": "Vi har bokat ett särskilt rum för mötet.",
        "en": "We have booked a separate room for the meeting.",
        "chunks": [
          { "t": "Vi", "r": "S" },
          { "t": "har", "r": "V" },
          { "t": "bokat", "r": "v" },
          { "t": "ett särskilt rum", "r": "O" },
          { "t": "för mötet", "r": "X" }
        ],
        "end": ".",
        "target": "särskilt",
        "no_target_reason": null,
        "tense": "perfect",
        "explain": "Perfect tense combines 'har' (2nd place) + supine 'bokat'; ett-noun 'rum' uses neuter form 'särskilt'."
      },
      {
        "type": "future",
        "sv": "De ska ordna särskilda kurser i höst.",
        "en": "They will arrange special courses this autumn.",
        "chunks": [
          { "t": "De", "r": "S" },
          { "t": "ska", "r": "V" },
          { "t": "ordna", "r": "v" },
          { "t": "särskilda kurser", "r": "O" },
          { "t": "i höst", "r": "X" }
        ],
        "end": ".",
        "target": "särskilda",
        "no_target_reason": null,
        "tense": "future",
        "explain": "Future 'ska' sits in 2nd place (V2), followed by infinitive 'ordna' and plural object 'särskilda kurser'."
      },
      {
        "type": "bisats_neg",
        "sv": "Jag tycker att filmen inte är särskilt bra.",
        "en": "I think that the movie is not especially good.",
        "chunks": [
          { "t": "Jag", "r": "S" },
          { "t": "tycker", "r": "V" },
          { "t": "att", "r": "C" },
          { "t": "filmen", "r": "S" },
          { "t": "inte", "r": "A" },
          { "t": "är", "r": "V" },
          { "t": "särskilt bra", "r": "X" }
        ],
        "end": ".",
        "target": "särskilt",
        "no_target_reason": null,
        "tense": "present",
        "explain": "After 'att', BIFF order puts 'inte' before verb 'är'; here neuter 'särskilt' acts as an adverb meaning 'especially'."
      }
    ]
  },
  {
    "id": "hw0144",
    "rank": 514,
    "lemma": "tjänst",
    "pos": "noun",
    "cefr": "A1",
    "en": "favor / service / job position",
    "en_more": [
      "duty (i tjänst)",
      "digital service"
    ],
    "forms": {
      "noun": {
        "gender": "en",
        "indef_sg": "tjänst",
        "def_sg": "tjänsten",
        "indef_pl": "tjänster",
        "def_pl": "tjänsterna"
      }
    },
    "why_hard": "Starts with the Swedish tj-sound [ɕ] and covers three everyday meanings: a personal favor ('göra en tjänst'), a service, and a job post.",
    "hook": "From 'tjäna' (serve/earn): what you do in service of someone = a favor, service, or job.",
    "false_friend": null,
    "sound": {
      "trap": "tj",
      "tip": "'tj' sounds like a soft, whispery 'sh' made near the front of the roof of the mouth (no 't' burst).",
      "accent": 1
    },
    "sentences": [
      {
        "type": "subject_first",
        "sv": "Den nya tjänsten fungerar mycket bra.",
        "en": "The new service works very well.",
        "chunks": [
          { "t": "Den nya tjänsten", "r": "S" },
          { "t": "fungerar", "r": "V" },
          { "t": "mycket bra", "r": "X" }
        ],
        "end": ".",
        "target": "tjänsten",
        "no_target_reason": null,
        "tense": "present",
        "explain": "Definite en-noun 'Den nya tjänsten' is 1st (subject), and present verb 'fungerar' takes 2nd place (V2)."
      },
      {
        "type": "object_first",
        "sv": "Den tjänsten söker många i år.",
        "en": "That job position many people are applying for this year.",
        "chunks": [
          { "t": "Den tjänsten", "r": "O" },
          { "t": "söker", "r": "V" },
          { "t": "många", "r": "S" },
          { "t": "i år", "r": "X" }
        ],
        "end": ".",
        "target": "tjänsten",
        "no_target_reason": null,
        "tense": "present",
        "explain": "Object 'Den tjänsten' (here meaning 'job post') fronts to slot 1, so V2 places verb 'söker' 2nd and 'många' 3rd."
      },
      {
        "type": "question",
        "sv": "Kan du göra mig en liten tjänst?",
        "en": "Can you do me a small favor?",
        "chunks": [
          { "t": "Kan", "r": "V" },
          { "t": "du", "r": "S" },
          { "t": "göra", "r": "v" },
          { "t": "mig", "r": "O" },
          { "t": "en liten tjänst", "r": "O" }
        ],
        "end": "?",
        "target": "tjänst",
        "no_target_reason": null,
        "tense": "present",
        "explain": "Yes/no question starts with modal 'Kan', then subject 'du', infinitive 'göra', and the common phrase 'en liten tjänst'."
      },
      {
        "type": "past",
        "sv": "Hon fick en fast tjänst på sjukhuset.",
        "en": "She got a permanent position at the hospital.",
        "chunks": [
          { "t": "Hon", "r": "S" },
          { "t": "fick", "r": "V" },
          { "t": "en fast tjänst", "r": "O" },
          { "t": "på sjukhuset", "r": "X" }
        ],
        "end": ".",
        "target": "tjänst",
        "no_target_reason": null,
        "tense": "past",
        "explain": "Past-tense 'fick' takes 2nd place after 'Hon'; 'en fast tjänst' is standard Swedish for a permanent job."
      },
      {
        "type": "perfect",
        "sv": "Banken har lanserat flera nya tjänster.",
        "en": "The bank has launched several new services.",
        "chunks": [
          { "t": "Banken", "r": "S" },
          { "t": "har", "r": "V" },
          { "t": "lanserat", "r": "v" },
          { "t": "flera nya tjänster", "r": "O" }
        ],
        "end": ".",
        "target": "tjänster",
        "no_target_reason": null,
        "tense": "perfect",
        "explain": "Perfect tense uses 'har' (2nd place) + supine 'lanserat'; 'tjänst' takes Group 3 plural '-er' ('tjänster')."
      },
      {
        "type": "future",
        "sv": "Jag ska söka den lediga tjänsten i morgon.",
        "en": "I will apply for the open position tomorrow.",
        "chunks": [
          { "t": "Jag", "r": "S" },
          { "t": "ska", "r": "V" },
          { "t": "söka", "r": "v" },
          { "t": "den lediga tjänsten", "r": "O" },
          { "t": "i morgon", "r": "X" }
        ],
        "end": ".",
        "target": "tjänsten",
        "no_target_reason": null,
        "tense": "future",
        "explain": "Future 'ska' sits in 2nd place (V2), followed by infinitive 'söka' and the definite object 'den lediga tjänsten'."
      },
      {
        "type": "bisats_neg",
        "sv": "Han sa att tjänsten inte kostar något.",
        "en": "He said that the service does not cost anything.",
        "chunks": [
          { "t": "Han", "r": "S" },
          { "t": "sa", "r": "V" },
          { "t": "att", "r": "C" },
          { "t": "tjänsten", "r": "S" },
          { "t": "inte", "r": "A" },
          { "t": "kostar", "r": "V" },
          { "t": "något", "r": "O" }
        ],
        "end": ".",
        "target": "tjänsten",
        "no_target_reason": null,
        "tense": "present",
        "explain": "Main clause is V2 ('Han sa'). After subjunction 'att', BIFF order places 'inte' before the verb 'kostar'."
      }
    ]
  },
  {
    "id": "hw0180",
    "rank": 623,
    "lemma": "tillfälle",
    "pos": "noun",
    "cefr": "A1",
    "en": "occasion / opportunity / chance",
    "en_more": [
      "moment",
      "time (ett annat tillfälle)"
    ],
    "forms": {
      "noun": {
        "gender": "ett",
        "indef_sg": "tillfälle",
        "def_sg": "tillfället",
        "indef_pl": "tillfällen",
        "def_pl": "tillfällena"
      }
    },
    "why_hard": "Completely opaque to English speakers, an 'ett' noun with '-n' plural ('tillfällen'), and shows up everywhere in polite Swedish like 'vid ett annat tillfälle' (another time).",
    "hook": "'till' (to) + 'falla' (fall): a moment that falls into your lap = an opportunity / occasion.",
    "false_friend": null,
    "sound": {
      "trap": null,
      "tip": "Stress falls on 'till-' with short 'i' and short 'ä' before double 'll'; finish with a light 'eh'.",
      "accent": 2
    },
    "sentences": [
      {
        "type": "subject_first",
        "sv": "Det här är ett bra tillfälle att träna.",
        "en": "This is a good opportunity to practice.",
        "chunks": [
          { "t": "Det här", "r": "S" },
          { "t": "är", "r": "V" },
          { "t": "ett bra tillfälle", "r": "O" },
          { "t": "att träna", "r": "X" }
        ],
        "end": ".",
        "target": "tillfälle",
        "no_target_reason": null,
        "tense": "present",
        "explain": "Subject 'Det här' is 1st, verb 'är' is 2nd (V2), and ett-noun 'ett bra tillfälle' follows."
      },
      {
        "type": "object_first",
        "sv": "Det tillfället vill jag inte missa.",
        "en": "That opportunity I do not want to miss.",
        "chunks": [
          { "t": "Det tillfället", "r": "O" },
          { "t": "vill", "r": "V" },
          { "t": "jag", "r": "S" },
          { "t": "inte", "r": "A" },
          { "t": "missa", "r": "v" }
        ],
        "end": ".",
        "target": "tillfället",
        "no_target_reason": null,
        "tense": "present",
        "explain": "Fronted definite object 'Det tillfället' takes slot 1, so V2 keeps 'vill' 2nd, pushes 'jag' 3rd, then 'inte' + 'missa'."
      },
      {
        "type": "question",
        "sv": "Har du tid vid ett annat tillfälle?",
        "en": "Do you have time on another occasion?",
        "chunks": [
          { "t": "Har", "r": "V" },
          { "t": "du", "r": "S" },
          { "t": "tid", "r": "O" },
          { "t": "vid ett annat tillfälle", "r": "X" }
        ],
        "end": "?",
        "target": "tillfälle",
        "no_target_reason": null,
        "tense": "present",
        "explain": "Yes/no question opens with verb 'Har' then subject 'du'; 'ett annat tillfälle' shows ett-agreement with 'annat'."
      },
      {
        "type": "past",
        "sv": "Vi passade på vid det tillfället.",
        "en": "We seized the chance on that occasion.",
        "chunks": [
          { "t": "Vi", "r": "S" },
          { "t": "passade", "r": "V" },
          { "t": "på", "r": "P" },
          { "t": "vid det tillfället", "r": "X" }
        ],
        "end": ".",
        "target": "tillfället",
        "no_target_reason": null,
        "tense": "past",
        "explain": "Past-tense 'passade' sits in 2nd place after 'Vi' with particle 'på', followed by definite 'det tillfället'."
      },
      {
        "type": "perfect",
        "sv": "De har träffats vid flera tillfällen.",
        "en": "They have met on several occasions.",
        "chunks": [
          { "t": "De", "r": "S" },
          { "t": "har", "r": "V" },
          { "t": "träffats", "r": "v" },
          { "t": "vid flera tillfällen", "r": "X" }
        ],
        "end": ".",
        "target": "tillfällen",
        "no_target_reason": null,
        "tense": "perfect",
        "explain": "Perfect tense pairs 'har' (2nd place) with supine 'träffats'; plural 'tillfällen' adds '-n' like other vowel-ending ett-nouns."
      },
      {
        "type": "future",
        "sv": "Det kommer att finnas fler tillfällen snart.",
        "en": "There will be more chances soon.",
        "chunks": [
          { "t": "Det", "r": "S" },
          { "t": "kommer", "r": "V" },
          { "t": "att finnas", "r": "v" },
          { "t": "fler tillfällen", "r": "O" },
          { "t": "snart", "r": "X" }
        ],
        "end": ".",
        "target": "tillfällen",
        "no_target_reason": null,
        "tense": "future",
        "explain": "'Det kommer att finnas' = 'there will be': 'kommer' in 2nd place after the dummy subject 'Det', then 'att finnas'. Swedes avoid 'kommer att komma'."
      },
      {
        "type": "bisats_neg",
        "sv": "Hon sa att hon inte fick tillfälle.",
        "en": "She said that she did not get the chance.",
        "chunks": [
          { "t": "Hon", "r": "S" },
          { "t": "sa", "r": "V" },
          { "t": "att", "r": "C" },
          { "t": "hon", "r": "S" },
          { "t": "inte", "r": "A" },
          { "t": "fick", "r": "V" },
          { "t": "tillfälle", "r": "O" }
        ],
        "end": ".",
        "target": "tillfälle",
        "no_target_reason": null,
        "tense": "past",
        "explain": "Main clause is V2 ('Hon sa'). After 'att', BIFF order moves 'inte' before past verb 'fick'."
      }
    ]
  },
  {
    "id": "hw0195",
    "rank": 645,
    "lemma": "hinna",
    "pos": "verb",
    "cefr": "A1",
    "en": "to have time / make it in time",
    "en_more": [
      "to catch (a train/bus)",
      "to keep up with (hinna med)"
    ],
    "forms": {
      "verb": {
        "inf": "hinna",
        "pres": "hinner",
        "past": "hann",
        "supine": "hunnit",
        "imper": "hinn",
        "group": "4",
        "particle": "med"
      }
    },
    "why_hard": "English needs a whole phrase ('have time to' / 'make it in time'), while Swedish packs it into one strong Group 4 verb with three vowels: hinna → hann → hunnit.",
    "hook": "Think of racing the clock to get in (hinna) before the door shuts: i → a → u (hinna, hann, hunnit).",
    "false_friend": null,
    "sound": {
      "trap": null,
      "tip": "All three vowels are short before double 'nn': HIN-ner, HAHN, HUN-nit.",
      "accent": 2
    },
    "sentences": [
      {
        "type": "subject_first",
        "sv": "Jag hinner inte laga mat i kväll.",
        "en": "I do not have time to cook tonight.",
        "chunks": [
          { "t": "Jag", "r": "S" },
          { "t": "hinner", "r": "V" },
          { "t": "inte", "r": "A" },
          { "t": "laga", "r": "v" },
          { "t": "mat", "r": "O" },
          { "t": "i kväll", "r": "X" }
        ],
        "end": ".",
        "target": "hinner",
        "no_target_reason": null,
        "tense": "present",
        "explain": "Subject 'Jag' is 1st, present 'hinner' is 2nd (V2), 'inte' comes after the verb, and infinitive 'laga' needs no 'att'."
      },
      {
        "type": "object_first",
        "sv": "Det tåget hinner vi med.",
        "en": "That train we will make in time.",
        "chunks": [
          { "t": "Det tåget", "r": "O" },
          { "t": "hinner", "r": "V" },
          { "t": "vi", "r": "S" },
          { "t": "med", "r": "P" }
        ],
        "end": ".",
        "target": "hinner med",
        "no_target_reason": null,
        "tense": "present",
        "explain": "Object 'Det tåget' fronts to 1st place; V2 keeps 'hinner' 2nd, pushes 'vi' 3rd, and leaves particle 'med' at the end."
      },
      {
        "type": "question",
        "sv": "Hinner du komma förbi före fem?",
        "en": "Do you have time to drop by before five?",
        "chunks": [
          { "t": "Hinner", "r": "V" },
          { "t": "du", "r": "S" },
          { "t": "komma", "r": "v" },
          { "t": "förbi", "r": "P" },
          { "t": "före fem", "r": "X" }
        ],
        "end": "?",
        "target": "Hinner",
        "no_target_reason": null,
        "tense": "present",
        "explain": "Yes/no question opens with 'Hinner' in 1st place, then subject 'du', then infinitive 'komma' + particle 'förbi'."
      },
      {
        "type": "past",
        "sv": "Vi hann precis med sista bussen.",
        "en": "We just made the last bus in time.",
        "chunks": [
          { "t": "Vi", "r": "S" },
          { "t": "hann", "r": "V" },
          { "t": "precis", "r": "A" },
          { "t": "med", "r": "P" },
          { "t": "sista bussen", "r": "O" }
        ],
        "end": ".",
        "target": "hann med",
        "no_target_reason": null,
        "tense": "past",
        "explain": "Irregular past 'hann' sits in 2nd place after 'Vi', followed by 'precis' and particle 'med' ('catch in time')."
      },
      {
        "type": "perfect",
        "sv": "Hon har inte hunnit läsa mejlet än.",
        "en": "She has not had time to read the email yet.",
        "chunks": [
          { "t": "Hon", "r": "S" },
          { "t": "har", "r": "V" },
          { "t": "inte", "r": "A" },
          { "t": "hunnit", "r": "v" },
          { "t": "läsa", "r": "v" },
          { "t": "mejlet", "r": "O" },
          { "t": "än", "r": "X" }
        ],
        "end": ".",
        "target": "hunnit",
        "no_target_reason": null,
        "tense": "perfect",
        "explain": "Perfect tense uses 'har' (2nd place) + Group 4 supine 'hunnit', with 'inte' sitting between 'har' and 'hunnit'."
      },
      {
        "type": "future",
        "sv": "Du kommer att hinna bli klar i tid.",
        "en": "You are going to have time to finish on time.",
        "chunks": [
          { "t": "Du", "r": "S" },
          { "t": "kommer", "r": "V" },
          { "t": "att hinna", "r": "v" },
          { "t": "bli klar", "r": "v" },
          { "t": "i tid", "r": "X" }
        ],
        "end": ".",
        "target": "hinna",
        "no_target_reason": null,
        "tense": "future",
        "explain": "Future 'kommer att' puts 'kommer' in 2nd place (V2) after 'Du', followed by infinitive 'hinna'."
      },
      {
        "type": "bisats_neg",
        "sv": "Jonas ringer om han inte hinner hem.",
        "en": "Jonas calls if he does not make it home in time.",
        "chunks": [
          { "t": "Jonas", "r": "S", "pn": true },
          { "t": "ringer", "r": "V" },
          { "t": "om", "r": "C" },
          { "t": "han", "r": "S" },
          { "t": "inte", "r": "A" },
          { "t": "hinner", "r": "V" },
          { "t": "hem", "r": "X" }
        ],
        "end": ".",
        "target": "hinner",
        "no_target_reason": null,
        "tense": "present",
        "explain": "Main clause is V2 ('Jonas ringer'). After subjunction 'om', BIFF order puts 'inte' before the verb 'hinner'."
      }
    ]
  },
  {
    "id": "hw0269",
    "rank": 877,
    "lemma": "aktuell",
    "pos": "adjective",
    "cefr": "A1",
    "en": "current / topical / relevant",
    "en_more": [
      "up-to-date",
      "applicable right now"
    ],
    "forms": {
      "adj": {
        "utr": "aktuell",
        "neu": "aktuellt",
        "pl_def": "aktuella",
        "comp": "mer aktuell",
        "sup": "mest aktuell"
      }
    },
    "why_hard": "Classic false friend: it looks like English 'actual', but means 'current, in the news, or relevant right now'. For English 'actual', Swedish uses 'faktisk' or 'egentlig'.",
    "hook": "Think of 'Aktuellt' (Sweden's nightly TV news) — 'aktuell' = what is CURRENT right now!",
    "false_friend": {
      "looks_like": "actual",
      "actually": "current / topical / relevant right now"
    },
    "sound": {
      "trap": null,
      "tip": "Put strong stress on the last syllable '-ell' (ak-tu-ELL) with a short 'e' before double 'll'.",
      "accent": 1
    },
    "sentences": [
      {
        "type": "subject_first",
        "sv": "Frågan är mycket aktuell just nu.",
        "en": "The issue is very topical right now.",
        "chunks": [
          { "t": "Frågan", "r": "S" },
          { "t": "är", "r": "V" },
          { "t": "mycket aktuell", "r": "X" },
          { "t": "just nu", "r": "X" }
        ],
        "end": ".",
        "target": "aktuell",
        "no_target_reason": null,
        "tense": "present",
        "explain": "Subject 'Frågan' (en-word) is 1st, verb 'är' is 2nd (V2), and 'aktuell' matches en-gender in base form."
      },
      {
        "type": "object_first",
        "sv": "En aktuell lista hittar du på hemsidan.",
        "en": "An up-to-date list you find on the website.",
        "chunks": [
          { "t": "En aktuell lista", "r": "O" },
          { "t": "hittar", "r": "V" },
          { "t": "du", "r": "S" },
          { "t": "på hemsidan", "r": "X" }
        ],
        "end": ".",
        "target": "aktuell",
        "no_target_reason": null,
        "tense": "present",
        "explain": "Object 'En aktuell lista' fronts to 1st place, so V2 places verb 'hittar' 2nd and pushes subject 'du' to 3rd."
      },
      {
        "type": "question",
        "sv": "Är det gamla erbjudandet fortfarande aktuellt?",
        "en": "Is the old offer still valid right now?",
        "chunks": [
          { "t": "Är", "r": "V" },
          { "t": "det gamla erbjudandet", "r": "S" },
          { "t": "fortfarande", "r": "A" },
          { "t": "aktuellt", "r": "X" }
        ],
        "end": "?",
        "target": "aktuellt",
        "no_target_reason": null,
        "tense": "present",
        "explain": "Yes/no question starts with verb 'Är', then ett-subject 'det gamla erbjudandet', so 'aktuell' takes '-t': 'aktuellt'."
      },
      {
        "type": "past",
        "sv": "Nyheten var aktuell hela förra veckan.",
        "en": "The news story was topical all last week.",
        "chunks": [
          { "t": "Nyheten", "r": "S" },
          { "t": "var", "r": "V" },
          { "t": "aktuell", "r": "X" },
          { "t": "hela förra veckan", "r": "X" }
        ],
        "end": ".",
        "target": "aktuell",
        "no_target_reason": null,
        "tense": "past",
        "explain": "Past-tense 'var' sits in 2nd place after subject 'Nyheten' (en-word), followed by 'aktuell' and time."
      },
      {
        "type": "perfect",
        "sv": "Vi har diskuterat flera aktuella ämnen.",
        "en": "We have discussed several current topics.",
        "chunks": [
          { "t": "Vi", "r": "S" },
          { "t": "har", "r": "V" },
          { "t": "diskuterat", "r": "v" },
          { "t": "flera aktuella ämnen", "r": "O" }
        ],
        "end": ".",
        "target": "aktuella",
        "no_target_reason": null,
        "tense": "perfect",
        "explain": "Perfect tense uses 'har' (2nd place) + supine 'diskuterat'; plural 'ämnen' takes the '-a' form 'aktuella'."
      },
      {
        "type": "future",
        "sv": "Det här förslaget ska bli aktuellt i vår.",
        "en": "This proposal will become relevant this spring.",
        "chunks": [
          { "t": "Det här förslaget", "r": "S" },
          { "t": "ska", "r": "V" },
          { "t": "bli", "r": "v" },
          { "t": "aktuellt", "r": "X" },
          { "t": "i vår", "r": "X" }
        ],
        "end": ".",
        "target": "aktuellt",
        "no_target_reason": null,
        "tense": "future",
        "explain": "Future 'ska' takes 2nd place (V2), followed by infinitive 'bli' and neuter 'aktuellt' matching ett-word 'förslaget'."
      },
      {
        "type": "bisats_neg",
        "sv": "Chefen sa att flytten inte är aktuell.",
        "en": "The boss said that the move is not on the table.",
        "chunks": [
          { "t": "Chefen", "r": "S" },
          { "t": "sa", "r": "V" },
          { "t": "att", "r": "C" },
          { "t": "flytten", "r": "S" },
          { "t": "inte", "r": "A" },
          { "t": "är", "r": "V" },
          { "t": "aktuell", "r": "X" }
        ],
        "end": ".",
        "target": "aktuell",
        "no_target_reason": null,
        "tense": "present",
        "explain": "Main clause is V2 ('Chefen sa'). After 'att', BIFF order places 'inte' before verb 'är'."
      }
    ]
  },
  {
    "id": "hw0307",
    "rank": 1006,
    "lemma": "skön",
    "pos": "adjective",
    "cefr": "A1",
    "en": "comfortable / nice / lovely",
    "en_more": [
      "pleasant",
      "relaxing (Vad skönt!)"
    ],
    "forms": {
      "adj": {
        "utr": "skön",
        "neu": "skönt",
        "pl_def": "sköna",
        "comp": "skönare",
        "sup": "skönast"
      }
    },
    "why_hard": "No English look-alike, starts with the sj-sound ('sk' before 'ö'), and is one of the warmest everyday Swedish words — used for comfy sofas, nice weather, and relief ('Vad skönt!').",
    "hook": "Sink into a cozy Swedish sofa and exhale a soft 'shhh-ön' — 'skön' = comfy & lovely!",
    "false_friend": null,
    "sound": {
      "trap": "sj",
      "tip": "'sk' before 'ö' makes the airy Swedish sj-sound [ɧ] followed by a long rounded 'ö' (never hard 'sk').",
      "accent": 1
    },
    "sentences": [
      {
        "type": "subject_first",
        "sv": "Den här soffan är väldigt skön.",
        "en": "This sofa is very comfortable.",
        "chunks": [
          { "t": "Den här soffan", "r": "S" },
          { "t": "är", "r": "V" },
          { "t": "väldigt skön", "r": "X" }
        ],
        "end": ".",
        "target": "skön",
        "no_target_reason": null,
        "tense": "present",
        "explain": "Subject 'Den här soffan' (en-word) is 1st, verb 'är' is 2nd (V2), and 'skön' stays in its base en-form."
      },
      {
        "type": "object_first",
        "sv": "Sköna skor behöver man på resan.",
        "en": "Comfortable shoes one needs on the trip.",
        "chunks": [
          { "t": "Sköna skor", "r": "O" },
          { "t": "behöver", "r": "V" },
          { "t": "man", "r": "S" },
          { "t": "på resan", "r": "X" }
        ],
        "end": ".",
        "target": "Sköna",
        "no_target_reason": null,
        "tense": "present",
        "explain": "Plural object 'Sköna skor' (adding '-a') fronts to 1st place; V2 keeps 'behöver' 2nd and pushes 'man' 3rd."
      },
      {
        "type": "question",
        "sv": "Är vattnet skönt i sjön i dag?",
        "en": "Is the water nice in the lake today?",
        "chunks": [
          { "t": "Är", "r": "V" },
          { "t": "vattnet", "r": "S" },
          { "t": "skönt", "r": "X" },
          { "t": "i sjön i dag", "r": "X" }
        ],
        "end": "?",
        "target": "skönt",
        "no_target_reason": null,
        "tense": "present",
        "explain": "Yes/no question opens with verb 'Är', then ett-subject 'vattnet', so 'skön' adds '-t' to become 'skönt'."
      },
      {
        "type": "past",
        "sv": "Det var riktigt skönt att vila.",
        "en": "It was really lovely to rest.",
        "chunks": [
          { "t": "Det", "r": "S" },
          { "t": "var", "r": "V" },
          { "t": "riktigt skönt", "r": "X" },
          { "t": "att vila", "r": "X" }
        ],
        "end": ".",
        "target": "skönt",
        "no_target_reason": null,
        "tense": "past",
        "explain": "Past-tense 'var' holds 2nd place after dummy subject 'Det', which always triggers the neuter '-t' form 'skönt'."
      },
      {
        "type": "perfect",
        "sv": "Vi har haft en skön helg hemma.",
        "en": "We have had a relaxing weekend at home.",
        "chunks": [
          { "t": "Vi", "r": "S" },
          { "t": "har", "r": "V" },
          { "t": "haft", "r": "v" },
          { "t": "en skön helg", "r": "O" },
          { "t": "hemma", "r": "X" }
        ],
        "end": ".",
        "target": "skön",
        "no_target_reason": null,
        "tense": "perfect",
        "explain": "Perfect tense combines 'har' (2nd place) + supine 'haft', followed by en-word object 'en skön helg'."
      },
      {
        "type": "future",
        "sv": "Det ska bli skönt med lite sol.",
        "en": "It will be lovely to have some sun.",
        "chunks": [
          { "t": "Det", "r": "S" },
          { "t": "ska", "r": "V" },
          { "t": "bli", "r": "v" },
          { "t": "skönt", "r": "X" },
          { "t": "med lite sol", "r": "X" }
        ],
        "end": ".",
        "target": "skönt",
        "no_target_reason": null,
        "tense": "future",
        "explain": "Future 'ska' sits in 2nd place (V2) after 'Det', followed by infinitive 'bli' and neuter 'skönt'."
      },
      {
        "type": "bisats_neg",
        "sv": "Han sa att stolen inte är skön.",
        "en": "He said that the chair is not comfortable.",
        "chunks": [
          { "t": "Han", "r": "S" },
          { "t": "sa", "r": "V" },
          { "t": "att", "r": "C" },
          { "t": "stolen", "r": "S" },
          { "t": "inte", "r": "A" },
          { "t": "är", "r": "V" },
          { "t": "skön", "r": "X" }
        ],
        "end": ".",
        "target": "skön",
        "no_target_reason": null,
        "tense": "present",
        "explain": "Main clause is V2 ('Han sa'). After subjunction 'att', BIFF order puts 'inte' before verb 'är'."
      }
    ]
  },
  {
    "id": "hw0375",
    "rank": 1195,
    "lemma": "bry sig",
    "pos": "verb",
    "cefr": "A1",
    "en": "to care (about)",
    "en_more": [
      "to mind",
      "to bother"
    ],
    "forms": {
      "verb": {
        "inf": "bry sig",
        "pres": "bryr sig",
        "past": "brydde sig",
        "supine": "brytt sig",
        "imper": "bry dig",
        "group": "3",
        "particle": "om"
      }
    },
    "why_hard": "No English look-alike, always reflexive ('mig/dig/sig/oss/er'), uses Group 3 doubled endings ('brydde/brytt'), and adds particle 'om' whenever you care about something.",
    "hook": "Picture brewing (bry) tea for someone because you CARE about them — 'bry sig om'.",
    "false_friend": null,
    "sound": {
      "trap": null,
      "tip": "Long Swedish 'y' (pursed lips) in 'bry/bryr', shortened in 'brydde/brytt'; 'sig' is pronounced 'sey'.",
      "accent": 1
    },
    "sentences": [
      {
        "type": "subject_first",
        "sv": "Hon bryr sig mycket om sina vänner.",
        "en": "She cares a lot about her friends.",
        "chunks": [
          { "t": "Hon", "r": "S" },
          { "t": "bryr", "r": "V" },
          { "t": "sig", "r": "O" },
          { "t": "mycket", "r": "X" },
          { "t": "om", "r": "P" },
          { "t": "sina vänner", "r": "O" }
        ],
        "end": ".",
        "target": "bryr sig",
        "no_target_reason": null,
        "tense": "present",
        "explain": "Subject 'Hon' is 1st, Group 3 verb 'bryr' is 2nd (V2), reflexive 'sig' follows, and 'om' links to 'sina vänner'."
      },
      {
        "type": "object_first",
        "sv": "Vad andra tänker bryr jag mig inte om.",
        "en": "What others think I do not care about.",
        "chunks": [
          { "t": "Vad andra tänker", "r": "O" },
          { "t": "bryr", "r": "V" },
          { "t": "jag", "r": "S" },
          { "t": "mig", "r": "O" },
          { "t": "inte", "r": "A" },
          { "t": "om", "r": "P" }
        ],
        "end": ".",
        "target": "bryr mig",
        "no_target_reason": null,
        "tense": "present",
        "explain": "The object clause fronts to 1st place; V2 keeps 'bryr' 2nd, pushes 'jag' 3rd, and reflexive 'mig' matches 'jag'."
      },
      {
        "type": "question",
        "sv": "Bryr han sig om fotboll över huvud taget?",
        "en": "Does he care about football at all?",
        "chunks": [
          { "t": "Bryr", "r": "V" },
          { "t": "han", "r": "S" },
          { "t": "sig", "r": "O" },
          { "t": "om", "r": "P" },
          { "t": "fotboll", "r": "O" },
          { "t": "över huvud taget", "r": "X" }
        ],
        "end": "?",
        "target": "Bryr sig",
        "no_target_reason": null,
        "tense": "present",
        "explain": "Yes/no question opens with verb 'Bryr', then subject 'han' splits 'Bryr' and reflexive 'sig', followed by particle 'om'."
      },
      {
        "type": "past",
        "sv": "Vi brydde oss inte om regnet.",
        "en": "We did not mind the rain.",
        "chunks": [
          { "t": "Vi", "r": "S" },
          { "t": "brydde", "r": "V" },
          { "t": "oss", "r": "O" },
          { "t": "inte", "r": "A" },
          { "t": "om", "r": "P" },
          { "t": "regnet", "r": "O" }
        ],
        "end": ".",
        "target": "brydde oss",
        "no_target_reason": null,
        "tense": "past",
        "explain": "Group 3 verbs double the 'd' in past tense ('brydde'); it sits 2nd (V2), followed by reflexive 'oss' matching 'Vi'."
      },
      {
        "type": "perfect",
        "sv": "De har aldrig brytt sig om politik.",
        "en": "They have never cared about politics.",
        "chunks": [
          { "t": "De", "r": "S" },
          { "t": "har", "r": "V" },
          { "t": "aldrig", "r": "A" },
          { "t": "brytt", "r": "v" },
          { "t": "sig", "r": "O" },
          { "t": "om", "r": "P" },
          { "t": "politik", "r": "O" }
        ],
        "end": ".",
        "target": "brytt sig",
        "no_target_reason": null,
        "tense": "perfect",
        "explain": "Perfect tense pairs 'har' (2nd place) with Group 3 supine 'brytt' (double 't'), while 'aldrig' sits between them."
      },
      {
        "type": "future",
        "sv": "Jag ska inte bry mig om små fel.",
        "en": "I will not bother about small mistakes.",
        "chunks": [
          { "t": "Jag", "r": "S" },
          { "t": "ska", "r": "V" },
          { "t": "inte", "r": "A" },
          { "t": "bry", "r": "v" },
          { "t": "mig", "r": "O" },
          { "t": "om", "r": "P" },
          { "t": "små fel", "r": "O" }
        ],
        "end": ".",
        "target": "bry mig",
        "no_target_reason": null,
        "tense": "future",
        "explain": "Future 'ska' sits in 2nd place (V2), followed by 'inte', infinitive 'bry', reflexive 'mig', and particle 'om'."
      },
      {
        "type": "bisats_neg",
        "sv": "Det märks att han inte bryr sig.",
        "en": "It shows that he does not care.",
        "chunks": [
          { "t": "Det", "r": "S" },
          { "t": "märks", "r": "V" },
          { "t": "att", "r": "C" },
          { "t": "han", "r": "S" },
          { "t": "inte", "r": "A" },
          { "t": "bryr", "r": "V" },
          { "t": "sig", "r": "O" }
        ],
        "end": ".",
        "target": "bryr sig",
        "no_target_reason": null,
        "tense": "present",
        "explain": "Main clause is V2 ('Det märks'). After 'att', BIFF order puts 'inte' before verb 'bryr', keeping 'sig' right after it."
      }
    ]
  },
  {
    "id": "hw0445",
    "rank": 1437,
    "lemma": "bostad",
    "pos": "noun",
    "cefr": "A2",
    "en": "home / residence / dwelling",
    "en_more": [
      "housing",
      "place to live"
    ],
    "forms": {
      "noun": {
        "gender": "en",
        "indef_sg": "bostad",
        "def_sg": "bostaden",
        "indef_pl": "bostäder",
        "def_pl": "bostäderna"
      }
    },
    "why_hard": "No English look-alike, essential for renting or buying in Sweden, and its plural shifts the vowel irregularly: 'bostad' → 'bostäder' (just like 'stad' → 'städer').",
    "hook": "'bo' (to live) + 'stad' (place/town) = living-place (home). Same plural as 'stad → städer'!",
    "false_friend": null,
    "sound": {
      "trap": null,
      "tip": "Long 'oo' in 'bo-' and long 'a' in 'bostad'; in plural 'bostäder', the vowel shifts to long 'ä'.",
      "accent": 2
    },
    "sentences": [
      {
        "type": "subject_first",
        "sv": "Bostaden ligger nära både buss och skog.",
        "en": "The home is located close to both bus and forest.",
        "chunks": [
          { "t": "Bostaden", "r": "S" },
          { "t": "ligger", "r": "V" },
          { "t": "nära både buss och skog", "r": "X" }
        ],
        "end": ".",
        "target": "Bostaden",
        "no_target_reason": null,
        "tense": "present",
        "explain": "Definite en-noun 'Bostaden' (the home) takes 1st place as subject, and verb 'ligger' sits in 2nd place (V2)."
      },
      {
        "type": "object_first",
        "sv": "En billig bostad hittar man sällan centralt.",
        "en": "A cheap home one rarely finds centrally.",
        "chunks": [
          { "t": "En billig bostad", "r": "O" },
          { "t": "hittar", "r": "V" },
          { "t": "man", "r": "S" },
          { "t": "sällan", "r": "A" },
          { "t": "centralt", "r": "X" }
        ],
        "end": ".",
        "target": "bostad",
        "no_target_reason": null,
        "tense": "present",
        "explain": "Object 'En billig bostad' fronts to slot 1; V2 keeps verb 'hittar' in slot 2 and pushes subject 'man' to slot 3."
      },
      {
        "type": "question",
        "sv": "Hur länge letade ni efter ny bostad?",
        "en": "How long did you look for a new home?",
        "chunks": [
          { "t": "Hur länge", "r": "Q" },
          { "t": "letade", "r": "V" },
          { "t": "ni", "r": "S" },
          { "t": "efter ny bostad", "r": "X" }
        ],
        "end": "?",
        "target": "bostad",
        "no_target_reason": null,
        "tense": "past",
        "explain": "Question phrase 'Hur länge' takes 1st place, past verb 'letade' stays 2nd (V2), and subject 'ni' comes 3rd."
      },
      {
        "type": "past",
        "sv": "Kommunen byggde hundra nya bostäder i fjol.",
        "en": "The municipality built a hundred new homes last year.",
        "chunks": [
          { "t": "Kommunen", "r": "S" },
          { "t": "byggde", "r": "V" },
          { "t": "hundra nya bostäder", "r": "O" },
          { "t": "i fjol", "r": "X" }
        ],
        "end": ".",
        "target": "bostäder",
        "no_target_reason": null,
        "tense": "past",
        "explain": "Past-tense 'byggde' is 2nd after 'Kommunen'; notice the irregular vowel-changing plural 'bostäder' (a → ä)."
      },
      {
        "type": "perfect",
        "sv": "De nya bostäderna har blivit väldigt populära.",
        "en": "The new homes have become very popular.",
        "chunks": [
          { "t": "De nya bostäderna", "r": "S" },
          { "t": "har", "r": "V" },
          { "t": "blivit", "r": "v" },
          { "t": "väldigt populära", "r": "X" }
        ],
        "end": ".",
        "target": "bostäderna",
        "no_target_reason": null,
        "tense": "perfect",
        "explain": "Definite plural 'bostäderna' is the subject; perfect tense pairs 'har' (2nd place) with Group 4 supine 'blivit'."
      },
      {
        "type": "future",
        "sv": "Vi ska titta på en bostad på tisdag.",
        "en": "We are going to view a home on Tuesday.",
        "chunks": [
          { "t": "Vi", "r": "S" },
          { "t": "ska", "r": "V" },
          { "t": "titta", "r": "v" },
          { "t": "på en bostad", "r": "X" },
          { "t": "på tisdag", "r": "X" }
        ],
        "end": ".",
        "target": "bostad",
        "no_target_reason": null,
        "tense": "future",
        "explain": "Future 'ska' holds 2nd place (V2) after 'Vi', followed by infinitive 'titta' and 'på en bostad'."
      },
      {
        "type": "bisats_neg",
        "sv": "Anna säger att hon inte hittar bostad.",
        "en": "Anna says that she cannot find housing.",
        "chunks": [
          { "t": "Anna", "r": "S", "pn": true },
          { "t": "säger", "r": "V" },
          { "t": "att", "r": "C" },
          { "t": "hon", "r": "S" },
          { "t": "inte", "r": "A" },
          { "t": "hittar", "r": "V" },
          { "t": "bostad", "r": "O" }
        ],
        "end": ".",
        "target": "bostad",
        "no_target_reason": null,
        "tense": "present",
        "explain": "Main clause is V2 ('Anna säger'). After subjunction 'att', BIFF order puts 'inte' before verb 'hittar'."
      }
    ]
  },
  {
    "id": "hw0647",
    "rank": 1993,
    "lemma": "eventuellt",
    "pos": "adverb",
    "cefr": "A2",
    "en": "possibly / perhaps / if needed",
    "en_more": [
      "maybe",
      "potentially"
    ],
    "forms": {},
    "why_hard": "Famous false friend: it looks just like English 'eventually', but means 'possibly / maybe' (something that might NOT happen at all). For English 'eventually', Swedish uses 'till slut' or 'så småningom'.",
    "hook": "EVENTUELLT = in the EVENT that it happens → 'possibly', NOT 'eventually'!",
    "false_friend": {
      "looks_like": "eventually",
      "actually": "possibly / perhaps / if needed"
    },
    "sound": {
      "trap": null,
      "tip": "Stress falls on the '-ell-' syllable: eh-ven-tu-ELLT, with a crisp short 'e'.",
      "accent": 1
    },
    "sentences": [
      {
        "type": "subject_first",
        "sv": "Jag jobbar eventuellt hemifrån på fredag.",
        "en": "I will possibly work from home on Friday.",
        "chunks": [
          { "t": "Jag", "r": "S" },
          { "t": "jobbar", "r": "V" },
          { "t": "eventuellt", "r": "A" },
          { "t": "hemifrån på fredag", "r": "X" }
        ],
        "end": ".",
        "target": "eventuellt",
        "no_target_reason": null,
        "tense": "present",
        "explain": "Subject 'Jag' is 1st, verb 'jobbar' is 2nd (V2), and sentence adverb 'eventuellt' sits right after the verb meaning 'possibly'."
      },
      {
        "type": "object_first",
        "sv": "I höst flyttar de eventuellt till Lund.",
        "en": "This autumn they are possibly moving to Lund.",
        "chunks": [
          { "t": "I höst", "r": "F" },
          { "t": "flyttar", "r": "V" },
          { "t": "de", "r": "S" },
          { "t": "eventuellt", "r": "A" },
          { "t": "till Lund", "r": "X" }
        ],
        "end": ".",
        "target": "eventuellt",
        "no_target_reason": null,
        "tense": "present",
        "explain": "Because 'eventuellt' is an adverb without an object, time phrase 'I höst' takes slot 1; V2 puts 'flyttar' 2nd and 'de' 3rd."
      },
      {
        "type": "question",
        "sv": "Kan du eventuellt hjälpa mig i morgon?",
        "en": "Could you possibly help me tomorrow?",
        "chunks": [
          { "t": "Kan", "r": "V" },
          { "t": "du", "r": "S" },
          { "t": "eventuellt", "r": "A" },
          { "t": "hjälpa", "r": "v" },
          { "t": "mig", "r": "O" },
          { "t": "i morgon", "r": "X" }
        ],
        "end": "?",
        "target": "eventuellt",
        "no_target_reason": null,
        "tense": "present",
        "explain": "Yes/no question starts with 'Kan' then 'du'; adding 'eventuellt' makes a Swedish request extra polite ('possibly')."
      },
      {
        "type": "past",
        "sv": "Han tänkte eventuellt sälja sin gamla bil.",
        "en": "He thought about possibly selling his old car.",
        "chunks": [
          { "t": "Han", "r": "S" },
          { "t": "tänkte", "r": "V" },
          { "t": "eventuellt", "r": "A" },
          { "t": "sälja", "r": "v" },
          { "t": "sin gamla bil", "r": "O" }
        ],
        "end": ".",
        "target": "eventuellt",
        "no_target_reason": null,
        "tense": "past",
        "explain": "Past-tense 'tänkte' sits in 2nd place after 'Han', with 'eventuellt' between 'tänkte' and infinitive 'sälja'."
      },
      {
        "type": "perfect",
        "sv": "Hon har eventuellt redan bokat bordet.",
        "en": "She has possibly already booked the table.",
        "chunks": [
          { "t": "Hon", "r": "S" },
          { "t": "har", "r": "V" },
          { "t": "eventuellt", "r": "A" },
          { "t": "redan", "r": "A" },
          { "t": "bokat", "r": "v" },
          { "t": "bordet", "r": "O" }
        ],
        "end": ".",
        "target": "eventuellt",
        "no_target_reason": null,
        "tense": "perfect",
        "explain": "Perfect tense uses 'har' (2nd place) + supine 'bokat', with adverbs 'eventuellt' and 'redan' slotted between them."
      },
      {
        "type": "future",
        "sv": "Vi ska eventuellt åka till Göteborg i juni.",
        "en": "We might possibly go to Gothenburg in June.",
        "chunks": [
          { "t": "Vi", "r": "S" },
          { "t": "ska", "r": "V" },
          { "t": "eventuellt", "r": "A" },
          { "t": "åka", "r": "v" },
          { "t": "till Göteborg i juni", "r": "X" }
        ],
        "end": ".",
        "target": "eventuellt",
        "no_target_reason": null,
        "tense": "future",
        "explain": "Future 'ska' takes 2nd place (V2) after 'Vi', 'eventuellt' softens the plan to a possibility, then infinitive 'åka'."
      },
      {
        "type": "bisats_neg",
        "sv": "De skriver att mötet eventuellt inte blir av.",
        "en": "They write that the meeting will possibly not take place.",
        "chunks": [
          { "t": "De", "r": "S" },
          { "t": "skriver", "r": "V" },
          { "t": "att", "r": "C" },
          { "t": "mötet", "r": "S" },
          { "t": "eventuellt", "r": "A" },
          { "t": "inte", "r": "A" },
          { "t": "blir", "r": "V" },
          { "t": "av", "r": "P" }
        ],
        "end": ".",
        "target": "eventuellt",
        "no_target_reason": null,
        "tense": "present",
        "explain": "Main clause is V2 ('De skriver'). After 'att', BIFF order moves both 'eventuellt' and 'inte' before verb 'blir'."
      }
    ]
  },
  {
    "id": "hw0708",
    "rank": 2174,
    "lemma": "semester",
    "pos": "noun",
    "cefr": "A2",
    "en": "vacation / holiday",
    "en_more": [
      "annual leave",
      "time off work"
    ],
    "forms": {
      "noun": {
        "gender": "en",
        "indef_sg": "semester",
        "def_sg": "semestern",
        "indef_pl": "semestrar",
        "def_pl": "semestrarna"
      }
    },
    "why_hard": "Classic false friend: it means 'vacation / paid holiday', NOT a school term (a school term is 'termin'). Also drops its second 'e' in plural: 'semestrar'.",
    "hook": "In Sweden, your summer SEMESTER is five weeks of paid VACATION — no classes!",
    "false_friend": {
      "looks_like": "semester (school term)",
      "actually": "vacation / holiday"
    },
    "sound": {
      "trap": null,
      "tip": "Stress falls on the middle syllable '-mes-' (seh-MES-ter); plural drops the final 'e' (seh-MES-trar).",
      "accent": 1
    },
    "sentences": [
      {
        "type": "subject_first",
        "sv": "Min semester börjar första veckan i juli.",
        "en": "My vacation starts the first week of July.",
        "chunks": [
          { "t": "Min semester", "r": "S" },
          { "t": "börjar", "r": "V" },
          { "t": "första veckan i juli", "r": "X" }
        ],
        "end": ".",
        "target": "semester",
        "no_target_reason": null,
        "tense": "present",
        "explain": "Subject 'Min semester' (en-word, so 'Min') sits 1st, followed by present verb 'börjar' in 2nd place (V2)."
      },
      {
        "type": "object_first",
        "sv": "Hela semestern tillbringar vi vid havet.",
        "en": "The whole vacation we spend by the sea.",
        "chunks": [
          { "t": "Hela semestern", "r": "O" },
          { "t": "tillbringar", "r": "V" },
          { "t": "vi", "r": "S" },
          { "t": "vid havet", "r": "X" }
        ],
        "end": ".",
        "target": "semestern",
        "no_target_reason": null,
        "tense": "present",
        "explain": "Definite object 'Hela semestern' fronts to 1st place; V2 keeps 'tillbringar' 2nd and pushes subject 'vi' 3rd."
      },
      {
        "type": "question",
        "sv": "När tar du semester i sommar?",
        "en": "When are you taking vacation this summer?",
        "chunks": [
          { "t": "När", "r": "Q" },
          { "t": "tar", "r": "V" },
          { "t": "du", "r": "S" },
          { "t": "semester", "r": "O" },
          { "t": "i sommar", "r": "X" }
        ],
        "end": "?",
        "target": "semester",
        "no_target_reason": null,
        "tense": "present",
        "explain": "Question word 'När' takes 1st place, verb 'tar' stays 2nd (V2), and 'du' is 3rd ('ta semester' = take leave)."
      },
      {
        "type": "past",
        "sv": "Vi hade en underbar semester i fjällen.",
        "en": "We had a wonderful vacation in the mountains.",
        "chunks": [
          { "t": "Vi", "r": "S" },
          { "t": "hade", "r": "V" },
          { "t": "en underbar semester", "r": "O" },
          { "t": "i fjällen", "r": "X" }
        ],
        "end": ".",
        "target": "semester",
        "no_target_reason": null,
        "tense": "past",
        "explain": "Past-tense 'hade' sits in 2nd place after 'Vi', followed by en-word object 'en underbar semester'."
      },
      {
        "type": "perfect",
        "sv": "Alla mina senaste semestrar har varit lugna.",
        "en": "All my recent vacations have been calm.",
        "chunks": [
          { "t": "Alla mina senaste semestrar", "r": "S" },
          { "t": "har", "r": "V" },
          { "t": "varit", "r": "v" },
          { "t": "lugna", "r": "X" }
        ],
        "end": ".",
        "target": "semestrar",
        "no_target_reason": null,
        "tense": "perfect",
        "explain": "Plural 'semestrar' (drops '-e-' before '-ar') is the subject; perfect tense pairs 'har' (2nd) + supine 'varit'."
      },
      {
        "type": "future",
        "sv": "Hon kommer att boka semestern nästa månad.",
        "en": "She is going to book the vacation next month.",
        "chunks": [
          { "t": "Hon", "r": "S" },
          { "t": "kommer", "r": "V" },
          { "t": "att boka", "r": "v" },
          { "t": "semestern", "r": "O" },
          { "t": "nästa månad", "r": "X" }
        ],
        "end": ".",
        "target": "semestern",
        "no_target_reason": null,
        "tense": "future",
        "explain": "Future 'kommer att' + infinitive 'boka' keeps 'kommer' in 2nd place (V2), followed by definite 'semestern'."
      },
      {
        "type": "bisats_neg",
        "sv": "Han berättar att han inte tar semester.",
        "en": "He tells us that he is not taking vacation.",
        "chunks": [
          { "t": "Han", "r": "S" },
          { "t": "berättar", "r": "V" },
          { "t": "att", "r": "C" },
          { "t": "han", "r": "S" },
          { "t": "inte", "r": "A" },
          { "t": "tar", "r": "V" },
          { "t": "semester", "r": "O" }
        ],
        "end": ".",
        "target": "semester",
        "no_target_reason": null,
        "tense": "present",
        "explain": "Main clause is V2 ('Han berättar'). After 'att', BIFF order puts 'inte' before verb 'tar'."
      }
    ]
  }
]);
