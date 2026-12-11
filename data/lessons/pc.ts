import type { Lesson } from "@/lib/types";

export const lessons: Lesson[] = [
  // ───────────────────────── Main Idea ─────────────────────────
  {
    id: "pc-main-idea",
    subject: "pc",
    topic: "Main Idea",
    title: "Finding the Main Idea",
    summary:
      "Learn to state what a passage is mostly about and to reject answers that are too narrow, too broad, or not in the passage at all.",
    minutes: 6,
    sections: [
      {
        heading: "Recognize the question",
        blocks: [
          {
            type: "p",
            text: "A main idea question asks for the one point the whole passage is making. Build one habit: after reading, say the point in your own words before you look at the choices.",
          },
          {
            type: "table",
            headers: ["Question stem", "What it wants"],
            rows: [
              ["What is the main idea of the passage?", "The single point all the sentences support"],
              ["Which is the best title for the passage?", "A short label that covers the whole passage"],
              ["The passage is mostly about ...", "The topic plus what the author says about it"],
              ["Which statement best summarizes the passage?", "The main idea in one sentence"],
            ],
          },
        ],
      },
      {
        heading: "Topic versus main idea",
        blocks: [
          {
            type: "p",
            text: "The topic is what the passage is about, usually a word or phrase: sleep, the railroad, credit scores. The main idea is what the author says about that topic. It is a full sentence with a claim in it. A choice that only names the topic, or names a much bigger topic, is not the main idea.",
          },
          {
            type: "p",
            text: "The main idea is often stated in the first or last sentence. When it is not, ask what every sentence has in common.",
          },
          {
            type: "tip",
            text: "Words such as but, however, yet, and in fact signal that the author is about to make the real point. Read the sentence that follows them with extra care.",
          },
        ],
      },
      {
        heading: "The method",
        blocks: [
          {
            type: "list",
            items: [
              "Read the question first so you know you are hunting for the overall point, not a detail.",
              "Read the whole passage once at a steady pace.",
              "Before looking at the choices, finish this sentence in your head: The author wants me to know that ...",
              "Pick the choice that matches your sentence. It will usually use different words from the passage.",
              "Check your pick: does it cover most of the sentences, not just one or two?",
            ],
          },
        ],
      },
      {
        heading: "Trap answers",
        blocks: [
          {
            type: "table",
            headers: ["Trap", "How to spot it"],
            rows: [
              ["Too narrow", "True and in the passage, but it is only one detail or example"],
              ["Too broad", "Covers a much bigger subject than the passage discusses"],
              ["Not in the passage", "Sounds sensible or true in real life, but the passage never says it"],
              ["Too strong", "Uses always, never, all, or only to stretch what the author said"],
            ],
          },
          {
            type: "p",
            text: "The too-narrow trap is the most dangerous because the statement really is in the passage. Being true is not enough; the right answer must be the umbrella the other sentences fit under.",
          },
        ],
      },
      {
        heading: "Worked examples",
        blocks: [
          {
            type: "example",
            title: "Main idea stated near the end",
            problem:
              "Passage: More house fires start in the kitchen than in any other room, and the usual cause is the same: someone leaves a hot pan to answer the door or check a phone. Hot grease can burst into flame with little warning. A smoke alarm helps, but it sounds only after the fire has begun. The surest protection is also the simplest: stay in the kitchen whenever the stove is on. Question: What is the main idea of the passage?",
            steps: [
              "Topic: kitchen fires. Now ask what the author says about them.",
              "The early sentences explain the cause, which is cooking left unattended. The last sentence gives the point: stay in the kitchen while the stove is on.",
              "'A smoke alarm sounds only after a fire has begun' is one detail, so it is too narrow. 'Every home needs a fire safety plan' is too broad.",
            ],
            answer: "Staying with the stove while cooking is the best way to prevent kitchen fires.",
          },
          {
            type: "example",
            title: "Choosing a title",
            problem:
              "Passage: Early military parachutes were made of silk, which was light and strong but could be weakened by mildew. Nylon replaced silk in the 1940s. It resisted mildew and stretched slightly, which softened the jolt when the canopy opened. Modern canopies are still made largely of nylon, now woven so that a small tear will not spread. Question: Which is the best title for the passage?",
            steps: [
              "Every sentence is about what parachutes are made of and how that changed.",
              "A title must cover the whole passage: silk, then nylon, then modern nylon.",
              "'The Problem With Silk' is too narrow. 'A History of Military Equipment' is too broad. 'How to Pack a Parachute' is not in the passage.",
            ],
            answer: "From Silk to Nylon: How Parachute Fabric Changed",
          },
        ],
      },
      {
        heading: "Pacing",
        blocks: [
          {
            type: "p",
            text: "The computer-adaptive ASVAB allows 27 minutes for 10 Paragraph Comprehension questions, so there is time to read every passage completely. One careful read is faster than two rushed ones.",
          },
          {
            type: "tip",
            text: "If two choices both seem right, ask whether one of them is just an example of the other. The example is the too-narrow trap; the statement it supports is the main idea.",
          },
        ],
      },
    ],
    keyPoints: [
      "The main idea is the topic plus what the author says about it.",
      "Say the point in your own words before reading the choices.",
      "Check the first and last sentences, and the sentence after but or however.",
      "Reject choices that are only one detail, too broad, or not in the passage.",
      "A good title covers the whole passage, not one part of it.",
    ],
  },

  // ───────────────────────── Detail & Fact ─────────────────────────
  {
    id: "pc-detail-fact",
    subject: "pc",
    topic: "Detail & Fact",
    title: "Finding Details and Facts",
    summary:
      "Detail questions ask for something the passage states outright. Learn to locate the right sentence quickly and avoid answers that twist its wording.",
    minutes: 6,
    sections: [
      {
        heading: "Recognize the question",
        blocks: [
          {
            type: "p",
            text: "The answer to a detail question is written in the passage. You do not need to reason your way to it or know anything about the subject. Your job is to find the right sentence and match it to a choice.",
          },
          {
            type: "table",
            headers: ["Question stem", "What it wants"],
            rows: [
              ["According to the passage, ...", "A fact stated directly in the text"],
              ["The passage states that ...", "The same thing: find the sentence that says it"],
              ["Which of the following is true of ...?", "Check each choice against the passage"],
              ["Which of the following is NOT mentioned?", "Three choices are in the passage; pick the one that is missing"],
            ],
          },
        ],
      },
      {
        heading: "The method: find it, then match it",
        blocks: [
          {
            type: "list",
            items: [
              "Read the question first and pick out its key words: a name, a number, a date, or a specific term.",
              "Read the passage, watching for those key words. They mark the sentence that holds the answer.",
              "Reread that sentence, and the one before or after it if needed.",
              "Choose the answer that says the same thing. Expect it to be reworded: 'payment history' may appear as 'the record of past payments'.",
              "Point to the proof. If you cannot find the words that support a choice, do not pick it.",
            ],
          },
          {
            type: "tip",
            text: "Trust the passage over your memory. If a passage says something different from what you learned elsewhere, the passage wins for that question.",
          },
        ],
      },
      {
        heading: "Trap answers",
        blocks: [
          {
            type: "table",
            headers: ["Trap", "What it looks like"],
            rows: [
              ["Right words, wrong fact", "The passage says to aim at the base of the fire; the choice says the top of the flames"],
              ["Mixed-up details", "A number or name from one sentence is attached to a fact from another"],
              ["True but not stated", "A fact you know from real life that the passage never mentions"],
              ["Opposite", "The choice reverses the passage, often by adding or dropping the word not"],
            ],
          },
          {
            type: "p",
            text: "Passages with several numbers, dates, or steps are built for mixed-up-detail traps. Slow down on those and check which number belongs to which fact.",
          },
        ],
      },
      {
        heading: "Worked examples",
        blocks: [
          {
            type: "example",
            title: "Matching key words",
            problem:
              "Passage: The motor pool hands out vehicle keys between 0600 and 0700 each morning. Drivers must show a valid license and sign the dispatch log before leaving. Vehicles must be returned by 1800 with at least half a tank of fuel. Any damage, however small, is reported to the dispatcher on return. Question: According to the passage, what must a driver do before leaving with a vehicle?",
            steps: [
              "Key words: before leaving. They appear in the second sentence.",
              "That sentence lists two requirements: show a valid license and sign the dispatch log.",
              "'Fill the tank at least halfway' belongs to returning the vehicle, not leaving with it. 'Report any damage' also happens on return. Both are mixed-up details.",
            ],
            answer: "Show a valid license and sign the dispatch log.",
          },
          {
            type: "example",
            title: "A NOT question",
            problem:
              "Passage: Sea otters spend most of their lives in the water. They float on their backs to eat, use rocks to crack open shellfish, and wrap themselves in kelp so they do not drift while sleeping. Unlike seals, they have no layer of blubber and rely on thick fur to stay warm. Question: Which of the following is NOT mentioned in the passage as something sea otters do?",
            steps: [
              "For a NOT question, check each choice against the passage and cross off the ones you find.",
              "Float on their backs to eat: stated. Use rocks to open shellfish: stated. Wrap themselves in kelp: stated.",
              "'Dive deep to catch fish' appears nowhere in the passage, so it is the answer. Whether it is true in real life does not matter.",
            ],
            answer: "Dive deep to catch fish.",
          },
        ],
      },
      {
        heading: "Pacing",
        blocks: [
          {
            type: "p",
            text: "Detail questions should be your fastest points. Because you read the question first, you know what to look for and need only one pass through the passage. If the stem is long, shrink it to two or three key words before you start reading.",
          },
          {
            type: "tip",
            text: "When a passage is a list of rules or steps, note the order. Questions often ask what happens first, last, or just before another step.",
          },
        ],
      },
    ],
    keyPoints: [
      "The answer is stated in the passage: find the sentence and match it.",
      "Use key words from the question to locate the right sentence.",
      "Correct answers are often reworded rather than copied.",
      "Watch for mixed-up numbers, reversed facts, and true statements the passage never makes.",
      "For NOT questions, cross off the three choices you can find in the passage.",
    ],
  },

  // ───────────────────────── Inference ─────────────────────────
  {
    id: "pc-inference",
    subject: "pc",
    topic: "Inference",
    title: "Making Inferences",
    summary:
      "Inference questions ask what a passage suggests without saying it outright. Learn to take one small, safe step beyond the text and no more.",
    minutes: 7,
    sections: [
      {
        heading: "Recognize the question",
        blocks: [
          {
            type: "p",
            text: "An inference is a conclusion the passage supports but does not state. The stem gives it away with words such as infer, suggest, imply, conclude, or most likely.",
          },
          {
            type: "table",
            headers: ["Question stem", "What it wants"],
            rows: [
              ["It can be inferred from the passage that ...", "A conclusion the facts point to"],
              ["The passage suggests or implies that ...", "Something the author hints at"],
              ["Which conclusion is best supported?", "The choice with the most evidence behind it"],
              ["The person most likely did this because ...", "A motive or feeling shown through actions"],
            ],
          },
        ],
      },
      {
        heading: "The one-step rule",
        blocks: [
          {
            type: "p",
            text: "A correct inference is a short step from the text, not a leap. Think of it as evidence plus common sense. If a passage says a man shook the water off his umbrella as he came in, you can infer that it is raining. You cannot infer that he hates rain, that he walked to work, or that the storm will last all day.",
          },
          {
            type: "p",
            text: "Test each choice with one question: what in the passage makes this very likely true? If your honest answer starts with 'well, maybe', the choice is a leap.",
          },
          {
            type: "tip",
            text: "The right answer to an inference question is usually modest. Choices with may, probably, or some are easier to support than choices with always, never, all, or prove.",
          },
        ],
      },
      {
        heading: "The method",
        blocks: [
          {
            type: "list",
            items: [
              "Read the question first. If it says infer, suggest, or conclude, expect the answer to be unstated.",
              "Read the passage and note the facts. Pay attention to results, contrasts, and the order of events.",
              "Ask what the facts add up to. Two facts placed side by side are often the clue.",
              "Test each choice against the passage. Keep the one you can back with specific words from the text.",
              "Eliminate anything that needs information from outside the passage.",
            ],
          },
        ],
      },
      {
        heading: "Trap answers",
        blocks: [
          {
            type: "table",
            headers: ["Trap", "What it looks like"],
            rows: [
              ["Too far", "Goes beyond the evidence: a small result becomes a sweeping claim"],
              ["Outside knowledge", "May be true in real life, but nothing in the passage supports it"],
              ["Twisted detail", "Uses words from the passage but changes what they mean"],
              ["Opposite", "Contradicts what the facts point to"],
            ],
          },
        ],
      },
      {
        heading: "Worked examples",
        blocks: [
          {
            type: "example",
            title: "Adding up the facts",
            problem:
              "Passage: The bakery on Fifth Street used to open at seven. Since the new office tower was finished across the road, the owner has opened at five-thirty, hired two more counter workers, and started selling coffee in large takeaway cups. Question: It can be inferred from the passage that the office tower",
            steps: [
              "Facts: earlier opening, more staff, and takeaway coffee, all since the tower was finished.",
              "What do they add up to? More customers, arriving early and in a hurry.",
              "'Forced the bakery to raise its prices' has no support. 'Will soon open a cafe of its own' is a guess about the future.",
            ],
            answer: "brought the bakery more early-morning customers.",
          },
          {
            type: "example",
            title: "Drawing a conclusion from a comparison",
            problem:
              "Passage: In a test, two groups of new drivers practiced parking. One group practiced for two hours on a single day. The other practiced for thirty minutes on each of four separate days. A month later, the second group parked with noticeably fewer errors. Question: Which conclusion is best supported by the passage?",
            steps: [
              "Both groups practiced for the same total time: two hours.",
              "The only difference was how the time was spread out, and the spread-out group did better.",
              "'Longer practice produces better drivers' is wrong because the total time was equal. 'New drivers should practice parking every day' goes further than the evidence.",
            ],
            answer: "Spreading practice over several days can work better than doing it all at once.",
          },
        ],
      },
      {
        heading: "Pacing",
        blocks: [
          {
            type: "p",
            text: "Inference questions take a little longer than detail questions, but the passage is still only a paragraph. If you are stuck between two choices, pick the one that claims less. If you cannot tie either one to specific words in the passage, reread it and look for a contrast or a result you skipped.",
          },
        ],
      },
    ],
    keyPoints: [
      "An inference is the facts in the passage plus one small, logical step.",
      "Look for stems with infer, suggest, imply, conclude, or most likely.",
      "You must be able to point to the words that support your choice.",
      "Prefer modest answers; be suspicious of always, never, and prove.",
      "Do not use outside knowledge, even when it is true.",
    ],
  },

  // ───────────────────────── Vocabulary in Context ─────────────────────────
  {
    id: "pc-vocabulary-in-context",
    subject: "pc",
    topic: "Vocabulary in Context",
    title: "Vocabulary in Context",
    summary:
      "These questions ask what a word means in this passage, not in general. Learn to use the surrounding sentences as your dictionary.",
    minutes: 6,
    sections: [
      {
        heading: "Recognize the question",
        blocks: [
          {
            type: "p",
            text: "The stem quotes one word from the passage and asks what it most nearly means as used there. The word is often an ordinary one with several meanings. The test is checking whether you read the sentence, not whether you memorized a definition.",
          },
          {
            type: "table",
            headers: ["Word", "Common meaning", "Other meaning the test may use"],
            rows: [
              ["sound", "a noise", "solid, in good condition"],
              ["novel", "a book", "new and original"],
              ["grave", "a burial place", "serious"],
              ["check", "to look at", "to stop or hold back"],
              ["champion", "a winner", "to fight for or support"],
              ["qualified", "trained", "limited, with conditions attached"],
            ],
          },
        ],
      },
      {
        heading: "The method: cover, predict, swap",
        blocks: [
          {
            type: "list",
            items: [
              "Read the question first so you know which word to watch for.",
              "Find the word in the passage and read the whole sentence, plus the one before and the one after.",
              "Cover the word in your mind and fill the gap with your own word or phrase.",
              "Compare your word with the choices and pick the closest match.",
              "Swap your pick into the sentence. It should read smoothly and keep the meaning of the passage.",
            ],
          },
          {
            type: "tip",
            text: "Make your prediction before you read the choices. The most common meaning of the word is almost always one of the choices, and it is often the trap.",
          },
        ],
      },
      {
        heading: "Context clues",
        blocks: [
          {
            type: "table",
            headers: ["Clue type", "Signal words", "Example"],
            rows: [
              ["Restatement", "or, that is, in other words", "The soil was arid, or extremely dry."],
              ["Contrast", "but, unlike, although, however", "Unlike his frugal brother, Sam spent freely."],
              ["Example", "such as, for instance, including", "Nocturnal animals, such as owls and bats, hunt at night."],
              ["Cause and effect", "because, so, as a result", "Because the road was impassable, the convoy turned back."],
            ],
          },
          {
            type: "p",
            text: "When no signal word is present, use the direction of the passage. Is the sentence positive or negative? Is the word describing a problem or a solution? That alone often removes two choices.",
          },
        ],
      },
      {
        heading: "Worked examples",
        blocks: [
          {
            type: "example",
            title: "A common word with a second meaning",
            problem:
              "Passage: The captain had grave doubts about the weather. The wind had doubled since noon, and two smaller boats had already turned back. She ordered the crew to stay in port. Question: As used in the passage, grave most nearly means",
            steps: [
              "Cover the word: The captain had ___ doubts about the weather.",
              "The wind doubled, boats turned back, and she kept the crew in port. Her doubts were strong enough to act on. Predict: serious.",
              "'A burial place' is the common meaning but makes no sense in the sentence. 'Slight' is the opposite of what her actions show.",
            ],
            answer: "serious",
          },
          {
            type: "example",
            title: "Using a contrast",
            problem:
              "Passage: The new manager did not fire anyone or rewrite the rules. Instead she made modest changes: a shorter morning meeting, a shared calendar, and a clear list of who handled which customer. Within a month, complaints had dropped by half. Question: As used in the passage, modest most nearly means",
            steps: [
              "Cover the word: she made ___ changes.",
              "The first sentence says she avoided drastic moves, and the word Instead sets up a contrast. The examples are all minor adjustments. Predict: small.",
              "'Shy' is a common meaning of modest, but it describes a person, not a change. 'Sweeping' is the opposite.",
            ],
            answer: "small",
          },
        ],
      },
      {
        heading: "When you do not know the word",
        blocks: [
          {
            type: "p",
            text: "Sometimes the word itself is unfamiliar. The method does not change. Predict from context, then look for word parts you recognize: a prefix such as un-, re-, or mis-, or a root you have seen in another word. Eliminate choices that clash with the tone of the sentence and choose from what is left.",
          },
          {
            type: "tip",
            text: "These are quick questions because you only need a few sentences of the passage. Spend the time you save on inference and main idea questions.",
          },
        ],
      },
    ],
    keyPoints: [
      "The question asks for the meaning in this passage, not the most common meaning.",
      "Cover the word, predict your own, then match it to a choice.",
      "Swap your answer into the sentence to check that it fits.",
      "Use context clues: restatement, contrast, examples, and cause and effect.",
      "The everyday meaning of the word is often the trap.",
    ],
  },

  // ───────────────────────── Author's Purpose & Tone ─────────────────────────
  {
    id: "pc-authors-purpose-tone",
    subject: "pc",
    topic: "Author's Purpose & Tone",
    title: "Author's Purpose and Tone",
    summary:
      "Learn to tell why a passage was written and how the author feels about the subject, using word choice as your evidence.",
    minutes: 7,
    sections: [
      {
        heading: "Recognize the question",
        blocks: [
          {
            type: "p",
            text: "These questions are about the author rather than the facts. They ask why the passage was written, what attitude it shows, or what the author believes.",
          },
          {
            type: "table",
            headers: ["Question stem", "What it wants"],
            rows: [
              ["The author's main purpose is to ...", "Why the passage was written"],
              ["The tone of the passage is best described as ...", "The author's attitude, shown through word choice"],
              ["The author would most likely agree that ...", "A statement that fits the author's view"],
              ["The author mentions this detail in order to ...", "The job one detail does in the passage"],
            ],
          },
        ],
      },
      {
        heading: "Purpose: inform, persuade, instruct, or narrate",
        blocks: [
          {
            type: "table",
            headers: ["Purpose", "What the passage looks like", "Verbs in the answer"],
            rows: [
              ["Inform", "Facts and explanations, no side taken", "explain, describe, compare"],
              ["Persuade", "An opinion with reasons; words such as should and must", "argue, urge, convince, criticize"],
              ["Instruct", "Steps in order, written as commands", "show how, give directions"],
              ["Narrate", "People and events in time order", "tell, recount, entertain"],
            ],
          },
          {
            type: "p",
            text: "Start with the verb in each choice. If the passage takes no side, cross off argue and persuade. If it gives an opinion, cross off choices that only describe or explain. Then check that the rest of the choice matches the actual subject.",
          },
        ],
      },
      {
        heading: "Tone: listen to the word choice",
        blocks: [
          {
            type: "p",
            text: "Tone is the author's attitude. Facts do not carry tone; the words chosen to present them do. 'The council delayed the vote' is neutral. 'The council dodged the vote yet again' is critical.",
          },
          {
            type: "table",
            headers: ["Tone", "Answer words", "Sounds like"],
            rows: [
              ["Positive", "enthusiastic, admiring, hopeful", "worth every step; a remarkable achievement"],
              ["Negative", "critical, skeptical, concerned", "claims without proof; a serious mistake"],
              ["Neutral", "objective, factual, matter-of-fact", "plain statements with no judgment words"],
              ["Mixed", "cautious, balanced", "promising, but more testing is needed"],
            ],
          },
          {
            type: "tip",
            text: "Extreme tone words such as furious, hopeless, or overjoyed are rarely correct. ASVAB passages are measured, so the right tone word usually is too.",
          },
        ],
      },
      {
        heading: "The method",
        blocks: [
          {
            type: "list",
            items: [
              "Read the question first, so you know to watch how the author writes as well as what is said.",
              "As you read, ask: is the author telling me something, teaching me to do something, or trying to change my mind?",
              "Notice judgment words such as should, unfortunately, remarkable, merely, and finally.",
              "For agree questions, state the author's view in one sentence, then pick the choice that matches it without going further.",
              "Reject choices that are too strong or that describe only one sentence of the passage.",
            ],
          },
        ],
      },
      {
        heading: "Worked examples",
        blocks: [
          {
            type: "example",
            title: "Finding the purpose",
            problem:
              "Passage: Every spring the city repaints the crosswalk outside Lincoln School, and every autumn the paint has worn away. Paint is not the problem. Drivers on that stretch routinely travel fifteen miles an hour over the limit. A raised crosswalk would slow them down for good, and it would cost less than five more years of repainting. The council should approve one before another school year begins. Question: The author's main purpose is to",
            steps: [
              "Look for opinion words: 'Paint is not the problem' and 'The council should approve'. The author is taking a side.",
              "That removes any choice beginning with describe or explain.",
              "'Criticize drivers for speeding' covers one sentence only. The whole passage pushes for a specific fix.",
            ],
            answer: "argue that the city should build a raised crosswalk.",
          },
          {
            type: "example",
            title: "Hearing the tone",
            problem:
              "Passage: The company calls its new phone revolutionary. It has the same screen as last year's model, the same camera, and a battery that lasts eleven minutes longer. The price, at least, is new. Question: The author's tone is best described as",
            steps: [
              "The facts listed all say the phone has barely changed, which undercuts the word revolutionary.",
              "'The price, at least, is new' is a dry remark at the company's expense.",
              "The author is neither impressed nor furious. The attitude is doubt about the company's claim.",
            ],
            answer: "skeptical",
          },
        ],
      },
      {
        heading: "Pacing",
        blocks: [
          {
            type: "p",
            text: "You do not need a second reading for these questions if you read the stem first. One pass with the question in mind is enough for a single paragraph. If you finish reading and still cannot name the purpose, reread only the first and last sentences. That is where authors most often show their hand.",
          },
        ],
      },
    ],
    keyPoints: [
      "Purpose is why the author wrote: to inform, persuade, instruct, or narrate.",
      "Check the verb in each choice first: explain, argue, describe, show how.",
      "Tone comes from word choice, not from the facts themselves.",
      "For agree questions, match the author's view without stretching it.",
      "Avoid extreme answers; ASVAB authors are usually measured.",
    ],
  },
];
