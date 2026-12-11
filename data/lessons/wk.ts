import type { Lesson } from "@/lib/types";

export const lessons: Lesson[] = [
  // ---------------------------------------------------------------------
  // 1. Synonym strategy
  // ---------------------------------------------------------------------
  {
    id: "wk-synonym-strategy",
    subject: "wk",
    topic: "Synonyms",
    title: "Synonym Questions: A Step-by-Step Strategy",
    summary:
      "Learn how the classic \"most nearly means\" question works and a repeatable method for answering it, even when you only half know the word.",
    minutes: 6,
    sections: [
      {
        heading: "What the question looks like",
        blocks: [
          {
            type: "p",
            text: "Most Word Knowledge questions hand you a single word and ask which of four choices \"most nearly means\" the same thing. There is no sentence and no hint, just the word and the choices.",
          },
          {
            type: "p",
            text: "The section moves fast: on the computer version you get 15 questions in 9 minutes, or about 36 seconds each. You do not have time to agonize, so you need a routine you can run on every question.",
          },
          {
            type: "p",
            text: "Notice the wording \"most nearly.\" The right answer is the closest choice, not a perfect dictionary definition. Sometimes the best choice is only a rough match, and that is fine as long as the other three are worse.",
          },
        ],
      },
      {
        heading: "Predict before you peek",
        blocks: [
          {
            type: "p",
            text: "The wrong choices are written to pull you off course. Protect yourself by deciding what the word means before you read them.",
          },
          {
            type: "list",
            items: [
              "Read the word and ignore the choices for a moment.",
              "Say a quick definition or a word of your own. A phrase from real life works too: a lenient teacher, a hostile crowd.",
              "Scan the choices for the one that matches your prediction.",
              "If nothing matches, the word may have a second meaning. Rethink it and look again.",
            ],
          },
          {
            type: "example",
            title: "Predicting first",
            problem: "Lenient most nearly means: strict, merciful, slanted, lengthy.",
            steps: [
              "Predict: a lenient judge hands out light punishments, so lenient means something like easygoing or not harsh.",
              "Scan: merciful matches the prediction.",
              "Check the rest: strict is the opposite, and slanted and lengthy are there only because lenient looks like leaning and length.",
            ],
            answer: "merciful",
          },
        ],
      },
      {
        heading: "Use part of speech and charge",
        blocks: [
          {
            type: "p",
            text: "When you only half know a word, two quick checks can still narrow the field.",
          },
          {
            type: "list",
            items: [
              "Part of speech: the correct answer is the same kind of word as the question word. If the word names an action (a verb), the answer is an action. If it describes something (an adjective), the answer describes something.",
              "Charge: many words feel positive or negative even when you cannot define them. If the word feels negative, cross out the positive choices, and the reverse.",
            ],
          },
          {
            type: "example",
            title: "Using charge",
            problem: "Malicious most nearly means: delicious, generous, spiteful, careful.",
            steps: [
              "You may not know the exact meaning, but mal- also appears in malfunction and malpractice, so the word is negative.",
              "Delicious, generous and careful are all positive. Delicious is there only because it rhymes.",
              "Spiteful is the one negative choice.",
            ],
            answer: "spiteful",
          },
        ],
      },
      {
        heading: "Eliminate and dodge the traps",
        blocks: [
          {
            type: "p",
            text: "Wrong answers are not random. Test writers reuse the same four kinds of bait, and each one you spot is a choice you can cross out.",
          },
          {
            type: "list",
            items: [
              "Look-alikes: a choice that fits a word spelled like the question word. Prosecute (take to court) is not persecute (treat cruelly).",
              "Sound-alikes: a choice tied to a word that sounds similar. Wary means cautious; weary means tired.",
              "Opposites: the antonym is often among the choices because your brain links the two words. Make sure you are picking the same meaning, not the reverse.",
              "Related words: a choice from the same topic that is not a synonym. Arid describes a desert, but arid means dry, not sandy.",
            ],
          },
          {
            type: "tip",
            text: "If you can cross out two choices, pick between the remaining two and move on. A 50 percent shot beats burning a minute you need for later questions.",
          },
        ],
      },
      {
        heading: "Words worth knowing cold",
        blocks: [
          {
            type: "p",
            text: "The same level of vocabulary shows up again and again. Start with these words, then keep adding new ones from your practice sets.",
          },
          {
            type: "table",
            headers: ["Word", "Meaning"],
            rows: [
              ["adept", "highly skilled"],
              ["adversary", "an opponent or enemy"],
              ["coerce", "to force by pressure or threats"],
              ["diminish", "to make or become smaller"],
              ["eccentric", "odd, unconventional"],
              ["hamper", "to slow down or get in the way of"],
              ["immense", "extremely large"],
              ["jeopardy", "danger"],
              ["negligent", "careless about duties"],
              ["obstinate", "stubborn"],
              ["punctual", "on time"],
              ["rebuke", "to scold sharply"],
              ["sever", "to cut off"],
              ["trivial", "unimportant"],
              ["wary", "cautious, on guard"],
            ],
          },
          {
            type: "tip",
            text: "Learn each new word paired with a simple synonym (obstinate = stubborn). That is exactly the format the test uses.",
          },
        ],
      },
    ],
    keyPoints: [
      "\"Most nearly means\" asks for the closest choice, not a perfect definition.",
      "Predict your own meaning before you read the choices.",
      "The answer matches the question word's part of speech and its positive or negative charge.",
      "Cross out look-alikes, sound-alikes, opposites and words that are merely related.",
      "Narrow to two, choose, and keep moving: you have about 36 seconds per question.",
    ],
  },

  // ---------------------------------------------------------------------
  // 2. Context clues
  // ---------------------------------------------------------------------
  {
    id: "wk-context-clues",
    subject: "wk",
    topic: "Words in Context",
    title: "Context Clues: Letting the Sentence Help You",
    summary:
      "When a word appears in a sentence, the words around it usually point to its meaning. Learn the five clue types and how to test each choice.",
    minutes: 6,
    sections: [
      {
        heading: "How these questions work",
        blocks: [
          {
            type: "p",
            text: "Some Word Knowledge questions put the word inside a sentence and ask what it most nearly means there. That sentence is a gift. Even if you have never seen the word, the words around it often tell you what it has to mean.",
          },
          {
            type: "p",
            text: "Read like a detective: find the clue, predict a meaning, then pick the choice that fits. The same skill pays off again on Paragraph Comprehension.",
          },
        ],
      },
      {
        heading: "The five kinds of clues",
        blocks: [
          {
            type: "table",
            headers: ["Clue type", "Signals", "Example"],
            rows: [
              [
                "Definition",
                "is, means, or, that is; also commas and dashes",
                "The medic applied a tourniquet, a tight band that stops bleeding.",
              ],
              [
                "Example",
                "such as, including, for example, like",
                "Nocturnal animals, such as owls and bats, hunt after dark.",
              ],
              [
                "Contrast",
                "but, although, unlike, however, instead",
                "Unlike his gregarious brother, Sam kept to himself.",
              ],
              [
                "Cause and effect",
                "because, so, since, therefore, as a result",
                "Because the bridge was precarious, engineers closed it to traffic.",
              ],
              [
                "Tone",
                "no signal word; the mood of the whole sentence",
                "The crowd booed the dismal performance and left early.",
              ],
            ],
          },
          {
            type: "p",
            text: "In the contrast example, gregarious must be the opposite of keeping to yourself, so it means sociable. In the cause and effect example, a bridge gets closed when it is unsafe, so precarious means dangerously unstable. In the tone example, booing tells you dismal is something bad: dreary or very poor.",
          },
        ],
      },
      {
        heading: "Worked examples",
        blocks: [
          {
            type: "example",
            title: "Contrast clue",
            problem:
              "In the sentence \"Although the first mile of the trail was grueling, the rest was an easy walk,\" the word \"grueling\" most nearly means: exhausting, scenic, short, crowded.",
            steps: [
              "Spot the signal: although tells you the two halves of the sentence are opposites.",
              "The second half says easy, so grueling must mean something like very hard.",
              "Exhausting is the only choice that is the opposite of easy.",
            ],
            answer: "exhausting",
          },
          {
            type: "example",
            title: "Cause and effect clue",
            problem:
              "In the sentence \"Because the witness gave erroneous directions, the officers searched the wrong house,\" the word \"erroneous\" most nearly means: detailed, incorrect, secret, hurried.",
            steps: [
              "Spot the signal: because links a cause to its result.",
              "The result was searching the wrong house. What kind of directions cause that? Wrong ones.",
              "Incorrect matches. You can also see the word error inside erroneous.",
            ],
            answer: "incorrect",
          },
        ],
      },
      {
        heading: "Plug each choice back in",
        blocks: [
          {
            type: "p",
            text: "Before you commit, swap your choice into the sentence in place of the tested word. The sentence should still make sense and still say the same thing. If two choices seem to fit, pick the one that keeps the original meaning without adding anything new.",
          },
          {
            type: "example",
            title: "A word with more than one meaning",
            problem:
              "In the sentence \"The commander's grave expression told the troops that the news was bad,\" the word \"grave\" most nearly means: tomb, serious, carved, cheerful.",
            steps: [
              "Grave can be a noun (a burial place) or an adjective. Here it describes an expression, so it is an adjective.",
              "Plug in: a tomb expression makes no sense, and a cheerful expression clashes with bad news.",
              "A serious expression fits both the grammar and the mood.",
            ],
            answer: "serious",
          },
          {
            type: "tip",
            text: "Many common words have a second meaning. The right answer is the meaning that works in this sentence, not the meaning you thought of first.",
          },
        ],
      },
      {
        heading: "When the clues are thin",
        blocks: [
          {
            type: "p",
            text: "Sometimes the sentence gives little away. Fall back on the tools you use for plain synonym questions.",
          },
          {
            type: "list",
            items: [
              "Work out the part of speech from the word's job in the sentence, and drop any choice that could not do that job.",
              "Judge the tone: is the sentence describing something good or bad? Drop choices with the wrong charge.",
              "Look inside the word for a prefix or root you know.",
              "Plug in whatever is left and trust the choice that keeps the sentence sensible.",
            ],
          },
        ],
      },
    ],
    keyPoints: [
      "The sentence around the word usually contains a clue to its meaning.",
      "Know the five clue types: definition, example, contrast, cause and effect, and tone.",
      "Signal words such as although, because and such as tell you which kind of clue you have.",
      "Predict a meaning from the clue before you read the choices.",
      "Substitute your answer into the sentence to confirm that it fits.",
    ],
  },

  // ---------------------------------------------------------------------
  // 3. Prefixes and suffixes
  // ---------------------------------------------------------------------
  {
    id: "wk-prefixes-suffixes",
    subject: "wk",
    topic: "Word Parts",
    title: "Prefixes and Suffixes",
    summary:
      "A small set of word beginnings and endings unlocks hundreds of words. Learn the most useful ones and how endings reveal a word's part of speech.",
    minutes: 7,
    sections: [
      {
        heading: "Building blocks of words",
        blocks: [
          {
            type: "p",
            text: "Many English words are built from parts. A prefix is attached to the front, a suffix is attached to the end, and the root in the middle carries the core meaning. Unbreakable is un- (not) + break + -able (able to be): not able to be broken.",
          },
          {
            type: "p",
            text: "Learning a few dozen parts is far more efficient than memorizing thousands of separate words. When an unfamiliar word appears on the test, its parts can get you close enough to choose the right answer.",
          },
        ],
      },
      {
        heading: "Prefixes to know",
        blocks: [
          {
            type: "table",
            headers: ["Prefix", "Meaning", "Examples"],
            rows: [
              ["un-", "not", "unable, unfair"],
              ["in-, im-, il-, ir-", "not", "invisible, impossible, illegal, irregular"],
              ["dis-", "not, opposite of", "disagree, disconnect"],
              ["de-", "remove, reverse, down", "defrost, deactivate, decrease"],
              ["mis-", "wrongly, badly", "misspell, misjudge"],
              ["re-", "again, back", "rebuild, return"],
              ["pre-", "before", "preview, preheat"],
              ["ante-", "before", "antechamber, antebellum"],
              ["fore-", "before, in front", "forecast, foresee"],
              ["post-", "after", "postwar, postpone"],
              ["anti-", "against", "antifreeze, antisocial"],
              ["contra-", "against", "contradict, contrary"],
              ["sub-", "under, below", "submarine, subway"],
              ["super-", "above, beyond", "supervisor, supersonic"],
              ["inter-", "between", "international, interrupt"],
              ["intra-", "within", "intrastate, intramural"],
              ["trans-", "across", "transport, transatlantic"],
              ["circum-", "around", "circumference, circumnavigate"],
              ["ex-", "out", "exit, exhale"],
              ["co-, com-, con-", "with, together", "cooperate, combine, connect"],
            ],
          },
          {
            type: "tip",
            text: "Ante- and anti- look alike but are not related. Ante- means before: an antechamber is a small room before the main one. Anti- means against: antifreeze works against freezing.",
          },
          {
            type: "p",
            text: "A second group of prefixes tells you how many or how much.",
          },
          {
            type: "table",
            headers: ["Prefix", "Meaning", "Examples"],
            rows: [
              ["uni-", "one", "unicycle, uniform, unilateral"],
              ["mono-", "one", "monologue, monotone"],
              ["bi-", "two", "bicycle, bilingual"],
              ["tri-", "three", "triangle, tripod"],
              ["multi-", "many", "multicolored, multipurpose"],
              ["semi-", "half, partly", "semicircle, semiannual"],
              ["hyper-", "over, too much", "hyperactive, hypersensitive"],
              ["hypo-", "under, below", "hypothermia, hypodermic"],
              ["extra-", "beyond, outside", "extraordinary, extracurricular"],
            ],
          },
        ],
      },
      {
        heading: "Suffixes that add meaning",
        blocks: [
          {
            type: "table",
            headers: ["Suffix", "Meaning", "Examples"],
            rows: [
              ["-less", "without", "fearless, careless"],
              ["-ful", "full of", "hopeful, careful"],
              ["-able, -ible", "able to be", "washable, visible"],
              ["-ous", "full of, having", "dangerous, courageous"],
              ["-er, -or, -ist", "one who", "teacher, actor, artist"],
              ["-ology", "study of", "biology, geology"],
              ["-ify, -ize", "to make or cause to become", "simplify, modernize"],
              ["-ward", "in the direction of", "homeward, backward"],
              ["-phobia", "fear of", "claustrophobia, hydrophobia"],
              ["-cide", "killing, killer", "pesticide, insecticide"],
              ["-ment", "act or result of", "payment, agreement"],
              ["-tion, -sion", "act or result of", "creation, decision"],
              ["-ness", "state or quality of being", "kindness, darkness"],
            ],
          },
          {
            type: "p",
            text: "Pairs like careful and careless show how much work a suffix does: same root, opposite meanings.",
          },
        ],
      },
      {
        heading: "Suffixes that signal part of speech",
        blocks: [
          {
            type: "p",
            text: "A suffix often tells you what kind of word you are looking at, even when you do not know what the word means. That matters because the correct answer is always the same part of speech as the question word.",
          },
          {
            type: "table",
            headers: ["Part of speech", "Common endings", "Examples"],
            rows: [
              [
                "Noun",
                "-tion, -sion, -ment, -ness, -ity, -ance, -ence",
                "creation, payment, kindness, scarcity, endurance",
              ],
              ["Verb", "-ify, -ize, -ate, -en", "simplify, organize, activate, strengthen"],
              [
                "Adjective",
                "-able, -ible, -ful, -less, -ous, -ive, -al",
                "portable, hopeful, fearless, famous, active, natural",
              ],
              ["Adverb", "-ly", "quickly, carefully"],
            ],
          },
          {
            type: "p",
            text: "Changing the suffix moves a word from one part of speech to another. The adjective scarce becomes the noun scarcity. The noun beauty becomes the verb beautify and the adjective beautiful.",
          },
          {
            type: "tip",
            text: "These are strong patterns, not unbreakable rules. Friendly ends in -ly but is an adjective, and fortunate ends in -ate but is an adjective too.",
          },
        ],
      },
      {
        heading: "Putting the parts together",
        blocks: [
          {
            type: "example",
            title: "Decoding a long word",
            problem: "What does irreversible mean?",
            steps: [
              "Prefix: ir- means not.",
              "Middle: reverse means to turn back (re- means back).",
              "Suffix: -ible means able to be, and it marks the word as an adjective.",
              "Combine: not able to be turned back.",
            ],
            answer:
              "Irreversible describes something that cannot be undone, such as irreversible damage.",
          },
          {
            type: "tip",
            text: "Prefixes are clues, not guarantees. In- usually means not (inactive), but it can also mean in or into (insert, include). Always check your guess against the answer choices.",
          },
        ],
      },
    ],
    keyPoints: [
      "A prefix changes a word's meaning from the front; a suffix changes its meaning or part of speech from the end.",
      "High-value prefixes: un-, in-, dis-, mis-, re-, pre-, post-, sub-, super-, inter-, trans-.",
      "Ante- means before; anti- means against.",
      "-less means without, -ful means full of, and -able or -ible means able to be.",
      "Endings such as -tion, -ness and -ity mark nouns; -ify and -ize mark verbs; -ous and -ful mark adjectives; -ly usually marks adverbs.",
    ],
  },

  // ---------------------------------------------------------------------
  // 4. Roots
  // ---------------------------------------------------------------------
  {
    id: "wk-roots",
    subject: "wk",
    topic: "Word Parts",
    title: "Latin and Greek Roots",
    summary:
      "Roots carry the core meaning of a word. Learn the roots that appear most often and practice decoding unfamiliar words piece by piece.",
    minutes: 7,
    sections: [
      {
        heading: "What a root is",
        blocks: [
          {
            type: "p",
            text: "The root is the part of a word that holds its basic meaning. Most English roots come from Latin or Greek, and each one appears in a whole family of words. Once you know that port means carry, you can see it in transport (carry across), portable (able to be carried) and import (carry in).",
          },
          {
            type: "p",
            text: "You do not need to study Latin or Greek. You only need to recognize a few dozen roots, and you can learn most of them from words you already know.",
          },
        ],
      },
      {
        heading: "Latin roots",
        blocks: [
          {
            type: "table",
            headers: ["Root", "Meaning", "Examples"],
            rows: [
              ["bene", "good, well", "benefit, benefactor, benevolent"],
              ["mal", "bad", "malfunction, malnutrition, malice"],
              ["cred", "believe", "credible, incredible, credit"],
              ["spec, spect", "look, see", "inspect, spectator, spectacle"],
              ["vid, vis", "see", "video, visible, vision"],
              ["aud", "hear", "audible, audience, auditorium"],
              ["dict", "say, speak", "dictate, predict, contradict"],
              ["scrib, script", "write", "describe, manuscript, inscription"],
              ["port", "carry", "transport, portable, import"],
              ["ject", "throw", "eject, reject, projectile"],
              ["rupt", "break", "interrupt, erupt, rupture"],
              ["fac, fact", "make, do", "factory, manufacture, benefactor"],
              ["duc, duct", "lead", "conduct, introduce, aqueduct"],
              ["voc, vok", "call, voice", "vocal, revoke, advocate"],
              ["mort", "death", "mortal, immortal, mortuary"],
              ["omni", "all", "omnivore, omnipotent, omniscient"],
              ["sci", "know", "science, conscious, omniscient"],
            ],
          },
          {
            type: "p",
            text: "A second group of Latin roots names things and actions: water, land, light, hands and feet, and verbs such as send, pull, hold and build.",
          },
          {
            type: "table",
            headers: ["Root", "Meaning", "Examples"],
            rows: [
              ["aqua", "water", "aquatic, aquarium, aqueduct"],
              ["terr", "earth, land", "terrain, territory, subterranean"],
              ["luc, lum", "light", "lucid, illuminate, translucent"],
              ["man", "hand", "manual, manuscript, manufacture"],
              ["ped", "foot", "pedal, pedestrian, biped"],
              ["mit, miss", "send", "transmit, dismiss, missile"],
              ["ced, ceed", "go", "proceed, exceed, recede"],
              ["ven, vent", "come", "convene, intervene, convention"],
              ["tract", "pull, drag", "tractor, attract, extract"],
              ["ten, tain", "hold", "detain, contain, tenacious"],
              ["struct", "build", "construct, structure, destruction"],
              ["fract, frag", "break", "fracture, fragment, fragile"],
              ["vac", "empty", "vacant, vacuum, evacuate"],
            ],
          },
          {
            type: "p",
            text: "Roots combine with the prefixes you already know. Predict is pre- (before) + dict (say): to say what will happen before it does. Interrupt is inter- (between) + rupt (break): to break in between.",
          },
        ],
      },
      {
        heading: "Greek roots",
        blocks: [
          {
            type: "table",
            headers: ["Root", "Meaning", "Examples"],
            rows: [
              ["chron", "time", "chronic, chronology, synchronize"],
              ["bio", "life", "biology, biography"],
              ["geo", "earth", "geology, geography"],
              ["graph, gram", "write, draw", "autograph, telegram"],
              ["therm", "heat", "thermometer, thermal"],
              ["phon", "sound", "telephone, microphone"],
              ["path", "feeling, suffering", "sympathy, apathy, pathology"],
              ["auto", "self", "automatic, autobiography"],
              ["tele", "far", "telescope, television"],
              ["hydr", "water", "hydrant, dehydrate"],
              ["phob", "fear", "phobia, claustrophobia"],
              ["micro", "small", "microscope, microchip"],
            ],
          },
          {
            type: "tip",
            text: "Tie each root to one word you will never forget: chron to chronological order, spect to spectator, cred to credit. The familiar word becomes your hook for the whole family.",
          },
        ],
      },
      {
        heading: "Decoding unfamiliar words",
        blocks: [
          {
            type: "example",
            title: "Two roots and a suffix",
            problem: "What does benediction mean?",
            steps: [
              "bene means good.",
              "dict means say or speak.",
              "-ion marks a noun.",
              "Combine: a good saying.",
            ],
            answer: "A benediction is a blessing, a spoken wish for good.",
          },
          {
            type: "example",
            title: "Root plus root",
            problem: "What is a chronometer?",
            steps: [
              "chron means time.",
              "meter means measure, as in thermometer and speedometer.",
              "Combine: a time measurer.",
            ],
            answer: "A chronometer is a very accurate clock or watch.",
          },
          {
            type: "example",
            title: "Prefix, root and suffix",
            problem: "What does inaudible mean?",
            steps: [
              "in- means not.",
              "aud means hear.",
              "-ible means able to be.",
              "Combine: not able to be heard.",
            ],
            answer: "An inaudible whisper is one that is too quiet to hear.",
          },
        ],
      },
      {
        heading: "Using roots on test day",
        blocks: [
          {
            type: "list",
            items: [
              "Peel off any prefix and suffix you recognize.",
              "Find the root and think of a familiar word that shares it.",
              "Build a rough meaning from the parts.",
              "Pick the choice closest to that rough meaning, then check that it is the right part of speech.",
            ],
          },
          {
            type: "p",
            text: "Benefactor, for example, breaks into bene (good) and fac (do): a person who does good, such as a donor. Omniscient breaks into omni (all) and sci (know): all-knowing.",
          },
          {
            type: "tip",
            text: "Roots give you a rough meaning, not an exact one, and look-alikes exist. Territory comes from terra (earth), but terrify comes from a different Latin word meaning to frighten. Use the root to narrow the choices, then let the choices confirm it.",
          },
        ],
      },
    ],
    keyPoints: [
      "A root holds a word's core meaning and is shared by a family of related words.",
      "Core Latin roots: bene (good), mal (bad), cred (believe), spect (look), dict (say), port (carry), omni (all), sci (know).",
      "Core Greek roots: chron (time), bio (life), geo (earth), graph (write), therm (heat), path (feeling).",
      "To decode a word, peel off the prefix and suffix, define the root, and combine the pieces.",
      "A root gives a rough meaning; use the answer choices to confirm it.",
    ],
  },
];
