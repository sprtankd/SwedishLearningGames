(window.HARD_WORDS = window.HARD_WORDS || []).push(...[
  {
    "id": "hw0001",
    "rank": 37,
    "lemma": "ju",
    "pos": "adverb",
    "cefr": "A2",
    "en": "you know, of course",
    "en_more": ["as we both know", "after all"],
    "forms": {},
    "why_hard": "English has no single word for ju. Swedes drop it into sentences to mean 'as we both know', and it sits in the adverb slot right after the verb.",
    "hook": "Think 'ju = you know' — a friendly nudge that the listener already agrees.",
    "false_friend": null,
    "sound": {
      "trap": null,
      "tip": "Say 'yoo' with tight, rounded lips — Swedish j always sounds like English y.",
      "accent": 1
    },
    "sentences": [
      {
        "type": "subject_first",
        "sv": "Det är ju ganska kallt idag.",
        "en": "It is quite cold today, you know.",
        "chunks": [
          { "t": "Det", "r": "S" },
          { "t": "är", "r": "V" },
          { "t": "ju", "r": "A" },
          { "t": "ganska kallt", "r": "X" },
          { "t": "idag", "r": "X" }
        ],
        "end": ".",
        "target": "ju",
        "no_target_reason": null,
        "tense": "present",
        "explain": "Normal main clause: subject 'Det' is 1st, verb 'är' is 2nd (V2), and sentence adverb 'ju' sits right after the verb."
      },
      {
        "type": "object_first",
        "sv": "Idag är det ju väldigt lugnt här.",
        "en": "Today it is very calm here, you know.",
        "chunks": [
          { "t": "Idag", "r": "F" },
          { "t": "är", "r": "V" },
          { "t": "det", "r": "S" },
          { "t": "ju", "r": "A" },
          { "t": "väldigt lugnt", "r": "X" },
          { "t": "här", "r": "X" }
        ],
        "end": ".",
        "target": "ju",
        "no_target_reason": null,
        "tense": "present",
        "explain": "'ju' cannot take an object, so time word 'Idag' takes 1st place. V2 forces verb 'är' to stay 2nd, pushing subject 'det' behind it."
      },
      {
        "type": "question",
        "sv": "Kommer du till mötet i morgon?",
        "en": "Are you coming to the meeting tomorrow?",
        "chunks": [
          { "t": "Kommer", "r": "V" },
          { "t": "du", "r": "S" },
          { "t": "till mötet", "r": "X" },
          { "t": "i morgon", "r": "X" }
        ],
        "end": "?",
        "target": null,
        "no_target_reason": "ju is never used in questions, so this question shows the pattern without it.",
        "tense": "present",
        "explain": "Yes/no question: the finite verb 'Kommer' jumps to 1st place, followed directly by the subject 'du'."
      },
      {
        "type": "past",
        "sv": "Vi bodde ju nära stationen förut.",
        "en": "We lived near the station before, you know.",
        "chunks": [
          { "t": "Vi", "r": "S" },
          { "t": "bodde", "r": "V" },
          { "t": "ju", "r": "A" },
          { "t": "nära stationen", "r": "X" },
          { "t": "förut", "r": "X" }
        ],
        "end": ".",
        "target": "ju",
        "no_target_reason": null,
        "tense": "past",
        "explain": "Past tense (preteritum): 'bo' adds '-dde' to make 'bodde' in 2nd place (V2), and 'ju' sits right after the verb."
      },
      {
        "type": "perfect",
        "sv": "Du har ju redan läst den boken.",
        "en": "You have already read that book, you know.",
        "chunks": [
          { "t": "Du", "r": "S" },
          { "t": "har", "r": "V" },
          { "t": "ju", "r": "A" },
          { "t": "redan", "r": "A" },
          { "t": "läst", "r": "v" },
          { "t": "den boken", "r": "O" }
        ],
        "end": ".",
        "target": "ju",
        "no_target_reason": null,
        "tense": "perfect",
        "explain": "Perfect tense uses 'har' (2nd place) + supine 'läst'. Adverbs 'ju' and 'redan' sit between 'har' and 'läst'."
      },
      {
        "type": "future",
        "sv": "Vi ska ju träffas efter jobbet.",
        "en": "We are going to meet after work, you know.",
        "chunks": [
          { "t": "Vi", "r": "S" },
          { "t": "ska", "r": "V" },
          { "t": "ju", "r": "A" },
          { "t": "träffas", "r": "v" },
          { "t": "efter jobbet", "r": "X" }
        ],
        "end": ".",
        "target": "ju",
        "no_target_reason": null,
        "tense": "future",
        "explain": "Future with 'ska' + infinitive 'träffas'. Helping verb 'ska' holds 2nd place (V2), with 'ju' directly after it."
      },
      {
        "type": "bisats_neg",
        "sv": "Vi stannar hemma eftersom tåget ju inte går.",
        "en": "We are staying home since the train isn't running, you know.",
        "chunks": [
          { "t": "Vi", "r": "S" },
          { "t": "stannar", "r": "V" },
          { "t": "hemma", "r": "X" },
          { "t": "eftersom", "r": "C" },
          { "t": "tåget", "r": "S" },
          { "t": "ju", "r": "A" },
          { "t": "inte", "r": "A" },
          { "t": "går", "r": "V" }
        ],
        "end": ".",
        "target": "ju",
        "no_target_reason": null,
        "tense": "present",
        "explain": "Main clause follows V2 ('Vi stannar'). After 'eftersom' (BIFF rule), subject 'tåget' comes first, then 'ju' and 'inte' before verb 'går'."
      }
    ]
  },
  {
    "id": "hw0002",
    "rank": 142,
    "lemma": "hålla med",
    "pos": "verb",
    "cefr": "B1",
    "en": "to agree",
    "en_more": ["to share someone's opinion"],
    "forms": {
      "verb": {
        "inf": "hålla med",
        "pres": "håller med",
        "past": "höll med",
        "supine": "hållit med",
        "imper": "håll med",
        "group": "4",
        "particle": "med"
      }
    },
    "why_hard": "Literally 'hold with', it is a particle verb: the small word 'med' carries the stress and changes the meaning to 'agree'. Also 'hålla' is irregular (höll, hållit).",
    "hook": "Imagine holding hands WITH someone because you agree — stress the 'MED'!",
    "false_friend": {
      "looks_like": "hold with (physically)",
      "actually": "to agree with someone"
    },
    "sound": {
      "trap": "long-short",
      "tip": "Short 'å' before double 'll' in hålla, and put the main spoken stress on the particle 'med'.",
      "accent": 2
    },
    "sentences": [
      {
        "type": "subject_first",
        "sv": "Jag håller med dig om det nya förslaget.",
        "en": "I agree with you about the new proposal.",
        "chunks": [
          { "t": "Jag", "r": "S" },
          { "t": "håller", "r": "V" },
          { "t": "med", "r": "P" },
          { "t": "dig", "r": "O" },
          { "t": "om det nya förslaget", "r": "X" }
        ],
        "end": ".",
        "target": "håller med",
        "no_target_reason": null,
        "tense": "present",
        "explain": "Normal order: subject 'Jag' is 1st, present verb 'håller' is 2nd (V2), and its stressed particle 'med' follows right after."
      },
      {
        "type": "object_first",
        "sv": "Henne håller jag faktiskt med om allt.",
        "en": "Her, I actually agree with about everything.",
        "chunks": [
          { "t": "Henne", "r": "F" },
          { "t": "håller", "r": "V" },
          { "t": "jag", "r": "S" },
          { "t": "faktiskt", "r": "A" },
          { "t": "med", "r": "P" },
          { "t": "om allt", "r": "X" }
        ],
        "end": ".",
        "target": "håller med",
        "no_target_reason": null,
        "tense": "present",
        "explain": "Object 'Henne' takes 1st place for emphasis. V2 locks 'håller' in 2nd place, so subject 'jag' moves after it, before particle 'med'."
      },
      {
        "type": "question",
        "sv": "Håller du med om vad chefen sa?",
        "en": "Do you agree with what the boss said?",
        "chunks": [
          { "t": "Håller", "r": "V" },
          { "t": "du", "r": "S" },
          { "t": "med", "r": "P" },
          { "t": "om vad chefen sa", "r": "X" }
        ],
        "end": "?",
        "target": "Håller med",
        "no_target_reason": null,
        "tense": "present",
        "explain": "Yes/no question: finite verb 'Håller' starts in 1st place, subject 'du' comes 2nd, and particle 'med' follows the subject."
      },
      {
        "type": "past",
        "sv": "Alla på kontoret höll med henne igår.",
        "en": "Everyone at the office agreed with her yesterday.",
        "chunks": [
          { "t": "Alla på kontoret", "r": "S" },
          { "t": "höll", "r": "V" },
          { "t": "med", "r": "P" },
          { "t": "henne", "r": "O" },
          { "t": "igår", "r": "X" }
        ],
        "end": ".",
        "target": "höll med",
        "no_target_reason": null,
        "tense": "past",
        "explain": "Irregular past (group 4): 'hålla' changes vowel to 'höll' in 2nd place (V2), followed by particle 'med' and object 'henne'."
      },
      {
        "type": "perfect",
        "sv": "Min granne har alltid hållit med mig.",
        "en": "My neighbor has always agreed with me.",
        "chunks": [
          { "t": "Min granne", "r": "S" },
          { "t": "har", "r": "V" },
          { "t": "alltid", "r": "A" },
          { "t": "hållit", "r": "v" },
          { "t": "med", "r": "P" },
          { "t": "mig", "r": "O" }
        ],
        "end": ".",
        "target": "hållit med",
        "no_target_reason": null,
        "tense": "perfect",
        "explain": "Perfect tense: 'har' sits in 2nd place (V2), adverb 'alltid' comes next, then supine 'hållit' + particle 'med'."
      },
      {
        "type": "future",
        "sv": "Hon kommer att hålla med dig snart.",
        "en": "She is going to agree with you soon.",
        "chunks": [
          { "t": "Hon", "r": "S" },
          { "t": "kommer att", "r": "V" },
          { "t": "hålla", "r": "v" },
          { "t": "med", "r": "P" },
          { "t": "dig", "r": "O" },
          { "t": "snart", "r": "X" }
        ],
        "end": ".",
        "target": "hålla med",
        "no_target_reason": null,
        "tense": "future",
        "explain": "Future prediction uses 'kommer att' (2nd place) + infinitive 'hålla' + particle 'med'. Subject 'Hon' is 1st."
      },
      {
        "type": "bisats_neg",
        "sv": "Han sa att han inte håller med mig.",
        "en": "He said that he does not agree with me.",
        "chunks": [
          { "t": "Han", "r": "S" },
          { "t": "sa", "r": "V" },
          { "t": "att", "r": "C" },
          { "t": "han", "r": "S" },
          { "t": "inte", "r": "A" },
          { "t": "håller", "r": "V" },
          { "t": "med", "r": "P" },
          { "t": "mig", "r": "O" }
        ],
        "end": ".",
        "target": "håller med",
        "no_target_reason": null,
        "tense": "present",
        "explain": "Main clause is V2 ('Han sa'). After 'att' (BIFF rule), subject 'han' comes first, then 'inte' before verb 'håller' and particle 'med'."
      }
    ]
  },
  {
    "id": "hw0003",
    "rank": 268,
    "lemma": "beslut",
    "pos": "noun",
    "cefr": "B1",
    "en": "decision",
    "en_more": ["resolution", "ruling"],
    "forms": {
      "noun": {
        "gender": "ett",
        "indef_sg": "ett beslut",
        "def_sg": "beslutet",
        "indef_pl": "beslut",
        "def_pl": "besluten"
      }
    },
    "why_hard": "No English look-alike, and it is an ett-noun whose plural is identical to the singular (ett beslut → flera beslut).",
    "hook": "Think 'be-slut' as the end ('slut') of debating — once debate ends, you have a decision.",
    "false_friend": null,
    "sound": {
      "trap": "long-short",
      "tip": "Stress the second syllable: be-SLUT, with a long Swedish 'u' (tight rounded lips).",
      "accent": 1
    },
    "sentences": [
      {
        "type": "subject_first",
        "sv": "Gruppen tar ett viktigt beslut idag.",
        "en": "The group is making an important decision today.",
        "chunks": [
          { "t": "Gruppen", "r": "S" },
          { "t": "tar", "r": "V" },
          { "t": "ett viktigt beslut", "r": "O" },
          { "t": "idag", "r": "X" }
        ],
        "end": ".",
        "target": "beslut",
        "no_target_reason": null,
        "tense": "present",
        "explain": "Normal order: subject 'Gruppen' is 1st, present verb 'tar' is 2nd (V2). Notice 'ett viktigt beslut' adds '-t' on the adjective."
      },
      {
        "type": "object_first",
        "sv": "Det beslutet fattade styrelsen efter lång diskussion.",
        "en": "That decision the board made after a long discussion.",
        "chunks": [
          { "t": "Det beslutet", "r": "F" },
          { "t": "fattade", "r": "V" },
          { "t": "styrelsen", "r": "S" },
          { "t": "efter lång diskussion", "r": "X" }
        ],
        "end": ".",
        "target": "beslutet",
        "no_target_reason": null,
        "tense": "past",
        "explain": "Object 'Det beslutet' moves to 1st place for focus. V2 keeps verb 'fattade' in 2nd place, pushing subject 'styrelsen' behind it."
      },
      {
        "type": "question",
        "sv": "När kommer det slutliga beslutet från skolan?",
        "en": "When is the final decision coming from the school?",
        "chunks": [
          { "t": "När", "r": "Q" },
          { "t": "kommer", "r": "V" },
          { "t": "det slutliga beslutet", "r": "S" },
          { "t": "från skolan", "r": "X" }
        ],
        "end": "?",
        "target": "beslutet",
        "no_target_reason": null,
        "tense": "present",
        "explain": "Question word 'När' takes 1st place, so V2 places finite verb 'kommer' 2nd, right before subject 'det slutliga beslutet'."
      },
      {
        "type": "past",
        "sv": "Vi tog ett svårt beslut förra veckan.",
        "en": "We made a difficult decision last week.",
        "chunks": [
          { "t": "Vi", "r": "S" },
          { "t": "tog", "r": "V" },
          { "t": "ett svårt beslut", "r": "O" },
          { "t": "förra veckan", "r": "X" }
        ],
        "end": ".",
        "target": "beslut",
        "no_target_reason": null,
        "tense": "past",
        "explain": "Past tense: irregular verb 'ta' becomes 'tog' in 2nd place (V2), followed by the ett-noun object 'ett svårt beslut'."
      },
      {
        "type": "perfect",
        "sv": "Kommunen har redan fattat flera nya beslut.",
        "en": "The municipality has already made several new decisions.",
        "chunks": [
          { "t": "Kommunen", "r": "S" },
          { "t": "har", "r": "V" },
          { "t": "redan", "r": "A" },
          { "t": "fattat", "r": "v" },
          { "t": "flera nya beslut", "r": "O" }
        ],
        "end": ".",
        "target": "beslut",
        "no_target_reason": null,
        "tense": "perfect",
        "explain": "Perfect tense: 'har' (2nd) + adverb 'redan' + supine 'fattat'. Notice plural 'beslut' keeps the same form as singular."
      },
      {
        "type": "future",
        "sv": "Jag ska fundera innan beslutet blir klart.",
        "en": "I will think before the decision becomes final.",
        "chunks": [
          { "t": "Jag", "r": "S" },
          { "t": "ska", "r": "V" },
          { "t": "fundera", "r": "v" },
          { "t": "innan", "r": "C" },
          { "t": "beslutet", "r": "S" },
          { "t": "blir klart", "r": "X" }
        ],
        "end": ".",
        "target": "beslutet",
        "no_target_reason": null,
        "tense": "future",
        "explain": "Future with 'ska' (2nd place) + infinitive 'fundera'. Definite singular 'beslutet' adds '-et' because 'beslut' is an ett-word."
      },
      {
        "type": "bisats_neg",
        "sv": "Hon sa att hon inte förstår beslutet.",
        "en": "She said that she does not understand the decision.",
        "chunks": [
          { "t": "Hon", "r": "S" },
          { "t": "sa", "r": "V" },
          { "t": "att", "r": "C" },
          { "t": "hon", "r": "S" },
          { "t": "inte", "r": "A" },
          { "t": "förstår", "r": "V" },
          { "t": "beslutet", "r": "O" }
        ],
        "end": ".",
        "target": "beslutet",
        "no_target_reason": null,
        "tense": "present",
        "explain": "Main clause is V2 ('Hon sa'). After 'att' (BIFF rule), subject 'hon' comes first, then 'inte' before verb 'förstår' and object 'beslutet'."
      }
    ]
  }
]);
