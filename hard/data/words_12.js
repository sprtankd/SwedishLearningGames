(window.HARD_WORDS = window.HARD_WORDS || []).push(...[
  {
    "id": "hw0558",
    "rank": 1735,
    "lemma": "gripa",
    "pos": "verb",
    "cefr": "A2",
    "en": "to arrest, to seize, to grip",
    "en_more": [
      "to intervene (gripa in)",
      "to move emotionally"
    ],
    "forms": {
      "verb": {
        "inf": "gripa",
        "pres": "griper",
        "past": "grep",
        "supine": "gripit",
        "imper": "grip",
        "group": "4",
        "particle": "in"
      }
    },
    "why_hard": "In news Swedish, 'gripa' usually means 'to arrest', not just 'to grip'. It is also a strong Group 4 verb with vowel shifts (gripa → grep → gripit) and changes meaning with particle 'in' ('intervene').",
    "hook": "The police GRIP a suspect by the arm to arrest them: gripa → grep → gripit.",
    "false_friend": null,
    "sound": {
      "trap": "long-short",
      "tip": "Long 'i' in 'griper' and long 'e' in 'grep', but short 'i' in supine 'gripit'.",
      "accent": 2
    },
    "sentences": [
      {
        "type": "subject_first",
        "sv": "Polisen griper en misstänkt vid stationen.",
        "en": "The police are arresting a suspect at the station.",
        "chunks": [
          {
            "t": "Polisen",
            "r": "S"
          },
          {
            "t": "griper",
            "r": "V"
          },
          {
            "t": "en misstänkt",
            "r": "O"
          },
          {
            "t": "vid stationen",
            "r": "X"
          }
        ],
        "end": ".",
        "target": "griper",
        "no_target_reason": null,
        "tense": "present",
        "explain": "Normal V2 order: subject 'Polisen' is 1st, present-tense verb 'griper' is 2nd, followed by the object and place."
      },
      {
        "type": "object_first",
        "sv": "Den mannen grep de nära torget.",
        "en": "They arrested that man near the square.",
        "chunks": [
          {
            "t": "Den mannen",
            "r": "O"
          },
          {
            "t": "grep",
            "r": "V"
          },
          {
            "t": "de",
            "r": "S"
          },
          {
            "t": "nära torget",
            "r": "X"
          }
        ],
        "end": ".",
        "target": "grep",
        "no_target_reason": null,
        "tense": "past",
        "explain": "Object 'Den mannen' moves to 1st place for emphasis, so V2 keeps past verb 'grep' 2nd and pushes subject 'de' to 3rd."
      },
      {
        "type": "question",
        "sv": "Varför grep polisen honom så sent?",
        "en": "Why did the police arrest him so late?",
        "chunks": [
          {
            "t": "Varför",
            "r": "Q"
          },
          {
            "t": "grep",
            "r": "V"
          },
          {
            "t": "polisen",
            "r": "S"
          },
          {
            "t": "honom",
            "r": "O"
          },
          {
            "t": "så sent",
            "r": "X"
          }
        ],
        "end": "?",
        "target": "grep",
        "no_target_reason": null,
        "tense": "past",
        "explain": "Question word 'Varför' is 1st, irregular past 'grep' sits in 2nd place (V2), and subject 'polisen' comes 3rd."
      },
      {
        "type": "past",
        "sv": "Vakten grep in när bråket började.",
        "en": "The guard intervened when the fight started.",
        "chunks": [
          {
            "t": "Vakten",
            "r": "S"
          },
          {
            "t": "grep",
            "r": "V"
          },
          {
            "t": "in",
            "r": "P"
          },
          {
            "t": "när bråket började",
            "r": "X"
          }
        ],
        "end": ".",
        "target": "grep in",
        "no_target_reason": null,
        "tense": "past",
        "explain": "Group 4 past 'grep' is 2nd after 'Vakten'; with particle 'in', 'gripa in' here means 'to intervene'."
      },
      {
        "type": "perfect",
        "sv": "De har redan gripit två personer i dag.",
        "en": "They have already arrested two people today.",
        "chunks": [
          {
            "t": "De",
            "r": "S"
          },
          {
            "t": "har",
            "r": "V"
          },
          {
            "t": "redan",
            "r": "A"
          },
          {
            "t": "gripit",
            "r": "v"
          },
          {
            "t": "två personer",
            "r": "O"
          },
          {
            "t": "i dag",
            "r": "X"
          }
        ],
        "end": ".",
        "target": "gripit",
        "no_target_reason": null,
        "tense": "perfect",
        "explain": "Perfect tense pairs 'har' in 2nd place (V2) with Group 4 supine 'gripit', with 'redan' tucked between them."
      },
      {
        "type": "future",
        "sv": "Polisen kommer att gripa tjuven snart.",
        "en": "The police will arrest the thief soon.",
        "chunks": [
          {
            "t": "Polisen",
            "r": "S"
          },
          {
            "t": "kommer",
            "r": "V"
          },
          {
            "t": "att gripa",
            "r": "v"
          },
          {
            "t": "tjuven",
            "r": "O"
          },
          {
            "t": "snart",
            "r": "X"
          }
        ],
        "end": ".",
        "target": "gripa",
        "no_target_reason": null,
        "tense": "future",
        "explain": "Prediction future uses 'kommer' in 2nd place (V2) plus 'att' and infinitive 'gripa'."
      },
      {
        "type": "bisats_neg",
        "sv": "Han sa att polisen inte grep någon.",
        "en": "He said that the police did not arrest anyone.",
        "chunks": [
          {
            "t": "Han",
            "r": "S"
          },
          {
            "t": "sa",
            "r": "V"
          },
          {
            "t": "att",
            "r": "C"
          },
          {
            "t": "polisen",
            "r": "S"
          },
          {
            "t": "inte",
            "r": "A"
          },
          {
            "t": "grep",
            "r": "V"
          },
          {
            "t": "någon",
            "r": "O"
          }
        ],
        "end": ".",
        "target": "grep",
        "no_target_reason": null,
        "tense": "past",
        "explain": "Main clause is V2 ('Han sa'). After 'att', BIFF order puts 'inte' before past verb 'grep'."
      }
    ]
  },
  {
    "id": "hw0559",
    "rank": 1736,
    "lemma": "skyldighet",
    "pos": "noun",
    "cefr": "A2",
    "en": "obligation, duty",
    "en_more": [
      "responsibility",
      "legal duty"
    ],
    "forms": {
      "noun": {
        "gender": "en",
        "indef_sg": "skyldighet",
        "def_sg": "skyldigheten",
        "indef_pl": "skyldigheter",
        "def_pl": "skyldigheterna"
      }
    },
    "why_hard": "No English look-alike, starts with the tricky Swedish 'sj'-sound ('sky-'), and comes from 'skyldig' (guilty / owing), which makes 'duty' feel unexpected at first.",
    "hook": "Built from 'skyldig' (owing) + '-het' (-ness): what you owe others = your duty or obligation.",
    "false_friend": null,
    "sound": {
      "trap": "sj",
      "tip": "'sk-' before 'y' makes the back-of-mouth Swedish sj-sound, followed by rounded 'y'.",
      "accent": 2
    },
    "sentences": [
      {
        "type": "subject_first",
        "sv": "Alla föräldrar har en viktig skyldighet.",
        "en": "All parents have an important duty.",
        "chunks": [
          {
            "t": "Alla föräldrar",
            "r": "S"
          },
          {
            "t": "har",
            "r": "V"
          },
          {
            "t": "en viktig skyldighet",
            "r": "O"
          }
        ],
        "end": ".",
        "target": "skyldighet",
        "no_target_reason": null,
        "tense": "present",
        "explain": "Subject 'Alla föräldrar' is 1st, present verb 'har' is 2nd (V2), and en-noun object 'en viktig skyldighet' follows."
      },
      {
        "type": "object_first",
        "sv": "Den skyldigheten känner jag mycket väl till.",
        "en": "I know that obligation very well.",
        "chunks": [
          {
            "t": "Den skyldigheten",
            "r": "O"
          },
          {
            "t": "känner",
            "r": "V"
          },
          {
            "t": "jag",
            "r": "S"
          },
          {
            "t": "mycket väl",
            "r": "X"
          },
          {
            "t": "till",
            "r": "P"
          }
        ],
        "end": ".",
        "target": "skyldigheten",
        "no_target_reason": null,
        "tense": "present",
        "explain": "Definite object 'Den skyldigheten' fronts to 1st place; V2 keeps 'känner' 2nd and pushes subject 'jag' to 3rd."
      },
      {
        "type": "question",
        "sv": "Vilka skyldigheter har man som hyresgäst?",
        "en": "What obligations do you have as a tenant?",
        "chunks": [
          {
            "t": "Vilka skyldigheter",
            "r": "Q"
          },
          {
            "t": "har",
            "r": "V"
          },
          {
            "t": "man",
            "r": "S"
          },
          {
            "t": "som hyresgäst",
            "r": "X"
          }
        ],
        "end": "?",
        "target": "skyldigheter",
        "no_target_reason": null,
        "tense": "present",
        "explain": "Question phrase 'Vilka skyldigheter' takes 1st place, verb 'har' stays 2nd (V2), and subject 'man' comes 3rd."
      },
      {
        "type": "past",
        "sv": "Chefen tog sin skyldighet på stort allvar.",
        "en": "The boss took her duty very seriously.",
        "chunks": [
          {
            "t": "Chefen",
            "r": "S"
          },
          {
            "t": "tog",
            "r": "V"
          },
          {
            "t": "sin skyldighet",
            "r": "O"
          },
          {
            "t": "på stort allvar",
            "r": "X"
          }
        ],
        "end": ".",
        "target": "skyldighet",
        "no_target_reason": null,
        "tense": "past",
        "explain": "Past-tense 'tog' sits in 2nd place after 'Chefen', followed by reflexive possessive 'sin skyldighet'."
      },
      {
        "type": "perfect",
        "sv": "Skolan har förklarat alla skyldigheterna för oss.",
        "en": "The school has explained all the duties to us.",
        "chunks": [
          {
            "t": "Skolan",
            "r": "S"
          },
          {
            "t": "har",
            "r": "V"
          },
          {
            "t": "förklarat",
            "r": "v"
          },
          {
            "t": "alla skyldigheterna",
            "r": "O"
          },
          {
            "t": "för oss",
            "r": "X"
          }
        ],
        "end": ".",
        "target": "skyldigheterna",
        "no_target_reason": null,
        "tense": "perfect",
        "explain": "Perfect tense pairs 'har' (2nd place) with supine 'förklarat'; definite plural 'skyldigheterna' takes '-erna'."
      },
      {
        "type": "future",
        "sv": "Vi ska läsa om våra skyldigheter i kväll.",
        "en": "We are going to read about our obligations tonight.",
        "chunks": [
          {
            "t": "Vi",
            "r": "S"
          },
          {
            "t": "ska",
            "r": "V"
          },
          {
            "t": "läsa",
            "r": "v"
          },
          {
            "t": "om våra skyldigheter",
            "r": "X"
          },
          {
            "t": "i kväll",
            "r": "X"
          }
        ],
        "end": ".",
        "target": "skyldigheter",
        "no_target_reason": null,
        "tense": "future",
        "explain": "Planned future uses 'ska' in 2nd place (V2) plus infinitive 'läsa', followed by plural 'skyldigheter'."
      },
      {
        "type": "bisats_neg",
        "sv": "Sara vet att hon inte har någon skyldighet.",
        "en": "Sara knows that she has no obligation.",
        "chunks": [
          {
            "t": "Sara",
            "r": "S",
            "pn": true
          },
          {
            "t": "vet",
            "r": "V"
          },
          {
            "t": "att",
            "r": "C"
          },
          {
            "t": "hon",
            "r": "S"
          },
          {
            "t": "inte",
            "r": "A"
          },
          {
            "t": "har",
            "r": "V"
          },
          {
            "t": "någon skyldighet",
            "r": "O"
          }
        ],
        "end": ".",
        "target": "skyldighet",
        "no_target_reason": null,
        "tense": "present",
        "explain": "Main clause is V2 ('Sara vet'). After 'att', BIFF order places 'inte' before finite verb 'har'."
      }
    ]
  },
  {
    "id": "hw0560",
    "rank": 1737,
    "lemma": "evig",
    "pos": "adjective",
    "cefr": "A2",
    "en": "eternal, everlasting, endless",
    "en_more": [
      "perpetual",
      "forever (för evigt)"
    ],
    "forms": {
      "adj": {
        "utr": "evig",
        "neu": "evigt",
        "pl_def": "eviga",
        "comp": null,
        "sup": null
      }
    },
    "why_hard": "No English look-alike, and Swedes use it both poetically ('evig kärlek') and casually for annoying endless things ('en evig väntan') or 'för evigt' (forever).",
    "hook": "Think of 'EV-erlasting' → 'EV-ig' (eternal, endless).",
    "false_friend": null,
    "sound": {
      "trap": "long-short",
      "tip": "Long 'e' at the start ('EH-vig'); the final 'g' is often soft or quiet in casual speech.",
      "accent": 2
    },
    "sentences": [
      {
        "type": "subject_first",
        "sv": "Kön till kassan känns nästan evig i dag.",
        "en": "The line to the checkout feels almost endless today.",
        "chunks": [
          {
            "t": "Kön till kassan",
            "r": "S"
          },
          {
            "t": "känns",
            "r": "V"
          },
          {
            "t": "nästan evig",
            "r": "X"
          },
          {
            "t": "i dag",
            "r": "X"
          }
        ],
        "end": ".",
        "target": "evig",
        "no_target_reason": null,
        "tense": "present",
        "explain": "Subject 'Kön till kassan' is 1st, present verb 'känns' is 2nd (V2), and en-form 'evig' matches 'kön'."
      },
      {
        "type": "object_first",
        "sv": "Den eviga väntan klarar jag inte av.",
        "en": "I cannot stand that endless waiting.",
        "chunks": [
          {
            "t": "Den eviga väntan",
            "r": "O"
          },
          {
            "t": "klarar",
            "r": "V"
          },
          {
            "t": "jag",
            "r": "S"
          },
          {
            "t": "inte",
            "r": "A"
          },
          {
            "t": "av",
            "r": "P"
          }
        ],
        "end": ".",
        "target": "eviga",
        "no_target_reason": null,
        "tense": "present",
        "explain": "Definite object 'Den eviga väntan' takes 1st place; V2 puts 'klarar' 2nd, subject 'jag' 3rd, then 'inte' and particle 'av'."
      },
      {
        "type": "question",
        "sv": "Tror du på evig vänskap mellan människor?",
        "en": "Do you believe in eternal friendship between people?",
        "chunks": [
          {
            "t": "Tror",
            "r": "V"
          },
          {
            "t": "du",
            "r": "S"
          },
          {
            "t": "på evig vänskap",
            "r": "X"
          },
          {
            "t": "mellan människor",
            "r": "X"
          }
        ],
        "end": "?",
        "target": "evig",
        "no_target_reason": null,
        "tense": "present",
        "explain": "Yes/no question opens with present verb 'Tror', followed by subject 'du' and 'evig' matching en-noun 'vänskap'."
      },
      {
        "type": "past",
        "sv": "De lovade varandra evig trohet i kyrkan.",
        "en": "They promised each other eternal faithfulness in church.",
        "chunks": [
          {
            "t": "De",
            "r": "S"
          },
          {
            "t": "lovade",
            "r": "V"
          },
          {
            "t": "varandra",
            "r": "O"
          },
          {
            "t": "evig trohet",
            "r": "O"
          },
          {
            "t": "i kyrkan",
            "r": "X"
          }
        ],
        "end": ".",
        "target": "evig",
        "no_target_reason": null,
        "tense": "past",
        "explain": "Past-tense 'lovade' sits in 2nd place after 'De', followed by 'varandra' and 'evig trohet'."
      },
      {
        "type": "perfect",
        "sv": "Vi har haft eviga problem med tvättmaskinen.",
        "en": "We have had endless problems with the washing machine.",
        "chunks": [
          {
            "t": "Vi",
            "r": "S"
          },
          {
            "t": "har",
            "r": "V"
          },
          {
            "t": "haft",
            "r": "v"
          },
          {
            "t": "eviga problem",
            "r": "O"
          },
          {
            "t": "med tvättmaskinen",
            "r": "X"
          }
        ],
        "end": ".",
        "target": "eviga",
        "no_target_reason": null,
        "tense": "perfect",
        "explain": "Perfect tense pairs 'har' (2nd place) with supine 'haft'; plural 'eviga' matches plural 'problem'."
      },
      {
        "type": "future",
        "sv": "Sommaren kommer inte att vara för evigt.",
        "en": "Summer will not last forever.",
        "chunks": [
          {
            "t": "Sommaren",
            "r": "S"
          },
          {
            "t": "kommer",
            "r": "V"
          },
          {
            "t": "inte",
            "r": "A"
          },
          {
            "t": "att vara",
            "r": "v"
          },
          {
            "t": "för evigt",
            "r": "X"
          }
        ],
        "end": ".",
        "target": "evigt",
        "no_target_reason": null,
        "tense": "future",
        "explain": "Prediction future uses 'kommer' (2nd place) + 'inte' + 'att vara' (last); neuter 'för evigt' means 'forever'."
      },
      {
        "type": "bisats_neg",
        "sv": "Ali vet att det fina vädret inte är evigt.",
        "en": "Ali knows that the nice weather is not eternal.",
        "chunks": [
          {
            "t": "Ali",
            "r": "S",
            "pn": true
          },
          {
            "t": "vet",
            "r": "V"
          },
          {
            "t": "att",
            "r": "C"
          },
          {
            "t": "det fina vädret",
            "r": "S"
          },
          {
            "t": "inte",
            "r": "A"
          },
          {
            "t": "är",
            "r": "V"
          },
          {
            "t": "evigt",
            "r": "X"
          }
        ],
        "end": ".",
        "target": "evigt",
        "no_target_reason": null,
        "tense": "present",
        "explain": "Main clause is V2 ('Ali vet'). After 'att', BIFF order puts 'inte' before 'är'; neuter 'evigt' matches ett-noun 'vädret'."
      }
    ]
  },
  {
    "id": "hw0561",
    "rank": 1738,
    "lemma": "företrädare",
    "pos": "noun",
    "cefr": "A2",
    "en": "representative, spokesperson; predecessor",
    "en_more": [
      "advocate",
      "former holder of a post"
    ],
    "forms": {
      "noun": {
        "gender": "en",
        "indef_sg": "företrädare",
        "def_sg": "företrädaren",
        "indef_pl": "företrädare",
        "def_pl": "företrädarna"
      }
    },
    "why_hard": "No English look-alike, and one word means both 'representative' (stepping forward for a group) and 'predecessor' (stepping before you in time). Like other '-are' nouns, singular and indefinite plural look identical.",
    "hook": "'före' (before / in front of) + 'träda' (step): someone who steps in front (representative) or stepped before you (predecessor).",
    "false_friend": null,
    "sound": {
      "trap": "long-short",
      "tip": "Main stress on 'fö-' with long 'ö', and secondary long 'ä' in '-träd-'.",
      "accent": 2
    },
    "sentences": [
      {
        "type": "subject_first",
        "sv": "En företrädare för facket pratar på mötet.",
        "en": "A union representative is speaking at the meeting.",
        "chunks": [
          {
            "t": "En företrädare för facket",
            "r": "S"
          },
          {
            "t": "pratar",
            "r": "V"
          },
          {
            "t": "på mötet",
            "r": "X"
          }
        ],
        "end": ".",
        "target": "företrädare",
        "no_target_reason": null,
        "tense": "present",
        "explain": "Subject phrase 'En företrädare för facket' is 1st, present verb 'pratar' is 2nd (V2), then place 'på mötet'."
      },
      {
        "type": "object_first",
        "sv": "Företrädaren för bolaget intervjuar hon i dag.",
        "en": "She is interviewing the company spokesperson today.",
        "chunks": [
          {
            "t": "Företrädaren för bolaget",
            "r": "O"
          },
          {
            "t": "intervjuar",
            "r": "V"
          },
          {
            "t": "hon",
            "r": "S"
          },
          {
            "t": "i dag",
            "r": "X"
          }
        ],
        "end": ".",
        "target": "Företrädaren",
        "no_target_reason": null,
        "tense": "present",
        "explain": "Object 'Företrädaren för bolaget' fronts to 1st place; V2 keeps 'intervjuar' 2nd and pushes subject 'hon' to 3rd."
      },
      {
        "type": "question",
        "sv": "Vem är företrädare för er förening?",
        "en": "Who is the representative for your association?",
        "chunks": [
          {
            "t": "Vem",
            "r": "Q"
          },
          {
            "t": "är",
            "r": "V"
          },
          {
            "t": "företrädare",
            "r": "O"
          },
          {
            "t": "för er förening",
            "r": "X"
          }
        ],
        "end": "?",
        "target": "företrädare",
        "no_target_reason": null,
        "tense": "present",
        "explain": "Question word 'Vem' is 1st, verb 'är' is 2nd (V2); roles like 'företrädare' drop 'en' after 'är'."
      },
      {
        "type": "past",
        "sv": "Min företrädare lämnade tydliga anteckningar efter sig.",
        "en": "My predecessor left clear notes behind.",
        "chunks": [
          {
            "t": "Min företrädare",
            "r": "S"
          },
          {
            "t": "lämnade",
            "r": "V"
          },
          {
            "t": "tydliga anteckningar",
            "r": "O"
          },
          {
            "t": "efter sig",
            "r": "X"
          }
        ],
        "end": ".",
        "target": "företrädare",
        "no_target_reason": null,
        "tense": "past",
        "explain": "Past-tense 'lämnade' is 2nd after 'Min företrädare'; here 'företrädare' means 'predecessor' (the person before me)."
      },
      {
        "type": "perfect",
        "sv": "Företrädarna har svarat på alla frågor.",
        "en": "The representatives have answered all the questions.",
        "chunks": [
          {
            "t": "Företrädarna",
            "r": "S"
          },
          {
            "t": "har",
            "r": "V"
          },
          {
            "t": "svarat",
            "r": "v"
          },
          {
            "t": "på alla frågor",
            "r": "X"
          }
        ],
        "end": ".",
        "target": "Företrädarna",
        "no_target_reason": null,
        "tense": "perfect",
        "explain": "Definite plural 'Företrädarna' (-are → -arna) is subject; perfect tense pairs 'har' (2nd) with supine 'svarat'."
      },
      {
        "type": "future",
        "sv": "Vi ska träffa flera företrädare på torsdag.",
        "en": "We are going to meet several representatives on Thursday.",
        "chunks": [
          {
            "t": "Vi",
            "r": "S"
          },
          {
            "t": "ska",
            "r": "V"
          },
          {
            "t": "träffa",
            "r": "v"
          },
          {
            "t": "flera företrädare",
            "r": "O"
          },
          {
            "t": "på torsdag",
            "r": "X"
          }
        ],
        "end": ".",
        "target": "företrädare",
        "no_target_reason": null,
        "tense": "future",
        "explain": "Planned future uses 'ska' (2nd place) + infinitive 'träffa'; indefinite plural 'företrädare' has no extra ending."
      },
      {
        "type": "bisats_neg",
        "sv": "Erik sa att företrädaren inte kunde komma.",
        "en": "Erik said that the spokesperson could not come.",
        "chunks": [
          {
            "t": "Erik",
            "r": "S",
            "pn": true
          },
          {
            "t": "sa",
            "r": "V"
          },
          {
            "t": "att",
            "r": "C"
          },
          {
            "t": "företrädaren",
            "r": "S"
          },
          {
            "t": "inte",
            "r": "A"
          },
          {
            "t": "kunde",
            "r": "V"
          },
          {
            "t": "komma",
            "r": "v"
          }
        ],
        "end": ".",
        "target": "företrädaren",
        "no_target_reason": null,
        "tense": "past",
        "explain": "Main clause is V2 ('Erik sa'). After 'att', BIFF order puts 'inte' before past modal 'kunde'."
      }
    ]
  },
  {
    "id": "hw0562",
    "rank": 1740,
    "lemma": "med andra ord",
    "pos": "adverb",
    "cefr": "A2",
    "en": "in other words",
    "en_more": [
      "that is to say",
      "put differently"
    ],
    "forms": {},
    "why_hard": "English uses 'in' ('in other words'), whereas Swedish uses 'med' ('with other words'). Placed at the start of a sentence, this whole phrase fills 1st place and triggers V2 inversion.",
    "hook": "Literally 'with other words' — Swedish uses 'med' where English uses 'in'.",
    "false_friend": null,
    "sound": {
      "trap": "retroflex",
      "tip": "In 'ord', the 'rd' blends into a single rolled-back 'd' after a long 'oo' sound.",
      "accent": 1
    },
    "sentences": [
      {
        "type": "subject_first",
        "sv": "Det är med andra ord helt gratis.",
        "en": "In other words, it is completely free.",
        "chunks": [
          {
            "t": "Det",
            "r": "S"
          },
          {
            "t": "är",
            "r": "V"
          },
          {
            "t": "med andra ord",
            "r": "A"
          },
          {
            "t": "helt gratis",
            "r": "X"
          }
        ],
        "end": ".",
        "target": "med andra ord",
        "no_target_reason": null,
        "tense": "present",
        "explain": "Subject 'Det' is 1st, present verb 'är' is 2nd (V2), and adverb phrase 'med andra ord' sits right after the verb."
      },
      {
        "type": "object_first",
        "sv": "Med andra ord behöver vi mer tid.",
        "en": "In other words, we need more time.",
        "chunks": [
          {
            "t": "Med andra ord",
            "r": "F"
          },
          {
            "t": "behöver",
            "r": "V"
          },
          {
            "t": "vi",
            "r": "S"
          },
          {
            "t": "mer tid",
            "r": "O"
          }
        ],
        "end": ".",
        "target": "Med andra ord",
        "no_target_reason": null,
        "tense": "present",
        "explain": "Since 'med andra ord' is an adverb phrase without an object, it takes 1st place itself; V2 keeps 'behöver' 2nd and 'vi' 3rd."
      },
      {
        "type": "question",
        "sv": "Menar du med andra ord att vi väntar?",
        "en": "In other words, do you mean that we should wait?",
        "chunks": [
          {
            "t": "Menar",
            "r": "V"
          },
          {
            "t": "du",
            "r": "S"
          },
          {
            "t": "med andra ord",
            "r": "A"
          },
          {
            "t": "att vi väntar",
            "r": "O"
          }
        ],
        "end": "?",
        "target": "med andra ord",
        "no_target_reason": null,
        "tense": "present",
        "explain": "Yes/no question opens with verb 'Menar', then subject 'du', then 'med andra ord' before the 'att' clause."
      },
      {
        "type": "past",
        "sv": "Resan blev med andra ord mycket dyrare.",
        "en": "In other words, the trip became much more expensive.",
        "chunks": [
          {
            "t": "Resan",
            "r": "S"
          },
          {
            "t": "blev",
            "r": "V"
          },
          {
            "t": "med andra ord",
            "r": "A"
          },
          {
            "t": "mycket dyrare",
            "r": "X"
          }
        ],
        "end": ".",
        "target": "med andra ord",
        "no_target_reason": null,
        "tense": "past",
        "explain": "Subject 'Resan' is 1st, irregular past 'blev' is 2nd (V2), and 'med andra ord' follows right after the verb."
      },
      {
        "type": "perfect",
        "sv": "Han har med andra ord redan flyttat.",
        "en": "In other words, he has already moved.",
        "chunks": [
          {
            "t": "Han",
            "r": "S"
          },
          {
            "t": "har",
            "r": "V"
          },
          {
            "t": "med andra ord",
            "r": "A"
          },
          {
            "t": "redan",
            "r": "A"
          },
          {
            "t": "flyttat",
            "r": "v"
          }
        ],
        "end": ".",
        "target": "med andra ord",
        "no_target_reason": null,
        "tense": "perfect",
        "explain": "Perfect tense uses 'har' (2nd place) + supine 'flyttat', with 'med andra ord' and 'redan' neatly between them."
      },
      {
        "type": "future",
        "sv": "Vi ska med andra ord börja om igen.",
        "en": "In other words, we are going to start over again.",
        "chunks": [
          {
            "t": "Vi",
            "r": "S"
          },
          {
            "t": "ska",
            "r": "V"
          },
          {
            "t": "med andra ord",
            "r": "A"
          },
          {
            "t": "börja",
            "r": "v"
          },
          {
            "t": "om",
            "r": "P"
          },
          {
            "t": "igen",
            "r": "X"
          }
        ],
        "end": ".",
        "target": "med andra ord",
        "no_target_reason": null,
        "tense": "future",
        "explain": "Future 'ska' sits in 2nd place (V2), followed by 'med andra ord', infinitive 'börja', and particle 'om'."
      },
      {
        "type": "bisats_neg",
        "sv": "Hon säger att det med andra ord inte går.",
        "en": "She says that, in other words, it is not possible.",
        "chunks": [
          {
            "t": "Hon",
            "r": "S"
          },
          {
            "t": "säger",
            "r": "V"
          },
          {
            "t": "att",
            "r": "C"
          },
          {
            "t": "det",
            "r": "S"
          },
          {
            "t": "med andra ord",
            "r": "A"
          },
          {
            "t": "inte",
            "r": "A"
          },
          {
            "t": "går",
            "r": "V"
          }
        ],
        "end": ".",
        "target": "med andra ord",
        "no_target_reason": null,
        "tense": "present",
        "explain": "Main clause is V2 ('Hon säger'). After 'att', BIFF order puts 'med andra ord' and 'inte' before verb 'går'."
      }
    ]
  },
  {
    "id": "hw0563",
    "rank": 1741,
    "lemma": "njuta",
    "pos": "verb",
    "cefr": "A2",
    "en": "to enjoy, to savor",
    "en_more": [
      "to relish",
      "to take pleasure in (njuta av)"
    ],
    "forms": {
      "verb": {
        "inf": "njuta",
        "pres": "njuter",
        "past": "njöt",
        "supine": "njutit",
        "imper": "njut",
        "group": "4",
        "particle": "av"
      }
    },
    "why_hard": "No English look-alike, a strong Group 4 verb with vowel change (njuta → njöt → njutit), and unlike English 'enjoy', it needs preposition 'av' before what you enjoy ('njuta av solen').",
    "hook": "Picture savouring a quiet sunset: 'njut av' = savor OF the moment (njuta → njöt → njutit).",
    "false_friend": null,
    "sound": {
      "trap": "long-short",
      "tip": "Say 'nyoo-ta' with a long Swedish 'u'; past 'njöt' has a long 'ö', supine 'njutit' has a short 'u'.",
      "accent": 2
    },
    "sentences": [
      {
        "type": "subject_first",
        "sv": "Jag njuter av solen på balkongen.",
        "en": "I am enjoying the sun on the balcony.",
        "chunks": [
          {
            "t": "Jag",
            "r": "S"
          },
          {
            "t": "njuter",
            "r": "V"
          },
          {
            "t": "av",
            "r": "P"
          },
          {
            "t": "solen",
            "r": "O"
          },
          {
            "t": "på balkongen",
            "r": "X"
          }
        ],
        "end": ".",
        "target": "njuter av",
        "no_target_reason": null,
        "tense": "present",
        "explain": "Subject 'Jag' is 1st, present 'njuter' is 2nd (V2), and 'av' links the verb to 'solen'."
      },
      {
        "type": "object_first",
        "sv": "Den här lugna morgonen njuter vi verkligen av.",
        "en": "We are really enjoying this quiet morning.",
        "chunks": [
          {
            "t": "Den här lugna morgonen",
            "r": "O"
          },
          {
            "t": "njuter",
            "r": "V"
          },
          {
            "t": "vi",
            "r": "S"
          },
          {
            "t": "verkligen",
            "r": "A"
          },
          {
            "t": "av",
            "r": "P"
          }
        ],
        "end": ".",
        "target": "njuter av",
        "no_target_reason": null,
        "tense": "present",
        "explain": "Object 'Den här lugna morgonen' fronts to 1st place; V2 keeps 'njuter' 2nd, pushes 'vi' 3rd, and leaves 'av' at the end."
      },
      {
        "type": "question",
        "sv": "Njuter du av din lediga vecka?",
        "en": "Are you enjoying your week off?",
        "chunks": [
          {
            "t": "Njuter",
            "r": "V"
          },
          {
            "t": "du",
            "r": "S"
          },
          {
            "t": "av",
            "r": "P"
          },
          {
            "t": "din lediga vecka",
            "r": "O"
          }
        ],
        "end": "?",
        "target": "Njuter av",
        "no_target_reason": null,
        "tense": "present",
        "explain": "Yes/no question opens with verb 'Njuter', followed by subject 'du', preposition 'av', and the object."
      },
      {
        "type": "past",
        "sv": "Fatima njöt av varje minut på konserten.",
        "en": "Fatima enjoyed every minute at the concert.",
        "chunks": [
          {
            "t": "Fatima",
            "r": "S",
            "pn": true
          },
          {
            "t": "njöt",
            "r": "V"
          },
          {
            "t": "av",
            "r": "P"
          },
          {
            "t": "varje minut",
            "r": "O"
          },
          {
            "t": "på konserten",
            "r": "X"
          }
        ],
        "end": ".",
        "target": "njöt av",
        "no_target_reason": null,
        "tense": "past",
        "explain": "Irregular Group 4 past 'njöt' sits in 2nd place after 'Fatima', followed by 'av' and 'varje minut'."
      },
      {
        "type": "perfect",
        "sv": "Vi har njutit av god mat hela helgen.",
        "en": "We have enjoyed good food all weekend.",
        "chunks": [
          {
            "t": "Vi",
            "r": "S"
          },
          {
            "t": "har",
            "r": "V"
          },
          {
            "t": "njutit",
            "r": "v"
          },
          {
            "t": "av",
            "r": "P"
          },
          {
            "t": "god mat",
            "r": "O"
          },
          {
            "t": "hela helgen",
            "r": "X"
          }
        ],
        "end": ".",
        "target": "njutit av",
        "no_target_reason": null,
        "tense": "perfect",
        "explain": "Perfect tense pairs 'har' (2nd place) with Group 4 supine 'njutit', plus 'av' before 'god mat'."
      },
      {
        "type": "future",
        "sv": "I morgon ska jag bara njuta av tystnaden.",
        "en": "Tomorrow I am just going to enjoy the silence.",
        "chunks": [
          {
            "t": "I morgon",
            "r": "F"
          },
          {
            "t": "ska",
            "r": "V"
          },
          {
            "t": "jag",
            "r": "S"
          },
          {
            "t": "bara",
            "r": "A"
          },
          {
            "t": "njuta",
            "r": "v"
          },
          {
            "t": "av",
            "r": "P"
          },
          {
            "t": "tystnaden",
            "r": "O"
          }
        ],
        "end": ".",
        "target": "njuta av",
        "no_target_reason": null,
        "tense": "future",
        "explain": "Time phrase 'I morgon' is 1st, future 'ska' is 2nd (V2), subject 'jag' is 3rd, then 'bara' and infinitive 'njuta av'."
      },
      {
        "type": "bisats_neg",
        "sv": "Han sa att han inte njöt av kylan.",
        "en": "He said that he did not enjoy the cold.",
        "chunks": [
          {
            "t": "Han",
            "r": "S"
          },
          {
            "t": "sa",
            "r": "V"
          },
          {
            "t": "att",
            "r": "C"
          },
          {
            "t": "han",
            "r": "S"
          },
          {
            "t": "inte",
            "r": "A"
          },
          {
            "t": "njöt",
            "r": "V"
          },
          {
            "t": "av",
            "r": "P"
          },
          {
            "t": "kylan",
            "r": "O"
          }
        ],
        "end": ".",
        "target": "njöt av",
        "no_target_reason": null,
        "tense": "past",
        "explain": "Main clause is V2 ('Han sa'). After 'att', BIFF order puts 'inte' before past verb 'njöt'."
      }
    ]
  },
  {
    "id": "hw0564",
    "rank": 1744,
    "lemma": "för",
    "pos": "conj",
    "cefr": "A2",
    "en": "for, because",
    "en_more": [
      "since (everyday speech)"
    ],
    "forms": {},
    "why_hard": "As a conjunction, 'för' means 'because' (the most common spoken word for it), NOT 'for'. Crucially, 'för' links main clauses — so 'inte' stays AFTER the verb, never BIFF order.",
    "hook": "Old English 'for' = 'because' ('Stay, for it is late'). Swedish still uses 'för' this way every day!",
    "false_friend": null,
    "sound": {
      "trap": null,
      "tip": "Usually unstressed and quick ('fer'), shorter than the preposition 'för' when stressed.",
      "accent": 1
    },
    "sentences": [
      {
        "type": "subject_first",
        "sv": "Jag tar bussen för det regnar ute.",
        "en": "I am taking the bus because it is raining outside.",
        "chunks": [
          {
            "t": "Jag",
            "r": "S"
          },
          {
            "t": "tar",
            "r": "V"
          },
          {
            "t": "bussen",
            "r": "O"
          },
          {
            "t": "för",
            "r": "C"
          },
          {
            "t": "det",
            "r": "S"
          },
          {
            "t": "regnar",
            "r": "V"
          },
          {
            "t": "ute",
            "r": "X"
          }
        ],
        "end": ".",
        "target": "för",
        "no_target_reason": null,
        "tense": "present",
        "explain": "First clause is V2 ('Jag tar bussen'). Conjunction 'för' ('because') links a second main clause ('det regnar ute')."
      },
      {
        "type": "object_first",
        "sv": "Den boken köper jag för den är billig.",
        "en": "I am buying that book because it is cheap.",
        "chunks": [
          {
            "t": "Den boken",
            "r": "O"
          },
          {
            "t": "köper",
            "r": "V"
          },
          {
            "t": "jag",
            "r": "S"
          },
          {
            "t": "för",
            "r": "C"
          },
          {
            "t": "den",
            "r": "S"
          },
          {
            "t": "är",
            "r": "V"
          },
          {
            "t": "billig",
            "r": "X"
          }
        ],
        "end": ".",
        "target": "för",
        "no_target_reason": null,
        "tense": "present",
        "explain": "Object 'Den boken' fronts to 1st place (V2: 'köper jag'); 'för' then joins the reason clause with normal order."
      },
      {
        "type": "question",
        "sv": "Går du hem nu för du är trött?",
        "en": "Are you going home now because you are tired?",
        "chunks": [
          {
            "t": "Går",
            "r": "V"
          },
          {
            "t": "du",
            "r": "S"
          },
          {
            "t": "hem nu",
            "r": "X"
          },
          {
            "t": "för",
            "r": "C"
          },
          {
            "t": "du",
            "r": "S"
          },
          {
            "t": "är",
            "r": "V"
          },
          {
            "t": "trött",
            "r": "X"
          }
        ],
        "end": "?",
        "target": "för",
        "no_target_reason": null,
        "tense": "present",
        "explain": "Yes/no question opens with verb 'Går' + subject 'du', and 'för' introduces the reason clause."
      },
      {
        "type": "past",
        "sv": "Vi stannade inne för det blåste kraftigt.",
        "en": "We stayed inside because it was blowing hard.",
        "chunks": [
          {
            "t": "Vi",
            "r": "S"
          },
          {
            "t": "stannade",
            "r": "V"
          },
          {
            "t": "inne",
            "r": "X"
          },
          {
            "t": "för",
            "r": "C"
          },
          {
            "t": "det",
            "r": "S"
          },
          {
            "t": "blåste",
            "r": "V"
          },
          {
            "t": "kraftigt",
            "r": "X"
          }
        ],
        "end": ".",
        "target": "för",
        "no_target_reason": null,
        "tense": "past",
        "explain": "Both clauses use past tense ('stannade', 'blåste') in normal V2 order, linked by 'för'."
      },
      {
        "type": "perfect",
        "sv": "Lina har lagat mat för gästerna kommer snart.",
        "en": "Lina has cooked food because the guests are coming soon.",
        "chunks": [
          {
            "t": "Lina",
            "r": "S",
            "pn": true
          },
          {
            "t": "har",
            "r": "V"
          },
          {
            "t": "lagat",
            "r": "v"
          },
          {
            "t": "mat",
            "r": "O"
          },
          {
            "t": "för",
            "r": "C"
          },
          {
            "t": "gästerna",
            "r": "S"
          },
          {
            "t": "kommer",
            "r": "V"
          },
          {
            "t": "snart",
            "r": "X"
          }
        ],
        "end": ".",
        "target": "för",
        "no_target_reason": null,
        "tense": "perfect",
        "explain": "Perfect tense uses 'har' (2nd place) + supine 'lagat'; 'för' adds the reason in normal main-clause order."
      },
      {
        "type": "future",
        "sv": "Jag ska sova tidigt för jag jobbar i morgon.",
        "en": "I am going to sleep early because I work tomorrow.",
        "chunks": [
          {
            "t": "Jag",
            "r": "S"
          },
          {
            "t": "ska",
            "r": "V"
          },
          {
            "t": "sova",
            "r": "v"
          },
          {
            "t": "tidigt",
            "r": "X"
          },
          {
            "t": "för",
            "r": "C"
          },
          {
            "t": "jag",
            "r": "S"
          },
          {
            "t": "jobbar",
            "r": "V"
          },
          {
            "t": "i morgon",
            "r": "X"
          }
        ],
        "end": ".",
        "target": "för",
        "no_target_reason": null,
        "tense": "future",
        "explain": "Planned future pairs 'ska' (2nd place) with infinitive 'sova'; 'för' introduces the reason clause."
      },
      {
        "type": "bisats_neg",
        "sv": "Vi väntar här eftersom bussen inte kommer än.",
        "en": "We are waiting here because the bus is not coming yet.",
        "chunks": [
          {
            "t": "Vi",
            "r": "S"
          },
          {
            "t": "väntar",
            "r": "V"
          },
          {
            "t": "här",
            "r": "X"
          },
          {
            "t": "eftersom",
            "r": "C"
          },
          {
            "t": "bussen",
            "r": "S"
          },
          {
            "t": "inte",
            "r": "A"
          },
          {
            "t": "kommer",
            "r": "V"
          },
          {
            "t": "än",
            "r": "X"
          }
        ],
        "end": ".",
        "target": null,
        "no_target_reason": "Conjunction 'för' connects main clauses and never uses BIFF order; Swedes use 'eftersom' for a 'because' subordinate clause with 'inte' before the verb.",
        "tense": "present",
        "explain": "'för' never takes BIFF order (you would say 'för bussen kommer inte'). With subjunction 'eftersom', BIFF puts 'inte' before 'kommer'."
      }
    ]
  },
  {
    "id": "hw0565",
    "rank": 1745,
    "lemma": "bereda",
    "pos": "verb",
    "cefr": "A2",
    "en": "to prepare, to process, to afford",
    "en_more": [
      "to make room for (bereda plats)",
      "to prepare a case/matter (official Swedish)"
    ],
    "forms": {
      "verb": {
        "inf": "bereda",
        "pres": "bereder",
        "past": "beredde",
        "supine": "berett",
        "imper": "bered",
        "group": "2a",
        "particle": null
      }
    },
    "why_hard": "More formal than 'förbereda', and covers several idioms: 'bereda plats' (make room), 'bereda ett ärende' (prepare/process an official case), and 'bereda glädje' (bring joy). Watch the doubled 'd' in past 'beredde' and 'tt' in supine 'berett'.",
    "hook": "'be-' + 'redo' (ready): making something ready — a room, a case, or space ('bereda plats').",
    "false_friend": null,
    "sound": {
      "trap": "long-short",
      "tip": "Long 'e' in 'be-RE-der', then short 'e' before doubled consonants in 'be-RED-de' and 'be-RETT'.",
      "accent": 2
    },
    "sentences": [
      {
        "type": "subject_first",
        "sv": "Kommunen bereder förslaget före mötet.",
        "en": "The municipality is preparing the proposal before the meeting.",
        "chunks": [
          {
            "t": "Kommunen",
            "r": "S"
          },
          {
            "t": "bereder",
            "r": "V"
          },
          {
            "t": "förslaget",
            "r": "O"
          },
          {
            "t": "före mötet",
            "r": "X"
          }
        ],
        "end": ".",
        "target": "bereder",
        "no_target_reason": null,
        "tense": "present",
        "explain": "Subject 'Kommunen' is 1st, Group 2a present verb 'bereder' is 2nd (V2), followed by object 'förslaget'."
      },
      {
        "type": "object_first",
        "sv": "Det ärendet bereder de just nu.",
        "en": "They are processing that case right now.",
        "chunks": [
          {
            "t": "Det ärendet",
            "r": "O"
          },
          {
            "t": "bereder",
            "r": "V"
          },
          {
            "t": "de",
            "r": "S"
          },
          {
            "t": "just nu",
            "r": "X"
          }
        ],
        "end": ".",
        "target": "bereder",
        "no_target_reason": null,
        "tense": "present",
        "explain": "Object 'Det ärendet' moves to 1st place; V2 keeps 'bereder' 2nd and pushes subject 'de' to 3rd."
      },
      {
        "type": "question",
        "sv": "Kan vi bereda plats för fler stolar?",
        "en": "Can we make room for more chairs?",
        "chunks": [
          {
            "t": "Kan",
            "r": "V"
          },
          {
            "t": "vi",
            "r": "S"
          },
          {
            "t": "bereda",
            "r": "v"
          },
          {
            "t": "plats",
            "r": "O"
          },
          {
            "t": "för fler stolar",
            "r": "X"
          }
        ],
        "end": "?",
        "target": "bereda",
        "no_target_reason": null,
        "tense": "present",
        "explain": "Yes/no question opens with modal 'Kan' + subject 'vi'; 'bereda plats' here means 'to make room'."
      },
      {
        "type": "past",
        "sv": "Kansliet beredde frågan under hela hösten.",
        "en": "The office prepared the matter throughout the autumn.",
        "chunks": [
          {
            "t": "Kansliet",
            "r": "S"
          },
          {
            "t": "beredde",
            "r": "V"
          },
          {
            "t": "frågan",
            "r": "O"
          },
          {
            "t": "under hela hösten",
            "r": "X"
          }
        ],
        "end": ".",
        "target": "beredde",
        "no_target_reason": null,
        "tense": "past",
        "explain": "Past-tense 'beredde' (stem ends in -d, so -de doubles to -dde) sits in 2nd place after 'Kansliet'."
      },
      {
        "type": "perfect",
        "sv": "Gruppen har berett tre nya förslag.",
        "en": "The group has prepared three new proposals.",
        "chunks": [
          {
            "t": "Gruppen",
            "r": "S"
          },
          {
            "t": "har",
            "r": "V"
          },
          {
            "t": "berett",
            "r": "v"
          },
          {
            "t": "tre nya förslag",
            "r": "O"
          }
        ],
        "end": ".",
        "target": "berett",
        "no_target_reason": null,
        "tense": "perfect",
        "explain": "Perfect tense pairs 'har' (2nd place) with supine 'berett' (-d + -t becomes -tt)."
      },
      {
        "type": "future",
        "sv": "Styrelsen ska bereda ärendet nästa månad.",
        "en": "The board is going to process the matter next month.",
        "chunks": [
          {
            "t": "Styrelsen",
            "r": "S"
          },
          {
            "t": "ska",
            "r": "V"
          },
          {
            "t": "bereda",
            "r": "v"
          },
          {
            "t": "ärendet",
            "r": "O"
          },
          {
            "t": "nästa månad",
            "r": "X"
          }
        ],
        "end": ".",
        "target": "bereda",
        "no_target_reason": null,
        "tense": "future",
        "explain": "Planned future uses 'ska' in 2nd place (V2) plus infinitive 'bereda'."
      },
      {
        "type": "bisats_neg",
        "sv": "Jonas sa att nämnden inte har berett ärendet än.",
        "en": "Jonas said that the committee has not prepared the case yet.",
        "chunks": [
          {
            "t": "Jonas",
            "r": "S",
            "pn": true
          },
          {
            "t": "sa",
            "r": "V"
          },
          {
            "t": "att",
            "r": "C"
          },
          {
            "t": "nämnden",
            "r": "S"
          },
          {
            "t": "inte",
            "r": "A"
          },
          {
            "t": "har",
            "r": "V"
          },
          {
            "t": "berett",
            "r": "v"
          },
          {
            "t": "ärendet",
            "r": "O"
          },
          {
            "t": "än",
            "r": "X"
          }
        ],
        "end": ".",
        "target": "berett",
        "no_target_reason": null,
        "tense": "perfect",
        "explain": "Main clause is V2 ('Jonas sa'). After 'att' comes BIFF order: subject 'nämnden', then 'inte', then the finite verb 'har' and the supine 'berett'. 'Bereda ett ärende' = prepare a case before a decision, typical office Swedish."
      }
    ]
  },
  {
    "id": "hw0566",
    "rank": 1746,
    "lemma": "uppmärksamma",
    "pos": "verb",
    "cefr": "A2",
    "en": "to notice; to draw attention to",
    "en_more": [
      "to highlight",
      "to recognize / celebrate"
    ],
    "forms": {
      "verb": {
        "inf": "uppmärksamma",
        "pres": "uppmärksammar",
        "past": "uppmärksammade",
        "supine": "uppmärksammat",
        "imper": "uppmärksamma",
        "group": "1",
        "particle": null
      }
    },
    "why_hard": "One long compound verb works in two opposite directions: 'to notice something yourself' AND 'to draw other people's attention to something' (very common in Swedish news).",
    "hook": "'upp' (up) + 'märka' (mark/notice): lifting something up so people mark and notice it.",
    "false_friend": null,
    "sound": {
      "trap": null,
      "tip": "Main stress on 'upp-', with short 'u', short 'ä' in 'märk-', and short 'a' before double 'mm'.",
      "accent": 2
    },
    "sentences": [
      {
        "type": "subject_first",
        "sv": "Tidningen uppmärksammar problemet i dag.",
        "en": "The newspaper is highlighting the problem today.",
        "chunks": [
          {
            "t": "Tidningen",
            "r": "S"
          },
          {
            "t": "uppmärksammar",
            "r": "V"
          },
          {
            "t": "problemet",
            "r": "O"
          },
          {
            "t": "i dag",
            "r": "X"
          }
        ],
        "end": ".",
        "target": "uppmärksammar",
        "no_target_reason": null,
        "tense": "present",
        "explain": "Subject 'Tidningen' is 1st, Group 1 present verb 'uppmärksammar' is 2nd (V2), followed by object 'problemet'."
      },
      {
        "type": "object_first",
        "sv": "Det felet uppmärksammar jag direkt.",
        "en": "I notice that mistake right away.",
        "chunks": [
          {
            "t": "Det felet",
            "r": "O"
          },
          {
            "t": "uppmärksammar",
            "r": "V"
          },
          {
            "t": "jag",
            "r": "S"
          },
          {
            "t": "direkt",
            "r": "X"
          }
        ],
        "end": ".",
        "target": "uppmärksammar",
        "no_target_reason": null,
        "tense": "present",
        "explain": "Object 'Det felet' fronts to 1st place; V2 keeps 'uppmärksammar' 2nd and pushes 'jag' 3rd. Here it means 'notice'."
      },
      {
        "type": "question",
        "sv": "Uppmärksammade du något konstigt i går?",
        "en": "Did you notice anything strange yesterday?",
        "chunks": [
          {
            "t": "Uppmärksammade",
            "r": "V"
          },
          {
            "t": "du",
            "r": "S"
          },
          {
            "t": "något konstigt",
            "r": "O"
          },
          {
            "t": "i går",
            "r": "X"
          }
        ],
        "end": "?",
        "target": "Uppmärksammade",
        "no_target_reason": null,
        "tense": "past",
        "explain": "Yes/no question opens with Group 1 past 'Uppmärksammade', then subject 'du'. Here it means 'notice'."
      },
      {
        "type": "past",
        "sv": "Skolan uppmärksammade elevernas fina insats.",
        "en": "The school recognized the students' great effort.",
        "chunks": [
          {
            "t": "Skolan",
            "r": "S"
          },
          {
            "t": "uppmärksammade",
            "r": "V"
          },
          {
            "t": "elevernas fina insats",
            "r": "O"
          }
        ],
        "end": ".",
        "target": "uppmärksammade",
        "no_target_reason": null,
        "tense": "past",
        "explain": "Group 1 past 'uppmärksammade' sits in 2nd place after 'Skolan'; here it means 'draw attention to / recognize'."
      },
      {
        "type": "perfect",
        "sv": "Flera medier har uppmärksammat den nya studien.",
        "en": "Several media outlets have highlighted the new study.",
        "chunks": [
          {
            "t": "Flera medier",
            "r": "S"
          },
          {
            "t": "har",
            "r": "V"
          },
          {
            "t": "uppmärksammat",
            "r": "v"
          },
          {
            "t": "den nya studien",
            "r": "O"
          }
        ],
        "end": ".",
        "target": "uppmärksammat",
        "no_target_reason": null,
        "tense": "perfect",
        "explain": "Perfect tense pairs 'har' (2nd place) with Group 1 supine 'uppmärksammat'."
      },
      {
        "type": "future",
        "sv": "Vi ska uppmärksamma dagen med en liten fest.",
        "en": "We are going to mark the day with a small party.",
        "chunks": [
          {
            "t": "Vi",
            "r": "S"
          },
          {
            "t": "ska",
            "r": "V"
          },
          {
            "t": "uppmärksamma",
            "r": "v"
          },
          {
            "t": "dagen",
            "r": "O"
          },
          {
            "t": "med en liten fest",
            "r": "X"
          }
        ],
        "end": ".",
        "target": "uppmärksamma",
        "no_target_reason": null,
        "tense": "future",
        "explain": "Planned future uses 'ska' in 2nd place (V2) plus infinitive 'uppmärksamma'."
      },
      {
        "type": "bisats_neg",
        "sv": "Karin sa att hon inte uppmärksammade skylten.",
        "en": "Karin said that she did not notice the sign.",
        "chunks": [
          {
            "t": "Karin",
            "r": "S",
            "pn": true
          },
          {
            "t": "sa",
            "r": "V"
          },
          {
            "t": "att",
            "r": "C"
          },
          {
            "t": "hon",
            "r": "S"
          },
          {
            "t": "inte",
            "r": "A"
          },
          {
            "t": "uppmärksammade",
            "r": "V"
          },
          {
            "t": "skylten",
            "r": "O"
          }
        ],
        "end": ".",
        "target": "uppmärksammade",
        "no_target_reason": null,
        "tense": "past",
        "explain": "Main clause is V2 ('Karin sa'). After 'att', BIFF order puts 'inte' before past verb 'uppmärksammade'."
      }
    ]
  },
  {
    "id": "hw0567",
    "rank": 1748,
    "lemma": "yta",
    "pos": "noun",
    "cefr": "A2",
    "en": "surface, area, space",
    "en_more": [
      "floor area (in apartments)",
      "outer appearance (på ytan)"
    ],
    "forms": {
      "noun": {
        "gender": "en",
        "indef_sg": "yta",
        "def_sg": "ytan",
        "indef_pl": "ytor",
        "def_pl": "ytorna"
      }
    },
    "why_hard": "A tiny word with no English look-alike and a tricky rounded 'y' vowel. You see it constantly in apartment ads ('stor yta' = big floor area), cleaning ('torka ytorna'), and idioms ('på ytan' = on the surface).",
    "hook": "Short and flat: 'yta' = the outer layer (surface) or flat space (area) of something.",
    "false_friend": null,
    "sound": {
      "trap": "long-short",
      "tip": "Long Swedish 'y' (say 'ee' with tightly rounded lips): 'YY-ta', plural 'YY-tor'.",
      "accent": 2
    },
    "sentences": [
      {
        "type": "subject_first",
        "sv": "Bordet har en helt slät yta.",
        "en": "The table has a completely smooth surface.",
        "chunks": [
          {
            "t": "Bordet",
            "r": "S"
          },
          {
            "t": "har",
            "r": "V"
          },
          {
            "t": "en helt slät yta",
            "r": "O"
          }
        ],
        "end": ".",
        "target": "yta",
        "no_target_reason": null,
        "tense": "present",
        "explain": "Subject 'Bordet' is 1st, present verb 'har' is 2nd (V2), and en-noun 'en helt slät yta' is the object."
      },
      {
        "type": "object_first",
        "sv": "Den här ytan torkar jag av varje kväll.",
        "en": "I wipe down this surface every evening.",
        "chunks": [
          {
            "t": "Den här ytan",
            "r": "O"
          },
          {
            "t": "torkar",
            "r": "V"
          },
          {
            "t": "jag",
            "r": "S"
          },
          {
            "t": "av",
            "r": "P"
          },
          {
            "t": "varje kväll",
            "r": "X"
          }
        ],
        "end": ".",
        "target": "ytan",
        "no_target_reason": null,
        "tense": "present",
        "explain": "Definite object 'Den här ytan' fronts to 1st place; V2 puts 'torkar' 2nd, subject 'jag' 3rd, then particle 'av'."
      },
      {
        "type": "question",
        "sv": "Hur stor yta har den nya lägenheten?",
        "en": "How large an area does the new apartment have?",
        "chunks": [
          {
            "t": "Hur stor yta",
            "r": "Q"
          },
          {
            "t": "har",
            "r": "V"
          },
          {
            "t": "den nya lägenheten",
            "r": "S"
          }
        ],
        "end": "?",
        "target": "yta",
        "no_target_reason": null,
        "tense": "present",
        "explain": "Question phrase 'Hur stor yta' (here meaning 'floor area') is 1st, verb 'har' is 2nd (V2), and subject follows."
      },
      {
        "type": "past",
        "sv": "På ytan verkade allt lugnt i går.",
        "en": "On the surface, everything seemed calm yesterday.",
        "chunks": [
          {
            "t": "På ytan",
            "r": "F"
          },
          {
            "t": "verkade",
            "r": "V"
          },
          {
            "t": "allt",
            "r": "S"
          },
          {
            "t": "lugnt",
            "r": "X"
          },
          {
            "t": "i går",
            "r": "X"
          }
        ],
        "end": ".",
        "target": "ytan",
        "no_target_reason": null,
        "tense": "past",
        "explain": "Phrase 'På ytan' ('on the surface') takes 1st place; V2 keeps past verb 'verkade' 2nd and subject 'allt' 3rd."
      },
      {
        "type": "perfect",
        "sv": "Nils har målat alla ytorna i köket.",
        "en": "Nils has painted all the surfaces in the kitchen.",
        "chunks": [
          {
            "t": "Nils",
            "r": "S",
            "pn": true
          },
          {
            "t": "har",
            "r": "V"
          },
          {
            "t": "målat",
            "r": "v"
          },
          {
            "t": "alla ytorna",
            "r": "O"
          },
          {
            "t": "i köket",
            "r": "X"
          }
        ],
        "end": ".",
        "target": "ytorna",
        "no_target_reason": null,
        "tense": "perfect",
        "explain": "Perfect tense pairs 'har' (2nd place) with supine 'målat'; definite plural 'ytorna' follows the '-a → -orna' pattern."
      },
      {
        "type": "future",
        "sv": "Vi ska göra rent alla ytor före visningen.",
        "en": "We are going to clean all surfaces before the viewing.",
        "chunks": [
          {
            "t": "Vi",
            "r": "S"
          },
          {
            "t": "ska",
            "r": "V"
          },
          {
            "t": "göra",
            "r": "v"
          },
          {
            "t": "rent",
            "r": "P"
          },
          {
            "t": "alla ytor",
            "r": "O"
          },
          {
            "t": "före visningen",
            "r": "X"
          }
        ],
        "end": ".",
        "target": "ytor",
        "no_target_reason": null,
        "tense": "future",
        "explain": "Planned future uses 'ska' (2nd place) + infinitive 'göra' + 'rent', followed by plural 'ytor'."
      },
      {
        "type": "bisats_neg",
        "sv": "Maja säger att lokalen inte har tillräcklig yta.",
        "en": "Maja says that the venue does not have enough space.",
        "chunks": [
          {
            "t": "Maja",
            "r": "S",
            "pn": true
          },
          {
            "t": "säger",
            "r": "V"
          },
          {
            "t": "att",
            "r": "C"
          },
          {
            "t": "lokalen",
            "r": "S"
          },
          {
            "t": "inte",
            "r": "A"
          },
          {
            "t": "har",
            "r": "V"
          },
          {
            "t": "tillräcklig yta",
            "r": "O"
          }
        ],
        "end": ".",
        "target": "yta",
        "no_target_reason": null,
        "tense": "present",
        "explain": "Main clause is V2 ('Maja säger'). After 'att', BIFF order puts 'inte' before verb 'har'."
      }
    ]
  },
  {
    "id": "hw0568",
    "rank": 1750,
    "lemma": "underlätta",
    "pos": "verb",
    "cefr": "A2",
    "en": "to facilitate, to make easier",
    "en_more": [
      "to simplify",
      "to ease"
    ],
    "forms": {
      "verb": {
        "inf": "underlätta",
        "pres": "underlättar",
        "past": "underlättade",
        "supine": "underlättat",
        "imper": "underlätta",
        "group": "1",
        "particle": null
      }
    },
    "why_hard": "English uses either 'make easier' (two words) or formal 'facilitate', while Swedish uses everyday compound 'underlätta' ('under' + 'lätt' = light/easy) everywhere from work emails to family chat.",
    "hook": "'under' + 'lätt' (light/easy): lifting a load from underneath to make it easier.",
    "false_friend": null,
    "sound": {
      "trap": "retroflex",
      "tip": "The 'rl' across 'under-lätta' blends into a retroflex 'l' with tongue curled slightly back.",
      "accent": 2
    },
    "sentences": [
      {
        "type": "subject_first",
        "sv": "Den nya appen underlättar mitt arbete mycket.",
        "en": "The new app makes my work much easier.",
        "chunks": [
          {
            "t": "Den nya appen",
            "r": "S"
          },
          {
            "t": "underlättar",
            "r": "V"
          },
          {
            "t": "mitt arbete",
            "r": "O"
          },
          {
            "t": "mycket",
            "r": "X"
          }
        ],
        "end": ".",
        "target": "underlättar",
        "no_target_reason": null,
        "tense": "present",
        "explain": "Subject 'Den nya appen' is 1st, Group 1 present verb 'underlättar' is 2nd (V2), followed by object 'mitt arbete'."
      },
      {
        "type": "object_first",
        "sv": "Vardagen underlättar vi med tydliga rutiner.",
        "en": "We make everyday life easier with clear routines.",
        "chunks": [
          {
            "t": "Vardagen",
            "r": "O"
          },
          {
            "t": "underlättar",
            "r": "V"
          },
          {
            "t": "vi",
            "r": "S"
          },
          {
            "t": "med tydliga rutiner",
            "r": "X"
          }
        ],
        "end": ".",
        "target": "underlättar",
        "no_target_reason": null,
        "tense": "present",
        "explain": "Object 'Vardagen' fronts to 1st place; V2 keeps 'underlättar' 2nd and pushes subject 'vi' to 3rd."
      },
      {
        "type": "question",
        "sv": "Hur kan vi underlätta för nya kollegor?",
        "en": "How can we make things easier for new colleagues?",
        "chunks": [
          {
            "t": "Hur",
            "r": "Q"
          },
          {
            "t": "kan",
            "r": "V"
          },
          {
            "t": "vi",
            "r": "S"
          },
          {
            "t": "underlätta",
            "r": "v"
          },
          {
            "t": "för nya kollegor",
            "r": "X"
          }
        ],
        "end": "?",
        "target": "underlätta",
        "no_target_reason": null,
        "tense": "present",
        "explain": "Question word 'Hur' is 1st, modal 'kan' is 2nd (V2), subject 'vi' is 3rd, and infinitive 'underlätta' follows."
      },
      {
        "type": "past",
        "sv": "Kartan underlättade resan genom staden.",
        "en": "The map made the trip through the city easier.",
        "chunks": [
          {
            "t": "Kartan",
            "r": "S"
          },
          {
            "t": "underlättade",
            "r": "V"
          },
          {
            "t": "resan",
            "r": "O"
          },
          {
            "t": "genom staden",
            "r": "X"
          }
        ],
        "end": ".",
        "target": "underlättade",
        "no_target_reason": null,
        "tense": "past",
        "explain": "Group 1 past 'underlättade' sits in 2nd place after subject 'Kartan'."
      },
      {
        "type": "perfect",
        "sv": "Din hjälp har verkligen underlättat för oss.",
        "en": "Your help has really made things easier for us.",
        "chunks": [
          {
            "t": "Din hjälp",
            "r": "S"
          },
          {
            "t": "har",
            "r": "V"
          },
          {
            "t": "verkligen",
            "r": "A"
          },
          {
            "t": "underlättat",
            "r": "v"
          },
          {
            "t": "för oss",
            "r": "X"
          }
        ],
        "end": ".",
        "target": "underlättat",
        "no_target_reason": null,
        "tense": "perfect",
        "explain": "Perfect tense pairs 'har' (2nd place) with Group 1 supine 'underlättat', with 'verkligen' in between."
      },
      {
        "type": "future",
        "sv": "Det nya systemet kommer att underlätta bokningen.",
        "en": "The new system will make booking easier.",
        "chunks": [
          {
            "t": "Det nya systemet",
            "r": "S"
          },
          {
            "t": "kommer",
            "r": "V"
          },
          {
            "t": "att underlätta",
            "r": "v"
          },
          {
            "t": "bokningen",
            "r": "O"
          }
        ],
        "end": ".",
        "target": "underlätta",
        "no_target_reason": null,
        "tense": "future",
        "explain": "Prediction future uses 'kommer' in 2nd place (V2) plus 'att underlätta' (a system cannot plan, so 'kommer att')."
      },
      {
        "type": "bisats_neg",
        "sv": "Omar tycker att reglerna inte underlättar alls.",
        "en": "Omar thinks that the rules do not make things easier at all.",
        "chunks": [
          {
            "t": "Omar",
            "r": "S",
            "pn": true
          },
          {
            "t": "tycker",
            "r": "V"
          },
          {
            "t": "att",
            "r": "C"
          },
          {
            "t": "reglerna",
            "r": "S"
          },
          {
            "t": "inte",
            "r": "A"
          },
          {
            "t": "underlättar",
            "r": "V"
          },
          {
            "t": "alls",
            "r": "X"
          }
        ],
        "end": ".",
        "target": "underlättar",
        "no_target_reason": null,
        "tense": "present",
        "explain": "Main clause is V2 ('Omar tycker'). After 'att', BIFF order puts 'inte' before finite verb 'underlättar'."
      }
    ]
  },
  {
    "id": "hw0569",
    "rank": 1751,
    "lemma": "föreligga",
    "pos": "verb",
    "cefr": "A2",
    "en": "to exist, to be present",
    "en_more": [
      "to be at hand",
      "to be available (a report/risk)"
    ],
    "forms": {
      "verb": {
        "inf": "föreligga",
        "pres": "föreligger",
        "past": "förelåg",
        "supine": "förelegat",
        "imper": "föreligg",
        "group": "4",
        "particle": null
      }
    },
    "why_hard": "Formal Swedish uses 'föreligga' where English simply says 'there is' (a risk, a reason, a report). It conjugates like irregular 'ligga' (föreligga → förelåg → förelegat) and takes no direct object.",
    "hook": "'före' (before you) + 'ligga' (lie): a risk or report lying right before you = exists / is present.",
    "false_friend": null,
    "sound": {
      "trap": "long-short",
      "tip": "Short 'i' before double 'gg' in 'föreligger', long 'å' in 'förelåg', long 'e' in 'förelegat'.",
      "accent": 2
    },
    "sentences": [
      {
        "type": "subject_first",
        "sv": "Det föreligger en stor risk för halka.",
        "en": "There is a high risk of slippery roads.",
        "chunks": [
          {
            "t": "Det",
            "r": "S"
          },
          {
            "t": "föreligger",
            "r": "V"
          },
          {
            "t": "en stor risk",
            "r": "O"
          },
          {
            "t": "för halka",
            "r": "X"
          }
        ],
        "end": ".",
        "target": "föreligger",
        "no_target_reason": null,
        "tense": "present",
        "explain": "Dummy subject 'Det' is 1st, present verb 'föreligger' is 2nd (V2), followed by 'en stor risk för halka'."
      },
      {
        "type": "object_first",
        "sv": "I det här fallet föreligger det inget fel.",
        "en": "In this case, there is no error.",
        "chunks": [
          {
            "t": "I det här fallet",
            "r": "F"
          },
          {
            "t": "föreligger",
            "r": "V"
          },
          {
            "t": "det",
            "r": "S"
          },
          {
            "t": "inget fel",
            "r": "O"
          }
        ],
        "end": ".",
        "target": "föreligger",
        "no_target_reason": null,
        "tense": "present",
        "explain": "'föreligga' cannot take a normal object, so 'I det här fallet' fronts to 1st place; V2 keeps 'föreligger' 2nd and 'det' 3rd."
      },
      {
        "type": "question",
        "sv": "Föreligger det någon fara för barnen?",
        "en": "Is there any danger to the children?",
        "chunks": [
          {
            "t": "Föreligger",
            "r": "V"
          },
          {
            "t": "det",
            "r": "S"
          },
          {
            "t": "någon fara",
            "r": "O"
          },
          {
            "t": "för barnen",
            "r": "X"
          }
        ],
        "end": "?",
        "target": "Föreligger",
        "no_target_reason": null,
        "tense": "present",
        "explain": "Yes/no question opens with verb 'Föreligger', followed by dummy subject 'det' and 'någon fara'."
      },
      {
        "type": "past",
        "sv": "Det förelåg ett tydligt skäl till beslutet.",
        "en": "There was a clear reason for the decision.",
        "chunks": [
          {
            "t": "Det",
            "r": "S"
          },
          {
            "t": "förelåg",
            "r": "V"
          },
          {
            "t": "ett tydligt skäl",
            "r": "O"
          },
          {
            "t": "till beslutet",
            "r": "X"
          }
        ],
        "end": ".",
        "target": "förelåg",
        "no_target_reason": null,
        "tense": "past",
        "explain": "Irregular Group 4 past 'förelåg' (like 'låg') sits in 2nd place after dummy subject 'Det'."
      },
      {
        "type": "perfect",
        "sv": "Problemet har förelegat under flera år.",
        "en": "The problem has existed for several years.",
        "chunks": [
          {
            "t": "Problemet",
            "r": "S"
          },
          {
            "t": "har",
            "r": "V"
          },
          {
            "t": "förelegat",
            "r": "v"
          },
          {
            "t": "under flera år",
            "r": "X"
          }
        ],
        "end": ".",
        "target": "förelegat",
        "no_target_reason": null,
        "tense": "perfect",
        "explain": "Perfect tense pairs 'har' (2nd place) with Group 4 supine 'förelegat' (like 'legat')."
      },
      {
        "type": "future",
        "sv": "Rapporten kommer att föreligga nästa vecka.",
        "en": "The report will be available next week.",
        "chunks": [
          {
            "t": "Rapporten",
            "r": "S"
          },
          {
            "t": "kommer",
            "r": "V"
          },
          {
            "t": "att föreligga",
            "r": "v"
          },
          {
            "t": "nästa vecka",
            "r": "X"
          }
        ],
        "end": ".",
        "target": "föreligga",
        "no_target_reason": null,
        "tense": "future",
        "explain": "Prediction future uses 'kommer' (2nd place) + 'att föreligga' (here meaning 'be ready / available')."
      },
      {
        "type": "bisats_neg",
        "sv": "Läkaren säger att det inte föreligger någon fara.",
        "en": "The doctor says that there is no danger.",
        "chunks": [
          {
            "t": "Läkaren",
            "r": "S"
          },
          {
            "t": "säger",
            "r": "V"
          },
          {
            "t": "att",
            "r": "C"
          },
          {
            "t": "det",
            "r": "S"
          },
          {
            "t": "inte",
            "r": "A"
          },
          {
            "t": "föreligger",
            "r": "V"
          },
          {
            "t": "någon fara",
            "r": "O"
          }
        ],
        "end": ".",
        "target": "föreligger",
        "no_target_reason": null,
        "tense": "present",
        "explain": "Main clause is V2 ('Läkaren säger'). After 'att', BIFF order puts 'inte' before verb 'föreligger'."
      }
    ]
  },
  {
    "id": "hw0570",
    "rank": 1752,
    "lemma": "tillämpning",
    "pos": "noun",
    "cefr": "A2",
    "en": "application, enforcement, implementation",
    "en_more": [
      "practical use",
      "applying a rule"
    ],
    "forms": {
      "noun": {
        "gender": "en",
        "indef_sg": "tillämpning",
        "def_sg": "tillämpningen",
        "indef_pl": "tillämpningar",
        "def_pl": "tillämpningarna"
      }
    },
    "why_hard": "No English look-alike, and it means 'application' of a rule or method — NOT a job application (which is 'ansökan'). Very common in work, law, and tech Swedish.",
    "hook": "From 'tillämpa' (apply/adapt to) + '-ning': putting a rule or idea to practical use.",
    "false_friend": null,
    "sound": {
      "trap": null,
      "tip": "Stress on 'till-' with short 'i', short 'ä' in '-lämp-', and soft '-ng' at the end.",
      "accent": 2
    },
    "sentences": [
      {
        "type": "subject_first",
        "sv": "Tillämpningen av lagen är tydlig i dag.",
        "en": "The enforcement of the law is clear today.",
        "chunks": [
          {
            "t": "Tillämpningen av lagen",
            "r": "S"
          },
          {
            "t": "är",
            "r": "V"
          },
          {
            "t": "tydlig",
            "r": "X"
          },
          {
            "t": "i dag",
            "r": "X"
          }
        ],
        "end": ".",
        "target": "Tillämpningen",
        "no_target_reason": null,
        "tense": "present",
        "explain": "Definite en-noun phrase 'Tillämpningen av lagen' is 1st, present verb 'är' is 2nd (V2), and 'tydlig' matches en-gender."
      },
      {
        "type": "object_first",
        "sv": "Den praktiska tillämpningen lär vi oss snart.",
        "en": "We will learn the practical application soon.",
        "chunks": [
          {
            "t": "Den praktiska tillämpningen",
            "r": "O"
          },
          {
            "t": "lär",
            "r": "V"
          },
          {
            "t": "vi",
            "r": "S"
          },
          {
            "t": "oss",
            "r": "O"
          },
          {
            "t": "snart",
            "r": "X"
          }
        ],
        "end": ".",
        "target": "tillämpningen",
        "no_target_reason": null,
        "tense": "present",
        "explain": "Object 'Den praktiska tillämpningen' fronts to 1st place; V2 keeps 'lär' 2nd and pushes subject 'vi' to 3rd."
      },
      {
        "type": "question",
        "sv": "Hur fungerar tillämpningen av de nya reglerna?",
        "en": "How does the implementation of the new rules work?",
        "chunks": [
          {
            "t": "Hur",
            "r": "Q"
          },
          {
            "t": "fungerar",
            "r": "V"
          },
          {
            "t": "tillämpningen av de nya reglerna",
            "r": "S"
          }
        ],
        "end": "?",
        "target": "tillämpningen",
        "no_target_reason": null,
        "tense": "present",
        "explain": "Question word 'Hur' is 1st, verb 'fungerar' is 2nd (V2), and the definite subject phrase follows."
      },
      {
        "type": "past",
        "sv": "Kursen visade flera smarta tillämpningar av tekniken.",
        "en": "The course showed several smart applications of the technology.",
        "chunks": [
          {
            "t": "Kursen",
            "r": "S"
          },
          {
            "t": "visade",
            "r": "V"
          },
          {
            "t": "flera smarta tillämpningar",
            "r": "O"
          },
          {
            "t": "av tekniken",
            "r": "X"
          }
        ],
        "end": ".",
        "target": "tillämpningar",
        "no_target_reason": null,
        "tense": "past",
        "explain": "Past-tense 'visade' sits in 2nd place after 'Kursen'; plural 'tillämpningar' takes '-ar' like all '-ning' nouns."
      },
      {
        "type": "perfect",
        "sv": "Myndigheten har ändrat tillämpningen sedan i fjol.",
        "en": "The agency has changed the enforcement since last year.",
        "chunks": [
          {
            "t": "Myndigheten",
            "r": "S"
          },
          {
            "t": "har",
            "r": "V"
          },
          {
            "t": "ändrat",
            "r": "v"
          },
          {
            "t": "tillämpningen",
            "r": "O"
          },
          {
            "t": "sedan i fjol",
            "r": "X"
          }
        ],
        "end": ".",
        "target": "tillämpningen",
        "no_target_reason": null,
        "tense": "perfect",
        "explain": "Perfect tense pairs 'har' (2nd place) with supine 'ändrat', followed by definite object 'tillämpningen'."
      },
      {
        "type": "future",
        "sv": "Vi ska diskutera tillämpningen på nästa möte.",
        "en": "We are going to discuss the implementation at the next meeting.",
        "chunks": [
          {
            "t": "Vi",
            "r": "S"
          },
          {
            "t": "ska",
            "r": "V"
          },
          {
            "t": "diskutera",
            "r": "v"
          },
          {
            "t": "tillämpningen",
            "r": "O"
          },
          {
            "t": "på nästa möte",
            "r": "X"
          }
        ],
        "end": ".",
        "target": "tillämpningen",
        "no_target_reason": null,
        "tense": "future",
        "explain": "Planned future uses 'ska' in 2nd place (V2) plus infinitive 'diskutera'."
      },
      {
        "type": "bisats_neg",
        "sv": "David sa att tillämpningen inte är enkel.",
        "en": "David said that the implementation is not simple.",
        "chunks": [
          {
            "t": "David",
            "r": "S",
            "pn": true
          },
          {
            "t": "sa",
            "r": "V"
          },
          {
            "t": "att",
            "r": "C"
          },
          {
            "t": "tillämpningen",
            "r": "S"
          },
          {
            "t": "inte",
            "r": "A"
          },
          {
            "t": "är",
            "r": "V"
          },
          {
            "t": "enkel",
            "r": "X"
          }
        ],
        "end": ".",
        "target": "tillämpningen",
        "no_target_reason": null,
        "tense": "present",
        "explain": "Main clause is V2 ('David sa'). After 'att', BIFF order puts 'inte' before verb 'är'."
      }
    ]
  },
  {
    "id": "hw0571",
    "rank": 1754,
    "lemma": "jakt",
    "pos": "noun",
    "cefr": "A2",
    "en": "hunt, hunting, pursuit",
    "en_more": [
      "search (på jakt efter)",
      "chase"
    ],
    "forms": {
      "noun": {
        "gender": "en",
        "indef_sg": "jakt",
        "def_sg": "jakten",
        "indef_pl": "jakter",
        "def_pl": "jakterna"
      }
    },
    "why_hard": "No English look-alike (do not confuse it with 'yacht'!), and in everyday Swedish it is most often used figuratively in 'på jakt efter' ('on the hunt for' a flat, a job, or a gift).",
    "hook": "Think of a 'jakt' (hunt) in the forest — or 'på jakt efter' (on the hunt for) a new apartment.",
    "false_friend": null,
    "sound": {
      "trap": null,
      "tip": "Starts with a clear English 'y' sound ('yakt'), with a short 'a' before 'kt'.",
      "accent": 1
    },
    "sentences": [
      {
        "type": "subject_first",
        "sv": "Jakten på en ny bostad tar tid.",
        "en": "The hunt for a new home takes time.",
        "chunks": [
          {
            "t": "Jakten på en ny bostad",
            "r": "S"
          },
          {
            "t": "tar",
            "r": "V"
          },
          {
            "t": "tid",
            "r": "O"
          }
        ],
        "end": ".",
        "target": "Jakten",
        "no_target_reason": null,
        "tense": "present",
        "explain": "Definite en-noun phrase 'Jakten på en ny bostad' is 1st, present verb 'tar' is 2nd (V2), then object 'tid'."
      },
      {
        "type": "object_first",
        "sv": "Hela höstens jakt planerar de redan nu.",
        "en": "They are already planning the entire autumn hunt now.",
        "chunks": [
          {
            "t": "Hela höstens jakt",
            "r": "O"
          },
          {
            "t": "planerar",
            "r": "V"
          },
          {
            "t": "de",
            "r": "S"
          },
          {
            "t": "redan nu",
            "r": "X"
          }
        ],
        "end": ".",
        "target": "jakt",
        "no_target_reason": null,
        "tense": "present",
        "explain": "Object 'Hela höstens jakt' fronts to 1st place; V2 keeps 'planerar' 2nd and pushes subject 'de' to 3rd."
      },
      {
        "type": "question",
        "sv": "Är du på jakt efter ett nytt jobb?",
        "en": "Are you on the hunt for a new job?",
        "chunks": [
          {
            "t": "Är",
            "r": "V"
          },
          {
            "t": "du",
            "r": "S"
          },
          {
            "t": "på jakt efter",
            "r": "X"
          },
          {
            "t": "ett nytt jobb",
            "r": "O"
          }
        ],
        "end": "?",
        "target": "jakt",
        "no_target_reason": null,
        "tense": "present",
        "explain": "Yes/no question starts with 'Är' + subject 'du'; fixed phrase 'på jakt efter' means 'searching for'."
      },
      {
        "type": "past",
        "sv": "Jakten på skatten blev en rolig lek.",
        "en": "The treasure hunt became a fun game.",
        "chunks": [
          {
            "t": "Jakten på skatten",
            "r": "S"
          },
          {
            "t": "blev",
            "r": "V"
          },
          {
            "t": "en rolig lek",
            "r": "O"
          }
        ],
        "end": ".",
        "target": "Jakten",
        "no_target_reason": null,
        "tense": "past",
        "explain": "Subject 'Jakten på skatten' is 1st, irregular past 'blev' sits in 2nd place (V2)."
      },
      {
        "type": "perfect",
        "sv": "Polisen har avslutat jakten på den försvunna hunden.",
        "en": "The police have ended the search for the missing dog.",
        "chunks": [
          {
            "t": "Polisen",
            "r": "S"
          },
          {
            "t": "har",
            "r": "V"
          },
          {
            "t": "avslutat",
            "r": "v"
          },
          {
            "t": "jakten",
            "r": "O"
          },
          {
            "t": "på den försvunna hunden",
            "r": "X"
          }
        ],
        "end": ".",
        "target": "jakten",
        "no_target_reason": null,
        "tense": "perfect",
        "explain": "Perfect tense pairs 'har' (2nd place) with supine 'avslutat', followed by definite object 'jakten'."
      },
      {
        "type": "future",
        "sv": "På lördag ska vi ut på jakt efter möbler.",
        "en": "On Saturday we are going out hunting for furniture.",
        "chunks": [
          {
            "t": "På lördag",
            "r": "F"
          },
          {
            "t": "ska",
            "r": "V"
          },
          {
            "t": "vi",
            "r": "S"
          },
          {
            "t": "ut",
            "r": "P"
          },
          {
            "t": "på jakt efter möbler",
            "r": "X"
          }
        ],
        "end": ".",
        "target": "jakt",
        "no_target_reason": null,
        "tense": "future",
        "explain": "Time phrase 'På lördag' is 1st, planned future 'ska' is 2nd (V2), subject 'vi' is 3rd (Swedish omits 'gå' before 'ut')."
      },
      {
        "type": "bisats_neg",
        "sv": "Hanna säger att hon inte gillar jakt.",
        "en": "Hanna says that she does not like hunting.",
        "chunks": [
          {
            "t": "Hanna",
            "r": "S",
            "pn": true
          },
          {
            "t": "säger",
            "r": "V"
          },
          {
            "t": "att",
            "r": "C"
          },
          {
            "t": "hon",
            "r": "S"
          },
          {
            "t": "inte",
            "r": "A"
          },
          {
            "t": "gillar",
            "r": "V"
          },
          {
            "t": "jakt",
            "r": "O"
          }
        ],
        "end": ".",
        "target": "jakt",
        "no_target_reason": null,
        "tense": "present",
        "explain": "Main clause is V2 ('Hanna säger'). After 'att', BIFF order places 'inte' before verb 'gillar'."
      }
    ]
  },
  {
    "id": "hw0572",
    "rank": 1756,
    "lemma": "blick",
    "pos": "noun",
    "cefr": "A2",
    "en": "gaze, glance, look",
    "en_more": [
      "eye / sense for (ha blick för)",
      "view"
    ],
    "forms": {
      "noun": {
        "gender": "en",
        "indef_sg": "blick",
        "def_sg": "blicken",
        "indef_pl": "blickar",
        "def_pl": "blickarna"
      }
    },
    "why_hard": "Looks a bit like 'blink', but means a look or gaze — never a blink (which is 'blinkning'). Used in everyday idioms like 'kasta en blick' (cast a glance) and 'fästa blicken' (fix one's gaze).",
    "hook": "Not a blink — a 'blick' is the look/glance your eyes send out.",
    "false_friend": null,
    "sound": {
      "trap": null,
      "tip": "Short 'i' before 'ck', pronounced cleanly like 'blick'.",
      "accent": 1
    },
    "sentences": [
      {
        "type": "subject_first",
        "sv": "Hennes blick visar att hon är trött.",
        "en": "Her gaze shows that she is tired.",
        "chunks": [
          {
            "t": "Hennes blick",
            "r": "S"
          },
          {
            "t": "visar",
            "r": "V"
          },
          {
            "t": "att hon är trött",
            "r": "O"
          }
        ],
        "end": ".",
        "target": "blick",
        "no_target_reason": null,
        "tense": "present",
        "explain": "Subject 'Hennes blick' is 1st, present verb 'visar' is 2nd (V2), followed by the 'att' clause."
      },
      {
        "type": "object_first",
        "sv": "Den varma blicken glömmer jag aldrig.",
        "en": "I will never forget that warm look.",
        "chunks": [
          {
            "t": "Den varma blicken",
            "r": "O"
          },
          {
            "t": "glömmer",
            "r": "V"
          },
          {
            "t": "jag",
            "r": "S"
          },
          {
            "t": "aldrig",
            "r": "A"
          }
        ],
        "end": ".",
        "target": "blicken",
        "no_target_reason": null,
        "tense": "present",
        "explain": "Definite object 'Den varma blicken' takes 1st place; V2 keeps 'glömmer' 2nd and pushes subject 'jag' to 3rd."
      },
      {
        "type": "question",
        "sv": "Såg du hans blick när vi kom in?",
        "en": "Did you see his look when we came in?",
        "chunks": [
          {
            "t": "Såg",
            "r": "V"
          },
          {
            "t": "du",
            "r": "S"
          },
          {
            "t": "hans blick",
            "r": "O"
          },
          {
            "t": "när vi kom in",
            "r": "X"
          }
        ],
        "end": "?",
        "target": "blick",
        "no_target_reason": null,
        "tense": "past",
        "explain": "Yes/no question opens with irregular past 'Såg', followed by subject 'du' and object 'hans blick'."
      },
      {
        "type": "past",
        "sv": "Viktor kastade en snabb blick på klockan.",
        "en": "Viktor cast a quick glance at the clock.",
        "chunks": [
          {
            "t": "Viktor",
            "r": "S",
            "pn": true
          },
          {
            "t": "kastade",
            "r": "V"
          },
          {
            "t": "en snabb blick",
            "r": "O"
          },
          {
            "t": "på klockan",
            "r": "X"
          }
        ],
        "end": ".",
        "target": "blick",
        "no_target_reason": null,
        "tense": "past",
        "explain": "Past-tense 'kastade' sits in 2nd place after 'Viktor'; 'kasta en blick' is the natural phrase for 'glance'."
      },
      {
        "type": "perfect",
        "sv": "De har utbytt många blickar under mötet.",
        "en": "They have exchanged many glances during the meeting.",
        "chunks": [
          {
            "t": "De",
            "r": "S"
          },
          {
            "t": "har",
            "r": "V"
          },
          {
            "t": "utbytt",
            "r": "v"
          },
          {
            "t": "många blickar",
            "r": "O"
          },
          {
            "t": "under mötet",
            "r": "X"
          }
        ],
        "end": ".",
        "target": "blickar",
        "no_target_reason": null,
        "tense": "perfect",
        "explain": "Perfect tense pairs 'har' (2nd place) with supine 'utbytt'; indefinite plural 'blickar' adds '-ar'."
      },
      {
        "type": "future",
        "sv": "Jag ska hålla blicken på vägen hela tiden.",
        "en": "I will keep my eyes on the road the whole time.",
        "chunks": [
          {
            "t": "Jag",
            "r": "S"
          },
          {
            "t": "ska",
            "r": "V"
          },
          {
            "t": "hålla",
            "r": "v"
          },
          {
            "t": "blicken",
            "r": "O"
          },
          {
            "t": "på vägen hela tiden",
            "r": "X"
          }
        ],
        "end": ".",
        "target": "blicken",
        "no_target_reason": null,
        "tense": "future",
        "explain": "Intentional future uses 'ska' (2nd place) + infinitive 'hålla', followed by definite 'blicken'."
      },
      {
        "type": "bisats_neg",
        "sv": "Emma märkte att han inte mötte hennes blick.",
        "en": "Emma noticed that he did not meet her gaze.",
        "chunks": [
          {
            "t": "Emma",
            "r": "S",
            "pn": true
          },
          {
            "t": "märkte",
            "r": "V"
          },
          {
            "t": "att",
            "r": "C"
          },
          {
            "t": "han",
            "r": "S"
          },
          {
            "t": "inte",
            "r": "A"
          },
          {
            "t": "mötte",
            "r": "V"
          },
          {
            "t": "hennes blick",
            "r": "O"
          }
        ],
        "end": ".",
        "target": "blick",
        "no_target_reason": null,
        "tense": "past",
        "explain": "Main clause is V2 ('Emma märkte'). After 'att', BIFF order puts 'inte' before past verb 'mötte'."
      }
    ]
  },
  {
    "id": "hw0573",
    "rank": 1759,
    "lemma": "framföra",
    "pos": "verb",
    "cefr": "A2",
    "en": "to convey, to express; to perform",
    "en_more": [
      "to deliver (a message/thanks)",
      "to present (criticism/views)"
    ],
    "forms": {
      "verb": {
        "inf": "framföra",
        "pres": "framför",
        "past": "framförde",
        "supine": "framfört",
        "imper": "framför",
        "group": "2a",
        "particle": null
      }
    },
    "why_hard": "Its present tense 'framför' looks identical to the preposition 'framför' (in front of)! Because the stem ends in '-r', the present tense adds no '-er'. Used for both delivering messages/views and performing music.",
    "hook": "'fram' (forward) + 'föra' (carry/lead): carrying your message or song forward to the audience.",
    "false_friend": null,
    "sound": {
      "trap": "retroflex",
      "tip": "In 'framförde' and 'framfört', 'rd' and 'rt' blend into retroflex 'd' and 't'.",
      "accent": 2
    },
    "sentences": [
      {
        "type": "subject_first",
        "sv": "Hon framför alltid sina åsikter tydligt.",
        "en": "She always expresses her opinions clearly.",
        "chunks": [
          {
            "t": "Hon",
            "r": "S"
          },
          {
            "t": "framför",
            "r": "V"
          },
          {
            "t": "alltid",
            "r": "A"
          },
          {
            "t": "sina åsikter",
            "r": "O"
          },
          {
            "t": "tydligt",
            "r": "X"
          }
        ],
        "end": ".",
        "target": "framför",
        "no_target_reason": null,
        "tense": "present",
        "explain": "Subject 'Hon' is 1st, present verb 'framför' (no '-er' after '-r') is 2nd (V2), followed by 'alltid' and the object."
      },
      {
        "type": "object_first",
        "sv": "Din hälsning framför jag gärna till honom.",
        "en": "I will gladly pass on your greeting to him.",
        "chunks": [
          {
            "t": "Din hälsning",
            "r": "O"
          },
          {
            "t": "framför",
            "r": "V"
          },
          {
            "t": "jag",
            "r": "S"
          },
          {
            "t": "gärna",
            "r": "A"
          },
          {
            "t": "till honom",
            "r": "X"
          }
        ],
        "end": ".",
        "target": "framför",
        "no_target_reason": null,
        "tense": "present",
        "explain": "Object 'Din hälsning' fronts to 1st place; V2 keeps 'framför' 2nd and pushes subject 'jag' to 3rd."
      },
      {
        "type": "question",
        "sv": "Kan du framföra mitt tack till laget?",
        "en": "Can you convey my thanks to the team?",
        "chunks": [
          {
            "t": "Kan",
            "r": "V"
          },
          {
            "t": "du",
            "r": "S"
          },
          {
            "t": "framföra",
            "r": "v"
          },
          {
            "t": "mitt tack",
            "r": "O"
          },
          {
            "t": "till laget",
            "r": "X"
          }
        ],
        "end": "?",
        "target": "framföra",
        "no_target_reason": null,
        "tense": "present",
        "explain": "Yes/no question opens with modal 'Kan' + subject 'du', followed by infinitive 'framföra'."
      },
      {
        "type": "past",
        "sv": "Kören framförde två vackra sånger i går.",
        "en": "The choir performed two beautiful songs yesterday.",
        "chunks": [
          {
            "t": "Kören",
            "r": "S"
          },
          {
            "t": "framförde",
            "r": "V"
          },
          {
            "t": "två vackra sånger",
            "r": "O"
          },
          {
            "t": "i går",
            "r": "X"
          }
        ],
        "end": ".",
        "target": "framförde",
        "no_target_reason": null,
        "tense": "past",
        "explain": "Group 2a past 'framförde' sits in 2nd place after 'Kören'; here it means 'performed'."
      },
      {
        "type": "perfect",
        "sv": "Grannarna har framfört klagomål på ljudet.",
        "en": "The neighbors have voiced complaints about the noise.",
        "chunks": [
          {
            "t": "Grannarna",
            "r": "S"
          },
          {
            "t": "har",
            "r": "V"
          },
          {
            "t": "framfört",
            "r": "v"
          },
          {
            "t": "klagomål",
            "r": "O"
          },
          {
            "t": "på ljudet",
            "r": "X"
          }
        ],
        "end": ".",
        "target": "framfört",
        "no_target_reason": null,
        "tense": "perfect",
        "explain": "Perfect tense pairs 'har' (2nd place) with Group 2a supine 'framfört'."
      },
      {
        "type": "future",
        "sv": "Vi ska framföra våra förslag på mötet.",
        "en": "We are going to present our proposals at the meeting.",
        "chunks": [
          {
            "t": "Vi",
            "r": "S"
          },
          {
            "t": "ska",
            "r": "V"
          },
          {
            "t": "framföra",
            "r": "v"
          },
          {
            "t": "våra förslag",
            "r": "O"
          },
          {
            "t": "på mötet",
            "r": "X"
          }
        ],
        "end": ".",
        "target": "framföra",
        "no_target_reason": null,
        "tense": "future",
        "explain": "Planned future uses 'ska' in 2nd place (V2) plus infinitive 'framföra'."
      },
      {
        "type": "bisats_neg",
        "sv": "Sofia sa att hon inte framförde någon kritik.",
        "en": "Sofia said that she did not express any criticism.",
        "chunks": [
          {
            "t": "Sofia",
            "r": "S",
            "pn": true
          },
          {
            "t": "sa",
            "r": "V"
          },
          {
            "t": "att",
            "r": "C"
          },
          {
            "t": "hon",
            "r": "S"
          },
          {
            "t": "inte",
            "r": "A"
          },
          {
            "t": "framförde",
            "r": "V"
          },
          {
            "t": "någon kritik",
            "r": "O"
          }
        ],
        "end": ".",
        "target": "framförde",
        "no_target_reason": null,
        "tense": "past",
        "explain": "Main clause is V2 ('Sofia sa'). After 'att', BIFF order puts 'inte' before past verb 'framförde'."
      }
    ]
  },
  {
    "id": "hw0574",
    "rank": 1764,
    "lemma": "klok",
    "pos": "adjective",
    "cefr": "A2",
    "en": "wise, sensible, smart",
    "en_more": [
      "prudent",
      "clever"
    ],
    "forms": {
      "adj": {
        "utr": "klok",
        "neu": "klokt",
        "pl_def": "kloka",
        "comp": "klokare",
        "sup": "klokast"
      }
    },
    "why_hard": "No English look-alike (do not mix it up with 'klocka' = clock!). It is Sweden's go-to word for a sensible, well-judged decision ('ett klokt val'), not just book-smart.",
    "hook": "Not a clock ('klocka') — a 'klok' person knows the right time to act (wise, sensible).",
    "false_friend": null,
    "sound": {
      "trap": "long-short",
      "tip": "Long Swedish 'o' (like 'oo' in 'moon') in 'klok' ('klook'), slightly shorter before 'kt' in 'klokt'.",
      "accent": 1
    },
    "sentences": [
      {
        "type": "subject_first",
        "sv": "Det är ett mycket klokt beslut.",
        "en": "That is a very sensible decision.",
        "chunks": [
          {
            "t": "Det",
            "r": "S"
          },
          {
            "t": "är",
            "r": "V"
          },
          {
            "t": "ett mycket klokt beslut",
            "r": "O"
          }
        ],
        "end": ".",
        "target": "klokt",
        "no_target_reason": null,
        "tense": "present",
        "explain": "Subject 'Det' is 1st, verb 'är' is 2nd (V2), and neuter 'klokt' agrees with ett-noun 'beslut'."
      },
      {
        "type": "object_first",
        "sv": "Så kloka råd får man inte varje dag.",
        "en": "You do not get such wise advice every day.",
        "chunks": [
          {
            "t": "Så kloka råd",
            "r": "O"
          },
          {
            "t": "får",
            "r": "V"
          },
          {
            "t": "man",
            "r": "S"
          },
          {
            "t": "inte",
            "r": "A"
          },
          {
            "t": "varje dag",
            "r": "X"
          }
        ],
        "end": ".",
        "target": "kloka",
        "no_target_reason": null,
        "tense": "present",
        "explain": "Plural object 'Så kloka råd' fronts to 1st place; V2 keeps 'får' 2nd and pushes subject 'man' to 3rd."
      },
      {
        "type": "question",
        "sv": "Tycker du att förslaget är klokt?",
        "en": "Do you think the proposal is sensible?",
        "chunks": [
          {
            "t": "Tycker",
            "r": "V"
          },
          {
            "t": "du",
            "r": "S"
          },
          {
            "t": "att förslaget är klokt",
            "r": "O"
          }
        ],
        "end": "?",
        "target": "klokt",
        "no_target_reason": null,
        "tense": "present",
        "explain": "Yes/no question opens with verb 'Tycker' + subject 'du'; neuter 'klokt' agrees with ett-noun 'förslaget'."
      },
      {
        "type": "past",
        "sv": "Min farmor var en väldigt klok kvinna.",
        "en": "My grandmother was a very wise woman.",
        "chunks": [
          {
            "t": "Min farmor",
            "r": "S"
          },
          {
            "t": "var",
            "r": "V"
          },
          {
            "t": "en väldigt klok kvinna",
            "r": "O"
          }
        ],
        "end": ".",
        "target": "klok",
        "no_target_reason": null,
        "tense": "past",
        "explain": "Past-tense 'var' sits in 2nd place after 'Min farmor', and en-form 'klok' matches 'kvinna'."
      },
      {
        "type": "perfect",
        "sv": "Han har blivit mycket klokare med åren.",
        "en": "He has become much wiser with the years.",
        "chunks": [
          {
            "t": "Han",
            "r": "S"
          },
          {
            "t": "har",
            "r": "V"
          },
          {
            "t": "blivit",
            "r": "v"
          },
          {
            "t": "mycket klokare",
            "r": "X"
          },
          {
            "t": "med åren",
            "r": "X"
          }
        ],
        "end": ".",
        "target": "klokare",
        "no_target_reason": null,
        "tense": "perfect",
        "explain": "Perfect tense pairs 'har' (2nd place) with supine 'blivit'; comparative 'klokare' adds '-are'."
      },
      {
        "type": "future",
        "sv": "Det kommer att vara klokast att vänta lite.",
        "en": "It will be wisest to wait a little.",
        "chunks": [
          {
            "t": "Det",
            "r": "S"
          },
          {
            "t": "kommer",
            "r": "V"
          },
          {
            "t": "att vara",
            "r": "v"
          },
          {
            "t": "klokast",
            "r": "X"
          },
          {
            "t": "att vänta lite",
            "r": "X"
          }
        ],
        "end": ".",
        "target": "klokast",
        "no_target_reason": null,
        "tense": "future",
        "explain": "Prediction future uses 'kommer' (2nd place) + 'att vara', with superlative 'klokast' ('wisest')."
      },
      {
        "type": "bisats_neg",
        "sv": "Henrik säger att planen inte låter särskilt klok.",
        "en": "Henrik says that the plan does not sound particularly wise.",
        "chunks": [
          {
            "t": "Henrik",
            "r": "S",
            "pn": true
          },
          {
            "t": "säger",
            "r": "V"
          },
          {
            "t": "att",
            "r": "C"
          },
          {
            "t": "planen",
            "r": "S"
          },
          {
            "t": "inte",
            "r": "A"
          },
          {
            "t": "låter",
            "r": "V"
          },
          {
            "t": "särskilt klok",
            "r": "X"
          }
        ],
        "end": ".",
        "target": "klok",
        "no_target_reason": null,
        "tense": "present",
        "explain": "Main clause is V2 ('Henrik säger'). After 'att', BIFF order puts 'inte' before verb 'låter'."
      }
    ]
  },
  {
    "id": "hw0575",
    "rank": 1768,
    "lemma": "belopp",
    "pos": "noun",
    "cefr": "A2",
    "en": "amount, sum (of money)",
    "en_more": [
      "total (on a bill or transfer)"
    ],
    "forms": {
      "noun": {
        "gender": "ett",
        "indef_sg": "belopp",
        "def_sg": "beloppet",
        "indef_pl": "belopp",
        "def_pl": "beloppen"
      }
    },
    "why_hard": "No English look-alike, an 'ett' noun with identical singular and indefinite plural ('ett belopp / flera belopp'), and you see it on every Swedish bank transfer, Swish screen, and invoice.",
    "hook": "See it on every Swedish bank/Swish app: 'belopp' = the amount of money to pay.",
    "false_friend": null,
    "sound": {
      "trap": null,
      "tip": "Stress on the second syllable '-lopp' with a short 'o' (like 'top'): 'be-LOPP'.",
      "accent": 1
    },
    "sentences": [
      {
        "type": "subject_first",
        "sv": "Beloppet dras från kontot varje månad.",
        "en": "The amount is deducted from the account every month.",
        "chunks": [
          {
            "t": "Beloppet",
            "r": "S"
          },
          {
            "t": "dras",
            "r": "V"
          },
          {
            "t": "från kontot",
            "r": "X"
          },
          {
            "t": "varje månad",
            "r": "X"
          }
        ],
        "end": ".",
        "target": "Beloppet",
        "no_target_reason": null,
        "tense": "present",
        "explain": "Definite ett-noun 'Beloppet' is 1st, passive present verb 'dras' ('is deducted') sits in 2nd place (V2)."
      },
      {
        "type": "object_first",
        "sv": "Det exakta beloppet skriver du i rutan.",
        "en": "You write the exact amount in the box.",
        "chunks": [
          {
            "t": "Det exakta beloppet",
            "r": "O"
          },
          {
            "t": "skriver",
            "r": "V"
          },
          {
            "t": "du",
            "r": "S"
          },
          {
            "t": "i rutan",
            "r": "X"
          }
        ],
        "end": ".",
        "target": "beloppet",
        "no_target_reason": null,
        "tense": "present",
        "explain": "Definite object 'Det exakta beloppet' fronts to 1st place; V2 keeps 'skriver' 2nd and pushes 'du' 3rd."
      },
      {
        "type": "question",
        "sv": "Stämmer beloppet på din nya faktura?",
        "en": "Is the amount on your new invoice correct?",
        "chunks": [
          {
            "t": "Stämmer",
            "r": "V"
          },
          {
            "t": "beloppet",
            "r": "S"
          },
          {
            "t": "på din nya faktura",
            "r": "X"
          }
        ],
        "end": "?",
        "target": "beloppet",
        "no_target_reason": null,
        "tense": "present",
        "explain": "Yes/no question opens with verb 'Stämmer', followed by definite ett-subject 'beloppet'."
      },
      {
        "type": "past",
        "sv": "Amina betalade ett litet belopp i förskott.",
        "en": "Amina paid a small amount in advance.",
        "chunks": [
          {
            "t": "Amina",
            "r": "S",
            "pn": true
          },
          {
            "t": "betalade",
            "r": "V"
          },
          {
            "t": "ett litet belopp",
            "r": "O"
          },
          {
            "t": "i förskott",
            "r": "X"
          }
        ],
        "end": ".",
        "target": "belopp",
        "no_target_reason": null,
        "tense": "past",
        "explain": "Past-tense 'betalade' sits in 2nd place after 'Amina'; 'ett litet belopp' shows ett-agreement."
      },
      {
        "type": "perfect",
        "sv": "Banken har fört över hela beloppet i dag.",
        "en": "The bank has transferred the entire amount today.",
        "chunks": [
          {
            "t": "Banken",
            "r": "S"
          },
          {
            "t": "har",
            "r": "V"
          },
          {
            "t": "fört",
            "r": "v"
          },
          {
            "t": "över",
            "r": "P"
          },
          {
            "t": "hela beloppet",
            "r": "O"
          },
          {
            "t": "i dag",
            "r": "X"
          }
        ],
        "end": ".",
        "target": "beloppet",
        "no_target_reason": null,
        "tense": "perfect",
        "explain": "Perfect tense pairs 'har' (2nd place) with supine 'fört' + particle 'över', followed by 'hela beloppet'."
      },
      {
        "type": "future",
        "sv": "Vi ska dela upp beloppet på två betalningar.",
        "en": "We are going to split the amount into two payments.",
        "chunks": [
          {
            "t": "Vi",
            "r": "S"
          },
          {
            "t": "ska",
            "r": "V"
          },
          {
            "t": "dela",
            "r": "v"
          },
          {
            "t": "upp",
            "r": "P"
          },
          {
            "t": "beloppet",
            "r": "O"
          },
          {
            "t": "på två betalningar",
            "r": "X"
          }
        ],
        "end": ".",
        "target": "beloppet",
        "no_target_reason": null,
        "tense": "future",
        "explain": "Planned future uses 'ska' (2nd place) + infinitive 'dela' + particle 'upp', then 'beloppet'."
      },
      {
        "type": "bisats_neg",
        "sv": "Per säger att beloppen inte stämmer ihop.",
        "en": "Per says that the amounts do not match up.",
        "chunks": [
          {
            "t": "Per",
            "r": "S",
            "pn": true
          },
          {
            "t": "säger",
            "r": "V"
          },
          {
            "t": "att",
            "r": "C"
          },
          {
            "t": "beloppen",
            "r": "S"
          },
          {
            "t": "inte",
            "r": "A"
          },
          {
            "t": "stämmer",
            "r": "V"
          },
          {
            "t": "ihop",
            "r": "P"
          }
        ],
        "end": ".",
        "target": "beloppen",
        "no_target_reason": null,
        "tense": "present",
        "explain": "Main clause is V2 ('Per säger'). After 'att', BIFF puts 'inte' before 'stämmer'; 'beloppen' is definite plural."
      }
    ]
  },
  {
    "id": "hw0576",
    "rank": 1771,
    "lemma": "reda",
    "pos": "verb",
    "cefr": "A2",
    "en": "to sort out, to untangle",
    "en_more": [
      "to clear up (reda ut)",
      "to thicken a sauce (cooking)"
    ],
    "forms": {
      "verb": {
        "inf": "reda",
        "pres": "reder",
        "past": "redde",
        "supine": "rett",
        "imper": "red",
        "group": "2a",
        "particle": "ut"
      }
    },
    "why_hard": "Almost always appears with particle 'ut' ('reda ut' = sort out / clear up), and looks like the noun 'reda' in 'ta reda på' (find out) or 'hålla reda på' (keep track of). Watch past 'redde' and supine 'rett'.",
    "hook": "'reda ut' = get a tangle READY and OUT of the way (sort it out): reda → redde → rett.",
    "false_friend": null,
    "sound": {
      "trap": "long-short",
      "tip": "Long 'e' in 'reder' ('REH-der'), then short 'e' before doubled consonants in 'redde' and 'rett'.",
      "accent": 2
    },
    "sentences": [
      {
        "type": "subject_first",
        "sv": "Vi reder ut missförståndet på en gång.",
        "en": "We are sorting out the misunderstanding right away.",
        "chunks": [
          {
            "t": "Vi",
            "r": "S"
          },
          {
            "t": "reder",
            "r": "V"
          },
          {
            "t": "ut",
            "r": "P"
          },
          {
            "t": "missförståndet",
            "r": "O"
          },
          {
            "t": "på en gång",
            "r": "X"
          }
        ],
        "end": ".",
        "target": "reder ut",
        "no_target_reason": null,
        "tense": "present",
        "explain": "Subject 'Vi' is 1st, present verb 'reder' is 2nd (V2), and stressed particle 'ut' turns it into 'sort out'."
      },
      {
        "type": "object_first",
        "sv": "Det problemet reder jag ut i eftermiddag.",
        "en": "I will sort out that problem this afternoon.",
        "chunks": [
          {
            "t": "Det problemet",
            "r": "O"
          },
          {
            "t": "reder",
            "r": "V"
          },
          {
            "t": "jag",
            "r": "S"
          },
          {
            "t": "ut",
            "r": "P"
          },
          {
            "t": "i eftermiddag",
            "r": "X"
          }
        ],
        "end": ".",
        "target": "reder ut",
        "no_target_reason": null,
        "tense": "present",
        "explain": "Object 'Det problemet' fronts to 1st place; V2 keeps 'reder' 2nd, pushes 'jag' 3rd, and particle 'ut' follows."
      },
      {
        "type": "question",
        "sv": "Kan du hjälpa mig att reda ut det här?",
        "en": "Can you help me sort this out?",
        "chunks": [
          {
            "t": "Kan",
            "r": "V"
          },
          {
            "t": "du",
            "r": "S"
          },
          {
            "t": "hjälpa",
            "r": "v"
          },
          {
            "t": "mig",
            "r": "O"
          },
          {
            "t": "att reda",
            "r": "v"
          },
          {
            "t": "ut",
            "r": "P"
          },
          {
            "t": "det här",
            "r": "O"
          }
        ],
        "end": "?",
        "target": "reda ut",
        "no_target_reason": null,
        "tense": "present",
        "explain": "Yes/no question opens with modal 'Kan' + subject 'du', leading to infinitive 'att reda' + particle 'ut'."
      },
      {
        "type": "past",
        "sv": "Astrid redde ut alla frågor efter mötet.",
        "en": "Astrid cleared up all the questions after the meeting.",
        "chunks": [
          {
            "t": "Astrid",
            "r": "S",
            "pn": true
          },
          {
            "t": "redde",
            "r": "V"
          },
          {
            "t": "ut",
            "r": "P"
          },
          {
            "t": "alla frågor",
            "r": "O"
          },
          {
            "t": "efter mötet",
            "r": "X"
          }
        ],
        "end": ".",
        "target": "redde ut",
        "no_target_reason": null,
        "tense": "past",
        "explain": "Group 2a past 'redde' (doubled 'd') sits in 2nd place after 'Astrid', followed by particle 'ut'."
      },
      {
        "type": "perfect",
        "sv": "De har redan rett ut vad som hände.",
        "en": "They have already sorted out what happened.",
        "chunks": [
          {
            "t": "De",
            "r": "S"
          },
          {
            "t": "har",
            "r": "V"
          },
          {
            "t": "redan",
            "r": "A"
          },
          {
            "t": "rett",
            "r": "v"
          },
          {
            "t": "ut",
            "r": "P"
          },
          {
            "t": "vad som hände",
            "r": "O"
          }
        ],
        "end": ".",
        "target": "rett ut",
        "no_target_reason": null,
        "tense": "perfect",
        "explain": "Perfect tense pairs 'har' (2nd place) with supine 'rett' + particle 'ut', with 'redan' in between."
      },
      {
        "type": "future",
        "sv": "Det kommer att reda sig till slut.",
        "en": "Things will work themselves out in the end.",
        "chunks": [
          {
            "t": "Det",
            "r": "S"
          },
          {
            "t": "kommer",
            "r": "V"
          },
          {
            "t": "att reda",
            "r": "v"
          },
          {
            "t": "sig",
            "r": "O"
          },
          {
            "t": "till slut",
            "r": "X"
          }
        ],
        "end": ".",
        "target": "reda sig",
        "no_target_reason": null,
        "tense": "future",
        "explain": "Prediction future uses 'kommer' (2nd place) + 'att reda'; reflexive 'reda sig' here means 'work out fine'."
      },
      {
        "type": "bisats_neg",
        "sv": "Lukas sa att han inte redde ut röran.",
        "en": "Lukas said that he did not sort out the mess.",
        "chunks": [
          {
            "t": "Lukas",
            "r": "S",
            "pn": true
          },
          {
            "t": "sa",
            "r": "V"
          },
          {
            "t": "att",
            "r": "C"
          },
          {
            "t": "han",
            "r": "S"
          },
          {
            "t": "inte",
            "r": "A"
          },
          {
            "t": "redde",
            "r": "V"
          },
          {
            "t": "ut",
            "r": "P"
          },
          {
            "t": "röran",
            "r": "O"
          }
        ],
        "end": ".",
        "target": "redde ut",
        "no_target_reason": null,
        "tense": "past",
        "explain": "Main clause is V2 ('Lukas sa'). After 'att', BIFF order puts 'inte' before past verb 'redde', keeping 'ut' after it."
      }
    ]
  },
  {
    "id": "hw0577",
    "rank": 1772,
    "lemma": "torde",
    "pos": "verb",
    "cefr": "A2",
    "en": "ought to, is likely to, should",
    "en_more": [
      "probably will",
      "is expected to"
    ],
    "forms": {
      "verb": {
        "inf": null,
        "pres": "torde",
        "past": "torde",
        "supine": null,
        "imper": null,
        "group": "irregular",
        "particle": null
      }
    },
    "why_hard": "A formal modal verb that only exists in one form ('torde'): no infinitive, no supine, no imperative. It expresses a cautious educated guess ('is likely to / ought to') in news and reports, and takes a bare infinitive.",
    "hook": "Think of 'borde' (should/ought) with a 't': 'torde' is the formal, newspaper cousin meaning 'is likely to'.",
    "false_friend": null,
    "sound": {
      "trap": "retroflex",
      "tip": "Long Swedish 'o' ('oo'), then 'rd' blends into a single retroflex 'd': 'TOO-de'.",
      "accent": 2
    },
    "sentences": [
      {
        "type": "subject_first",
        "sv": "Det torde vara lätt att hitta hit.",
        "en": "It ought to be easy to find your way here.",
        "chunks": [
          {
            "t": "Det",
            "r": "S"
          },
          {
            "t": "torde",
            "r": "V"
          },
          {
            "t": "vara",
            "r": "v"
          },
          {
            "t": "lätt att hitta hit",
            "r": "X"
          }
        ],
        "end": ".",
        "target": "torde",
        "no_target_reason": null,
        "tense": "present",
        "explain": "Subject 'Det' is 1st, modal 'torde' is 2nd (V2), followed directly by bare infinitive 'vara' (no 'att')."
      },
      {
        "type": "object_first",
        "sv": "Den regeln torde alla redan känna till.",
        "en": "Everyone ought to know that rule already.",
        "chunks": [
          {
            "t": "Den regeln",
            "r": "O"
          },
          {
            "t": "torde",
            "r": "V"
          },
          {
            "t": "alla",
            "r": "S"
          },
          {
            "t": "redan",
            "r": "A"
          },
          {
            "t": "känna",
            "r": "v"
          },
          {
            "t": "till",
            "r": "P"
          }
        ],
        "end": ".",
        "target": "torde",
        "no_target_reason": null,
        "tense": "present",
        "explain": "Object 'Den regeln' fronts to 1st place; V2 keeps modal 'torde' 2nd and pushes subject 'alla' to 3rd."
      },
      {
        "type": "question",
        "sv": "Borde vi inte ringa och fråga först?",
        "en": "Should we not call and ask first?",
        "chunks": [
          {
            "t": "Borde",
            "r": "V"
          },
          {
            "t": "vi",
            "r": "S"
          },
          {
            "t": "inte",
            "r": "A"
          },
          {
            "t": "ringa och fråga",
            "r": "v"
          },
          {
            "t": "först",
            "r": "X"
          }
        ],
        "end": "?",
        "target": null,
        "no_target_reason": "'torde' is almost never used in questions; Swedes use 'borde' or 'kan' in questions instead.",
        "tense": "present",
        "explain": "Because 'torde' is avoided in questions, Swedes use 'Borde' in 1st place followed by subject 'vi' and 'inte'."
      },
      {
        "type": "past",
        "sv": "Hon var nog hemma redan klockan sex.",
        "en": "She was probably home already at six o'clock.",
        "chunks": [
          {
            "t": "Hon",
            "r": "S"
          },
          {
            "t": "var",
            "r": "V"
          },
          {
            "t": "nog",
            "r": "A"
          },
          {
            "t": "hemma",
            "r": "X"
          },
          {
            "t": "redan klockan sex",
            "r": "X"
          }
        ],
        "end": ".",
        "target": null,
        "no_target_reason": "'torde' has no separate past simple form; for past guesses Swedes use 'nog' with past tense or modal perfect 'torde ha' + supine.",
        "tense": "past",
        "explain": "Instead of 'torde', everyday past guesses use past verb 'var' (2nd place) plus sentence adverb 'nog' ('probably')."
      },
      {
        "type": "perfect",
        "sv": "Tåget torde ha kommit fram vid det här laget.",
        "en": "The train ought to have arrived by now.",
        "chunks": [
          {
            "t": "Tåget",
            "r": "S"
          },
          {
            "t": "torde",
            "r": "V"
          },
          {
            "t": "ha",
            "r": "v"
          },
          {
            "t": "kommit",
            "r": "v"
          },
          {
            "t": "fram",
            "r": "P"
          },
          {
            "t": "vid det här laget",
            "r": "X"
          }
        ],
        "end": ".",
        "target": "torde",
        "no_target_reason": null,
        "tense": "perfect",
        "explain": "Modal perfect pairs 'torde' (2nd place) with 'ha' + supine 'kommit' to guess about a completed past event."
      },
      {
        "type": "future",
        "sv": "Priserna kommer nog att sjunka i höst.",
        "en": "Prices will probably drop in the autumn.",
        "chunks": [
          {
            "t": "Priserna",
            "r": "S"
          },
          {
            "t": "kommer",
            "r": "V"
          },
          {
            "t": "nog",
            "r": "A"
          },
          {
            "t": "att sjunka",
            "r": "v"
          },
          {
            "t": "i höst",
            "r": "X"
          }
        ],
        "end": ".",
        "target": null,
        "no_target_reason": "'torde' has no infinitive and cannot follow 'ska' or 'kommer att'; Swedes use 'kommer nog att' for likely future events.",
        "tense": "future",
        "explain": "Future predictions use 'kommer' (2nd place) + 'nog' + 'att sjunka' to express the same cautious likelihood as 'torde'."
      },
      {
        "type": "bisats_neg",
        "sv": "Han menar att det inte torde ta lång tid.",
        "en": "He thinks that it ought not to take long.",
        "chunks": [
          {
            "t": "Han",
            "r": "S"
          },
          {
            "t": "menar",
            "r": "V"
          },
          {
            "t": "att",
            "r": "C"
          },
          {
            "t": "det",
            "r": "S"
          },
          {
            "t": "inte",
            "r": "A"
          },
          {
            "t": "torde",
            "r": "V"
          },
          {
            "t": "ta",
            "r": "v"
          },
          {
            "t": "lång tid",
            "r": "O"
          }
        ],
        "end": ".",
        "target": "torde",
        "no_target_reason": null,
        "tense": "present",
        "explain": "Main clause is V2 ('Han menar'). After 'att', BIFF order puts 'inte' before modal 'torde'."
      }
    ]
  },
  {
    "id": "hw0578",
    "rank": 1773,
    "lemma": "färdig",
    "pos": "adjective",
    "cefr": "A2",
    "en": "finished, ready, done",
    "en_more": [
      "complete",
      "prepared (ready to go)"
    ],
    "forms": {
      "adj": {
        "utr": "färdig",
        "neu": "färdigt",
        "pl_def": "färdiga",
        "comp": null,
        "sup": null
      }
    },
    "why_hard": "No English look-alike, and one word covers both 'finished/done' ('Jag är färdig med maten') and 'ready' ('Är du färdig?'). Also watch the blended 'rd' retroflex sound.",
    "hook": "Think of a 'färd' (journey) that has reached its end: 'färdig' = done / ready to move on.",
    "false_friend": null,
    "sound": {
      "trap": "retroflex",
      "tip": "'rd' blends into a retroflex 'd', and the final 'g' is often soft or silent in casual speech.",
      "accent": 2
    },
    "sentences": [
      {
        "type": "subject_first",
        "sv": "Middagen är nästan färdig nu.",
        "en": "Dinner is almost ready now.",
        "chunks": [
          {
            "t": "Middagen",
            "r": "S"
          },
          {
            "t": "är",
            "r": "V"
          },
          {
            "t": "nästan färdig",
            "r": "X"
          },
          {
            "t": "nu",
            "r": "X"
          }
        ],
        "end": ".",
        "target": "färdig",
        "no_target_reason": null,
        "tense": "present",
        "explain": "Subject 'Middagen' is 1st, verb 'är' is 2nd (V2), and en-form 'färdig' matches en-noun 'middagen'."
      },
      {
        "type": "object_first",
        "sv": "En färdig plan har vi inte än.",
        "en": "We do not have a finished plan yet.",
        "chunks": [
          {
            "t": "En färdig plan",
            "r": "O"
          },
          {
            "t": "har",
            "r": "V"
          },
          {
            "t": "vi",
            "r": "S"
          },
          {
            "t": "inte",
            "r": "A"
          },
          {
            "t": "än",
            "r": "X"
          }
        ],
        "end": ".",
        "target": "färdig",
        "no_target_reason": null,
        "tense": "present",
        "explain": "Object 'En färdig plan' fronts to 1st place; V2 keeps 'har' 2nd, pushes subject 'vi' 3rd, then 'inte än'."
      },
      {
        "type": "question",
        "sv": "Är du färdig med din rapport?",
        "en": "Are you finished with your report?",
        "chunks": [
          {
            "t": "Är",
            "r": "V"
          },
          {
            "t": "du",
            "r": "S"
          },
          {
            "t": "färdig",
            "r": "X"
          },
          {
            "t": "med din rapport",
            "r": "X"
          }
        ],
        "end": "?",
        "target": "färdig",
        "no_target_reason": null,
        "tense": "present",
        "explain": "Yes/no question opens with verb 'Är', followed by subject 'du' and 'färdig med' ('done with')."
      },
      {
        "type": "past",
        "sv": "Huset blev färdigt i slutet av maj.",
        "en": "The house was finished at the end of May.",
        "chunks": [
          {
            "t": "Huset",
            "r": "S"
          },
          {
            "t": "blev",
            "r": "V"
          },
          {
            "t": "färdigt",
            "r": "X"
          },
          {
            "t": "i slutet av maj",
            "r": "X"
          }
        ],
        "end": ".",
        "target": "färdigt",
        "no_target_reason": null,
        "tense": "past",
        "explain": "Irregular past 'blev' sits in 2nd place after 'Huset'; neuter 'färdigt' agrees with ett-noun 'huset'."
      },
      {
        "type": "perfect",
        "sv": "Barnen har redan blivit färdiga med läxan.",
        "en": "The children have already finished their homework.",
        "chunks": [
          {
            "t": "Barnen",
            "r": "S"
          },
          {
            "t": "har",
            "r": "V"
          },
          {
            "t": "redan",
            "r": "A"
          },
          {
            "t": "blivit",
            "r": "v"
          },
          {
            "t": "färdiga",
            "r": "X"
          },
          {
            "t": "med läxan",
            "r": "X"
          }
        ],
        "end": ".",
        "target": "färdiga",
        "no_target_reason": null,
        "tense": "perfect",
        "explain": "Perfect tense pairs 'har' (2nd place) with supine 'blivit'; plural 'färdiga' agrees with 'barnen'."
      },
      {
        "type": "future",
        "sv": "Vi ska vara färdiga före klockan fyra.",
        "en": "We are going to be done before four o'clock.",
        "chunks": [
          {
            "t": "Vi",
            "r": "S"
          },
          {
            "t": "ska",
            "r": "V"
          },
          {
            "t": "vara",
            "r": "v"
          },
          {
            "t": "färdiga",
            "r": "X"
          },
          {
            "t": "före klockan fyra",
            "r": "X"
          }
        ],
        "end": ".",
        "target": "färdiga",
        "no_target_reason": null,
        "tense": "future",
        "explain": "Planned future uses 'ska' (2nd place) + infinitive 'vara', with plural 'färdiga' matching 'Vi'."
      },
      {
        "type": "bisats_neg",
        "sv": "Ali sa att kaffet inte var färdigt än.",
        "en": "Ali said that the coffee was not ready yet.",
        "chunks": [
          {
            "t": "Ali",
            "r": "S",
            "pn": true
          },
          {
            "t": "sa",
            "r": "V"
          },
          {
            "t": "att",
            "r": "C"
          },
          {
            "t": "kaffet",
            "r": "S"
          },
          {
            "t": "inte",
            "r": "A"
          },
          {
            "t": "var",
            "r": "V"
          },
          {
            "t": "färdigt än",
            "r": "X"
          }
        ],
        "end": ".",
        "target": "färdigt",
        "no_target_reason": null,
        "tense": "past",
        "explain": "Main clause is V2 ('Ali sa'). After 'att', BIFF puts 'inte' before past verb 'var'; 'färdigt' matches ett-noun 'kaffet'."
      }
    ]
  },
  {
    "id": "hw0579",
    "rank": 1785,
    "lemma": "avskaffa",
    "pos": "verb",
    "cefr": "A2",
    "en": "to abolish, to eliminate, to repeal",
    "en_more": [
      "to do away with",
      "to scrap (a fee/rule)"
    ],
    "forms": {
      "verb": {
        "inf": "avskaffa",
        "pres": "avskaffar",
        "past": "avskaffade",
        "supine": "avskaffat",
        "imper": "avskaffa",
        "group": "1",
        "particle": null
      }
    },
    "why_hard": "No English look-alike, and built from 'av-' (off/away) + 'skaffa' (get/acquire) — the exact opposite of 'skaffa'. Very common in Swedish news about taxes, fees, and rules.",
    "hook": "'skaffa' = get/acquire, so 'av-skaffa' = un-get / get rid of permanently (abolish).",
    "false_friend": null,
    "sound": {
      "trap": "long-short",
      "tip": "Long 'a' in 'av-', then short 'a' before double 'ff' in '-skaffa': 'AHV-skaffa'.",
      "accent": 2
    },
    "sentences": [
      {
        "type": "subject_first",
        "sv": "Kommunen avskaffar avgiften för biblioteket.",
        "en": "The municipality is abolishing the fee for the library.",
        "chunks": [
          {
            "t": "Kommunen",
            "r": "S"
          },
          {
            "t": "avskaffar",
            "r": "V"
          },
          {
            "t": "avgiften",
            "r": "O"
          },
          {
            "t": "för biblioteket",
            "r": "X"
          }
        ],
        "end": ".",
        "target": "avskaffar",
        "no_target_reason": null,
        "tense": "present",
        "explain": "Subject 'Kommunen' is 1st, Group 1 present verb 'avskaffar' is 2nd (V2), followed by object 'avgiften'."
      },
      {
        "type": "object_first",
        "sv": "Den gamla regeln avskaffar de nästa år.",
        "en": "They are abolishing that old rule next year.",
        "chunks": [
          {
            "t": "Den gamla regeln",
            "r": "O"
          },
          {
            "t": "avskaffar",
            "r": "V"
          },
          {
            "t": "de",
            "r": "S"
          },
          {
            "t": "nästa år",
            "r": "X"
          }
        ],
        "end": ".",
        "target": "avskaffar",
        "no_target_reason": null,
        "tense": "present",
        "explain": "Object 'Den gamla regeln' fronts to 1st place; V2 keeps 'avskaffar' 2nd and pushes subject 'de' to 3rd."
      },
      {
        "type": "question",
        "sv": "Varför avskaffade landet den skatten?",
        "en": "Why did the country abolish that tax?",
        "chunks": [
          {
            "t": "Varför",
            "r": "Q"
          },
          {
            "t": "avskaffade",
            "r": "V"
          },
          {
            "t": "landet",
            "r": "S"
          },
          {
            "t": "den skatten",
            "r": "O"
          }
        ],
        "end": "?",
        "target": "avskaffade",
        "no_target_reason": null,
        "tense": "past",
        "explain": "Question word 'Varför' is 1st, Group 1 past 'avskaffade' is 2nd (V2), and subject 'landet' is 3rd."
      },
      {
        "type": "past",
        "sv": "Skolan avskaffade papperslapparna förra terminen.",
        "en": "The school eliminated paper slips last term.",
        "chunks": [
          {
            "t": "Skolan",
            "r": "S"
          },
          {
            "t": "avskaffade",
            "r": "V"
          },
          {
            "t": "papperslapparna",
            "r": "O"
          },
          {
            "t": "förra terminen",
            "r": "X"
          }
        ],
        "end": ".",
        "target": "avskaffade",
        "no_target_reason": null,
        "tense": "past",
        "explain": "Group 1 past 'avskaffade' sits in 2nd place after subject 'Skolan'."
      },
      {
        "type": "perfect",
        "sv": "Företaget har avskaffat fasta arbetstider.",
        "en": "The company has done away with fixed working hours.",
        "chunks": [
          {
            "t": "Företaget",
            "r": "S"
          },
          {
            "t": "har",
            "r": "V"
          },
          {
            "t": "avskaffat",
            "r": "v"
          },
          {
            "t": "fasta arbetstider",
            "r": "O"
          }
        ],
        "end": ".",
        "target": "avskaffat",
        "no_target_reason": null,
        "tense": "perfect",
        "explain": "Perfect tense pairs 'har' (2nd place) with Group 1 supine 'avskaffat'."
      },
      {
        "type": "future",
        "sv": "Regeringen ska avskaffa det gamla kravet i höst.",
        "en": "The government is going to repeal the old requirement this autumn.",
        "chunks": [
          {
            "t": "Regeringen",
            "r": "S"
          },
          {
            "t": "ska",
            "r": "V"
          },
          {
            "t": "avskaffa",
            "r": "v"
          },
          {
            "t": "det gamla kravet",
            "r": "O"
          },
          {
            "t": "i höst",
            "r": "X"
          }
        ],
        "end": ".",
        "target": "avskaffa",
        "no_target_reason": null,
        "tense": "future",
        "explain": "Planned future uses 'ska' in 2nd place (V2) plus infinitive 'avskaffa'."
      },
      {
        "type": "bisats_neg",
        "sv": "Tidningen skriver att de inte avskaffar systemet.",
        "en": "The newspaper writes that they are not abolishing the system.",
        "chunks": [
          {
            "t": "Tidningen",
            "r": "S"
          },
          {
            "t": "skriver",
            "r": "V"
          },
          {
            "t": "att",
            "r": "C"
          },
          {
            "t": "de",
            "r": "S"
          },
          {
            "t": "inte",
            "r": "A"
          },
          {
            "t": "avskaffar",
            "r": "V"
          },
          {
            "t": "systemet",
            "r": "O"
          }
        ],
        "end": ".",
        "target": "avskaffar",
        "no_target_reason": null,
        "tense": "present",
        "explain": "Main clause is V2 ('Tidningen skriver'). After 'att', BIFF order puts 'inte' before verb 'avskaffar'."
      }
    ]
  },
  {
    "id": "hw0580",
    "rank": 1786,
    "lemma": "samband",
    "pos": "noun",
    "cefr": "A2",
    "en": "connection, link, correlation",
    "en_more": [
      "in connection with (i samband med)",
      "context"
    ],
    "forms": {
      "noun": {
        "gender": "ett",
        "indef_sg": "samband",
        "def_sg": "sambandet",
        "indef_pl": "samband",
        "def_pl": "sambanden"
      }
    },
    "why_hard": "An 'ett' noun with identical singular and indefinite plural ('ett samband / flera samband'). Besides 'link/connection', it appears constantly in the phrase 'i samband med' ('in connection with / during').",
    "hook": "'sam-' (together, as in 'samma') + 'band' (bond/tie): a band tying two things together = connection.",
    "false_friend": null,
    "sound": {
      "trap": null,
      "tip": "Stress on 'sam-' with short 'a', then '-band' with short 'a': 'SAM-band'.",
      "accent": 2
    },
    "sentences": [
      {
        "type": "subject_first",
        "sv": "Det finns ett tydligt samband mellan sömn och humör.",
        "en": "There is a clear connection between sleep and mood.",
        "chunks": [
          {
            "t": "Det",
            "r": "S"
          },
          {
            "t": "finns",
            "r": "V"
          },
          {
            "t": "ett tydligt samband",
            "r": "O"
          },
          {
            "t": "mellan sömn och humör",
            "r": "X"
          }
        ],
        "end": ".",
        "target": "samband",
        "no_target_reason": null,
        "tense": "present",
        "explain": "Dummy subject 'Det' is 1st, present 'finns' is 2nd (V2), and ett-noun 'ett tydligt samband' follows."
      },
      {
        "type": "object_first",
        "sv": "Det sambandet ser jag nu.",
        "en": "I see that connection now.",
        "chunks": [
          {
            "t": "Det sambandet",
            "r": "O"
          },
          {
            "t": "ser",
            "r": "V"
          },
          {
            "t": "jag",
            "r": "S"
          },
          {
            "t": "nu",
            "r": "X"
          }
        ],
        "end": ".",
        "target": "sambandet",
        "no_target_reason": null,
        "tense": "present",
        "explain": "Definite ett-object 'Det sambandet' fronts to 1st place; V2 keeps 'ser' 2nd and pushes 'jag' 3rd."
      },
      {
        "type": "question",
        "sv": "Finns det något samband mellan de två fallen?",
        "en": "Is there any link between the two cases?",
        "chunks": [
          {
            "t": "Finns",
            "r": "V"
          },
          {
            "t": "det",
            "r": "S"
          },
          {
            "t": "något samband",
            "r": "O"
          },
          {
            "t": "mellan de två fallen",
            "r": "X"
          }
        ],
        "end": "?",
        "target": "samband",
        "no_target_reason": null,
        "tense": "present",
        "explain": "Yes/no question opens with verb 'Finns' + dummy subject 'det'; 'något samband' shows ett-agreement."
      },
      {
        "type": "past",
        "sv": "Vi träffades i samband med kursen i höstas.",
        "en": "We met in connection with the course last autumn.",
        "chunks": [
          {
            "t": "Vi",
            "r": "S"
          },
          {
            "t": "träffades",
            "r": "V"
          },
          {
            "t": "i samband med kursen",
            "r": "X"
          },
          {
            "t": "i höstas",
            "r": "X"
          }
        ],
        "end": ".",
        "target": "samband",
        "no_target_reason": null,
        "tense": "past",
        "explain": "Past-tense 'träffades' sits in 2nd place after 'Vi'; fixed phrase 'i samband med' means 'in connection with'."
      },
      {
        "type": "perfect",
        "sv": "Forskarna har hittat ett starkt samband.",
        "en": "The researchers have found a strong correlation.",
        "chunks": [
          {
            "t": "Forskarna",
            "r": "S"
          },
          {
            "t": "har",
            "r": "V"
          },
          {
            "t": "hittat",
            "r": "v"
          },
          {
            "t": "ett starkt samband",
            "r": "O"
          }
        ],
        "end": ".",
        "target": "samband",
        "no_target_reason": null,
        "tense": "perfect",
        "explain": "Perfect tense pairs 'har' (2nd place) with supine 'hittat', followed by ett-noun 'ett starkt samband'."
      },
      {
        "type": "future",
        "sv": "Hon ska prata om sambanden på föreläsningen.",
        "en": "She is going to talk about the connections at the lecture.",
        "chunks": [
          {
            "t": "Hon",
            "r": "S"
          },
          {
            "t": "ska",
            "r": "V"
          },
          {
            "t": "prata",
            "r": "v"
          },
          {
            "t": "om sambanden",
            "r": "X"
          },
          {
            "t": "på föreläsningen",
            "r": "X"
          }
        ],
        "end": ".",
        "target": "sambanden",
        "no_target_reason": null,
        "tense": "future",
        "explain": "Planned future uses 'ska' (2nd place) + infinitive 'prata'; 'sambanden' is the definite plural ('-en')."
      },
      {
        "type": "bisats_neg",
        "sv": "Sara tror att det inte finns något samband.",
        "en": "Sara thinks that there is no connection.",
        "chunks": [
          {
            "t": "Sara",
            "r": "S",
            "pn": true
          },
          {
            "t": "tror",
            "r": "V"
          },
          {
            "t": "att",
            "r": "C"
          },
          {
            "t": "det",
            "r": "S"
          },
          {
            "t": "inte",
            "r": "A"
          },
          {
            "t": "finns",
            "r": "V"
          },
          {
            "t": "något samband",
            "r": "O"
          }
        ],
        "end": ".",
        "target": "samband",
        "no_target_reason": null,
        "tense": "present",
        "explain": "Main clause is V2 ('Sara tror'). After 'att', BIFF order puts 'inte' before verb 'finns'."
      }
    ]
  },
  {
    "id": "hw0581",
    "rank": 1787,
    "lemma": "lugn",
    "pos": "adjective",
    "cefr": "A2",
    "en": "calm, quiet, peaceful",
    "en_more": [
      "relaxed",
      "no worries (det är lugnt!)"
    ],
    "forms": {
      "adj": {
        "utr": "lugn",
        "neu": "lugnt",
        "pl_def": "lugna",
        "comp": "lugnare",
        "sup": "lugnast"
      }
    },
    "why_hard": "No English look-alike, and the 'g' is NOT pronounced as a hard 'g' — 'gn' becomes an 'ng' sound ('lungn'). In spoken Swedish, 'Det är lugnt!' is the everyday way to say 'No worries / It's all good!'",
    "hook": "Take a deep breath in your LUNGs to stay 'lugn' (calm) — and it even sounds like 'lungn'!",
    "false_friend": null,
    "sound": {
      "trap": null,
      "tip": "'gn' sounds like 'ng-n' (like 'lung' + 'n'), with a short 'u': 'lungn', 'lungnt'.",
      "accent": 1
    },
    "sentences": [
      {
        "type": "subject_first",
        "sv": "Gatan är alltid lugn på söndagar.",
        "en": "The street is always quiet on Sundays.",
        "chunks": [
          {
            "t": "Gatan",
            "r": "S"
          },
          {
            "t": "är",
            "r": "V"
          },
          {
            "t": "alltid",
            "r": "A"
          },
          {
            "t": "lugn",
            "r": "X"
          },
          {
            "t": "på söndagar",
            "r": "X"
          }
        ],
        "end": ".",
        "target": "lugn",
        "no_target_reason": null,
        "tense": "present",
        "explain": "Subject 'Gatan' is 1st, present verb 'är' is 2nd (V2), 'alltid' follows, and en-form 'lugn' matches 'gatan'."
      },
      {
        "type": "object_first",
        "sv": "En lugn kväll hemma behöver jag verkligen.",
        "en": "I really need a quiet evening at home.",
        "chunks": [
          {
            "t": "En lugn kväll hemma",
            "r": "O"
          },
          {
            "t": "behöver",
            "r": "V"
          },
          {
            "t": "jag",
            "r": "S"
          },
          {
            "t": "verkligen",
            "r": "A"
          }
        ],
        "end": ".",
        "target": "lugn",
        "no_target_reason": null,
        "tense": "present",
        "explain": "Object 'En lugn kväll hemma' fronts to 1st place; V2 keeps 'behöver' 2nd and pushes subject 'jag' to 3rd."
      },
      {
        "type": "question",
        "sv": "Är det lugnt på jobbet i dag?",
        "en": "Is it quiet at work today?",
        "chunks": [
          {
            "t": "Är",
            "r": "V"
          },
          {
            "t": "det",
            "r": "S"
          },
          {
            "t": "lugnt",
            "r": "X"
          },
          {
            "t": "på jobbet i dag",
            "r": "X"
          }
        ],
        "end": "?",
        "target": "lugnt",
        "no_target_reason": null,
        "tense": "present",
        "explain": "Yes/no question opens with verb 'Är' + dummy subject 'det', with neuter 'lugnt' agreeing with 'det'."
      },
      {
        "type": "past",
        "sv": "Havet var helt lugnt hela morgonen.",
        "en": "The sea was completely calm all morning.",
        "chunks": [
          {
            "t": "Havet",
            "r": "S"
          },
          {
            "t": "var",
            "r": "V"
          },
          {
            "t": "helt lugnt",
            "r": "X"
          },
          {
            "t": "hela morgonen",
            "r": "X"
          }
        ],
        "end": ".",
        "target": "lugnt",
        "no_target_reason": null,
        "tense": "past",
        "explain": "Past-tense 'var' sits in 2nd place after ett-noun 'Havet', so 'lugnt' takes the neuter '-t'."
      },
      {
        "type": "perfect",
        "sv": "Vädret har blivit mycket lugnare i kväll.",
        "en": "The weather has become much calmer tonight.",
        "chunks": [
          {
            "t": "Vädret",
            "r": "S"
          },
          {
            "t": "har",
            "r": "V"
          },
          {
            "t": "blivit",
            "r": "v"
          },
          {
            "t": "mycket lugnare",
            "r": "X"
          },
          {
            "t": "i kväll",
            "r": "X"
          }
        ],
        "end": ".",
        "target": "lugnare",
        "no_target_reason": null,
        "tense": "perfect",
        "explain": "Perfect tense pairs 'har' (2nd place) with supine 'blivit', followed by comparative 'lugnare'."
      },
      {
        "type": "future",
        "sv": "Vi ska ta det lugnt i helgen.",
        "en": "We are going to take it easy this weekend.",
        "chunks": [
          {
            "t": "Vi",
            "r": "S"
          },
          {
            "t": "ska",
            "r": "V"
          },
          {
            "t": "ta",
            "r": "v"
          },
          {
            "t": "det lugnt",
            "r": "O"
          },
          {
            "t": "i helgen",
            "r": "X"
          }
        ],
        "end": ".",
        "target": "lugnt",
        "no_target_reason": null,
        "tense": "future",
        "explain": "Planned future uses 'ska' (2nd place) + infinitive 'ta'; idiom 'ta det lugnt' means 'take it easy'."
      },
      {
        "type": "bisats_neg",
        "sv": "Hon märkte att barnen inte var lugna.",
        "en": "She noticed that the children were not calm.",
        "chunks": [
          {
            "t": "Hon",
            "r": "S"
          },
          {
            "t": "märkte",
            "r": "V"
          },
          {
            "t": "att",
            "r": "C"
          },
          {
            "t": "barnen",
            "r": "S"
          },
          {
            "t": "inte",
            "r": "A"
          },
          {
            "t": "var",
            "r": "V"
          },
          {
            "t": "lugna",
            "r": "X"
          }
        ],
        "end": ".",
        "target": "lugna",
        "no_target_reason": null,
        "tense": "past",
        "explain": "Main clause is V2 ('Hon märkte'). After 'att', BIFF puts 'inte' before past verb 'var'; plural 'lugna' matches 'barnen'."
      }
    ]
  },
  {
    "id": "hw0582",
    "rank": 1788,
    "lemma": "uppge",
    "pos": "verb",
    "cefr": "A2",
    "en": "to state, to report; to give up",
    "en_more": [
      "to provide (personal details)",
      "to claim (in news)"
    ],
    "forms": {
      "verb": {
        "inf": "uppge",
        "pres": "uppger",
        "past": "uppgav",
        "supine": "uppgett",
        "imper": "uppge",
        "group": "4",
        "particle": null
      }
    },
    "why_hard": "Even though 'upp' + 'ge' looks like 'give up', in modern Swedish 'uppge' almost always means 'to state / provide details / report' (on forms or in news). It follows irregular 'ge' (uppge → uppgav → uppgett).",
    "hook": "Not 'give up' — on a Swedish form, 'uppge' means 'give UP your details' (state your name, address, or reason).",
    "false_friend": null,
    "sound": {
      "trap": "long-short",
      "tip": "Short 'u' in 'upp-', then long 'e' in 'uppger', long 'a' in 'uppgav', short 'e' in 'uppgett'.",
      "accent": 2
    },
    "sentences": [
      {
        "type": "subject_first",
        "sv": "Du uppger din adress i formuläret.",
        "en": "You enter your address in the form.",
        "chunks": [
          {
            "t": "Du",
            "r": "S"
          },
          {
            "t": "uppger",
            "r": "V"
          },
          {
            "t": "din adress",
            "r": "O"
          },
          {
            "t": "i formuläret",
            "r": "X"
          }
        ],
        "end": ".",
        "target": "uppger",
        "no_target_reason": null,
        "tense": "present",
        "explain": "Subject 'Du' is 1st, present verb 'uppger' is 2nd (V2), followed by object 'din adress' and place."
      },
      {
        "type": "object_first",
        "sv": "Mitt telefonnummer uppger jag inte på nätet.",
        "en": "I do not give out my phone number online.",
        "chunks": [
          {
            "t": "Mitt telefonnummer",
            "r": "O"
          },
          {
            "t": "uppger",
            "r": "V"
          },
          {
            "t": "jag",
            "r": "S"
          },
          {
            "t": "inte",
            "r": "A"
          },
          {
            "t": "på nätet",
            "r": "X"
          }
        ],
        "end": ".",
        "target": "uppger",
        "no_target_reason": null,
        "tense": "present",
        "explain": "Object 'Mitt telefonnummer' fronts to 1st place; V2 keeps 'uppger' 2nd and pushes subject 'jag' to 3rd."
      },
      {
        "type": "question",
        "sv": "Måste man uppge sitt personnummer här?",
        "en": "Do you have to provide your personal identity number here?",
        "chunks": [
          {
            "t": "Måste",
            "r": "V"
          },
          {
            "t": "man",
            "r": "S"
          },
          {
            "t": "uppge",
            "r": "v"
          },
          {
            "t": "sitt personnummer",
            "r": "O"
          },
          {
            "t": "här",
            "r": "X"
          }
        ],
        "end": "?",
        "target": "uppge",
        "no_target_reason": null,
        "tense": "present",
        "explain": "Yes/no question opens with modal 'Måste' + subject 'man', followed by bare infinitive 'uppge'."
      },
      {
        "type": "past",
        "sv": "Vittnet uppgav ett annat klockslag för polisen.",
        "en": "The witness stated a different time to the police.",
        "chunks": [
          {
            "t": "Vittnet",
            "r": "S"
          },
          {
            "t": "uppgav",
            "r": "V"
          },
          {
            "t": "ett annat klockslag",
            "r": "O"
          },
          {
            "t": "för polisen",
            "r": "X"
          }
        ],
        "end": ".",
        "target": "uppgav",
        "no_target_reason": null,
        "tense": "past",
        "explain": "Irregular Group 4 past 'uppgav' (like 'gav') sits in 2nd place after subject 'Vittnet'."
      },
      {
        "type": "perfect",
        "sv": "Företaget har inte uppgett orsaken till felet.",
        "en": "The company has not stated the cause of the error.",
        "chunks": [
          {
            "t": "Företaget",
            "r": "S"
          },
          {
            "t": "har",
            "r": "V"
          },
          {
            "t": "inte",
            "r": "A"
          },
          {
            "t": "uppgett",
            "r": "v"
          },
          {
            "t": "orsaken till felet",
            "r": "O"
          }
        ],
        "end": ".",
        "target": "uppgett",
        "no_target_reason": null,
        "tense": "perfect",
        "explain": "Perfect tense pairs 'har' (2nd place) with supine 'uppgett', with 'inte' tucked between them."
      },
      {
        "type": "future",
        "sv": "Vi ska uppge alla namn vid anmälan.",
        "en": "We are going to provide all the names when registering.",
        "chunks": [
          {
            "t": "Vi",
            "r": "S"
          },
          {
            "t": "ska",
            "r": "V"
          },
          {
            "t": "uppge",
            "r": "v"
          },
          {
            "t": "alla namn",
            "r": "O"
          },
          {
            "t": "vid anmälan",
            "r": "X"
          }
        ],
        "end": ".",
        "target": "uppge",
        "no_target_reason": null,
        "tense": "future",
        "explain": "Planned future uses 'ska' in 2nd place (V2) plus infinitive 'uppge'."
      },
      {
        "type": "bisats_neg",
        "sv": "Hon säger att han inte uppgav något skäl.",
        "en": "She says that he did not state any reason.",
        "chunks": [
          {
            "t": "Hon",
            "r": "S"
          },
          {
            "t": "säger",
            "r": "V"
          },
          {
            "t": "att",
            "r": "C"
          },
          {
            "t": "han",
            "r": "S"
          },
          {
            "t": "inte",
            "r": "A"
          },
          {
            "t": "uppgav",
            "r": "V"
          },
          {
            "t": "något skäl",
            "r": "O"
          }
        ],
        "end": ".",
        "target": "uppgav",
        "no_target_reason": null,
        "tense": "past",
        "explain": "Main clause is V2 ('Hon säger'). After 'att', BIFF order puts 'inte' before past verb 'uppgav'."
      }
    ]
  },
  {
    "id": "hw0583",
    "rank": 1790,
    "lemma": "ursprung",
    "pos": "noun",
    "cefr": "A2",
    "en": "origin, source, descent",
    "en_more": [
      "background",
      "provenance (food/words)"
    ],
    "forms": {
      "noun": {
        "gender": "ett",
        "indef_sg": "ursprung",
        "def_sg": "ursprunget",
        "indef_pl": "ursprung",
        "def_pl": "ursprungen"
      }
    },
    "why_hard": "An 'ett' noun with identical singular and indefinite plural, plus a tricky 'rs' sound that blends into a 'sh'-like retroflex sound. Common on food labels ('svenskt ursprung') and when talking about roots.",
    "hook": "'ur-' (out of / original) + 'sprung' (sprung): where something originally sprung from = its origin.",
    "false_friend": null,
    "sound": {
      "trap": "retroflex",
      "tip": "Long 'u' in 'ur-', then 'rs' blends into a retroflex 'sh' sound before 'prung': 'OOR-shprung'.",
      "accent": 2
    },
    "sentences": [
      {
        "type": "subject_first",
        "sv": "Ordet har sitt ursprung i franskan.",
        "en": "The word has its origin in French.",
        "chunks": [
          {
            "t": "Ordet",
            "r": "S"
          },
          {
            "t": "har",
            "r": "V"
          },
          {
            "t": "sitt ursprung",
            "r": "O"
          },
          {
            "t": "i franskan",
            "r": "X"
          }
        ],
        "end": ".",
        "target": "ursprung",
        "no_target_reason": null,
        "tense": "present",
        "explain": "Subject 'Ordet' is 1st, present verb 'har' is 2nd (V2), and neuter reflexive 'sitt ursprung' agrees with ett-noun 'ursprung'."
      },
      {
        "type": "object_first",
        "sv": "Köttets ursprung kontrollerar jag alltid i butiken.",
        "en": "I always check the origin of the meat in the store.",
        "chunks": [
          {
            "t": "Köttets ursprung",
            "r": "O"
          },
          {
            "t": "kontrollerar",
            "r": "V"
          },
          {
            "t": "jag",
            "r": "S"
          },
          {
            "t": "alltid",
            "r": "A"
          },
          {
            "t": "i butiken",
            "r": "X"
          }
        ],
        "end": ".",
        "target": "ursprung",
        "no_target_reason": null,
        "tense": "present",
        "explain": "Object 'Köttets ursprung' fronts to 1st place; V2 keeps 'kontrollerar' 2nd and pushes subject 'jag' to 3rd."
      },
      {
        "type": "question",
        "sv": "Vet du ursprunget till den gamla traditionen?",
        "en": "Do you know the origin of the old tradition?",
        "chunks": [
          {
            "t": "Vet",
            "r": "V"
          },
          {
            "t": "du",
            "r": "S"
          },
          {
            "t": "ursprunget",
            "r": "O"
          },
          {
            "t": "till den gamla traditionen",
            "r": "X"
          }
        ],
        "end": "?",
        "target": "ursprunget",
        "no_target_reason": null,
        "tense": "present",
        "explain": "Yes/no question opens with verb 'Vet' + subject 'du', followed by definite ett-noun 'ursprunget'."
      },
      {
        "type": "past",
        "sv": "Eleverna berättade om sina olika ursprung i går.",
        "en": "The students talked about their different backgrounds yesterday.",
        "chunks": [
          {
            "t": "Eleverna",
            "r": "S"
          },
          {
            "t": "berättade",
            "r": "V"
          },
          {
            "t": "om sina olika ursprung",
            "r": "X"
          },
          {
            "t": "i går",
            "r": "X"
          }
        ],
        "end": ".",
        "target": "ursprung",
        "no_target_reason": null,
        "tense": "past",
        "explain": "Past-tense 'berättade' sits in 2nd place after 'Eleverna'; indefinite plural 'ursprung' keeps the same form as singular."
      },
      {
        "type": "perfect",
        "sv": "Butiken har märkt matens ursprung tydligt.",
        "en": "The store has clearly labeled the food's origin.",
        "chunks": [
          {
            "t": "Butiken",
            "r": "S"
          },
          {
            "t": "har",
            "r": "V"
          },
          {
            "t": "märkt",
            "r": "v"
          },
          {
            "t": "matens ursprung",
            "r": "O"
          },
          {
            "t": "tydligt",
            "r": "X"
          }
        ],
        "end": ".",
        "target": "ursprung",
        "no_target_reason": null,
        "tense": "perfect",
        "explain": "Perfect tense pairs 'har' (2nd place) with supine 'märkt', followed by object 'matens ursprung'."
      },
      {
        "type": "future",
        "sv": "Vi ska forska om släktens ursprung i sommar.",
        "en": "We are going to research the family's origins this summer.",
        "chunks": [
          {
            "t": "Vi",
            "r": "S"
          },
          {
            "t": "ska",
            "r": "V"
          },
          {
            "t": "forska",
            "r": "v"
          },
          {
            "t": "om släktens ursprung",
            "r": "X"
          },
          {
            "t": "i sommar",
            "r": "X"
          }
        ],
        "end": ".",
        "target": "ursprung",
        "no_target_reason": null,
        "tense": "future",
        "explain": "Planned future uses 'ska' in 2nd place (V2) plus infinitive 'forska'."
      },
      {
        "type": "bisats_neg",
        "sv": "Erik sa att han inte känner till ursprunget.",
        "en": "Erik said that he does not know the origin.",
        "chunks": [
          {
            "t": "Erik",
            "r": "S",
            "pn": true
          },
          {
            "t": "sa",
            "r": "V"
          },
          {
            "t": "att",
            "r": "C"
          },
          {
            "t": "han",
            "r": "S"
          },
          {
            "t": "inte",
            "r": "A"
          },
          {
            "t": "känner",
            "r": "V"
          },
          {
            "t": "till",
            "r": "P"
          },
          {
            "t": "ursprunget",
            "r": "O"
          }
        ],
        "end": ".",
        "target": "ursprunget",
        "no_target_reason": null,
        "tense": "present",
        "explain": "Main clause is V2 ('Erik sa'). After 'att', BIFF puts 'inte' before verb 'känner', keeping particle 'till' after it."
      }
    ]
  },
  {
    "id": "hw0584",
    "rank": 1791,
    "lemma": "bestämd",
    "pos": "adjective",
    "cefr": "A2",
    "en": "determined, firm; specific, definite",
    "en_more": [
      "decisive",
      "fixed (time/place)"
    ],
    "forms": {
      "adj": {
        "utr": "bestämd",
        "neu": "bestämt",
        "pl_def": "bestämda",
        "comp": "mer bestämd",
        "sup": "mest bestämd"
      }
    },
    "why_hard": "No English look-alike, and it does double duty: about a person or tone it means 'firm / determined' ('en bestämd röst'), while about a time or rule it means 'specific / definite' ('en bestämd tid', 'bestämd form').",
    "hook": "Past participle of 'bestämma' (decide): something already decided = fixed/specific, or a person who has decided = firm/determined.",
    "false_friend": null,
    "sound": {
      "trap": null,
      "tip": "Stress on '-stämd' with short 'ä' before 'md' ('be-STEMD'); neuter 'bestämt' ends in a crisp 't'.",
      "accent": 1
    },
    "sentences": [
      {
        "type": "subject_first",
        "sv": "Hon har en lugn men bestämd röst.",
        "en": "She has a calm but firm voice.",
        "chunks": [
          {
            "t": "Hon",
            "r": "S"
          },
          {
            "t": "har",
            "r": "V"
          },
          {
            "t": "en lugn men bestämd röst",
            "r": "O"
          }
        ],
        "end": ".",
        "target": "bestämd",
        "no_target_reason": null,
        "tense": "present",
        "explain": "Subject 'Hon' is 1st, present verb 'har' is 2nd (V2), and en-form 'bestämd' matches en-noun 'röst'."
      },
      {
        "type": "object_first",
        "sv": "Någon bestämd tid har vi inte bokat än.",
        "en": "We have not booked any specific time yet.",
        "chunks": [
          {
            "t": "Någon bestämd tid",
            "r": "O"
          },
          {
            "t": "har",
            "r": "V"
          },
          {
            "t": "vi",
            "r": "S"
          },
          {
            "t": "inte",
            "r": "A"
          },
          {
            "t": "bokat",
            "r": "v"
          },
          {
            "t": "än",
            "r": "X"
          }
        ],
        "end": ".",
        "target": "bestämd",
        "no_target_reason": null,
        "tense": "perfect",
        "explain": "Object 'Någon bestämd tid' fronts to 1st place; V2 keeps 'har' 2nd and 'vi' 3rd. Here 'bestämd' means 'specific'."
      },
      {
        "type": "question",
        "sv": "Ska vi träffas på en bestämd plats?",
        "en": "Should we meet at a specific place?",
        "chunks": [
          {
            "t": "Ska",
            "r": "V"
          },
          {
            "t": "vi",
            "r": "S"
          },
          {
            "t": "träffas",
            "r": "v"
          },
          {
            "t": "på en bestämd plats",
            "r": "X"
          }
        ],
        "end": "?",
        "target": "bestämd",
        "no_target_reason": null,
        "tense": "future",
        "explain": "Yes/no question opens with 'Ska' + subject 'vi' + infinitive 'träffas'; here 'bestämd' means 'specific/fixed'."
      },
      {
        "type": "past",
        "sv": "Läraren svarade med ett bestämt nej.",
        "en": "The teacher answered with a firm no.",
        "chunks": [
          {
            "t": "Läraren",
            "r": "S"
          },
          {
            "t": "svarade",
            "r": "V"
          },
          {
            "t": "med ett bestämt nej",
            "r": "X"
          }
        ],
        "end": ".",
        "target": "bestämt",
        "no_target_reason": null,
        "tense": "past",
        "explain": "Past-tense 'svarade' sits in 2nd place after 'Läraren'; neuter 'bestämt' drops 'd' and adds 't' for 'ett nej'."
      },
      {
        "type": "perfect",
        "sv": "Han har alltid haft mycket bestämda åsikter.",
        "en": "He has always had very firm opinions.",
        "chunks": [
          {
            "t": "Han",
            "r": "S"
          },
          {
            "t": "har",
            "r": "V"
          },
          {
            "t": "alltid",
            "r": "A"
          },
          {
            "t": "haft",
            "r": "v"
          },
          {
            "t": "mycket bestämda åsikter",
            "r": "O"
          }
        ],
        "end": ".",
        "target": "bestämda",
        "no_target_reason": null,
        "tense": "perfect",
        "explain": "Perfect tense pairs 'har' (2nd place) with supine 'haft'; plural 'bestämda' matches plural 'åsikter'."
      },
      {
        "type": "future",
        "sv": "Jag ska vara mer bestämd i nästa samtal.",
        "en": "I am going to be firmer in the next conversation.",
        "chunks": [
          {
            "t": "Jag",
            "r": "S"
          },
          {
            "t": "ska",
            "r": "V"
          },
          {
            "t": "vara",
            "r": "v"
          },
          {
            "t": "mer bestämd",
            "r": "X"
          },
          {
            "t": "i nästa samtal",
            "r": "X"
          }
        ],
        "end": ".",
        "target": "bestämd",
        "no_target_reason": null,
        "tense": "future",
        "explain": "Planned future uses 'ska' (2nd place) + infinitive 'vara', with comparative 'mer bestämd'."
      },
      {
        "type": "bisats_neg",
        "sv": "Fatima sa att hon inte har någon bestämd plan.",
        "en": "Fatima said that she does not have any fixed plan.",
        "chunks": [
          {
            "t": "Fatima",
            "r": "S",
            "pn": true
          },
          {
            "t": "sa",
            "r": "V"
          },
          {
            "t": "att",
            "r": "C"
          },
          {
            "t": "hon",
            "r": "S"
          },
          {
            "t": "inte",
            "r": "A"
          },
          {
            "t": "har",
            "r": "V"
          },
          {
            "t": "någon bestämd plan",
            "r": "O"
          }
        ],
        "end": ".",
        "target": "bestämd",
        "no_target_reason": null,
        "tense": "present",
        "explain": "Main clause is V2 ('Fatima sa'). After 'att', BIFF order puts 'inte' before verb 'har'."
      }
    ]
  },
  {
    "id": "hw0585",
    "rank": 1796,
    "lemma": "annorlunda",
    "pos": "adjective",
    "cefr": "A2",
    "en": "different, unlike, unusual",
    "en_more": [
      "differently (also used as adverb)"
    ],
    "forms": {
      "adj": {
        "utr": "annorlunda",
        "neu": "annorlunda",
        "pl_def": "annorlunda",
        "comp": "mer annorlunda",
        "sup": "mest annorlunda"
      }
    },
    "why_hard": "No English look-alike, and it NEVER changes form — no '-t' for ett-nouns and no '-a' for plurals ('en/ett/flera annorlunda ...'). It means 'different in kind/style', whereas 'olika' means 'different from each other'.",
    "hook": "'annor-' (other, like 'annan') + '-lunda' (way/manner): in another way = different.",
    "false_friend": null,
    "sound": {
      "trap": "retroflex",
      "tip": "Stress on 'ann-' with short 'a', and 'rl' in '-orlunda' blends into a retroflex 'l'.",
      "accent": 2
    },
    "sentences": [
      {
        "type": "subject_first",
        "sv": "Den här filmen är väldigt annorlunda.",
        "en": "This film is very different.",
        "chunks": [
          {
            "t": "Den här filmen",
            "r": "S"
          },
          {
            "t": "är",
            "r": "V"
          },
          {
            "t": "väldigt annorlunda",
            "r": "X"
          }
        ],
        "end": ".",
        "target": "annorlunda",
        "no_target_reason": null,
        "tense": "present",
        "explain": "Subject 'Den här filmen' is 1st, present verb 'är' is 2nd (V2), and 'annorlunda' stays unchanged."
      },
      {
        "type": "object_first",
        "sv": "Ett annorlunda jobb söker han den här gången.",
        "en": "He is looking for a different kind of job this time.",
        "chunks": [
          {
            "t": "Ett annorlunda jobb",
            "r": "O"
          },
          {
            "t": "söker",
            "r": "V"
          },
          {
            "t": "han",
            "r": "S"
          },
          {
            "t": "den här gången",
            "r": "X"
          }
        ],
        "end": ".",
        "target": "annorlunda",
        "no_target_reason": null,
        "tense": "present",
        "explain": "Object 'Ett annorlunda jobb' fronts to 1st place (notice no '-t' on 'annorlunda'); V2 keeps 'söker' 2nd and 'han' 3rd."
      },
      {
        "type": "question",
        "sv": "Känns livet annorlunda efter flytten?",
        "en": "Does life feel different after the move?",
        "chunks": [
          {
            "t": "Känns",
            "r": "V"
          },
          {
            "t": "livet",
            "r": "S"
          },
          {
            "t": "annorlunda",
            "r": "X"
          },
          {
            "t": "efter flytten",
            "r": "X"
          }
        ],
        "end": "?",
        "target": "annorlunda",
        "no_target_reason": null,
        "tense": "present",
        "explain": "Yes/no question opens with verb 'Känns' + ett-subject 'livet', while 'annorlunda' never takes '-t'."
      },
      {
        "type": "past",
        "sv": "Vädret var helt annorlunda förra vintern.",
        "en": "The weather was completely different last winter.",
        "chunks": [
          {
            "t": "Vädret",
            "r": "S"
          },
          {
            "t": "var",
            "r": "V"
          },
          {
            "t": "helt annorlunda",
            "r": "X"
          },
          {
            "t": "förra vintern",
            "r": "X"
          }
        ],
        "end": ".",
        "target": "annorlunda",
        "no_target_reason": null,
        "tense": "past",
        "explain": "Past-tense 'var' sits in 2nd place after 'Vädret', followed by unchanging 'helt annorlunda'."
      },
      {
        "type": "perfect",
        "sv": "Allt har blivit lite annorlunda på kontoret.",
        "en": "Everything has become a bit different at the office.",
        "chunks": [
          {
            "t": "Allt",
            "r": "S"
          },
          {
            "t": "har",
            "r": "V"
          },
          {
            "t": "blivit",
            "r": "v"
          },
          {
            "t": "lite annorlunda",
            "r": "X"
          },
          {
            "t": "på kontoret",
            "r": "X"
          }
        ],
        "end": ".",
        "target": "annorlunda",
        "no_target_reason": null,
        "tense": "perfect",
        "explain": "Perfect tense pairs 'har' (2nd place) with supine 'blivit', followed by 'lite annorlunda'."
      },
      {
        "type": "future",
        "sv": "Vi ska göra det lite annorlunda nästa gång.",
        "en": "We are going to do it a bit differently next time.",
        "chunks": [
          {
            "t": "Vi",
            "r": "S"
          },
          {
            "t": "ska",
            "r": "V"
          },
          {
            "t": "göra",
            "r": "v"
          },
          {
            "t": "det",
            "r": "O"
          },
          {
            "t": "lite annorlunda",
            "r": "X"
          },
          {
            "t": "nästa gång",
            "r": "X"
          }
        ],
        "end": ".",
        "target": "annorlunda",
        "no_target_reason": null,
        "tense": "future",
        "explain": "Planned future uses 'ska' (2nd place) + infinitive 'göra'; 'annorlunda' works as an adverb too ('differently')."
      },
      {
        "type": "bisats_neg",
        "sv": "Jonas tycker att maten inte smakar annorlunda.",
        "en": "Jonas thinks that the food does not taste different.",
        "chunks": [
          {
            "t": "Jonas",
            "r": "S",
            "pn": true
          },
          {
            "t": "tycker",
            "r": "V"
          },
          {
            "t": "att",
            "r": "C"
          },
          {
            "t": "maten",
            "r": "S"
          },
          {
            "t": "inte",
            "r": "A"
          },
          {
            "t": "smakar",
            "r": "V"
          },
          {
            "t": "annorlunda",
            "r": "X"
          }
        ],
        "end": ".",
        "target": "annorlunda",
        "no_target_reason": null,
        "tense": "present",
        "explain": "Main clause is V2 ('Jonas tycker'). After 'att', BIFF order puts 'inte' before verb 'smakar'."
      }
    ]
  },
  {
    "id": "hw0586",
    "rank": 1805,
    "lemma": "fara",
    "pos": "noun",
    "cefr": "A2",
    "en": "danger, hazard",
    "en_more": [
      "risk",
      "peril"
    ],
    "forms": {
      "noun": {
        "gender": "en",
        "indef_sg": "fara",
        "def_sg": "faran",
        "indef_pl": "faror",
        "def_pl": "farorna"
      }
    },
    "why_hard": "No English look-alike, and identical in spelling to the verb 'fara' (to travel/go). Note the friendly Swedish phrase 'Ingen fara!' ('No worries / No problem!').",
    "hook": "Related to 'farlig' (dangerous): 'fara' = danger, and 'Ingen fara!' = 'No danger / No worries!'",
    "false_friend": null,
    "sound": {
      "trap": "long-short",
      "tip": "Long Swedish 'a' in the first syllable: 'FAH-ra', plural 'FAH-ror'.",
      "accent": 2
    },
    "sentences": [
      {
        "type": "subject_first",
        "sv": "Faran är helt över nu.",
        "en": "The danger is completely over now.",
        "chunks": [
          {
            "t": "Faran",
            "r": "S"
          },
          {
            "t": "är",
            "r": "V"
          },
          {
            "t": "helt över",
            "r": "X"
          },
          {
            "t": "nu",
            "r": "X"
          }
        ],
        "end": ".",
        "target": "Faran",
        "no_target_reason": null,
        "tense": "present",
        "explain": "Definite en-noun 'Faran' is 1st, present verb 'är' is 2nd (V2), followed by 'helt över nu'."
      },
      {
        "type": "object_first",
        "sv": "Den stora faran ser de inte än.",
        "en": "They do not see the big danger yet.",
        "chunks": [
          {
            "t": "Den stora faran",
            "r": "O"
          },
          {
            "t": "ser",
            "r": "V"
          },
          {
            "t": "de",
            "r": "S"
          },
          {
            "t": "inte",
            "r": "A"
          },
          {
            "t": "än",
            "r": "X"
          }
        ],
        "end": ".",
        "target": "faran",
        "no_target_reason": null,
        "tense": "present",
        "explain": "Definite object 'Den stora faran' fronts to 1st place; V2 keeps 'ser' 2nd and pushes subject 'de' to 3rd."
      },
      {
        "type": "question",
        "sv": "Är djuren i fara under stormen?",
        "en": "Are the animals in danger during the storm?",
        "chunks": [
          {
            "t": "Är",
            "r": "V"
          },
          {
            "t": "djuren",
            "r": "S"
          },
          {
            "t": "i fara",
            "r": "X"
          },
          {
            "t": "under stormen",
            "r": "X"
          }
        ],
        "end": "?",
        "target": "fara",
        "no_target_reason": null,
        "tense": "present",
        "explain": "Yes/no question opens with verb 'Är' + subject 'djuren'; 'i fara' ('in danger') needs no article."
      },
      {
        "type": "past",
        "sv": "Skylten varnade oss för faror på isen.",
        "en": "The sign warned us of dangers on the ice.",
        "chunks": [
          {
            "t": "Skylten",
            "r": "S"
          },
          {
            "t": "varnade",
            "r": "V"
          },
          {
            "t": "oss",
            "r": "O"
          },
          {
            "t": "för faror på isen",
            "r": "X"
          }
        ],
        "end": ".",
        "target": "faror",
        "no_target_reason": null,
        "tense": "past",
        "explain": "Past-tense 'varnade' sits in 2nd place after 'Skylten'; plural 'faror' follows the '-a → -or' pattern."
      },
      {
        "type": "perfect",
        "sv": "Brandkåren har tagit bort de värsta farorna.",
        "en": "The fire brigade has removed the worst hazards.",
        "chunks": [
          {
            "t": "Brandkåren",
            "r": "S"
          },
          {
            "t": "har",
            "r": "V"
          },
          {
            "t": "tagit",
            "r": "v"
          },
          {
            "t": "bort",
            "r": "P"
          },
          {
            "t": "de värsta farorna",
            "r": "O"
          }
        ],
        "end": ".",
        "target": "farorna",
        "no_target_reason": null,
        "tense": "perfect",
        "explain": "Perfect tense pairs 'har' (2nd place) with supine 'tagit' + particle 'bort', then definite plural 'farorna'."
      },
      {
        "type": "future",
        "sv": "Vi ska prata om farorna i trafiken i morgon.",
        "en": "We are going to talk about the dangers in traffic tomorrow.",
        "chunks": [
          {
            "t": "Vi",
            "r": "S"
          },
          {
            "t": "ska",
            "r": "V"
          },
          {
            "t": "prata",
            "r": "v"
          },
          {
            "t": "om farorna i trafiken",
            "r": "X"
          },
          {
            "t": "i morgon",
            "r": "X"
          }
        ],
        "end": ".",
        "target": "farorna",
        "no_target_reason": null,
        "tense": "future",
        "explain": "Planned future uses 'ska' in 2nd place (V2) plus infinitive 'prata'."
      },
      {
        "type": "bisats_neg",
        "sv": "Lina säger att det inte är någon fara.",
        "en": "Lina says that there is no danger.",
        "chunks": [
          {
            "t": "Lina",
            "r": "S",
            "pn": true
          },
          {
            "t": "säger",
            "r": "V"
          },
          {
            "t": "att",
            "r": "C"
          },
          {
            "t": "det",
            "r": "S"
          },
          {
            "t": "inte",
            "r": "A"
          },
          {
            "t": "är",
            "r": "V"
          },
          {
            "t": "någon fara",
            "r": "O"
          }
        ],
        "end": ".",
        "target": "fara",
        "no_target_reason": null,
        "tense": "present",
        "explain": "Main clause is V2 ('Lina säger'). After 'att', BIFF order puts 'inte' before verb 'är'."
      }
    ]
  },
  {
    "id": "hw0587",
    "rank": 1807,
    "lemma": "omfattning",
    "pos": "noun",
    "cefr": "A2",
    "en": "extent, scope, scale",
    "en_more": [
      "size / magnitude",
      "workload (in job ads)"
    ],
    "forms": {
      "noun": {
        "gender": "en",
        "indef_sg": "omfattning",
        "def_sg": "omfattningen",
        "indef_pl": null,
        "def_pl": null
      }
    },
    "why_hard": "No English look-alike, and usually uncountable (no plural). You see it in Swedish job ads ('Omfattning: heltid' = Scope: full-time) and news ('i stor omfattning' = on a large scale).",
    "hook": "'om-' (around) + 'fatta' (grasp): how much your arms can wrap around = the extent or scope.",
    "false_friend": null,
    "sound": {
      "trap": null,
      "tip": "Stress on 'om-' with short 'o' (like 'top'), then short 'a' before double 'tt': 'OM-fatt-ning'.",
      "accent": 2
    },
    "sentences": [
      {
        "type": "subject_first",
        "sv": "Skadans omfattning är svår att bedöma nu.",
        "en": "The extent of the damage is hard to judge now.",
        "chunks": [
          {
            "t": "Skadans omfattning",
            "r": "S"
          },
          {
            "t": "är",
            "r": "V"
          },
          {
            "t": "svår att bedöma",
            "r": "X"
          },
          {
            "t": "nu",
            "r": "X"
          }
        ],
        "end": ".",
        "target": "omfattning",
        "no_target_reason": null,
        "tense": "present",
        "explain": "Subject 'Skadans omfattning' is 1st, present verb 'är' is 2nd (V2), and en-form 'svår' agrees with 'omfattning'."
      },
      {
        "type": "object_first",
        "sv": "Hela omfattningen förstår vi först i dag.",
        "en": "We only understand the full extent today.",
        "chunks": [
          {
            "t": "Hela omfattningen",
            "r": "O"
          },
          {
            "t": "förstår",
            "r": "V"
          },
          {
            "t": "vi",
            "r": "S"
          },
          {
            "t": "först i dag",
            "r": "X"
          }
        ],
        "end": ".",
        "target": "omfattningen",
        "no_target_reason": null,
        "tense": "present",
        "explain": "Definite object 'Hela omfattningen' fronts to 1st place; V2 keeps 'förstår' 2nd and pushes 'vi' 3rd."
      },
      {
        "type": "question",
        "sv": "Vilken omfattning har den lediga tjänsten?",
        "en": "What is the scope of the open position?",
        "chunks": [
          {
            "t": "Vilken omfattning",
            "r": "Q"
          },
          {
            "t": "har",
            "r": "V"
          },
          {
            "t": "den lediga tjänsten",
            "r": "S"
          }
        ],
        "end": "?",
        "target": "omfattning",
        "no_target_reason": null,
        "tense": "present",
        "explain": "Question phrase 'Vilken omfattning' (en-gender) is 1st, verb 'har' is 2nd (V2), and the subject follows."
      },
      {
        "type": "past",
        "sv": "Bygget fick en större omfattning än väntat.",
        "en": "The construction took on a larger scale than expected.",
        "chunks": [
          {
            "t": "Bygget",
            "r": "S"
          },
          {
            "t": "fick",
            "r": "V"
          },
          {
            "t": "en större omfattning",
            "r": "O"
          },
          {
            "t": "än väntat",
            "r": "X"
          }
        ],
        "end": ".",
        "target": "omfattning",
        "no_target_reason": null,
        "tense": "past",
        "explain": "Irregular past 'fick' sits in 2nd place after 'Bygget', followed by en-noun 'en större omfattning'."
      },
      {
        "type": "perfect",
        "sv": "Arbetet har skett i stor omfattning i år.",
        "en": "The work has taken place on a large scale this year.",
        "chunks": [
          {
            "t": "Arbetet",
            "r": "S"
          },
          {
            "t": "har",
            "r": "V"
          },
          {
            "t": "skett",
            "r": "v"
          },
          {
            "t": "i stor omfattning",
            "r": "X"
          },
          {
            "t": "i år",
            "r": "X"
          }
        ],
        "end": ".",
        "target": "omfattning",
        "no_target_reason": null,
        "tense": "perfect",
        "explain": "Perfect tense pairs 'har' (2nd place) with supine 'skett'; phrase 'i stor omfattning' means 'on a large scale'."
      },
      {
        "type": "future",
        "sv": "Vi ska gå igenom projektets omfattning på måndag.",
        "en": "We are going to go through the project's scope on Monday.",
        "chunks": [
          {
            "t": "Vi",
            "r": "S"
          },
          {
            "t": "ska",
            "r": "V"
          },
          {
            "t": "gå",
            "r": "v"
          },
          {
            "t": "igenom",
            "r": "P"
          },
          {
            "t": "projektets omfattning",
            "r": "O"
          },
          {
            "t": "på måndag",
            "r": "X"
          }
        ],
        "end": ".",
        "target": "omfattning",
        "no_target_reason": null,
        "tense": "future",
        "explain": "Planned future uses 'ska' (2nd place) + infinitive 'gå' + particle 'igenom'."
      },
      {
        "type": "bisats_neg",
        "sv": "Chefen sa att omfattningen inte ändras i år.",
        "en": "The boss said that the scope is not changing this year.",
        "chunks": [
          {
            "t": "Chefen",
            "r": "S"
          },
          {
            "t": "sa",
            "r": "V"
          },
          {
            "t": "att",
            "r": "C"
          },
          {
            "t": "omfattningen",
            "r": "S"
          },
          {
            "t": "inte",
            "r": "A"
          },
          {
            "t": "ändras",
            "r": "V"
          },
          {
            "t": "i år",
            "r": "X"
          }
        ],
        "end": ".",
        "target": "omfattningen",
        "no_target_reason": null,
        "tense": "present",
        "explain": "Main clause is V2 ('Chefen sa'). After 'att', BIFF order places 'inte' before verb 'ändras'."
      }
    ]
  },
  {
    "id": "hw0588",
    "rank": 1808,
    "lemma": "bevara",
    "pos": "verb",
    "cefr": "A2",
    "en": "to preserve, keep",
    "en_more": [
      "to conserve (nature/buildings)",
      "to maintain (calm/a secret)"
    ],
    "forms": {
      "verb": {
        "inf": "bevara",
        "pres": "bevarar",
        "past": "bevarade",
        "supine": "bevarat",
        "imper": "bevara",
        "group": "1",
        "particle": null
      }
    },
    "why_hard": "No English look-alike, and looks misleadingly like 'vara' (to be) or 'svara' (to answer). It is a regular Group 1 verb used for preserving buildings, nature, traditions, and calm ('bevara lugnet').",
    "hook": "'be-' + 'vara' (last/keep): making something last safely = to preserve or keep.",
    "false_friend": null,
    "sound": {
      "trap": "long-short",
      "tip": "Stress on '-va-' with a long 'a': 'be-VAH-rar'.",
      "accent": 2
    },
    "sentences": [
      {
        "type": "subject_first",
        "sv": "Staden bevarar många gamla trähus.",
        "en": "The city preserves many old wooden houses.",
        "chunks": [
          {
            "t": "Staden",
            "r": "S"
          },
          {
            "t": "bevarar",
            "r": "V"
          },
          {
            "t": "många gamla trähus",
            "r": "O"
          }
        ],
        "end": ".",
        "target": "bevarar",
        "no_target_reason": null,
        "tense": "present",
        "explain": "Subject 'Staden' is 1st, Group 1 present verb 'bevarar' is 2nd (V2), followed by the object."
      },
      {
        "type": "object_first",
        "sv": "Den fina traditionen bevarar vi gärna.",
        "en": "We gladly preserve that fine tradition.",
        "chunks": [
          {
            "t": "Den fina traditionen",
            "r": "O"
          },
          {
            "t": "bevarar",
            "r": "V"
          },
          {
            "t": "vi",
            "r": "S"
          },
          {
            "t": "gärna",
            "r": "A"
          }
        ],
        "end": ".",
        "target": "bevarar",
        "no_target_reason": null,
        "tense": "present",
        "explain": "Object 'Den fina traditionen' fronts to 1st place; V2 keeps 'bevarar' 2nd and pushes subject 'vi' to 3rd."
      },
      {
        "type": "question",
        "sv": "Hur kan vi bevara naturen runt sjön?",
        "en": "How can we preserve the nature around the lake?",
        "chunks": [
          {
            "t": "Hur",
            "r": "Q"
          },
          {
            "t": "kan",
            "r": "V"
          },
          {
            "t": "vi",
            "r": "S"
          },
          {
            "t": "bevara",
            "r": "v"
          },
          {
            "t": "naturen runt sjön",
            "r": "O"
          }
        ],
        "end": "?",
        "target": "bevara",
        "no_target_reason": null,
        "tense": "present",
        "explain": "Question word 'Hur' is 1st, modal 'kan' is 2nd (V2), subject 'vi' is 3rd, then infinitive 'bevara'."
      },
      {
        "type": "past",
        "sv": "Maja bevarade lugnet trots all stress.",
        "en": "Maja kept her calm despite all the stress.",
        "chunks": [
          {
            "t": "Maja",
            "r": "S",
            "pn": true
          },
          {
            "t": "bevarade",
            "r": "V"
          },
          {
            "t": "lugnet",
            "r": "O"
          },
          {
            "t": "trots all stress",
            "r": "X"
          }
        ],
        "end": ".",
        "target": "bevarade",
        "no_target_reason": null,
        "tense": "past",
        "explain": "Group 1 past 'bevarade' sits in 2nd place after 'Maja'; 'bevara lugnet' means 'keep one's calm'."
      },
      {
        "type": "perfect",
        "sv": "Museet har bevarat breven i hundra år.",
        "en": "The museum has preserved the letters for a hundred years.",
        "chunks": [
          {
            "t": "Museet",
            "r": "S"
          },
          {
            "t": "har",
            "r": "V"
          },
          {
            "t": "bevarat",
            "r": "v"
          },
          {
            "t": "breven",
            "r": "O"
          },
          {
            "t": "i hundra år",
            "r": "X"
          }
        ],
        "end": ".",
        "target": "bevarat",
        "no_target_reason": null,
        "tense": "perfect",
        "explain": "Perfect tense pairs 'har' (2nd place) with Group 1 supine 'bevarat'."
      },
      {
        "type": "future",
        "sv": "Kommunen ska bevara skogen nära skolan.",
        "en": "The municipality is going to preserve the forest near the school.",
        "chunks": [
          {
            "t": "Kommunen",
            "r": "S"
          },
          {
            "t": "ska",
            "r": "V"
          },
          {
            "t": "bevara",
            "r": "v"
          },
          {
            "t": "skogen nära skolan",
            "r": "O"
          }
        ],
        "end": ".",
        "target": "bevara",
        "no_target_reason": null,
        "tense": "future",
        "explain": "Planned future uses 'ska' in 2nd place (V2) plus infinitive 'bevara'."
      },
      {
        "type": "bisats_neg",
        "sv": "Han är rädd att de inte bevarar parken.",
        "en": "He is afraid that they will not preserve the park.",
        "chunks": [
          {
            "t": "Han",
            "r": "S"
          },
          {
            "t": "är",
            "r": "V"
          },
          {
            "t": "rädd",
            "r": "X"
          },
          {
            "t": "att",
            "r": "C"
          },
          {
            "t": "de",
            "r": "S"
          },
          {
            "t": "inte",
            "r": "A"
          },
          {
            "t": "bevarar",
            "r": "V"
          },
          {
            "t": "parken",
            "r": "O"
          }
        ],
        "end": ".",
        "target": "bevarar",
        "no_target_reason": null,
        "tense": "present",
        "explain": "Main clause is V2 ('Han är rädd'). After 'att', BIFF order puts 'inte' before verb 'bevarar'."
      }
    ]
  },
  {
    "id": "hw0589",
    "rank": 1814,
    "lemma": "i stort sett",
    "pos": "adverb",
    "cefr": "A2",
    "en": "on the whole, basically",
    "en_more": [
      "pretty much",
      "virtually / almost"
    ],
    "forms": {},
    "why_hard": "Literally 'in big seen', this three-word phrase is one of Sweden's favorite everyday hedges for 'basically / pretty much / on the whole'. Placed first, the whole phrase takes slot 1 and triggers V2.",
    "hook": "Literally 'seen in the big picture' ('i stort sett') = on the whole / basically.",
    "false_friend": null,
    "sound": {
      "trap": "retroflex",
      "tip": "'rt' in 'stort' blends into a retroflex 't' after long 'oo': 'ee stoort sett'.",
      "accent": 1
    },
    "sentences": [
      {
        "type": "subject_first",
        "sv": "Vi är i stort sett klara med flytten.",
        "en": "We are pretty much done with the move.",
        "chunks": [
          {
            "t": "Vi",
            "r": "S"
          },
          {
            "t": "är",
            "r": "V"
          },
          {
            "t": "i stort sett",
            "r": "A"
          },
          {
            "t": "klara med flytten",
            "r": "X"
          }
        ],
        "end": ".",
        "target": "i stort sett",
        "no_target_reason": null,
        "tense": "present",
        "explain": "Subject 'Vi' is 1st, present verb 'är' is 2nd (V2), and adverb phrase 'i stort sett' sits right after the verb."
      },
      {
        "type": "object_first",
        "sv": "I stort sett håller jag med dig.",
        "en": "On the whole, I agree with you.",
        "chunks": [
          {
            "t": "I stort sett",
            "r": "F"
          },
          {
            "t": "håller",
            "r": "V"
          },
          {
            "t": "jag",
            "r": "S"
          },
          {
            "t": "med",
            "r": "P"
          },
          {
            "t": "dig",
            "r": "O"
          }
        ],
        "end": ".",
        "target": "I stort sett",
        "no_target_reason": null,
        "tense": "present",
        "explain": "Since 'i stort sett' is an adverb phrase without an object, it takes 1st place itself; V2 keeps 'håller' 2nd and 'jag' 3rd."
      },
      {
        "type": "question",
        "sv": "Är allt i stort sett klart inför resan?",
        "en": "Is everything basically ready for the trip?",
        "chunks": [
          {
            "t": "Är",
            "r": "V"
          },
          {
            "t": "allt",
            "r": "S"
          },
          {
            "t": "i stort sett",
            "r": "A"
          },
          {
            "t": "klart inför resan",
            "r": "X"
          }
        ],
        "end": "?",
        "target": "i stort sett",
        "no_target_reason": null,
        "tense": "present",
        "explain": "Yes/no question opens with verb 'Är' + subject 'allt', followed by 'i stort sett'."
      },
      {
        "type": "past",
        "sv": "Dagen gick i stort sett enligt planen.",
        "en": "The day went pretty much according to plan.",
        "chunks": [
          {
            "t": "Dagen",
            "r": "S"
          },
          {
            "t": "gick",
            "r": "V"
          },
          {
            "t": "i stort sett",
            "r": "A"
          },
          {
            "t": "enligt planen",
            "r": "X"
          }
        ],
        "end": ".",
        "target": "i stort sett",
        "no_target_reason": null,
        "tense": "past",
        "explain": "Irregular past 'gick' sits in 2nd place after 'Dagen', followed by adverb phrase 'i stort sett'."
      },
      {
        "type": "perfect",
        "sv": "Snön har i stort sett smält bort nu.",
        "en": "The snow has basically melted away now.",
        "chunks": [
          {
            "t": "Snön",
            "r": "S"
          },
          {
            "t": "har",
            "r": "V"
          },
          {
            "t": "i stort sett",
            "r": "A"
          },
          {
            "t": "smält",
            "r": "v"
          },
          {
            "t": "bort",
            "r": "P"
          },
          {
            "t": "nu",
            "r": "X"
          }
        ],
        "end": ".",
        "target": "i stort sett",
        "no_target_reason": null,
        "tense": "perfect",
        "explain": "Perfect tense pairs 'har' (2nd place) with supine 'smält', with 'i stort sett' tucked between them."
      },
      {
        "type": "future",
        "sv": "Det kommer att bli i stort sett samma pris.",
        "en": "It will be basically the same price.",
        "chunks": [
          {
            "t": "Det",
            "r": "S"
          },
          {
            "t": "kommer",
            "r": "V"
          },
          {
            "t": "att bli",
            "r": "v"
          },
          {
            "t": "i stort sett",
            "r": "A"
          },
          {
            "t": "samma pris",
            "r": "O"
          }
        ],
        "end": ".",
        "target": "i stort sett",
        "no_target_reason": null,
        "tense": "future",
        "explain": "Prediction future uses 'kommer' (2nd place) + 'att bli', with 'i stort sett' modifying 'samma pris'."
      },
      {
        "type": "bisats_neg",
        "sv": "Nils säger att han i stort sett inte märkte något.",
        "en": "Nils says that he basically did not notice anything.",
        "chunks": [
          {
            "t": "Nils",
            "r": "S",
            "pn": true
          },
          {
            "t": "säger",
            "r": "V"
          },
          {
            "t": "att",
            "r": "C"
          },
          {
            "t": "han",
            "r": "S"
          },
          {
            "t": "i stort sett",
            "r": "A"
          },
          {
            "t": "inte",
            "r": "A"
          },
          {
            "t": "märkte",
            "r": "V"
          },
          {
            "t": "något",
            "r": "O"
          }
        ],
        "end": ".",
        "target": "i stort sett",
        "no_target_reason": null,
        "tense": "past",
        "explain": "Main clause is V2 ('Nils säger'). After 'att', BIFF order puts 'i stort sett' and 'inte' before past verb 'märkte'."
      }
    ]
  },
  {
    "id": "hw0590",
    "rank": 1815,
    "lemma": "inriktning",
    "pos": "noun",
    "cefr": "A2",
    "en": "focus, orientation, direction",
    "en_more": [
      "specialization / track (in education)",
      "strategic direction"
    ],
    "forms": {
      "noun": {
        "gender": "en",
        "indef_sg": "inriktning",
        "def_sg": "inriktningen",
        "indef_pl": "inriktningar",
        "def_pl": "inriktningarna"
      }
    },
    "why_hard": "No English look-alike, and appears constantly in Swedish education ('program med inriktning mot musik' = program focused on music) and company plans ('ny inriktning').",
    "hook": "'in' + 'riktning' (direction): pointing inward toward a specific focus or specialization.",
    "false_friend": null,
    "sound": {
      "trap": null,
      "tip": "Stress on 'in-' with short 'i', then short 'i' in '-rikt-' and soft '-ng': 'IN-rikt-ning'.",
      "accent": 2
    },
    "sentences": [
      {
        "type": "subject_first",
        "sv": "Kursen har en praktisk inriktning.",
        "en": "The course has a practical focus.",
        "chunks": [
          {
            "t": "Kursen",
            "r": "S"
          },
          {
            "t": "har",
            "r": "V"
          },
          {
            "t": "en praktisk inriktning",
            "r": "O"
          }
        ],
        "end": ".",
        "target": "inriktning",
        "no_target_reason": null,
        "tense": "present",
        "explain": "Subject 'Kursen' is 1st, present verb 'har' is 2nd (V2), and en-noun 'en praktisk inriktning' follows."
      },
      {
        "type": "object_first",
        "sv": "Den nya inriktningen gillar vi verkligen.",
        "en": "We really like the new direction.",
        "chunks": [
          {
            "t": "Den nya inriktningen",
            "r": "O"
          },
          {
            "t": "gillar",
            "r": "V"
          },
          {
            "t": "vi",
            "r": "S"
          },
          {
            "t": "verkligen",
            "r": "A"
          }
        ],
        "end": ".",
        "target": "inriktningen",
        "no_target_reason": null,
        "tense": "present",
        "explain": "Definite object 'Den nya inriktningen' fronts to 1st place; V2 keeps 'gillar' 2nd and pushes 'vi' 3rd."
      },
      {
        "type": "question",
        "sv": "Vilken inriktning valde din dotter på gymnasiet?",
        "en": "Which track did your daughter choose in high school?",
        "chunks": [
          {
            "t": "Vilken inriktning",
            "r": "Q"
          },
          {
            "t": "valde",
            "r": "V"
          },
          {
            "t": "din dotter",
            "r": "S"
          },
          {
            "t": "på gymnasiet",
            "r": "X"
          }
        ],
        "end": "?",
        "target": "inriktning",
        "no_target_reason": null,
        "tense": "past",
        "explain": "Question phrase 'Vilken inriktning' is 1st, past verb 'valde' is 2nd (V2), and subject 'din dotter' is 3rd."
      },
      {
        "type": "past",
        "sv": "Företaget bytte inriktning för två år sedan.",
        "en": "The company changed direction two years ago.",
        "chunks": [
          {
            "t": "Företaget",
            "r": "S"
          },
          {
            "t": "bytte",
            "r": "V"
          },
          {
            "t": "inriktning",
            "r": "O"
          },
          {
            "t": "för två år sedan",
            "r": "X"
          }
        ],
        "end": ".",
        "target": "inriktning",
        "no_target_reason": null,
        "tense": "past",
        "explain": "Past-tense 'bytte' sits in 2nd place after 'Företaget'; 'byta inriktning' drops 'en'."
      },
      {
        "type": "perfect",
        "sv": "Skolan har startat tre nya inriktningar i år.",
        "en": "The school has launched three new specializations this year.",
        "chunks": [
          {
            "t": "Skolan",
            "r": "S"
          },
          {
            "t": "har",
            "r": "V"
          },
          {
            "t": "startat",
            "r": "v"
          },
          {
            "t": "tre nya inriktningar",
            "r": "O"
          },
          {
            "t": "i år",
            "r": "X"
          }
        ],
        "end": ".",
        "target": "inriktningar",
        "no_target_reason": null,
        "tense": "perfect",
        "explain": "Perfect tense pairs 'har' (2nd place) with supine 'startat'; plural 'inriktningar' takes '-ar'."
      },
      {
        "type": "future",
        "sv": "Vi ska bestämma lagets inriktning nästa vecka.",
        "en": "We are going to decide the team's focus next week.",
        "chunks": [
          {
            "t": "Vi",
            "r": "S"
          },
          {
            "t": "ska",
            "r": "V"
          },
          {
            "t": "bestämma",
            "r": "v"
          },
          {
            "t": "lagets inriktning",
            "r": "O"
          },
          {
            "t": "nästa vecka",
            "r": "X"
          }
        ],
        "end": ".",
        "target": "inriktning",
        "no_target_reason": null,
        "tense": "future",
        "explain": "Planned future uses 'ska' in 2nd place (V2) plus infinitive 'bestämma'."
      },
      {
        "type": "bisats_neg",
        "sv": "Karin säger att hon inte gillar den inriktningen.",
        "en": "Karin says that she does not like that direction.",
        "chunks": [
          {
            "t": "Karin",
            "r": "S",
            "pn": true
          },
          {
            "t": "säger",
            "r": "V"
          },
          {
            "t": "att",
            "r": "C"
          },
          {
            "t": "hon",
            "r": "S"
          },
          {
            "t": "inte",
            "r": "A"
          },
          {
            "t": "gillar",
            "r": "V"
          },
          {
            "t": "den inriktningen",
            "r": "O"
          }
        ],
        "end": ".",
        "target": "inriktningen",
        "no_target_reason": null,
        "tense": "present",
        "explain": "Main clause is V2 ('Karin säger'). After 'att', BIFF order puts 'inte' before verb 'gillar'."
      }
    ]
  },
  {
    "id": "hw0591",
    "rank": 1817,
    "lemma": "ram",
    "pos": "noun",
    "cefr": "A2",
    "en": "frame, framework",
    "en_more": [
      "within the scope of (inom ramen för)",
      "picture/window frame"
    ],
    "forms": {
      "noun": {
        "gender": "en",
        "indef_sg": "ram",
        "def_sg": "ramen",
        "indef_pl": "ramar",
        "def_pl": "ramarna"
      }
    },
    "why_hard": "A classic false friend: looks like English 'ram' (a sheep or hitting hard), and definite 'ramen' looks like Japanese noodles! In Swedish it means 'frame' (picture/bike) or 'framework' ('inom ramen för').",
    "hook": "Drop the 'f' from 'f-RAM-e' and you get Swedish 'ram' (frame / framework).",
    "false_friend": {
      "looks_like": "ram (male sheep / to hit) or ramen noodles",
      "actually": "frame / framework"
    },
    "sound": {
      "trap": "long-short",
      "tip": "Long Swedish 'a' (like 'father'): 'RAHM', definite 'RAH-men', plural 'RAH-mar'.",
      "accent": 1
    },
    "sentences": [
      {
        "type": "subject_first",
        "sv": "Tavlan har en fin ram i trä.",
        "en": "The painting has a nice wooden frame.",
        "chunks": [
          {
            "t": "Tavlan",
            "r": "S"
          },
          {
            "t": "har",
            "r": "V"
          },
          {
            "t": "en fin ram",
            "r": "O"
          },
          {
            "t": "i trä",
            "r": "X"
          }
        ],
        "end": ".",
        "target": "ram",
        "no_target_reason": null,
        "tense": "present",
        "explain": "Subject 'Tavlan' is 1st, present verb 'har' is 2nd (V2), and en-noun 'en fin ram' is the object."
      },
      {
        "type": "object_first",
        "sv": "Den svarta ramen köper jag till fotot.",
        "en": "I am buying the black frame for the photo.",
        "chunks": [
          {
            "t": "Den svarta ramen",
            "r": "O"
          },
          {
            "t": "köper",
            "r": "V"
          },
          {
            "t": "jag",
            "r": "S"
          },
          {
            "t": "till fotot",
            "r": "X"
          }
        ],
        "end": ".",
        "target": "ramen",
        "no_target_reason": null,
        "tense": "present",
        "explain": "Definite object 'Den svarta ramen' fronts to 1st place; V2 keeps 'köper' 2nd and pushes subject 'jag' to 3rd."
      },
      {
        "type": "question",
        "sv": "Passar det inom ramen för vår budget?",
        "en": "Does that fit within the framework of our budget?",
        "chunks": [
          {
            "t": "Passar",
            "r": "V"
          },
          {
            "t": "det",
            "r": "S"
          },
          {
            "t": "inom ramen för vår budget",
            "r": "X"
          }
        ],
        "end": "?",
        "target": "ramen",
        "no_target_reason": null,
        "tense": "present",
        "explain": "Yes/no question opens with verb 'Passar' + subject 'det'; 'inom ramen för' here means 'within the scope of'."
      },
      {
        "type": "past",
        "sv": "Omar satte tre foton i nya ramar.",
        "en": "Omar put three photos into new frames.",
        "chunks": [
          {
            "t": "Omar",
            "r": "S",
            "pn": true
          },
          {
            "t": "satte",
            "r": "V"
          },
          {
            "t": "tre foton",
            "r": "O"
          },
          {
            "t": "i nya ramar",
            "r": "X"
          }
        ],
        "end": ".",
        "target": "ramar",
        "no_target_reason": null,
        "tense": "past",
        "explain": "Irregular past 'satte' sits in 2nd place after 'Omar'; plural 'ramar' adds '-ar'."
      },
      {
        "type": "perfect",
        "sv": "Vi har satt tydliga ramar för projektet.",
        "en": "We have set clear boundaries for the project.",
        "chunks": [
          {
            "t": "Vi",
            "r": "S"
          },
          {
            "t": "har",
            "r": "V"
          },
          {
            "t": "satt",
            "r": "v"
          },
          {
            "t": "tydliga ramar",
            "r": "O"
          },
          {
            "t": "för projektet",
            "r": "X"
          }
        ],
        "end": ".",
        "target": "ramar",
        "no_target_reason": null,
        "tense": "perfect",
        "explain": "Perfect tense pairs 'har' (2nd place) with supine 'satt'; plural 'ramar' here means 'framework / boundaries'."
      },
      {
        "type": "future",
        "sv": "Jag ska måla ramarna runt fönstren i helgen.",
        "en": "I am going to paint the frames around the windows this weekend.",
        "chunks": [
          {
            "t": "Jag",
            "r": "S"
          },
          {
            "t": "ska",
            "r": "V"
          },
          {
            "t": "måla",
            "r": "v"
          },
          {
            "t": "ramarna runt fönstren",
            "r": "O"
          },
          {
            "t": "i helgen",
            "r": "X"
          }
        ],
        "end": ".",
        "target": "ramarna",
        "no_target_reason": null,
        "tense": "future",
        "explain": "Planned future uses 'ska' (2nd place) + infinitive 'måla', followed by definite plural 'ramarna'."
      },
      {
        "type": "bisats_neg",
        "sv": "Emma sa att ramen inte passade på väggen.",
        "en": "Emma said that the frame did not fit on the wall.",
        "chunks": [
          {
            "t": "Emma",
            "r": "S",
            "pn": true
          },
          {
            "t": "sa",
            "r": "V"
          },
          {
            "t": "att",
            "r": "C"
          },
          {
            "t": "ramen",
            "r": "S"
          },
          {
            "t": "inte",
            "r": "A"
          },
          {
            "t": "passade",
            "r": "V"
          },
          {
            "t": "på väggen",
            "r": "X"
          }
        ],
        "end": ".",
        "target": "ramen",
        "no_target_reason": null,
        "tense": "past",
        "explain": "Main clause is V2 ('Emma sa'). After 'att', BIFF order puts 'inte' before past verb 'passade'."
      }
    ]
  },
  {
    "id": "hw0592",
    "rank": 1821,
    "lemma": "dess",
    "pos": "adverb",
    "cefr": "A2",
    "en": "until then; all the (more)",
    "en_more": [
      "since then (sedan dess)",
      "before then (innan dess)"
    ],
    "forms": {},
    "why_hard": "As an adverb, 'dess' means 'then' inside fixed time phrases — 'tills dess' (until then), 'sedan dess' (since then), 'innan dess' (before then) — and 'all the...' in 'dess bättre' (all the better). Do not mix it up with possessive 'dess' ('its').",
    "hook": "Lock in the three time combos: 'innan dess' (before then), 'tills dess' (until then), 'sedan dess' (since then).",
    "false_friend": null,
    "sound": {
      "trap": null,
      "tip": "Short 'e' before double 'ss': sounds just like 'dess' (rhymes with 'mess').",
      "accent": 1
    },
    "sentences": [
      {
        "type": "subject_first",
        "sv": "Vi väntar här tills dess.",
        "en": "We are waiting here until then.",
        "chunks": [
          {
            "t": "Vi",
            "r": "S"
          },
          {
            "t": "väntar",
            "r": "V"
          },
          {
            "t": "här",
            "r": "X"
          },
          {
            "t": "tills dess",
            "r": "X"
          }
        ],
        "end": ".",
        "target": "dess",
        "no_target_reason": null,
        "tense": "present",
        "explain": "Subject 'Vi' is 1st, present verb 'väntar' is 2nd (V2), and fixed phrase 'tills dess' ('until then') ends the clause."
      },
      {
        "type": "object_first",
        "sv": "Sedan dess bor de i Uppsala.",
        "en": "Since then, they have lived in Uppsala.",
        "chunks": [
          {
            "t": "Sedan dess",
            "r": "F"
          },
          {
            "t": "bor",
            "r": "V"
          },
          {
            "t": "de",
            "r": "S"
          },
          {
            "t": "i Uppsala",
            "r": "X"
          }
        ],
        "end": ".",
        "target": "dess",
        "no_target_reason": null,
        "tense": "present",
        "explain": "Because 'dess' is an adverb without an object, time phrase 'Sedan dess' fronts to 1st place; V2 puts 'bor' 2nd and 'de' 3rd."
      },
      {
        "type": "question",
        "sv": "Hinner du bli klar innan dess?",
        "en": "Will you have time to finish before then?",
        "chunks": [
          {
            "t": "Hinner",
            "r": "V"
          },
          {
            "t": "du",
            "r": "S"
          },
          {
            "t": "bli klar",
            "r": "v"
          },
          {
            "t": "innan dess",
            "r": "X"
          }
        ],
        "end": "?",
        "target": "dess",
        "no_target_reason": null,
        "tense": "present",
        "explain": "Yes/no question opens with verb 'Hinner' + subject 'du', ending with 'innan dess' ('before then')."
      },
      {
        "type": "past",
        "sv": "Innan dess bodde familjen i en mindre stad.",
        "en": "Before then, the family lived in a smaller town.",
        "chunks": [
          {
            "t": "Innan dess",
            "r": "F"
          },
          {
            "t": "bodde",
            "r": "V"
          },
          {
            "t": "familjen",
            "r": "S"
          },
          {
            "t": "i en mindre stad",
            "r": "X"
          }
        ],
        "end": ".",
        "target": "dess",
        "no_target_reason": null,
        "tense": "past",
        "explain": "Time phrase 'Innan dess' takes 1st place, so V2 keeps past verb 'bodde' 2nd and pushes 'familjen' 3rd."
      },
      {
        "type": "perfect",
        "sv": "Vi har inte setts sedan dess.",
        "en": "We have not seen each other since then.",
        "chunks": [
          {
            "t": "Vi",
            "r": "S"
          },
          {
            "t": "har",
            "r": "V"
          },
          {
            "t": "inte",
            "r": "A"
          },
          {
            "t": "setts",
            "r": "v"
          },
          {
            "t": "sedan dess",
            "r": "X"
          }
        ],
        "end": ".",
        "target": "dess",
        "no_target_reason": null,
        "tense": "perfect",
        "explain": "Perfect tense pairs 'har' (2nd place) with supine 'setts', ending with 'sedan dess' ('since then')."
      },
      {
        "type": "future",
        "sv": "Jag ska öva mycket mer tills dess.",
        "en": "I am going to practice much more until then.",
        "chunks": [
          {
            "t": "Jag",
            "r": "S"
          },
          {
            "t": "ska",
            "r": "V"
          },
          {
            "t": "öva",
            "r": "v"
          },
          {
            "t": "mycket mer",
            "r": "X"
          },
          {
            "t": "tills dess",
            "r": "X"
          }
        ],
        "end": ".",
        "target": "dess",
        "no_target_reason": null,
        "tense": "future",
        "explain": "Planned future uses 'ska' (2nd place) + infinitive 'öva', ending with 'tills dess' ('until then')."
      },
      {
        "type": "bisats_neg",
        "sv": "Viktor sa att han inte har ringt sedan dess.",
        "en": "Viktor said that he has not called since then.",
        "chunks": [
          {
            "t": "Viktor",
            "r": "S",
            "pn": true
          },
          {
            "t": "sa",
            "r": "V"
          },
          {
            "t": "att",
            "r": "C"
          },
          {
            "t": "han",
            "r": "S"
          },
          {
            "t": "inte",
            "r": "A"
          },
          {
            "t": "har",
            "r": "V"
          },
          {
            "t": "ringt",
            "r": "v"
          },
          {
            "t": "sedan dess",
            "r": "X"
          }
        ],
        "end": ".",
        "target": "dess",
        "no_target_reason": null,
        "tense": "perfect",
        "explain": "Main clause is V2 ('Viktor sa'). After 'att', BIFF order puts 'inte' before 'har ringt'."
      }
    ]
  },
  {
    "id": "hw0593",
    "rank": 1822,
    "lemma": "i förhållande till",
    "pos": "prep",
    "cefr": "A2",
    "en": "in relation to, compared to",
    "en_more": [
      "relative to",
      "in proportion to"
    ],
    "forms": {},
    "why_hard": "A four-word preposition with no English look-alike in 'förhållande' (relationship/proportion). Swedes use it constantly to compare prices, sizes, and results.",
    "hook": "'i' + 'förhållande' (relationship) + 'till' (to) = in relation to / compared to.",
    "false_friend": null,
    "sound": {
      "trap": null,
      "tip": "Stress on '-håll-' with short 'å' before double 'll': 'ee fer-HOLL-an-de till'.",
      "accent": 2
    },
    "sentences": [
      {
        "type": "subject_first",
        "sv": "Hyran är låg i förhållande till ytan.",
        "en": "The rent is low compared to the floor area.",
        "chunks": [
          {
            "t": "Hyran",
            "r": "S"
          },
          {
            "t": "är",
            "r": "V"
          },
          {
            "t": "låg",
            "r": "X"
          },
          {
            "t": "i förhållande till ytan",
            "r": "X"
          }
        ],
        "end": ".",
        "target": "i förhållande till",
        "no_target_reason": null,
        "tense": "present",
        "explain": "Subject 'Hyran' is 1st, present verb 'är' is 2nd (V2), and 'i förhållande till' compares it to 'ytan'."
      },
      {
        "type": "object_first",
        "sv": "I förhållande till förra året sparar vi mer.",
        "en": "Compared to last year, we are saving more.",
        "chunks": [
          {
            "t": "I förhållande till förra året",
            "r": "F"
          },
          {
            "t": "sparar",
            "r": "V"
          },
          {
            "t": "vi",
            "r": "S"
          },
          {
            "t": "mer",
            "r": "O"
          }
        ],
        "end": ".",
        "target": "I förhållande till",
        "no_target_reason": null,
        "tense": "present",
        "explain": "Because it is a preposition phrase, 'I förhållande till förra året' fronts to 1st place; V2 puts 'sparar' 2nd and 'vi' 3rd."
      },
      {
        "type": "question",
        "sv": "Är priset rimligt i förhållande till kvaliteten?",
        "en": "Is the price reasonable relative to the quality?",
        "chunks": [
          {
            "t": "Är",
            "r": "V"
          },
          {
            "t": "priset",
            "r": "S"
          },
          {
            "t": "rimligt",
            "r": "X"
          },
          {
            "t": "i förhållande till kvaliteten",
            "r": "X"
          }
        ],
        "end": "?",
        "target": "i förhållande till",
        "no_target_reason": null,
        "tense": "present",
        "explain": "Yes/no question opens with verb 'Är' + subject 'priset', followed by 'i förhållande till kvaliteten'."
      },
      {
        "type": "past",
        "sv": "Kostnaden blev liten i förhållande till nyttan.",
        "en": "The cost turned out small compared to the benefit.",
        "chunks": [
          {
            "t": "Kostnaden",
            "r": "S"
          },
          {
            "t": "blev",
            "r": "V"
          },
          {
            "t": "liten",
            "r": "X"
          },
          {
            "t": "i förhållande till nyttan",
            "r": "X"
          }
        ],
        "end": ".",
        "target": "i förhållande till",
        "no_target_reason": null,
        "tense": "past",
        "explain": "Irregular past 'blev' sits in 2nd place after 'Kostnaden', followed by the comparison phrase."
      },
      {
        "type": "perfect",
        "sv": "Lönerna har stigit i förhållande till i fjol.",
        "en": "Wages have risen compared to last year.",
        "chunks": [
          {
            "t": "Lönerna",
            "r": "S"
          },
          {
            "t": "har",
            "r": "V"
          },
          {
            "t": "stigit",
            "r": "v"
          },
          {
            "t": "i förhållande till i fjol",
            "r": "X"
          }
        ],
        "end": ".",
        "target": "i förhållande till",
        "no_target_reason": null,
        "tense": "perfect",
        "explain": "Perfect tense pairs 'har' (2nd place) with Group 4 supine 'stigit'."
      },
      {
        "type": "future",
        "sv": "Vi ska mäta resultatet i förhållande till målet.",
        "en": "We are going to measure the result against the goal.",
        "chunks": [
          {
            "t": "Vi",
            "r": "S"
          },
          {
            "t": "ska",
            "r": "V"
          },
          {
            "t": "mäta",
            "r": "v"
          },
          {
            "t": "resultatet",
            "r": "O"
          },
          {
            "t": "i förhållande till målet",
            "r": "X"
          }
        ],
        "end": ".",
        "target": "i förhållande till",
        "no_target_reason": null,
        "tense": "future",
        "explain": "Planned future uses 'ska' (2nd place) + infinitive 'mäta', followed by 'i förhållande till målet'."
      },
      {
        "type": "bisats_neg",
        "sv": "Hanna tycker att lönen inte räcker i förhållande till jobbet.",
        "en": "Hanna thinks that the pay is not enough relative to the work.",
        "chunks": [
          {
            "t": "Hanna",
            "r": "S",
            "pn": true
          },
          {
            "t": "tycker",
            "r": "V"
          },
          {
            "t": "att",
            "r": "C"
          },
          {
            "t": "lönen",
            "r": "S"
          },
          {
            "t": "inte",
            "r": "A"
          },
          {
            "t": "räcker",
            "r": "V"
          },
          {
            "t": "i förhållande till jobbet",
            "r": "X"
          }
        ],
        "end": ".",
        "target": "i förhållande till",
        "no_target_reason": null,
        "tense": "present",
        "explain": "Main clause is V2 ('Hanna tycker'). After 'att', BIFF order puts 'inte' before verb 'räcker'."
      }
    ]
  },
  {
    "id": "hw0594",
    "rank": 1823,
    "lemma": "klaga",
    "pos": "verb",
    "cefr": "A2",
    "en": "to complain",
    "en_more": [
      "to grumble",
      "to file a complaint (klaga på)"
    ],
    "forms": {
      "verb": {
        "inf": "klaga",
        "pres": "klagar",
        "past": "klagade",
        "supine": "klagat",
        "imper": "klaga",
        "group": "1",
        "particle": null
      }
    },
    "why_hard": "No English look-alike, and pairs with preposition 'på' ('klaga på' = complain about) or 'över' ('klaga över'). Regular Group 1 verb you hear constantly in everyday Swedish.",
    "hook": "Picture someone CLACKING away about the weather: 'klaga på' = complain about.",
    "false_friend": null,
    "sound": {
      "trap": "long-short",
      "tip": "Long Swedish 'a' in the first syllable: 'KLAH-gar', 'KLAH-gade'.",
      "accent": 2
    },
    "sentences": [
      {
        "type": "subject_first",
        "sv": "Grannen klagar ofta på ljudet i trappan.",
        "en": "The neighbor often complains about the noise in the stairwell.",
        "chunks": [
          {
            "t": "Grannen",
            "r": "S"
          },
          {
            "t": "klagar",
            "r": "V"
          },
          {
            "t": "ofta",
            "r": "A"
          },
          {
            "t": "på ljudet i trappan",
            "r": "X"
          }
        ],
        "end": ".",
        "target": "klagar",
        "no_target_reason": null,
        "tense": "present",
        "explain": "Subject 'Grannen' is 1st, Group 1 present verb 'klagar' is 2nd (V2), followed by 'ofta' and 'på ljudet'."
      },
      {
        "type": "object_first",
        "sv": "På det fina vädret klagar ingen i dag.",
        "en": "Nobody is complaining about the nice weather today.",
        "chunks": [
          {
            "t": "På det fina vädret",
            "r": "F"
          },
          {
            "t": "klagar",
            "r": "V"
          },
          {
            "t": "ingen",
            "r": "S"
          },
          {
            "t": "i dag",
            "r": "X"
          }
        ],
        "end": ".",
        "target": "klagar",
        "no_target_reason": null,
        "tense": "present",
        "explain": "'klaga' takes 'på', so 'På det fina vädret' fronts to 1st place; V2 keeps 'klagar' 2nd and pushes 'ingen' 3rd."
      },
      {
        "type": "question",
        "sv": "Varför klagar han alltid på maten?",
        "en": "Why does he always complain about the food?",
        "chunks": [
          {
            "t": "Varför",
            "r": "Q"
          },
          {
            "t": "klagar",
            "r": "V"
          },
          {
            "t": "han",
            "r": "S"
          },
          {
            "t": "alltid",
            "r": "A"
          },
          {
            "t": "på maten",
            "r": "X"
          }
        ],
        "end": "?",
        "target": "klagar",
        "no_target_reason": null,
        "tense": "present",
        "explain": "Question word 'Varför' is 1st, present verb 'klagar' is 2nd (V2), and subject 'han' is 3rd."
      },
      {
        "type": "past",
        "sv": "Många kunder klagade på de långa köerna.",
        "en": "Many customers complained about the long queues.",
        "chunks": [
          {
            "t": "Många kunder",
            "r": "S"
          },
          {
            "t": "klagade",
            "r": "V"
          },
          {
            "t": "på de långa köerna",
            "r": "X"
          }
        ],
        "end": ".",
        "target": "klagade",
        "no_target_reason": null,
        "tense": "past",
        "explain": "Group 1 past 'klagade' sits in 2nd place after subject 'Många kunder'."
      },
      {
        "type": "perfect",
        "sv": "Hon har aldrig klagat på sitt jobb.",
        "en": "She has never complained about her job.",
        "chunks": [
          {
            "t": "Hon",
            "r": "S"
          },
          {
            "t": "har",
            "r": "V"
          },
          {
            "t": "aldrig",
            "r": "A"
          },
          {
            "t": "klagat",
            "r": "v"
          },
          {
            "t": "på sitt jobb",
            "r": "X"
          }
        ],
        "end": ".",
        "target": "klagat",
        "no_target_reason": null,
        "tense": "perfect",
        "explain": "Perfect tense pairs 'har' (2nd place) with Group 1 supine 'klagat', with 'aldrig' between them."
      },
      {
        "type": "future",
        "sv": "Jag ska inte klaga om det blir varmt.",
        "en": "I am not going to complain if it gets warm.",
        "chunks": [
          {
            "t": "Jag",
            "r": "S"
          },
          {
            "t": "ska",
            "r": "V"
          },
          {
            "t": "inte",
            "r": "A"
          },
          {
            "t": "klaga",
            "r": "v"
          },
          {
            "t": "om det blir varmt",
            "r": "X"
          }
        ],
        "end": ".",
        "target": "klaga",
        "no_target_reason": null,
        "tense": "future",
        "explain": "Intentional future uses 'ska' (2nd place) + 'inte' + infinitive 'klaga'."
      },
      {
        "type": "bisats_neg",
        "sv": "David säger att han inte klagar i onödan.",
        "en": "David says that he does not complain unnecessarily.",
        "chunks": [
          {
            "t": "David",
            "r": "S",
            "pn": true
          },
          {
            "t": "säger",
            "r": "V"
          },
          {
            "t": "att",
            "r": "C"
          },
          {
            "t": "han",
            "r": "S"
          },
          {
            "t": "inte",
            "r": "A"
          },
          {
            "t": "klagar",
            "r": "V"
          },
          {
            "t": "i onödan",
            "r": "X"
          }
        ],
        "end": ".",
        "target": "klagar",
        "no_target_reason": null,
        "tense": "present",
        "explain": "Main clause is V2 ('David säger'). After 'att', BIFF order puts 'inte' before verb 'klagar'."
      }
    ]
  },
  {
    "id": "hw0595",
    "rank": 1824,
    "lemma": "skatta",
    "pos": "verb",
    "cefr": "A2",
    "en": "to pay tax; to estimate, value",
    "en_more": [
      "to count oneself lucky (skatta sig lycklig)",
      "to rate / assess"
    ],
    "forms": {
      "verb": {
        "inf": "skatta",
        "pres": "skattar",
        "past": "skattade",
        "supine": "skattat",
        "imper": "skatta",
        "group": "1",
        "particle": null
      }
    },
    "why_hard": "Built from 'skatt' (tax / treasure), so it means both 'to pay tax' (everyday finance in Sweden) and 'to value / rate' (as in 'skatta sin egen hälsa' or 'skatta sig lycklig').",
    "hook": "'skatt' = tax (and treasure): 'skatta' = pay tax on money, or treasure/value something highly.",
    "false_friend": null,
    "sound": {
      "trap": null,
      "tip": "Hard 'sk' before 'a' (NOT an sj-sound!) with short 'a' before double 'tt': 'SKAT-tar'.",
      "accent": 2
    },
    "sentences": [
      {
        "type": "subject_first",
        "sv": "Han skattar i Sverige varje år.",
        "en": "He pays taxes in Sweden every year.",
        "chunks": [
          {
            "t": "Han",
            "r": "S"
          },
          {
            "t": "skattar",
            "r": "V"
          },
          {
            "t": "i Sverige",
            "r": "X"
          },
          {
            "t": "varje år",
            "r": "X"
          }
        ],
        "end": ".",
        "target": "skattar",
        "no_target_reason": null,
        "tense": "present",
        "explain": "Subject 'Han' is 1st, Group 1 present verb 'skattar' is 2nd (V2), followed by place and time."
      },
      {
        "type": "object_first",
        "sv": "På den vinsten skattar man trettio procent.",
        "en": "You pay thirty percent tax on that profit.",
        "chunks": [
          {
            "t": "På den vinsten",
            "r": "F"
          },
          {
            "t": "skattar",
            "r": "V"
          },
          {
            "t": "man",
            "r": "S"
          },
          {
            "t": "trettio procent",
            "r": "O"
          }
        ],
        "end": ".",
        "target": "skattar",
        "no_target_reason": null,
        "tense": "present",
        "explain": "Phrase 'På den vinsten' fronts to 1st place; V2 keeps 'skattar' 2nd and pushes subject 'man' to 3rd."
      },
      {
        "type": "question",
        "sv": "Hur mycket skattar du på din lön?",
        "en": "How much tax do you pay on your salary?",
        "chunks": [
          {
            "t": "Hur mycket",
            "r": "Q"
          },
          {
            "t": "skattar",
            "r": "V"
          },
          {
            "t": "du",
            "r": "S"
          },
          {
            "t": "på din lön",
            "r": "X"
          }
        ],
        "end": "?",
        "target": "skattar",
        "no_target_reason": null,
        "tense": "present",
        "explain": "Question phrase 'Hur mycket' is 1st, present verb 'skattar' is 2nd (V2), and subject 'du' is 3rd."
      },
      {
        "type": "past",
        "sv": "Företaget skattade inte för hela beloppet i fjol.",
        "en": "The company did not pay tax on the full amount last year.",
        "chunks": [
          {
            "t": "Företaget",
            "r": "S"
          },
          {
            "t": "skattade",
            "r": "V"
          },
          {
            "t": "inte",
            "r": "A"
          },
          {
            "t": "för hela beloppet",
            "r": "X"
          },
          {
            "t": "i fjol",
            "r": "X"
          }
        ],
        "end": ".",
        "target": "skattade",
        "no_target_reason": null,
        "tense": "past",
        "explain": "Group 1 past 'skattade' sits in 2nd place after 'Företaget', with 'inte' right after the verb."
      },
      {
        "type": "perfect",
        "sv": "De har redan skattat för pengarna.",
        "en": "They have already paid tax on the money.",
        "chunks": [
          {
            "t": "De",
            "r": "S"
          },
          {
            "t": "har",
            "r": "V"
          },
          {
            "t": "redan",
            "r": "A"
          },
          {
            "t": "skattat",
            "r": "v"
          },
          {
            "t": "för pengarna",
            "r": "X"
          }
        ],
        "end": ".",
        "target": "skattat",
        "no_target_reason": null,
        "tense": "perfect",
        "explain": "Perfect tense pairs 'har' (2nd place) with Group 1 supine 'skattat', with 'redan' between them."
      },
      {
        "type": "future",
        "sv": "Från och med nästa år ska jag skatta i Sverige.",
        "en": "From next year I am going to pay tax in Sweden.",
        "chunks": [
          {
            "t": "Från och med nästa år",
            "r": "F"
          },
          {
            "t": "ska",
            "r": "V"
          },
          {
            "t": "jag",
            "r": "S"
          },
          {
            "t": "skatta",
            "r": "v"
          },
          {
            "t": "i Sverige",
            "r": "X"
          }
        ],
        "end": ".",
        "target": "skatta",
        "no_target_reason": null,
        "tense": "future",
        "explain": "A personal plan takes 'ska'. The time phrase 'Från och med nästa år' is in 1st place, so V2 puts 'ska' 2nd and the subject 'jag' 3rd, then the infinitive 'skatta' (= pay tax)."
      },
      {
        "type": "bisats_neg",
        "sv": "Amina sa att hon inte skattar i Norge längre.",
        "en": "Amina said that she no longer pays tax in Norway.",
        "chunks": [
          {
            "t": "Amina",
            "r": "S",
            "pn": true
          },
          {
            "t": "sa",
            "r": "V"
          },
          {
            "t": "att",
            "r": "C"
          },
          {
            "t": "hon",
            "r": "S"
          },
          {
            "t": "inte",
            "r": "A"
          },
          {
            "t": "skattar",
            "r": "V"
          },
          {
            "t": "i Norge längre",
            "r": "X"
          }
        ],
        "end": ".",
        "target": "skattar",
        "no_target_reason": null,
        "tense": "present",
        "explain": "Main clause is V2 ('Amina sa'). After 'att', BIFF order places 'inte' before verb 'skattar'."
      }
    ]
  },
  {
    "id": "hw0596",
    "rank": 1825,
    "lemma": "upprätta",
    "pos": "verb",
    "cefr": "A2",
    "en": "to establish, draw up",
    "en_more": [
      "to set up (a register/contact)",
      "to draft (a contract/plan)"
    ],
    "forms": {
      "verb": {
        "inf": "upprätta",
        "pres": "upprättar",
        "past": "upprättade",
        "supine": "upprättat",
        "imper": "upprätta",
        "group": "1",
        "particle": null
      }
    },
    "why_hard": "Used in work and official Swedish for drafting formal documents ('upprätta ett avtal / en plan') or setting up a system or contact ('upprätta kontakt'). Do not confuse with 'rätta' (to correct).",
    "hook": "'upp' (up) + 'rätta' (set straight): standing something upright and official = establish or draw up.",
    "false_friend": null,
    "sound": {
      "trap": null,
      "tip": "Stress on 'upp-' with short 'u', then short 'ä' before double 'tt': 'UPP-rätt-ar'.",
      "accent": 2
    },
    "sentences": [
      {
        "type": "subject_first",
        "sv": "Kontoret upprättar en ny lista varje månad.",
        "en": "The office draws up a new list every month.",
        "chunks": [
          {
            "t": "Kontoret",
            "r": "S"
          },
          {
            "t": "upprättar",
            "r": "V"
          },
          {
            "t": "en ny lista",
            "r": "O"
          },
          {
            "t": "varje månad",
            "r": "X"
          }
        ],
        "end": ".",
        "target": "upprättar",
        "no_target_reason": null,
        "tense": "present",
        "explain": "Subject 'Kontoret' is 1st, Group 1 present verb 'upprättar' is 2nd (V2), followed by the object."
      },
      {
        "type": "object_first",
        "sv": "Ett skriftligt avtal upprättar vi alltid först.",
        "en": "We always draw up a written agreement first.",
        "chunks": [
          {
            "t": "Ett skriftligt avtal",
            "r": "O"
          },
          {
            "t": "upprättar",
            "r": "V"
          },
          {
            "t": "vi",
            "r": "S"
          },
          {
            "t": "alltid först",
            "r": "X"
          }
        ],
        "end": ".",
        "target": "upprättar",
        "no_target_reason": null,
        "tense": "present",
        "explain": "Object 'Ett skriftligt avtal' fronts to 1st place; V2 keeps 'upprättar' 2nd and pushes subject 'vi' to 3rd."
      },
      {
        "type": "question",
        "sv": "Vem upprättade den här planen?",
        "en": "Who drew up this plan?",
        "chunks": [
          {
            "t": "Vem",
            "r": "Q"
          },
          {
            "t": "upprättade",
            "r": "V"
          },
          {
            "t": "den här planen",
            "r": "O"
          }
        ],
        "end": "?",
        "target": "upprättade",
        "no_target_reason": null,
        "tense": "past",
        "explain": "Question word 'Vem' is also the subject in 1st place, followed by Group 1 past verb 'upprättade' in 2nd."
      },
      {
        "type": "past",
        "sv": "Polisen upprättade en anmälan direkt på plats.",
        "en": "The police filed a report right on the spot.",
        "chunks": [
          {
            "t": "Polisen",
            "r": "S"
          },
          {
            "t": "upprättade",
            "r": "V"
          },
          {
            "t": "en anmälan",
            "r": "O"
          },
          {
            "t": "direkt på plats",
            "r": "X"
          }
        ],
        "end": ".",
        "target": "upprättade",
        "no_target_reason": null,
        "tense": "past",
        "explain": "Group 1 past 'upprättade' sits in 2nd place after 'Polisen'; 'upprätta en anmälan' is standard police Swedish."
      },
      {
        "type": "perfect",
        "sv": "Kommunen har upprättat en ny fond för unga.",
        "en": "The municipality has established a new fund for young people.",
        "chunks": [
          {
            "t": "Kommunen",
            "r": "S"
          },
          {
            "t": "har",
            "r": "V"
          },
          {
            "t": "upprättat",
            "r": "v"
          },
          {
            "t": "en ny fond",
            "r": "O"
          },
          {
            "t": "för unga",
            "r": "X"
          }
        ],
        "end": ".",
        "target": "upprättat",
        "no_target_reason": null,
        "tense": "perfect",
        "explain": "Perfect tense pairs 'har' (2nd place) with Group 1 supine 'upprättat'."
      },
      {
        "type": "future",
        "sv": "Vi ska upprätta ett tydligt schema före måndag.",
        "en": "We are going to draw up a clear schedule before Monday.",
        "chunks": [
          {
            "t": "Vi",
            "r": "S"
          },
          {
            "t": "ska",
            "r": "V"
          },
          {
            "t": "upprätta",
            "r": "v"
          },
          {
            "t": "ett tydligt schema",
            "r": "O"
          },
          {
            "t": "före måndag",
            "r": "X"
          }
        ],
        "end": ".",
        "target": "upprätta",
        "no_target_reason": null,
        "tense": "future",
        "explain": "Planned future uses 'ska' in 2nd place (V2) plus infinitive 'upprätta'."
      },
      {
        "type": "bisats_neg",
        "sv": "Per sa att de inte upprättade något kontrakt.",
        "en": "Per said that they did not draw up any contract.",
        "chunks": [
          {
            "t": "Per",
            "r": "S",
            "pn": true
          },
          {
            "t": "sa",
            "r": "V"
          },
          {
            "t": "att",
            "r": "C"
          },
          {
            "t": "de",
            "r": "S"
          },
          {
            "t": "inte",
            "r": "A"
          },
          {
            "t": "upprättade",
            "r": "V"
          },
          {
            "t": "något kontrakt",
            "r": "O"
          }
        ],
        "end": ".",
        "target": "upprättade",
        "no_target_reason": null,
        "tense": "past",
        "explain": "Main clause is V2 ('Per sa'). After 'att', BIFF order puts 'inte' before past verb 'upprättade'."
      }
    ]
  },
  {
    "id": "hw0597",
    "rank": 1826,
    "lemma": "förhoppningsvis",
    "pos": "adverb",
    "cefr": "A2",
    "en": "hopefully",
    "en_more": [
      "with any luck",
      "let's hope"
    ],
    "forms": {},
    "why_hard": "A long 15-letter compound adverb that Swedes use in everyday chat just as casually as 'hopefully'. Placed first, it triggers V2 ('Förhoppningsvis kommer solen fram'); inside a clause it sits right after the verb.",
    "hook": "'förhoppning' (hope) + '-s-' + '-vis' (way/wise): hope-wise = hopefully.",
    "false_friend": null,
    "sound": {
      "trap": null,
      "tip": "Stress on '-hopp-' (short 'o') with secondary stress on '-vis' (long 'i'): 'fer-HOPP-nings-vees'.",
      "accent": 2
    },
    "sentences": [
      {
        "type": "subject_first",
        "sv": "Paketet kommer förhoppningsvis fram i dag.",
        "en": "Hopefully the package will arrive today.",
        "chunks": [
          {
            "t": "Paketet",
            "r": "S"
          },
          {
            "t": "kommer",
            "r": "V"
          },
          {
            "t": "förhoppningsvis",
            "r": "A"
          },
          {
            "t": "fram",
            "r": "P"
          },
          {
            "t": "i dag",
            "r": "X"
          }
        ],
        "end": ".",
        "target": "förhoppningsvis",
        "no_target_reason": null,
        "tense": "present",
        "explain": "Subject 'Paketet' is 1st, present verb 'kommer' is 2nd (V2), and sentence adverb 'förhoppningsvis' sits right after it."
      },
      {
        "type": "object_first",
        "sv": "Förhoppningsvis hinner vi med nästa tåg.",
        "en": "Hopefully we will catch the next train.",
        "chunks": [
          {
            "t": "Förhoppningsvis",
            "r": "F"
          },
          {
            "t": "hinner",
            "r": "V"
          },
          {
            "t": "vi",
            "r": "S"
          },
          {
            "t": "med",
            "r": "P"
          },
          {
            "t": "nästa tåg",
            "r": "O"
          }
        ],
        "end": ".",
        "target": "Förhoppningsvis",
        "no_target_reason": null,
        "tense": "present",
        "explain": "Since 'förhoppningsvis' is an adverb without an object, it takes 1st place itself; V2 puts 'hinner' 2nd and 'vi' 3rd."
      },
      {
        "type": "question",
        "sv": "Tror du att vädret blir bättre i morgon?",
        "en": "Do you think the weather will get better tomorrow?",
        "chunks": [
          {
            "t": "Tror",
            "r": "V"
          },
          {
            "t": "du",
            "r": "S"
          },
          {
            "t": "att vädret blir bättre",
            "r": "O"
          },
          {
            "t": "i morgon",
            "r": "X"
          }
        ],
        "end": "?",
        "target": null,
        "no_target_reason": "'förhoppningsvis' expresses the speaker's own wish and is rarely used in genuine questions; Swedes ask with 'Tror du...' or 'Hoppas du...' instead.",
        "tense": "present",
        "explain": "Because 'förhoppningsvis' states your own hope, real questions use 'Tror du...' opening with verb 'Tror' + subject 'du'."
      },
      {
        "type": "past",
        "sv": "De fick förhoppningsvis en trevlig kväll.",
        "en": "Hopefully they had a nice evening.",
        "chunks": [
          {
            "t": "De",
            "r": "S"
          },
          {
            "t": "fick",
            "r": "V"
          },
          {
            "t": "förhoppningsvis",
            "r": "A"
          },
          {
            "t": "en trevlig kväll",
            "r": "O"
          }
        ],
        "end": ".",
        "target": "förhoppningsvis",
        "no_target_reason": null,
        "tense": "past",
        "explain": "Irregular past 'fick' sits in 2nd place after 'De', followed immediately by sentence adverb 'förhoppningsvis'."
      },
      {
        "type": "perfect",
        "sv": "Hon har förhoppningsvis redan kommit hem.",
        "en": "Hopefully she has already gotten home.",
        "chunks": [
          {
            "t": "Hon",
            "r": "S"
          },
          {
            "t": "har",
            "r": "V"
          },
          {
            "t": "förhoppningsvis",
            "r": "A"
          },
          {
            "t": "redan",
            "r": "A"
          },
          {
            "t": "kommit",
            "r": "v"
          },
          {
            "t": "hem",
            "r": "X"
          }
        ],
        "end": ".",
        "target": "förhoppningsvis",
        "no_target_reason": null,
        "tense": "perfect",
        "explain": "Perfect tense pairs 'har' (2nd place) with supine 'kommit', with 'förhoppningsvis' and 'redan' between them."
      },
      {
        "type": "future",
        "sv": "Det kommer förhoppningsvis att sluta regna snart.",
        "en": "Hopefully it will stop raining soon.",
        "chunks": [
          {
            "t": "Det",
            "r": "S"
          },
          {
            "t": "kommer",
            "r": "V"
          },
          {
            "t": "förhoppningsvis",
            "r": "A"
          },
          {
            "t": "att sluta",
            "r": "v"
          },
          {
            "t": "regna",
            "r": "v"
          },
          {
            "t": "snart",
            "r": "X"
          }
        ],
        "end": ".",
        "target": "förhoppningsvis",
        "no_target_reason": null,
        "tense": "future",
        "explain": "Prediction future uses 'kommer' (2nd place) + 'förhoppningsvis' + 'att sluta' (weather cannot plan, so 'kommer att')."
      },
      {
        "type": "bisats_neg",
        "sv": "Astrid säger att det förhoppningsvis inte tar lång tid.",
        "en": "Astrid says that hopefully it will not take long.",
        "chunks": [
          {
            "t": "Astrid",
            "r": "S",
            "pn": true
          },
          {
            "t": "säger",
            "r": "V"
          },
          {
            "t": "att",
            "r": "C"
          },
          {
            "t": "det",
            "r": "S"
          },
          {
            "t": "förhoppningsvis",
            "r": "A"
          },
          {
            "t": "inte",
            "r": "A"
          },
          {
            "t": "tar",
            "r": "V"
          },
          {
            "t": "lång tid",
            "r": "O"
          }
        ],
        "end": ".",
        "target": "förhoppningsvis",
        "no_target_reason": null,
        "tense": "present",
        "explain": "Main clause is V2 ('Astrid säger'). After 'att', BIFF puts both 'förhoppningsvis' and 'inte' before verb 'tar'."
      }
    ]
  },
  {
    "id": "hw0598",
    "rank": 1827,
    "lemma": "gynna",
    "pos": "verb",
    "cefr": "A2",
    "en": "to benefit, favor",
    "en_more": [
      "to help / be good for",
      "to support (a local business)"
    ],
    "forms": {
      "verb": {
        "inf": "gynna",
        "pres": "gynnar",
        "past": "gynnade",
        "supine": "gynnat",
        "imper": "gynna",
        "group": "1",
        "particle": null
      }
    },
    "why_hard": "No English look-alike, and starts with a soft 'g' before 'y' — pronounced like English 'y' ('yinna'), NOT a hard 'g'. A regular Group 1 verb used everywhere in news and everyday talk.",
    "hook": "Soft 'g' before 'y' sounds like 'YIN-na': think of 'giving a WIN' to someone = to benefit them.",
    "false_friend": null,
    "sound": {
      "trap": "soft-g",
      "tip": "'g' before front vowel 'y' sounds like English 'y', with short rounded 'y' before 'nn': 'YIN-nar'.",
      "accent": 2
    },
    "sentences": [
      {
        "type": "subject_first",
        "sv": "Den nya cykelvägen gynnar alla som pendlar.",
        "en": "The new bike lane benefits everyone who commutes.",
        "chunks": [
          {
            "t": "Den nya cykelvägen",
            "r": "S"
          },
          {
            "t": "gynnar",
            "r": "V"
          },
          {
            "t": "alla som pendlar",
            "r": "O"
          }
        ],
        "end": ".",
        "target": "gynnar",
        "no_target_reason": null,
        "tense": "present",
        "explain": "Subject 'Den nya cykelvägen' is 1st, Group 1 present verb 'gynnar' is 2nd (V2), followed by the object."
      },
      {
        "type": "object_first",
        "sv": "Lokala butiker gynnar vi gärna när vi handlar.",
        "en": "We gladly support local shops when we shop.",
        "chunks": [
          {
            "t": "Lokala butiker",
            "r": "O"
          },
          {
            "t": "gynnar",
            "r": "V"
          },
          {
            "t": "vi",
            "r": "S"
          },
          {
            "t": "gärna",
            "r": "A"
          },
          {
            "t": "när vi handlar",
            "r": "X"
          }
        ],
        "end": ".",
        "target": "gynnar",
        "no_target_reason": null,
        "tense": "present",
        "explain": "Object 'Lokala butiker' fronts to 1st place; V2 keeps 'gynnar' 2nd and pushes subject 'vi' to 3rd."
      },
      {
        "type": "question",
        "sv": "Gynnar det här förslaget verkligen oss?",
        "en": "Does this proposal really benefit us?",
        "chunks": [
          {
            "t": "Gynnar",
            "r": "V"
          },
          {
            "t": "det här förslaget",
            "r": "S"
          },
          {
            "t": "verkligen",
            "r": "A"
          },
          {
            "t": "oss",
            "r": "O"
          }
        ],
        "end": "?",
        "target": "Gynnar",
        "no_target_reason": null,
        "tense": "present",
        "explain": "Yes/no question opens with present verb 'Gynnar', followed by subject 'det här förslaget', 'verkligen', and object 'oss'."
      },
      {
        "type": "past",
        "sv": "Det milda vädret gynnade jordbruket i våras.",
        "en": "The mild weather favored farming last spring.",
        "chunks": [
          {
            "t": "Det milda vädret",
            "r": "S"
          },
          {
            "t": "gynnade",
            "r": "V"
          },
          {
            "t": "jordbruket",
            "r": "O"
          },
          {
            "t": "i våras",
            "r": "X"
          }
        ],
        "end": ".",
        "target": "gynnade",
        "no_target_reason": null,
        "tense": "past",
        "explain": "Group 1 past 'gynnade' sits in 2nd place after subject 'Det milda vädret'."
      },
      {
        "type": "perfect",
        "sv": "Samarbetet har gynnat båda sidor mycket.",
        "en": "The collaboration has benefited both sides a lot.",
        "chunks": [
          {
            "t": "Samarbetet",
            "r": "S"
          },
          {
            "t": "har",
            "r": "V"
          },
          {
            "t": "gynnat",
            "r": "v"
          },
          {
            "t": "båda sidor",
            "r": "O"
          },
          {
            "t": "mycket",
            "r": "X"
          }
        ],
        "end": ".",
        "target": "gynnat",
        "no_target_reason": null,
        "tense": "perfect",
        "explain": "Perfect tense pairs 'har' (2nd place) with Group 1 supine 'gynnat'."
      },
      {
        "type": "future",
        "sv": "Lägre priser kommer att gynna små familjer.",
        "en": "Lower prices will benefit small families.",
        "chunks": [
          {
            "t": "Lägre priser",
            "r": "S"
          },
          {
            "t": "kommer",
            "r": "V"
          },
          {
            "t": "att gynna",
            "r": "v"
          },
          {
            "t": "små familjer",
            "r": "O"
          }
        ],
        "end": ".",
        "target": "gynna",
        "no_target_reason": null,
        "tense": "future",
        "explain": "Prediction future uses 'kommer' (2nd place) + 'att gynna' (prices cannot plan, so 'kommer att')."
      },
      {
        "type": "bisats_neg",
        "sv": "Lukas menar att ändringen inte gynnar oss.",
        "en": "Lukas thinks that the change does not benefit us.",
        "chunks": [
          {
            "t": "Lukas",
            "r": "S",
            "pn": true
          },
          {
            "t": "menar",
            "r": "V"
          },
          {
            "t": "att",
            "r": "C"
          },
          {
            "t": "ändringen",
            "r": "S"
          },
          {
            "t": "inte",
            "r": "A"
          },
          {
            "t": "gynnar",
            "r": "V"
          },
          {
            "t": "oss",
            "r": "O"
          }
        ],
        "end": ".",
        "target": "gynnar",
        "no_target_reason": null,
        "tense": "present",
        "explain": "Main clause is V2 ('Lukas menar'). After 'att', BIFF order puts 'inte' before verb 'gynnar'."
      }
    ]
  },
  {
    "id": "hw0599",
    "rank": 1828,
    "lemma": "ifall",
    "pos": "subj",
    "cefr": "A2",
    "en": "in case, if",
    "en_more": [
      "whether",
      "just in case (utifall att)"
    ],
    "forms": {},
    "why_hard": "A subjunction that means 'in case' or 'if' (very natural in spoken Swedish instead of 'om'). Because it starts a subordinate clause, it triggers BIFF order ('inte' before the verb) — and if the 'ifall' clause comes first, the main clause flips to V2.",
    "hook": "'i' + 'fall' (case): literally 'in case' — just like English!",
    "false_friend": null,
    "sound": {
      "trap": null,
      "tip": "Stress on '-fall' with a short 'a' before double 'll': 'ee-FALL'.",
      "accent": 1
    },
    "sentences": [
      {
        "type": "subject_first",
        "sv": "Jag tar med en jacka ifall det blir kallt.",
        "en": "I am bringing a jacket in case it gets cold.",
        "chunks": [
          {
            "t": "Jag",
            "r": "S"
          },
          {
            "t": "tar",
            "r": "V"
          },
          {
            "t": "med",
            "r": "P"
          },
          {
            "t": "en jacka",
            "r": "O"
          },
          {
            "t": "ifall",
            "r": "C"
          },
          {
            "t": "det",
            "r": "S"
          },
          {
            "t": "blir",
            "r": "V"
          },
          {
            "t": "kallt",
            "r": "X"
          }
        ],
        "end": ".",
        "target": "ifall",
        "no_target_reason": null,
        "tense": "present",
        "explain": "Main clause is V2 ('Jag tar med en jacka'); subjunction 'ifall' ('in case') introduces the condition clause."
      },
      {
        "type": "object_first",
        "sv": "Paraplyet tar jag med ifall det regnar.",
        "en": "I am bringing the umbrella in case it rains.",
        "chunks": [
          {
            "t": "Paraplyet",
            "r": "O"
          },
          {
            "t": "tar",
            "r": "V"
          },
          {
            "t": "jag",
            "r": "S"
          },
          {
            "t": "med",
            "r": "P"
          },
          {
            "t": "ifall",
            "r": "C"
          },
          {
            "t": "det",
            "r": "S"
          },
          {
            "t": "regnar",
            "r": "V"
          }
        ],
        "end": ".",
        "target": "ifall",
        "no_target_reason": null,
        "tense": "present",
        "explain": "Object 'Paraplyet' fronts to 1st place (V2: 'tar jag'), and subjunction 'ifall' adds the condition."
      },
      {
        "type": "question",
        "sv": "Kan du ringa mig ifall du blir sen?",
        "en": "Can you call me if you are running late?",
        "chunks": [
          {
            "t": "Kan",
            "r": "V"
          },
          {
            "t": "du",
            "r": "S"
          },
          {
            "t": "ringa",
            "r": "v"
          },
          {
            "t": "mig",
            "r": "O"
          },
          {
            "t": "ifall",
            "r": "C"
          },
          {
            "t": "du",
            "r": "S"
          },
          {
            "t": "blir",
            "r": "V"
          },
          {
            "t": "sen",
            "r": "X"
          }
        ],
        "end": "?",
        "target": "ifall",
        "no_target_reason": null,
        "tense": "present",
        "explain": "Yes/no question opens with modal 'Kan' + subject 'du', followed by 'ifall du blir sen'."
      },
      {
        "type": "past",
        "sv": "Hon sparade kvittot ifall skorna inte passade.",
        "en": "She saved the receipt in case the shoes did not fit.",
        "chunks": [
          {
            "t": "Hon",
            "r": "S"
          },
          {
            "t": "sparade",
            "r": "V"
          },
          {
            "t": "kvittot",
            "r": "O"
          },
          {
            "t": "ifall",
            "r": "C"
          },
          {
            "t": "skorna",
            "r": "S"
          },
          {
            "t": "inte",
            "r": "A"
          },
          {
            "t": "passade",
            "r": "V"
          }
        ],
        "end": ".",
        "target": "ifall",
        "no_target_reason": null,
        "tense": "past",
        "explain": "Past-tense 'sparade' is 2nd after 'Hon'; after 'ifall', BIFF order puts 'inte' before past verb 'passade'."
      },
      {
        "type": "perfect",
        "sv": "Vi har köpt extra kaffe ifall fler kommer.",
        "en": "We have bought extra coffee in case more people come.",
        "chunks": [
          {
            "t": "Vi",
            "r": "S"
          },
          {
            "t": "har",
            "r": "V"
          },
          {
            "t": "köpt",
            "r": "v"
          },
          {
            "t": "extra kaffe",
            "r": "O"
          },
          {
            "t": "ifall",
            "r": "C"
          },
          {
            "t": "fler",
            "r": "S"
          },
          {
            "t": "kommer",
            "r": "V"
          }
        ],
        "end": ".",
        "target": "ifall",
        "no_target_reason": null,
        "tense": "perfect",
        "explain": "Perfect tense pairs 'har' (2nd place) with supine 'köpt'; 'ifall' introduces the 'in case' clause."
      },
      {
        "type": "future",
        "sv": "Jag ska skriva upp numret ifall jag glömmer det.",
        "en": "I am going to write down the number in case I forget it.",
        "chunks": [
          {
            "t": "Jag",
            "r": "S"
          },
          {
            "t": "ska",
            "r": "V"
          },
          {
            "t": "skriva",
            "r": "v"
          },
          {
            "t": "upp",
            "r": "P"
          },
          {
            "t": "numret",
            "r": "O"
          },
          {
            "t": "ifall",
            "r": "C"
          },
          {
            "t": "jag",
            "r": "S"
          },
          {
            "t": "glömmer",
            "r": "V"
          },
          {
            "t": "det",
            "r": "O"
          }
        ],
        "end": ".",
        "target": "ifall",
        "no_target_reason": null,
        "tense": "future",
        "explain": "Planned future uses 'ska' (2nd place) + infinitive 'skriva upp', followed by the 'ifall' clause."
      },
      {
        "type": "bisats_neg",
        "sv": "Säg till mig ifall bussen inte kommer i tid.",
        "en": "Let me know in case the bus does not come on time.",
        "chunks": [
          {
            "t": "Säg",
            "r": "V"
          },
          {
            "t": "till",
            "r": "P"
          },
          {
            "t": "mig",
            "r": "O"
          },
          {
            "t": "ifall",
            "r": "C"
          },
          {
            "t": "bussen",
            "r": "S"
          },
          {
            "t": "inte",
            "r": "A"
          },
          {
            "t": "kommer",
            "r": "V"
          },
          {
            "t": "i tid",
            "r": "X"
          }
        ],
        "end": ".",
        "target": "ifall",
        "no_target_reason": null,
        "tense": "present",
        "explain": "After subjunction 'ifall', BIFF order puts 'inte' directly before finite verb 'kommer'."
      }
    ]
  },
  {
    "id": "hw0600",
    "rank": 1829,
    "lemma": "oberoende",
    "pos": "adjective",
    "cefr": "A2",
    "en": "independent",
    "en_more": [
      "regardless of (oberoende av)",
      "impartial / unbiased"
    ],
    "forms": {
      "adj": {
        "utr": "oberoende",
        "neu": "oberoende",
        "pl_def": "oberoende",
        "comp": "mer oberoende",
        "sup": "mest oberoende"
      }
    },
    "why_hard": "No English look-alike, and because it ends in '-ende', it NEVER changes form for en, ett, or plural. Built from 'o-' (un-) + 'beroende' (dependent), and pairs with 'av' ('oberoende av' = independent of).",
    "hook": "'o-' (not) + 'beroende' (depending): not depending on anyone = independent.",
    "false_friend": null,
    "sound": {
      "trap": "long-short",
      "tip": "Stress on 'o-' (long 'oo'), then long 'oo' in '-ro-': 'OO-be-roo-en-de'.",
      "accent": 2
    },
    "sentences": [
      {
        "type": "subject_first",
        "sv": "Tidningen är helt oberoende av alla partier.",
        "en": "The newspaper is completely independent of all parties.",
        "chunks": [
          {
            "t": "Tidningen",
            "r": "S"
          },
          {
            "t": "är",
            "r": "V"
          },
          {
            "t": "helt oberoende",
            "r": "X"
          },
          {
            "t": "av alla partier",
            "r": "X"
          }
        ],
        "end": ".",
        "target": "oberoende",
        "no_target_reason": null,
        "tense": "present",
        "explain": "Subject 'Tidningen' is 1st, present verb 'är' is 2nd (V2), and 'oberoende av' means 'independent of'."
      },
      {
        "type": "object_first",
        "sv": "En oberoende granskning kräver vi nu.",
        "en": "We are demanding an independent review now.",
        "chunks": [
          {
            "t": "En oberoende granskning",
            "r": "O"
          },
          {
            "t": "kräver",
            "r": "V"
          },
          {
            "t": "vi",
            "r": "S"
          },
          {
            "t": "nu",
            "r": "X"
          }
        ],
        "end": ".",
        "target": "oberoende",
        "no_target_reason": null,
        "tense": "present",
        "explain": "Object 'En oberoende granskning' fronts to 1st place; V2 keeps 'kräver' 2nd and pushes subject 'vi' to 3rd."
      },
      {
        "type": "question",
        "sv": "Är den nya studien verkligen oberoende?",
        "en": "Is the new study really independent?",
        "chunks": [
          {
            "t": "Är",
            "r": "V"
          },
          {
            "t": "den nya studien",
            "r": "S"
          },
          {
            "t": "verkligen",
            "r": "A"
          },
          {
            "t": "oberoende",
            "r": "X"
          }
        ],
        "end": "?",
        "target": "oberoende",
        "no_target_reason": null,
        "tense": "present",
        "explain": "Yes/no question opens with verb 'Är' + subject 'den nya studien', followed by 'verkligen oberoende'."
      },
      {
        "type": "past",
        "sv": "Ett oberoende råd granskade hela rapporten.",
        "en": "An independent council reviewed the whole report.",
        "chunks": [
          {
            "t": "Ett oberoende råd",
            "r": "S"
          },
          {
            "t": "granskade",
            "r": "V"
          },
          {
            "t": "hela rapporten",
            "r": "O"
          }
        ],
        "end": ".",
        "target": "oberoende",
        "no_target_reason": null,
        "tense": "past",
        "explain": "Past-tense 'granskade' sits in 2nd place after ett-noun 'Ett oberoende råd' (no '-t' on '-ende' adjectives)."
      },
      {
        "type": "perfect",
        "sv": "Hon har blivit mer oberoende efter flytten.",
        "en": "She has become more independent after the move.",
        "chunks": [
          {
            "t": "Hon",
            "r": "S"
          },
          {
            "t": "har",
            "r": "V"
          },
          {
            "t": "blivit",
            "r": "v"
          },
          {
            "t": "mer oberoende",
            "r": "X"
          },
          {
            "t": "efter flytten",
            "r": "X"
          }
        ],
        "end": ".",
        "target": "oberoende",
        "no_target_reason": null,
        "tense": "perfect",
        "explain": "Perfect tense pairs 'har' (2nd place) with supine 'blivit'; comparative uses 'mer oberoende'."
      },
      {
        "type": "future",
        "sv": "Vi ska arbeta helt oberoende av varandra.",
        "en": "We are going to work completely independently of each other.",
        "chunks": [
          {
            "t": "Vi",
            "r": "S"
          },
          {
            "t": "ska",
            "r": "V"
          },
          {
            "t": "arbeta",
            "r": "v"
          },
          {
            "t": "helt oberoende",
            "r": "X"
          },
          {
            "t": "av varandra",
            "r": "X"
          }
        ],
        "end": ".",
        "target": "oberoende",
        "no_target_reason": null,
        "tense": "future",
        "explain": "Planned future uses 'ska' (2nd place) + infinitive 'arbeta'; 'oberoende' never changes for plural 'Vi'."
      },
      {
        "type": "bisats_neg",
        "sv": "Sofia säger att källan inte är oberoende.",
        "en": "Sofia says that the source is not independent.",
        "chunks": [
          {
            "t": "Sofia",
            "r": "S",
            "pn": true
          },
          {
            "t": "säger",
            "r": "V"
          },
          {
            "t": "att",
            "r": "C"
          },
          {
            "t": "källan",
            "r": "S"
          },
          {
            "t": "inte",
            "r": "A"
          },
          {
            "t": "är",
            "r": "V"
          },
          {
            "t": "oberoende",
            "r": "X"
          }
        ],
        "end": ".",
        "target": "oberoende",
        "no_target_reason": null,
        "tense": "present",
        "explain": "Main clause is V2 ('Sofia säger'). After 'att', BIFF order puts 'inte' before verb 'är'."
      }
    ]
  },
  {
    "id": "hw0601",
    "rank": 1833,
    "lemma": "upprepa",
    "pos": "verb",
    "cefr": "A2",
    "en": "to repeat",
    "en_more": [
      "to reiterate",
      "to recur (upprepa sig)"
    ],
    "forms": {
      "verb": {
        "inf": "upprepa",
        "pres": "upprepar",
        "past": "upprepade",
        "supine": "upprepat",
        "imper": "upprepa",
        "group": "1",
        "particle": null
      }
    },
    "why_hard": "No English look-alike (Swedish has 'repetera' for rehearsing/reviewing, but uses 'upprepa' for repeating words or actions). Regular Group 1 verb you hear constantly in class: 'Kan du upprepa det?'",
    "hook": "'upp' (up) + 'repa' (scratch/replay): replaying a line over again = to repeat.",
    "false_friend": null,
    "sound": {
      "trap": "long-short",
      "tip": "Stress on 'upp-' with short 'u', then long 'e' in '-re-': 'UPP-reh-par'.",
      "accent": 2
    },
    "sentences": [
      {
        "type": "subject_first",
        "sv": "Läraren upprepar meningen långsamt för klassen.",
        "en": "The teacher repeats the sentence slowly for the class.",
        "chunks": [
          {
            "t": "Läraren",
            "r": "S"
          },
          {
            "t": "upprepar",
            "r": "V"
          },
          {
            "t": "meningen",
            "r": "O"
          },
          {
            "t": "långsamt för klassen",
            "r": "X"
          }
        ],
        "end": ".",
        "target": "upprepar",
        "no_target_reason": null,
        "tense": "present",
        "explain": "Subject 'Läraren' is 1st, Group 1 present verb 'upprepar' is 2nd (V2), followed by object 'meningen'."
      },
      {
        "type": "object_first",
        "sv": "Det misstaget upprepar jag inte gärna.",
        "en": "I would rather not repeat that mistake.",
        "chunks": [
          {
            "t": "Det misstaget",
            "r": "O"
          },
          {
            "t": "upprepar",
            "r": "V"
          },
          {
            "t": "jag",
            "r": "S"
          },
          {
            "t": "inte gärna",
            "r": "A"
          }
        ],
        "end": ".",
        "target": "upprepar",
        "no_target_reason": null,
        "tense": "present",
        "explain": "Object 'Det misstaget' fronts to 1st place; V2 keeps 'upprepar' 2nd and pushes subject 'jag' to 3rd."
      },
      {
        "type": "question",
        "sv": "Kan du upprepa det sista ordet?",
        "en": "Can you repeat the last word?",
        "chunks": [
          {
            "t": "Kan",
            "r": "V"
          },
          {
            "t": "du",
            "r": "S"
          },
          {
            "t": "upprepa",
            "r": "v"
          },
          {
            "t": "det sista ordet",
            "r": "O"
          }
        ],
        "end": "?",
        "target": "upprepa",
        "no_target_reason": null,
        "tense": "present",
        "explain": "Yes/no question opens with modal 'Kan' + subject 'du', followed by bare infinitive 'upprepa'."
      },
      {
        "type": "past",
        "sv": "Hon upprepade frågan med en lugn röst.",
        "en": "She repeated the question in a calm voice.",
        "chunks": [
          {
            "t": "Hon",
            "r": "S"
          },
          {
            "t": "upprepade",
            "r": "V"
          },
          {
            "t": "frågan",
            "r": "O"
          },
          {
            "t": "med en lugn röst",
            "r": "X"
          }
        ],
        "end": ".",
        "target": "upprepade",
        "no_target_reason": null,
        "tense": "past",
        "explain": "Group 1 past 'upprepade' sits in 2nd place after subject 'Hon'."
      },
      {
        "type": "perfect",
        "sv": "Vi har upprepat övningen fem gånger i dag.",
        "en": "We have repeated the exercise five times today.",
        "chunks": [
          {
            "t": "Vi",
            "r": "S"
          },
          {
            "t": "har",
            "r": "V"
          },
          {
            "t": "upprepat",
            "r": "v"
          },
          {
            "t": "övningen",
            "r": "O"
          },
          {
            "t": "fem gånger i dag",
            "r": "X"
          }
        ],
        "end": ".",
        "target": "upprepat",
        "no_target_reason": null,
        "tense": "perfect",
        "explain": "Perfect tense pairs 'har' (2nd place) with Group 1 supine 'upprepat'."
      },
      {
        "type": "future",
        "sv": "Historien kommer inte att upprepa sig.",
        "en": "History will not repeat itself.",
        "chunks": [
          {
            "t": "Historien",
            "r": "S"
          },
          {
            "t": "kommer",
            "r": "V"
          },
          {
            "t": "inte",
            "r": "A"
          },
          {
            "t": "att upprepa",
            "r": "v"
          },
          {
            "t": "sig",
            "r": "O"
          }
        ],
        "end": ".",
        "target": "upprepa",
        "no_target_reason": null,
        "tense": "future",
        "explain": "Prediction future uses 'kommer' (2nd place) + 'inte' + 'att upprepa'; reflexive 'sig' means 'itself'."
      },
      {
        "type": "bisats_neg",
        "sv": "Henrik säger att han inte upprepar det igen.",
        "en": "Henrik says that he is not repeating it again.",
        "chunks": [
          {
            "t": "Henrik",
            "r": "S",
            "pn": true
          },
          {
            "t": "säger",
            "r": "V"
          },
          {
            "t": "att",
            "r": "C"
          },
          {
            "t": "han",
            "r": "S"
          },
          {
            "t": "inte",
            "r": "A"
          },
          {
            "t": "upprepar",
            "r": "V"
          },
          {
            "t": "det",
            "r": "O"
          },
          {
            "t": "igen",
            "r": "X"
          }
        ],
        "end": ".",
        "target": "upprepar",
        "no_target_reason": null,
        "tense": "present",
        "explain": "Main clause is V2 ('Henrik säger'). After 'att', BIFF order puts 'inte' before verb 'upprepar'."
      }
    ]
  },
  {
    "id": "hw0602",
    "rank": 1834,
    "lemma": "undervisning",
    "pos": "noun",
    "cefr": "A2",
    "en": "teaching, instruction, education",
    "en_more": [
      "classes / lessons (as a whole)",
      "tuition"
    ],
    "forms": {
      "noun": {
        "gender": "en",
        "indef_sg": "undervisning",
        "def_sg": "undervisningen",
        "indef_pl": null,
        "def_pl": null
      }
    },
    "why_hard": "No English look-alike, uncountable (no plural), and the standard word at SFI and schools for classroom teaching ('undervisningen börjar klockan nio').",
    "hook": "'under' + 'visa' (show): guiding and showing students the way = teaching / instruction.",
    "false_friend": null,
    "sound": {
      "trap": null,
      "tip": "Stress on 'un-' (short 'u') with secondary long 'i' in '-vis-': 'UN-der-vees-ning'.",
      "accent": 2
    },
    "sentences": [
      {
        "type": "subject_first",
        "sv": "Undervisningen på kursen är helt på svenska.",
        "en": "The teaching on the course is completely in Swedish.",
        "chunks": [
          {
            "t": "Undervisningen på kursen",
            "r": "S"
          },
          {
            "t": "är",
            "r": "V"
          },
          {
            "t": "helt på svenska",
            "r": "X"
          }
        ],
        "end": ".",
        "target": "Undervisningen",
        "no_target_reason": null,
        "tense": "present",
        "explain": "Definite en-noun phrase 'Undervisningen på kursen' is 1st, present verb 'är' is 2nd (V2)."
      },
      {
        "type": "object_first",
        "sv": "Bra undervisning uppskattar man alltid.",
        "en": "You always appreciate good teaching.",
        "chunks": [
          {
            "t": "Bra undervisning",
            "r": "O"
          },
          {
            "t": "uppskattar",
            "r": "V"
          },
          {
            "t": "man",
            "r": "S"
          },
          {
            "t": "alltid",
            "r": "A"
          }
        ],
        "end": ".",
        "target": "undervisning",
        "no_target_reason": null,
        "tense": "present",
        "explain": "Object 'Bra undervisning' fronts to 1st place; V2 keeps 'uppskattar' 2nd and pushes subject 'man' to 3rd."
      },
      {
        "type": "question",
        "sv": "När börjar undervisningen på måndag morgon?",
        "en": "When do classes start on Monday morning?",
        "chunks": [
          {
            "t": "När",
            "r": "Q"
          },
          {
            "t": "börjar",
            "r": "V"
          },
          {
            "t": "undervisningen",
            "r": "S"
          },
          {
            "t": "på måndag morgon",
            "r": "X"
          }
        ],
        "end": "?",
        "target": "undervisningen",
        "no_target_reason": null,
        "tense": "present",
        "explain": "Question word 'När' is 1st, verb 'börjar' is 2nd (V2), and definite subject 'undervisningen' is 3rd."
      },
      {
        "type": "past",
        "sv": "Skolan gav extra undervisning i matematik.",
        "en": "The school provided extra instruction in mathematics.",
        "chunks": [
          {
            "t": "Skolan",
            "r": "S"
          },
          {
            "t": "gav",
            "r": "V"
          },
          {
            "t": "extra undervisning",
            "r": "O"
          },
          {
            "t": "i matematik",
            "r": "X"
          }
        ],
        "end": ".",
        "target": "undervisning",
        "no_target_reason": null,
        "tense": "past",
        "explain": "Irregular past 'gav' sits in 2nd place after 'Skolan', followed by uncountable 'extra undervisning'."
      },
      {
        "type": "perfect",
        "sv": "Undervisningen har skett på distans i veckan.",
        "en": "Classes have taken place remotely this week.",
        "chunks": [
          {
            "t": "Undervisningen",
            "r": "S"
          },
          {
            "t": "har",
            "r": "V"
          },
          {
            "t": "skett",
            "r": "v"
          },
          {
            "t": "på distans",
            "r": "X"
          },
          {
            "t": "i veckan",
            "r": "X"
          }
        ],
        "end": ".",
        "target": "Undervisningen",
        "no_target_reason": null,
        "tense": "perfect",
        "explain": "Perfect tense pairs 'har' (2nd place) with supine 'skett' (from 'ske', to take place)."
      },
      {
        "type": "future",
        "sv": "Vi ska få mer muntlig undervisning i höst.",
        "en": "We are going to get more spoken instruction this autumn.",
        "chunks": [
          {
            "t": "Vi",
            "r": "S"
          },
          {
            "t": "ska",
            "r": "V"
          },
          {
            "t": "få",
            "r": "v"
          },
          {
            "t": "mer muntlig undervisning",
            "r": "O"
          },
          {
            "t": "i höst",
            "r": "X"
          }
        ],
        "end": ".",
        "target": "undervisning",
        "no_target_reason": null,
        "tense": "future",
        "explain": "Planned future uses 'ska' (2nd place) + infinitive 'få', followed by en-noun 'muntlig undervisning'."
      },
      {
        "type": "bisats_neg",
        "sv": "Ali tycker att undervisningen inte går för fort.",
        "en": "Ali thinks that the instruction does not move too fast.",
        "chunks": [
          {
            "t": "Ali",
            "r": "S",
            "pn": true
          },
          {
            "t": "tycker",
            "r": "V"
          },
          {
            "t": "att",
            "r": "C"
          },
          {
            "t": "undervisningen",
            "r": "S"
          },
          {
            "t": "inte",
            "r": "A"
          },
          {
            "t": "går",
            "r": "V"
          },
          {
            "t": "för fort",
            "r": "X"
          }
        ],
        "end": ".",
        "target": "undervisningen",
        "no_target_reason": null,
        "tense": "present",
        "explain": "Main clause is V2 ('Ali tycker'). After 'att', BIFF order puts 'inte' before verb 'går'."
      }
    ]
  },
  {
    "id": "hw0603",
    "rank": 1836,
    "lemma": "förutsätta",
    "pos": "verb",
    "cefr": "A2",
    "en": "to assume, presuppose, require",
    "en_more": [
      "to take for granted",
      "to depend on (as a precondition)"
    ],
    "forms": {
      "verb": {
        "inf": "förutsätta",
        "pres": "förutsätter",
        "past": "förutsatte",
        "supine": "förutsatt",
        "imper": "förutsätt",
        "group": "irregular",
        "particle": null
      }
    },
    "why_hard": "No English look-alike, follows irregular 'sätta' (förutsätta → förutsatte → förutsatt), and covers both 'assume' ('Jag förutsätter att...') and 'require as a condition' ('Jobbet förutsätter körkort').",
    "hook": "'förut' (beforehand) + 'sätta' (set): setting a condition beforehand = assume or require.",
    "false_friend": null,
    "sound": {
      "trap": "long-short",
      "tip": "Stress on 'för-' (long 'ö'), short 'ä' in '-sätter' and short 'a' in '-satte/-satt'.",
      "accent": 2
    },
    "sentences": [
      {
        "type": "subject_first",
        "sv": "Jag förutsätter att alla kommer i tid.",
        "en": "I assume that everyone will arrive on time.",
        "chunks": [
          {
            "t": "Jag",
            "r": "S"
          },
          {
            "t": "förutsätter",
            "r": "V"
          },
          {
            "t": "att alla kommer i tid",
            "r": "O"
          }
        ],
        "end": ".",
        "target": "förutsätter",
        "no_target_reason": null,
        "tense": "present",
        "explain": "Subject 'Jag' is 1st, present verb 'förutsätter' is 2nd (V2), followed by the 'att' clause."
      },
      {
        "type": "object_first",
        "sv": "Ett gott samarbete förutsätter vi från början.",
        "en": "We assume good collaboration from the start.",
        "chunks": [
          {
            "t": "Ett gott samarbete",
            "r": "O"
          },
          {
            "t": "förutsätter",
            "r": "V"
          },
          {
            "t": "vi",
            "r": "S"
          },
          {
            "t": "från början",
            "r": "X"
          }
        ],
        "end": ".",
        "target": "förutsätter",
        "no_target_reason": null,
        "tense": "present",
        "explain": "Object 'Ett gott samarbete' fronts to 1st place; V2 keeps 'förutsätter' 2nd and pushes subject 'vi' to 3rd."
      },
      {
        "type": "question",
        "sv": "Förutsätter kursen att man kan grunderna?",
        "en": "Does the course require that you know the basics?",
        "chunks": [
          {
            "t": "Förutsätter",
            "r": "V"
          },
          {
            "t": "kursen",
            "r": "S"
          },
          {
            "t": "att man kan grunderna",
            "r": "O"
          }
        ],
        "end": "?",
        "target": "Förutsätter",
        "no_target_reason": null,
        "tense": "present",
        "explain": "Yes/no question opens with verb 'Förutsätter' (here meaning 'requires') + subject 'kursen'."
      },
      {
        "type": "past",
        "sv": "Vi förutsatte att mötet var på kontoret.",
        "en": "We assumed that the meeting was at the office.",
        "chunks": [
          {
            "t": "Vi",
            "r": "S"
          },
          {
            "t": "förutsatte",
            "r": "V"
          },
          {
            "t": "att mötet var på kontoret",
            "r": "O"
          }
        ],
        "end": ".",
        "target": "förutsatte",
        "no_target_reason": null,
        "tense": "past",
        "explain": "Irregular past 'förutsatte' (like 'satte') sits in 2nd place after subject 'Vi'."
      },
      {
        "type": "perfect",
        "sv": "Han har hela tiden förutsatt att vi hjälps åt.",
        "en": "He has assumed the whole time that we will help each other.",
        "chunks": [
          {
            "t": "Han",
            "r": "S"
          },
          {
            "t": "har",
            "r": "V"
          },
          {
            "t": "hela tiden",
            "r": "X"
          },
          {
            "t": "förutsatt",
            "r": "v"
          },
          {
            "t": "att vi hjälps åt",
            "r": "O"
          }
        ],
        "end": ".",
        "target": "förutsatt",
        "no_target_reason": null,
        "tense": "perfect",
        "explain": "Perfect tense pairs 'har' (2nd place) with irregular supine 'förutsatt' (like 'satt')."
      },
      {
        "type": "future",
        "sv": "Arbetet kommer att förutsätta ett nära samarbete.",
        "en": "The work will require close collaboration.",
        "chunks": [
          {
            "t": "Arbetet",
            "r": "S"
          },
          {
            "t": "kommer",
            "r": "V"
          },
          {
            "t": "att förutsätta",
            "r": "v"
          },
          {
            "t": "ett nära samarbete",
            "r": "O"
          }
        ],
        "end": ".",
        "target": "förutsätta",
        "no_target_reason": null,
        "tense": "future",
        "explain": "Prediction future uses 'kommer' (2nd place) + 'att förutsätta' (here meaning 'require')."
      },
      {
        "type": "bisats_neg",
        "sv": "Maja säger att hon inte förutsätter någonting.",
        "en": "Maja says that she does not assume anything.",
        "chunks": [
          {
            "t": "Maja",
            "r": "S",
            "pn": true
          },
          {
            "t": "säger",
            "r": "V"
          },
          {
            "t": "att",
            "r": "C"
          },
          {
            "t": "hon",
            "r": "S"
          },
          {
            "t": "inte",
            "r": "A"
          },
          {
            "t": "förutsätter",
            "r": "V"
          },
          {
            "t": "någonting",
            "r": "O"
          }
        ],
        "end": ".",
        "target": "förutsätter",
        "no_target_reason": null,
        "tense": "present",
        "explain": "Main clause is V2 ('Maja säger'). After 'att', BIFF order puts 'inte' before verb 'förutsätter'."
      }
    ]
  },
  {
    "id": "hw0604",
    "rank": 1837,
    "lemma": "replik",
    "pos": "noun",
    "cefr": "A2",
    "en": "line (in a play), reply",
    "en_more": [
      "spoken line (in a film)",
      "rebuttal / response (in debate)"
    ],
    "forms": {
      "noun": {
        "gender": "en",
        "indef_sg": "replik",
        "def_sg": "repliken",
        "indef_pl": "repliker",
        "def_pl": "replikerna"
      }
    },
    "why_hard": "A classic false friend: 'replik' looks like 'replica', but means a spoken line in a play/film or a reply in a debate! (A replica is 'kopia' or 'replika'.)",
    "hook": "Not a replica — think of 'REPLY-k': a spoken reply in a debate or a line spoken on stage.",
    "false_friend": {
      "looks_like": "replica",
      "actually": "line (in a play/film) or reply (in a debate)"
    },
    "sound": {
      "trap": "long-short",
      "tip": "Stress on the second syllable '-lik' with a long 'i': 're-PLEEK', plural 're-PLEE-ker'.",
      "accent": 1
    },
    "sentences": [
      {
        "type": "subject_first",
        "sv": "Den första repliken i filmen är väldigt rolig.",
        "en": "The first line in the film is very funny.",
        "chunks": [
          {
            "t": "Den första repliken i filmen",
            "r": "S"
          },
          {
            "t": "är",
            "r": "V"
          },
          {
            "t": "väldigt rolig",
            "r": "X"
          }
        ],
        "end": ".",
        "target": "repliken",
        "no_target_reason": null,
        "tense": "present",
        "explain": "Definite en-noun phrase 'Den första repliken i filmen' is 1st, present verb 'är' is 2nd (V2)."
      },
      {
        "type": "object_first",
        "sv": "Den långa repliken övar hon på hemma.",
        "en": "She is practicing that long line at home.",
        "chunks": [
          {
            "t": "Den långa repliken",
            "r": "O"
          },
          {
            "t": "övar",
            "r": "V"
          },
          {
            "t": "hon",
            "r": "S"
          },
          {
            "t": "på",
            "r": "P"
          },
          {
            "t": "hemma",
            "r": "X"
          }
        ],
        "end": ".",
        "target": "repliken",
        "no_target_reason": null,
        "tense": "present",
        "explain": "Definite object 'Den långa repliken' fronts to 1st place; V2 keeps 'övar' 2nd and pushes subject 'hon' to 3rd."
      },
      {
        "type": "question",
        "sv": "Kommer du ihåg alla dina repliker?",
        "en": "Do you remember all your lines?",
        "chunks": [
          {
            "t": "Kommer",
            "r": "V"
          },
          {
            "t": "du",
            "r": "S"
          },
          {
            "t": "ihåg",
            "r": "P"
          },
          {
            "t": "alla dina repliker",
            "r": "O"
          }
        ],
        "end": "?",
        "target": "repliker",
        "no_target_reason": null,
        "tense": "present",
        "explain": "Yes/no question opens with verb 'Kommer' + subject 'du' + particle 'ihåg'; plural 'repliker' takes '-er'."
      },
      {
        "type": "past",
        "sv": "Politikern begärde replik under debatten.",
        "en": "The politician asked for a reply during the debate.",
        "chunks": [
          {
            "t": "Politikern",
            "r": "S"
          },
          {
            "t": "begärde",
            "r": "V"
          },
          {
            "t": "replik",
            "r": "O"
          },
          {
            "t": "under debatten",
            "r": "X"
          }
        ],
        "end": ".",
        "target": "replik",
        "no_target_reason": null,
        "tense": "past",
        "explain": "Past-tense 'begärde' sits in 2nd place after 'Politikern'; here 'replik' means 'reply / right of reply'."
      },
      {
        "type": "perfect",
        "sv": "Skådespelaren har lärt sig alla replikerna utantill.",
        "en": "The actor has learned all the lines by heart.",
        "chunks": [
          {
            "t": "Skådespelaren",
            "r": "S"
          },
          {
            "t": "har",
            "r": "V"
          },
          {
            "t": "lärt",
            "r": "v"
          },
          {
            "t": "sig",
            "r": "O"
          },
          {
            "t": "alla replikerna",
            "r": "O"
          },
          {
            "t": "utantill",
            "r": "X"
          }
        ],
        "end": ".",
        "target": "replikerna",
        "no_target_reason": null,
        "tense": "perfect",
        "explain": "Perfect tense pairs 'har' (2nd place) with supine 'lärt' + reflexive 'sig', followed by definite plural 'replikerna'."
      },
      {
        "type": "future",
        "sv": "Vi ska läsa igenom replikerna tillsammans i kväll.",
        "en": "We are going to read through the lines together tonight.",
        "chunks": [
          {
            "t": "Vi",
            "r": "S"
          },
          {
            "t": "ska",
            "r": "V"
          },
          {
            "t": "läsa",
            "r": "v"
          },
          {
            "t": "igenom",
            "r": "P"
          },
          {
            "t": "replikerna",
            "r": "O"
          },
          {
            "t": "tillsammans i kväll",
            "r": "X"
          }
        ],
        "end": ".",
        "target": "replikerna",
        "no_target_reason": null,
        "tense": "future",
        "explain": "Planned future uses 'ska' (2nd place) + infinitive 'läsa igenom', followed by 'replikerna'."
      },
      {
        "type": "bisats_neg",
        "sv": "Emma sa att hon inte har någon replik i scenen.",
        "en": "Emma said that she does not have any line in the scene.",
        "chunks": [
          {
            "t": "Emma",
            "r": "S",
            "pn": true
          },
          {
            "t": "sa",
            "r": "V"
          },
          {
            "t": "att",
            "r": "C"
          },
          {
            "t": "hon",
            "r": "S"
          },
          {
            "t": "inte",
            "r": "A"
          },
          {
            "t": "har",
            "r": "V"
          },
          {
            "t": "någon replik",
            "r": "O"
          },
          {
            "t": "i scenen",
            "r": "X"
          }
        ],
        "end": ".",
        "target": "replik",
        "no_target_reason": null,
        "tense": "present",
        "explain": "Main clause is V2 ('Emma sa'). After 'att', BIFF order puts 'inte' before verb 'har'."
      }
    ]
  },
  {
    "id": "hw0605",
    "rank": 1839,
    "lemma": "snitt",
    "pos": "noun",
    "cefr": "A2",
    "en": "average; cut, incision",
    "en_more": [
      "on average (i snitt)",
      "cross-section / style of cut"
    ],
    "forms": {
      "noun": {
        "gender": "ett",
        "indef_sg": "snitt",
        "def_sg": "snittet",
        "indef_pl": "snitt",
        "def_pl": "snitten"
      }
    },
    "why_hard": "No English look-alike, an 'ett' noun with identical singular and indefinite plural, and short for 'genomsnitt' (average). Swedes say 'i snitt' ('on average') all the time in everyday numbers.",
    "hook": "Short for 'genom-snitt' (cut through the middle = average): 'i snitt' = on average.",
    "false_friend": null,
    "sound": {
      "trap": null,
      "tip": "Short 'i' before double 'tt': pronounced crisply as 'snitt', definite 'SNIT-tet'.",
      "accent": 1
    },
    "sentences": [
      {
        "type": "subject_first",
        "sv": "Jag sover i snitt sju timmar per natt.",
        "en": "I sleep seven hours a night on average.",
        "chunks": [
          {
            "t": "Jag",
            "r": "S"
          },
          {
            "t": "sover",
            "r": "V"
          },
          {
            "t": "i snitt",
            "r": "X"
          },
          {
            "t": "sju timmar per natt",
            "r": "X"
          }
        ],
        "end": ".",
        "target": "snitt",
        "no_target_reason": null,
        "tense": "present",
        "explain": "Subject 'Jag' is 1st, present verb 'sover' is 2nd (V2), and fixed phrase 'i snitt' means 'on average'."
      },
      {
        "type": "object_first",
        "sv": "I snitt lägger vi två timmar på resor.",
        "en": "On average, we spend two hours on commuting.",
        "chunks": [
          {
            "t": "I snitt",
            "r": "F"
          },
          {
            "t": "lägger",
            "r": "V"
          },
          {
            "t": "vi",
            "r": "S"
          },
          {
            "t": "två timmar",
            "r": "O"
          },
          {
            "t": "på resor",
            "r": "X"
          }
        ],
        "end": ".",
        "target": "snitt",
        "no_target_reason": null,
        "tense": "present",
        "explain": "Phrase 'I snitt' ('on average') fronts to 1st place; V2 keeps 'lägger' 2nd and pushes subject 'vi' to 3rd."
      },
      {
        "type": "question",
        "sv": "Hur mycket kostar en lunch i snitt här?",
        "en": "How much does a lunch cost on average here?",
        "chunks": [
          {
            "t": "Hur mycket",
            "r": "Q"
          },
          {
            "t": "kostar",
            "r": "V"
          },
          {
            "t": "en lunch",
            "r": "S"
          },
          {
            "t": "i snitt här",
            "r": "X"
          }
        ],
        "end": "?",
        "target": "snitt",
        "no_target_reason": null,
        "tense": "present",
        "explain": "Question phrase 'Hur mycket' is 1st, verb 'kostar' is 2nd (V2), and subject 'en lunch' is 3rd."
      },
      {
        "type": "past",
        "sv": "Läkaren gjorde ett litet snitt i huden.",
        "en": "The doctor made a small incision in the skin.",
        "chunks": [
          {
            "t": "Läkaren",
            "r": "S"
          },
          {
            "t": "gjorde",
            "r": "V"
          },
          {
            "t": "ett litet snitt",
            "r": "O"
          },
          {
            "t": "i huden",
            "r": "X"
          }
        ],
        "end": ".",
        "target": "snitt",
        "no_target_reason": null,
        "tense": "past",
        "explain": "Irregular past 'gjorde' sits in 2nd place after 'Läkaren'; here ett-noun 'ett litet snitt' means 'incision / cut'."
      },
      {
        "type": "perfect",
        "sv": "Priserna har legat över snittet hela året.",
        "en": "Prices have been above average all year.",
        "chunks": [
          {
            "t": "Priserna",
            "r": "S"
          },
          {
            "t": "har",
            "r": "V"
          },
          {
            "t": "legat",
            "r": "v"
          },
          {
            "t": "över snittet",
            "r": "X"
          },
          {
            "t": "hela året",
            "r": "X"
          }
        ],
        "end": ".",
        "target": "snittet",
        "no_target_reason": null,
        "tense": "perfect",
        "explain": "Perfect tense pairs 'har' (2nd place) with supine 'legat'; definite ett-noun 'snittet' means 'the average'."
      },
      {
        "type": "future",
        "sv": "Snittet kommer att sjunka efter de nya proven.",
        "en": "The average will drop after the new tests.",
        "chunks": [
          {
            "t": "Snittet",
            "r": "S"
          },
          {
            "t": "kommer",
            "r": "V"
          },
          {
            "t": "att sjunka",
            "r": "v"
          },
          {
            "t": "efter de nya proven",
            "r": "X"
          }
        ],
        "end": ".",
        "target": "Snittet",
        "no_target_reason": null,
        "tense": "future",
        "explain": "Prediction future uses 'kommer' (2nd place) + 'att sjunka' after definite subject 'Snittet'."
      },
      {
        "type": "bisats_neg",
        "sv": "Sara sa att hon inte känner till snittet än.",
        "en": "Sara said that she does not know the average yet.",
        "chunks": [
          {
            "t": "Sara",
            "r": "S",
            "pn": true
          },
          {
            "t": "sa",
            "r": "V"
          },
          {
            "t": "att",
            "r": "C"
          },
          {
            "t": "hon",
            "r": "S"
          },
          {
            "t": "inte",
            "r": "A"
          },
          {
            "t": "känner",
            "r": "V"
          },
          {
            "t": "till",
            "r": "P"
          },
          {
            "t": "snittet",
            "r": "O"
          },
          {
            "t": "än",
            "r": "X"
          }
        ],
        "end": ".",
        "target": "snittet",
        "no_target_reason": null,
        "tense": "present",
        "explain": "Main clause is V2 ('Sara sa'). After 'att', BIFF puts 'inte' before verb 'känner', keeping particle 'till' after it."
      }
    ]
  },
  {
    "id": "hw0606",
    "rank": 1841,
    "lemma": "överhuvudtaget",
    "pos": "adverb",
    "cefr": "A2",
    "en": "at all, whatsoever",
    "en_more": [
      "in general",
      "even (in questions)"
    ],
    "forms": {},
    "why_hard": "A famous 15-letter Swedish mouthful (literally 'over the head taken') that simply means 'at all'. Like English 'at all', it is mainly used in negative sentences ('inte ... överhuvudtaget') and questions.",
    "hook": "'över' (over) + 'huvud' (head) + 'taget' (taken) = taking everything over the top = 'at all / whatsoever'.",
    "false_friend": null,
    "sound": {
      "trap": null,
      "tip": "Main stress near the end on '-ta-' (long 'a'): 'ö-ver-hu-vud-TAH-get' (often shortened in speech to 'ö-ver-hu-ve-TAH-get').",
      "accent": 2
    },
    "sentences": [
      {
        "type": "subject_first",
        "sv": "Jag förstår inte den här texten överhuvudtaget.",
        "en": "I do not understand this text at all.",
        "chunks": [
          {
            "t": "Jag",
            "r": "S"
          },
          {
            "t": "förstår",
            "r": "V"
          },
          {
            "t": "inte",
            "r": "A"
          },
          {
            "t": "den här texten",
            "r": "O"
          },
          {
            "t": "överhuvudtaget",
            "r": "A"
          }
        ],
        "end": ".",
        "target": "överhuvudtaget",
        "no_target_reason": null,
        "tense": "present",
        "explain": "Subject 'Jag' is 1st, present verb 'förstår' is 2nd (V2), 'inte' follows, and 'överhuvudtaget' emphasizes 'at all' at the end."
      },
      {
        "type": "object_first",
        "sv": "Det problemet tänker jag inte på överhuvudtaget.",
        "en": "I do not think about that problem at all.",
        "chunks": [
          {
            "t": "Det problemet",
            "r": "O"
          },
          {
            "t": "tänker",
            "r": "V"
          },
          {
            "t": "jag",
            "r": "S"
          },
          {
            "t": "inte",
            "r": "A"
          },
          {
            "t": "på",
            "r": "P"
          },
          {
            "t": "överhuvudtaget",
            "r": "A"
          }
        ],
        "end": ".",
        "target": "överhuvudtaget",
        "no_target_reason": null,
        "tense": "present",
        "explain": "Object 'Det problemet' fronts to 1st place; V2 keeps 'tänker' 2nd, pushes 'jag' 3rd, and 'överhuvudtaget' lands at the end."
      },
      {
        "type": "question",
        "sv": "Går det överhuvudtaget att parkera här?",
        "en": "Is it even possible to park here at all?",
        "chunks": [
          {
            "t": "Går",
            "r": "V"
          },
          {
            "t": "det",
            "r": "S"
          },
          {
            "t": "överhuvudtaget",
            "r": "A"
          },
          {
            "t": "att parkera här",
            "r": "X"
          }
        ],
        "end": "?",
        "target": "överhuvudtaget",
        "no_target_reason": null,
        "tense": "present",
        "explain": "Yes/no question opens with verb 'Går' + dummy subject 'det', followed by 'överhuvudtaget' ('at all / even')."
      },
      {
        "type": "past",
        "sv": "Han sov inte överhuvudtaget i natt.",
        "en": "He did not sleep at all last night.",
        "chunks": [
          {
            "t": "Han",
            "r": "S"
          },
          {
            "t": "sov",
            "r": "V"
          },
          {
            "t": "inte",
            "r": "A"
          },
          {
            "t": "överhuvudtaget",
            "r": "A"
          },
          {
            "t": "i natt",
            "r": "X"
          }
        ],
        "end": ".",
        "target": "överhuvudtaget",
        "no_target_reason": null,
        "tense": "past",
        "explain": "Irregular past 'sov' sits in 2nd place after 'Han', followed by 'inte' and 'överhuvudtaget'."
      },
      {
        "type": "perfect",
        "sv": "Vi har inte hört från honom överhuvudtaget.",
        "en": "We have not heard from him at all.",
        "chunks": [
          {
            "t": "Vi",
            "r": "S"
          },
          {
            "t": "har",
            "r": "V"
          },
          {
            "t": "inte",
            "r": "A"
          },
          {
            "t": "hört",
            "r": "v"
          },
          {
            "t": "från honom",
            "r": "X"
          },
          {
            "t": "överhuvudtaget",
            "r": "A"
          }
        ],
        "end": ".",
        "target": "överhuvudtaget",
        "no_target_reason": null,
        "tense": "perfect",
        "explain": "Perfect tense pairs 'har' (2nd place) with supine 'hört', and 'överhuvudtaget' reinforces 'inte' at the end."
      },
      {
        "type": "future",
        "sv": "Det kommer inte att märkas överhuvudtaget.",
        "en": "It will not be noticeable at all.",
        "chunks": [
          {
            "t": "Det",
            "r": "S"
          },
          {
            "t": "kommer",
            "r": "V"
          },
          {
            "t": "inte",
            "r": "A"
          },
          {
            "t": "att märkas",
            "r": "v"
          },
          {
            "t": "överhuvudtaget",
            "r": "A"
          }
        ],
        "end": ".",
        "target": "överhuvudtaget",
        "no_target_reason": null,
        "tense": "future",
        "explain": "Prediction future uses 'kommer' (2nd place) + 'inte' + 'att märkas', ending with 'överhuvudtaget'."
      },
      {
        "type": "bisats_neg",
        "sv": "Jonas sa att han inte hann äta överhuvudtaget.",
        "en": "Jonas said that he did not have time to eat at all.",
        "chunks": [
          {
            "t": "Jonas",
            "r": "S",
            "pn": true
          },
          {
            "t": "sa",
            "r": "V"
          },
          {
            "t": "att",
            "r": "C"
          },
          {
            "t": "han",
            "r": "S"
          },
          {
            "t": "inte",
            "r": "A"
          },
          {
            "t": "hann",
            "r": "V"
          },
          {
            "t": "äta",
            "r": "v"
          },
          {
            "t": "överhuvudtaget",
            "r": "A"
          }
        ],
        "end": ".",
        "target": "överhuvudtaget",
        "no_target_reason": null,
        "tense": "past",
        "explain": "Main clause is V2 ('Jonas sa'). After 'att', BIFF order puts 'inte' before past verb 'hann'."
      }
    ]
  }
]);
