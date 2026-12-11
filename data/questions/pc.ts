import type { Question } from "@/lib/types";

export const questions: Question[] = [
  // ───────────────────────── Main Idea ─────────────────────────
  {
    id: "pc-001",
    subject: "pc",
    topic: "Main Idea",
    difficulty: 1,
    passage:
      "When a honeybee finds a rich patch of flowers, it does not keep the discovery to itself. Back at the hive, the bee performs a movement that scientists call the waggle dance. The direction of the dance tells other bees which way to fly in relation to the sun, and the length of the waggling run tells them how far to go. Within minutes, dozens of workers may leave the hive and head straight for the same flowers. In this way a single scout can direct much of the colony to a food source it found alone.",
    question: "What is the main idea of the passage?",
    choices: [
      "Honeybees are the most intelligent of all the insects.",
      "Honeybees use a dance to show other bees where food is.",
      "The sun helps honeybees find their way back to the hive.",
      "Scout bees leave the hive alone to search for flowers.",
    ],
    answer: 1,
    explanation:
      "Every sentence describes the waggle dance and how it sends other bees to a food source. The choice about scouts searching alone is only a small detail, and the passage never compares bees with other insects.",
  },
  {
    id: "pc-002",
    subject: "pc",
    topic: "Main Idea",
    difficulty: 1,
    passage:
      "Many financial advisers suggest setting aside enough money to cover three to six months of living expenses before making any other investment. This emergency fund is not meant to grow quickly. Its job is to be available the moment a car breaks down, a paycheck is delayed, or a medical bill arrives. Without it, people often pay for surprises with credit cards and then spend months paying interest on the balance. A savings account that earns little but can be reached at any time is usually the best place to keep this money.",
    question: "Which of the following is the best title for the passage?",
    choices: [
      "Why an Emergency Fund Comes First",
      "How Credit Card Interest Is Calculated",
      "Choosing Investments That Grow Quickly",
      "The Rising Cost of Medical Bills",
    ],
    answer: 0,
    explanation:
      "The whole passage explains what an emergency fund is for and why it should be built before other investing. Credit cards and medical bills appear only as examples, so titles about them are too narrow.",
  },
  {
    id: "pc-003",
    subject: "pc",
    topic: "Main Idea",
    difficulty: 1,
    passage:
      "Before 1869, a traveler going from the Missouri River to California faced a wagon journey of several months or a long sea voyage. That changed on May 10, 1869, when two railroad companies joined their tracks at Promontory Summit in Utah Territory, completing the nation's first transcontinental railroad. The trip across the country could now be made in about a week. Mail moved faster, goods from the West reached Eastern markets, and settlers poured into lands that had once seemed out of reach. Few construction projects have altered daily life in the United States so quickly.",
    question: "The passage is mostly about",
    choices: [
      "the hardships workers faced while laying track through the mountains",
      "the reasons sea voyages to California were so slow before 1869",
      "the way the first transcontinental railroad changed travel and daily life",
      "the methods settlers used to claim land in the West after 1869",
    ],
    answer: 2,
    explanation:
      "The passage contrasts travel before and after the railroad and lists its effects on mail, trade, and settlement. It says nothing about the workers who built it or about how settlers claimed land.",
  },
  {
    id: "pc-004",
    subject: "pc",
    topic: "Main Idea",
    difficulty: 2,
    passage:
      "Students who stay up all night before an exam often believe the extra hours of study will pay off. Research on memory suggests otherwise. During sleep, the brain strengthens the connections formed while learning, moving new information into longer-term storage. People who are tested after a full night of sleep generally recall more than those who studied the same material and then stayed awake. A tired mind also reads more slowly and makes more careless mistakes. An hour of review followed by a normal night of rest is usually worth more than a night of cramming.",
    question: "Which statement best expresses the main idea of the passage?",
    choices: [
      "Most students do not study enough in the weeks before an exam.",
      "A tired person reads slowly and makes careless mistakes.",
      "The brain stores all new information permanently during sleep.",
      "Sleeping after studying helps memory more than cramming all night.",
    ],
    answer: 3,
    explanation:
      "After the words \"Research on memory suggests otherwise,\" every sentence supports the point that sleep beats an all-night study session. The choice about a tired person is true to the passage but is only one supporting detail.",
  },
  {
    id: "pc-005",
    subject: "pc",
    topic: "Main Idea",
    difficulty: 2,
    passage:
      "A GPS receiver does not send anything to the satellites overhead. It only listens. Each satellite broadcasts a signal that includes the exact time the signal left. The receiver compares that time with the time the signal arrived and works out how far away the satellite is. One distance alone says little, but distances from at least four satellites let the receiver calculate its position and correct its own clock. The process repeats continuously, which is why the dot on a phone's map keeps up as its owner walks down the street.",
    question: "What is the passage mostly about?",
    choices: [
      "How a GPS receiver uses satellite signals to find its position",
      "Why GPS satellites must carry extremely accurate clocks",
      "How a phone sends its location to the satellites overhead",
      "Why a moving map on a phone needs a strong signal",
    ],
    answer: 0,
    explanation:
      "The passage walks through the steps a receiver uses to turn satellite signals into a position. The first sentence says the receiver sends nothing to the satellites, which rules out the choice about a phone sending its location.",
  },
  {
    id: "pc-006",
    subject: "pc",
    topic: "Main Idea",
    difficulty: 2,
    passage:
      "High school seniors hear a great deal about four-year colleges and very little about anything else. That is a mistake. Electricians, welders, and aircraft mechanics learn their trades in programs that often take two years or less, and many are paid while they train as apprentices. These jobs cannot be shipped overseas, and employers in many regions say they cannot find enough qualified workers to fill them. College is the right choice for some students, but counselors owe every student an honest look at the skilled trades before the applications go out.",
    question: "Which statement best expresses the main idea of the passage?",
    choices: [
      "A four-year college degree is no longer worth what it costs.",
      "Apprentices in the skilled trades are paid while they learn.",
      "Students deserve to hear about skilled trades as a real option.",
      "Employers now prefer workers who did not attend college.",
    ],
    answer: 2,
    explanation:
      "The opening and closing sentences both say students hear too little about the trades and should be shown that path. The author calls college \"the right choice for some students,\" so the claim that a degree is not worth its cost goes too far.",
  },
  {
    id: "pc-007",
    subject: "pc",
    topic: "Main Idea",
    difficulty: 2,
    passage:
      "On the first morning of basic training, recruits are often surprised by how little of the day involves weapons or tactics. They learn to make a bed to an exact standard, fold clothing a certain way, and line up in the same order every time. These tasks can seem pointless, but they are chosen on purpose. A person who has learned to follow small instructions precisely, under pressure and without argument, is far more likely to follow the critical ones later. The tightly made bed is practice for the day when a missed step could cost a life.",
    question: "What is the main idea of the passage?",
    choices: [
      "Recruits spend most of basic training on weapons and tactics.",
      "Routine tasks in basic training teach recruits to follow orders exactly.",
      "Basic training is designed to surprise recruits on the first morning.",
      "Making a bed correctly is the most important skill a recruit learns.",
    ],
    answer: 1,
    explanation:
      "The passage says the small tasks \"are chosen on purpose\" to build the habit of following instructions precisely. Bed making is an example of that habit, not the most important skill in itself.",
  },
  {
    id: "pc-008",
    subject: "pc",
    topic: "Main Idea",
    difficulty: 3,
    passage:
      "Each year, winds lift enormous clouds of dust from the Sahara Desert and carry them west across the Atlantic Ocean. Millions of tons of it settle on the Amazon rainforest, thousands of miles away. The dust contains phosphorus, a nutrient that plants need and that heavy rains constantly wash out of Amazon soils. Scientists who measured the dust with satellites found that the phosphorus arriving from Africa each year roughly matches the amount the rainforest loses to rain and flooding. One of the driest places on Earth, it turns out, helps sustain one of the wettest.",
    question: "Which statement best summarizes the passage?",
    choices: [
      "Satellites allow scientists to track dust clouds across the ocean.",
      "Heavy rain is steadily destroying the soil of the Amazon rainforest.",
      "Deserts and rainforests are more alike than most people realize.",
      "Dust from the Sahara replaces a nutrient the Amazon keeps losing.",
    ],
    answer: 3,
    explanation:
      "The passage builds to the point that Saharan dust delivers about as much phosphorus as the Amazon loses, so the desert helps sustain the rainforest. The satellites are only how this was measured, and the passage never says the two places are alike.",
  },

  // ───────────────────────── Detail & Fact ─────────────────────────
  {
    id: "pc-009",
    subject: "pc",
    topic: "Detail & Fact",
    difficulty: 1,
    passage:
      "To use a portable fire extinguisher, remember the word PASS. First, pull the pin at the top of the handle. Second, aim the nozzle at the base of the fire, not at the flames. Third, squeeze the handle slowly to release the extinguishing agent. Finally, sweep the nozzle from side to side until the fire appears to be out. Keep your back toward an exit the entire time so that you can leave quickly if the fire grows. If the fire is not out when the extinguisher is empty, leave the building immediately.",
    question: "According to the passage, where should the nozzle of the extinguisher be aimed?",
    choices: [
      "At the top of the flames",
      "At the center of the smoke",
      "At the base of the fire",
      "At the nearest exit door",
    ],
    answer: 2,
    explanation:
      "The second step says to \"aim the nozzle at the base of the fire, not at the flames.\" The exit is mentioned only as something to keep behind you.",
  },
  {
    id: "pc-010",
    subject: "pc",
    topic: "Detail & Fact",
    difficulty: 1,
    passage:
      "Clara Barton was working as a clerk in the U.S. Patent Office when the Civil War began in 1861. Seeing that wounded soldiers lacked basic supplies, she collected bandages, food, and clothing and delivered them to the front lines herself. Soldiers began calling her the Angel of the Battlefield. After the war she learned about the Red Cross movement while traveling in Europe, and in 1881 she founded the American Red Cross. She led the organization for more than twenty years.",
    question: "According to the passage, what was Clara Barton's job when the Civil War began?",
    choices: [
      "Clerk in the U.S. Patent Office",
      "Nurse in an army field hospital",
      "Leader of the American Red Cross",
      "Teacher at a school in Europe",
    ],
    answer: 0,
    explanation:
      "The first sentence states that she \"was working as a clerk in the U.S. Patent Office when the Civil War began.\" She did not found the American Red Cross until 1881, long after the war.",
  },
  {
    id: "pc-011",
    subject: "pc",
    topic: "Detail & Fact",
    difficulty: 1,
    passage:
      "Employees who wish to take vacation must submit a leave request form to their supervisor at least fourteen days before the first day of leave. Requests of more than five consecutive working days also require approval from the department manager. Supervisors will respond within three working days. If two employees in the same section ask for the same dates, the request received first will be given priority. Unused vacation days may be carried over to the next calendar year, up to a maximum of ten days.",
    question:
      "According to the passage, if two employees in the same section request the same vacation dates, priority goes to the employee",
    choices: [
      "who has worked for the company longer",
      "who has more unused vacation days",
      "whose request is for fewer working days",
      "whose request was received first",
    ],
    answer: 3,
    explanation:
      "The passage says \"the request received first will be given priority.\" Length of service may decide such things at some workplaces, but this passage never mentions it.",
  },
  {
    id: "pc-012",
    subject: "pc",
    topic: "Detail & Fact",
    difficulty: 2,
    passage:
      "An octopus has three hearts. Two of them pump blood through the gills, where it picks up oxygen, and the third sends that blood to the rest of the body. The blood itself is blue rather than red because it carries oxygen with a copper-based protein instead of the iron-based one found in humans. When an octopus swims, the heart that supplies the body stops beating, and the animal tires quickly. This is one reason an octopus usually prefers to crawl along the sea floor rather than swim.",
    question: "According to the passage, an octopus's blood is blue because it",
    choices: [
      "passes through the gills twice on each trip",
      "carries oxygen with a copper-based protein",
      "contains more iron than human blood does",
      "loses its oxygen when the animal swims",
    ],
    answer: 1,
    explanation:
      "The third sentence gives the reason directly: the blood \"carries oxygen with a copper-based protein instead of the iron-based one found in humans.\" The iron-based protein belongs to humans, not the octopus.",
  },
  {
    id: "pc-013",
    subject: "pc",
    topic: "Detail & Fact",
    difficulty: 2,
    passage:
      "In 1942 the U.S. Marine Corps recruited twenty-nine Navajo men to build a code based on their native language. Navajo was spoken by very few people outside the Navajo Nation and was rarely written down, which made it nearly impossible for an enemy to learn. The code talkers assigned Navajo words to military terms; the word for tortoise, for example, meant a tank. During the first two days of the battle for Iwo Jima, six code talkers sent and received more than eight hundred messages without an error. The code was never broken.",
    question: "According to the passage, the Navajo language was well suited for a code because",
    choices: [
      "few people outside the Navajo Nation spoke it",
      "it already had words for modern weapons",
      "it could be written down faster than English",
      "the Marines had used it in an earlier war",
    ],
    answer: 0,
    explanation:
      "The second sentence says Navajo \"was spoken by very few people outside the Navajo Nation and was rarely written down,\" which made it hard for an enemy to learn. The code talkers had to assign Navajo words to military terms, so the language did not already have them.",
  },
  {
    id: "pc-014",
    subject: "pc",
    topic: "Detail & Fact",
    difficulty: 2,
    passage:
      "Heat exhaustion and heat stroke are not the same condition, and they call for different responses. A person with heat exhaustion sweats heavily, has cool and clammy skin, and may feel weak or sick to the stomach. Moving the person to a cool place and offering sips of water is usually enough. Heat stroke is far more serious. The body temperature climbs to 103 degrees Fahrenheit or higher, and the person may become confused or pass out. Heat stroke is a medical emergency: call for help at once and cool the person with wet cloths, but do not give anything to drink.",
    question:
      "According to the passage, which of the following is a sign of heat stroke rather than heat exhaustion?",
    choices: [
      "Heavy sweating",
      "Cool, clammy skin",
      "A feeling of nausea",
      "Confusion or fainting",
    ],
    answer: 3,
    explanation:
      "The passage says a person with heat stroke \"may become confused or pass out.\" Heavy sweating, clammy skin, and feeling sick to the stomach are all listed under heat exhaustion.",
  },
  {
    id: "pc-015",
    subject: "pc",
    topic: "Detail & Fact",
    difficulty: 2,
    passage:
      "A credit score is a three-digit number, usually between 300 and 850, that lenders use to judge how likely a borrower is to repay a loan. The largest single factor in the most common scoring model is payment history, which makes up about 35 percent of the score. The amount a person owes counts for about 30 percent. Smaller shares come from the length of the credit history, the mix of account types, and recent applications for new credit. Income is not part of the calculation at all.",
    question: "According to the passage, which factor has the greatest effect on a credit score?",
    choices: [
      "The total amount of money owed",
      "The record of past payments",
      "The length of the credit history",
      "The borrower's yearly income",
    ],
    answer: 1,
    explanation:
      "The passage calls payment history \"the largest single factor\" at about 35 percent. The amount owed is second at about 30 percent, and income is not counted at all.",
  },
  {
    id: "pc-016",
    subject: "pc",
    topic: "Detail & Fact",
    difficulty: 3,
    passage:
      "The base library lends laptops to service members and their dependents who are at least sixteen years old. A laptop may be kept for seven days and renewed once for another seven, provided no one else is waiting for it. Renewals must be made in person at the front desk; they cannot be made by phone or online. A late fee of two dollars is charged for each day a laptop is overdue, and borrowing privileges are suspended once fees reach twenty dollars. Chargers are lent with every laptop and must be returned at the same time.",
    question:
      "According to the passage, a borrower who wants to keep a laptop for a second week must",
    choices: [
      "renew it by phone or online before it is due",
      "pay two dollars for each additional day",
      "renew it in person, if no one is waiting for it",
      "return the charger and borrow the laptop again",
    ],
    answer: 2,
    explanation:
      "A laptop may be \"renewed once for another seven\" days if no one else is waiting, and renewals \"must be made in person at the front desk.\" The two-dollar charge is a late fee for overdue laptops, not the cost of a renewal.",
  },

  // ───────────────────────── Inference ─────────────────────────
  {
    id: "pc-017",
    subject: "pc",
    topic: "Inference",
    difficulty: 1,
    passage:
      "Marcus looked up from the half-finished deck and studied the sky to the west. The clouds there had turned the color of slate, and the wind, which had been still all morning, now tugged at the plans weighted down on his workbench. He told the crew to stop cutting. Together they stretched tarps over the stacked lumber, carried the power saws into the garage, and unplugged the extension cords. \"We'll pick it up tomorrow,\" he said, glancing once more at the horizon.",
    question: "It can be inferred from the passage that Marcus stopped work because he",
    choices: [
      "expected a storm to arrive soon",
      "had run out of lumber for the deck",
      "found a mistake in the building plans",
      "thought the crew was working too slowly",
    ],
    answer: 0,
    explanation:
      "Dark clouds, rising wind, tarps over the lumber, and tools moved indoors all point to rain on the way. The lumber was still stacked on site, so he had not run out.",
  },
  {
    id: "pc-018",
    subject: "pc",
    topic: "Inference",
    difficulty: 1,
    passage:
      "The Pony Express began carrying mail in April 1860. Riders galloped between St. Joseph, Missouri, and Sacramento, California, changing horses at stations spaced ten to fifteen miles apart, and a letter could cross that distance in about ten days. No faster service existed at the time. Then, on October 24, 1861, workers joined the last wires of a telegraph line that linked the East and West coasts. Two days later, the Pony Express shut down for good. It had lasted barely a year and a half.",
    question: "The passage suggests that the Pony Express closed because",
    choices: [
      "its riders could no longer find fresh horses",
      "railroads had begun carrying mail more cheaply",
      "the route to California had become too dangerous",
      "the telegraph could send messages far faster",
    ],
    answer: 3,
    explanation:
      "The passage places the closing just two days after the coast-to-coast telegraph line was finished, which implies the telegraph replaced a service whose only advantage was speed. Railroads, a shortage of horses, and danger on the route are never mentioned.",
  },
  {
    id: "pc-019",
    subject: "pc",
    topic: "Inference",
    difficulty: 2,
    passage:
      "Items may be returned within thirty days of purchase. Customers who present the original receipt will be refunded in the same form of payment they used. Customers without a receipt will receive store credit equal to the lowest price at which the item sold during the past ninety days. Opened electronics may only be exchanged for the same model. Clearance items marked Final Sale cannot be returned or exchanged.",
    question:
      "Based on the passage, a customer without a receipt who returns a coat (not a Final Sale item) ten days after buying it",
    choices: [
      "will be refunded the full price in cash",
      "may receive less than the price paid",
      "must exchange it for the same model",
      "will not be allowed to return it",
    ],
    answer: 1,
    explanation:
      "Without a receipt, the customer gets store credit equal to the lowest price the item sold for in the past ninety days, which could be lower than what was actually paid. The same-model rule applies only to opened electronics.",
  },
  {
    id: "pc-020",
    subject: "pc",
    topic: "Inference",
    difficulty: 2,
    passage:
      "In 1847 a doctor named Ignaz Semmelweis was troubled by a pattern at his hospital in Vienna. Mothers in the ward staffed by doctors and medical students died of fever far more often than mothers in the ward staffed by midwives. He noticed that the doctors often came to the ward directly from examining dead bodies, while the midwives did not. Semmelweis required the doctors and students in his ward to wash their hands in a chlorine solution before touching a patient. Within months, deaths in the ward fell sharply.",
    question: "Which conclusion is best supported by the passage?",
    choices: [
      "Midwives had more medical training than doctors did.",
      "Chlorine could cure mothers who already had the fever.",
      "Something on the doctors' hands was causing the fever.",
      "Other hospitals quickly copied the handwashing rule.",
    ],
    answer: 2,
    explanation:
      "Deaths were higher where doctors came straight from examining bodies and fell once those doctors washed their hands, so their hands must have been carrying the cause. The chlorine was used on hands before contact, not as a treatment for sick mothers.",
  },
  {
    id: "pc-021",
    subject: "pc",
    topic: "Inference",
    difficulty: 2,
    passage:
      "The lithium-ion battery in a phone wears out a little each time it is charged, but how it is charged matters. A battery that sits at a full charge for hours ages faster than one that reaches full just before it is unplugged. For this reason, many phones now include a setting that learns when the owner usually wakes up. When the phone is plugged in at bedtime, it charges to 80 percent, pauses for most of the night, and finishes the last 20 percent shortly before the alarm goes off.",
    question:
      "It can be inferred that the purpose of the charging setting described in the passage is to",
    choices: [
      "make the phone charge faster in the morning",
      "reduce the electricity the charger uses overnight",
      "keep the alarm from draining the battery",
      "shorten the time the battery sits at full charge",
    ],
    answer: 3,
    explanation:
      "The passage says a battery that sits fully charged for hours ages faster, and then introduces the setting with \"For this reason.\" Delaying the last 20 percent until just before waking keeps the battery from sitting at full charge all night.",
  },
  {
    id: "pc-022",
    subject: "pc",
    topic: "Inference",
    difficulty: 3,
    passage:
      "Three years ago, the town of Millbrook replaced the traffic signals at four busy intersections with roundabouts. In the three years before the change, those intersections saw 23 crashes in which someone was injured. In the three years since, there have been 6. The total number of crashes, however, has barely changed; drivers still bump fenders about as often as before. Engineers point out that vehicles in a roundabout all travel in the same direction at low speed, so the high-speed, right-angle collisions common at signals almost never occur.",
    question: "Which conclusion is best supported by the passage?",
    choices: [
      "The roundabouts made crashes less severe, not less frequent.",
      "The roundabouts cut the total number of crashes by about three-fourths.",
      "Drivers in Millbrook have become more careful since the change.",
      "Traffic signals cause more crashes of every kind than roundabouts.",
    ],
    answer: 0,
    explanation:
      "Injury crashes fell from 23 to 6 while the total number of crashes \"has barely changed,\" so crashes happen about as often but do less harm. The three-fourths drop applies only to injury crashes, not to all crashes.",
  },
  {
    id: "pc-023",
    subject: "pc",
    topic: "Inference",
    difficulty: 2,
    passage:
      "A tree trunk grows outward, adding one new ring of wood each year. In a year with plenty of rain the ring is wide; in a dry year it is narrow. Because the oldest wood is at the center and the newest is just under the bark, a cross section of the trunk works like a calendar. A forester examining a stump in Arizona counted 140 rings. The ten rings closest to the center were unusually narrow, and the rest were of ordinary width.",
    question: "Based on the passage, the forester could reasonably conclude that the tree",
    choices: [
      "was cut down during a long drought",
      "grew more slowly as it became older",
      "lived through dry years when it was young",
      "received less rain than the trees around it",
    ],
    answer: 2,
    explanation:
      "The oldest wood is at the center, and narrow rings mean dry years, so ten narrow rings at the center point to dry conditions in the tree's first decade. A drought at the time of cutting would show as narrow rings near the bark instead.",
  },
  {
    id: "pc-024",
    subject: "pc",
    topic: "Inference",
    difficulty: 3,
    passage:
      "When the promotion list was posted, Dana found her name third from the top. She read it twice, folded her hands behind her back, and walked to the motor pool as she did every morning. Corporal Reyes, whose name was not on the list, was already under the hood of a truck. Dana picked up a wrench and began working beside him. Neither spoke for a while. At lunch she mentioned the weather, the broken lift, and the game on Saturday. It was Reyes who finally said, \"Congratulations, by the way.\"",
    question:
      "It can be inferred from the passage that Dana did not mention her promotion because she",
    choices: [
      "was disappointed to be only third on the list",
      "did not want to make Reyes feel worse",
      "had not yet understood that she was promoted",
      "thought Reyes had earned the promotion instead",
    ],
    answer: 1,
    explanation:
      "The passage points out that Reyes was not on the list, and Dana talks about everything except the promotion until he raises it himself, which suggests she was sparing his feelings. She read the list twice, so she clearly knew, and nothing shows disappointment.",
  },

  // ───────────────────────── Vocabulary in Context ─────────────────────────
  {
    id: "pc-025",
    subject: "pc",
    topic: "Vocabulary in Context",
    difficulty: 1,
    passage:
      "On their second day at the training center, new recruits line up outside the supply building. Inside, each one is issued four uniforms, two pairs of boots, a canvas bag, and a set of bedding. No money changes hands at the counter, and nothing is chosen; a clerk glances at each recruit, estimates a size, and slides the items across. Recruits whose boots do not fit are told to come back at the end of the week, after everyone else has been served.",
    question: "As used in the passage, the word \"issued\" most nearly means",
    choices: ["charged for", "supplied with", "measured for", "warned about"],
    answer: 1,
    explanation:
      "The clerk \"slides the items across\" and \"no money changes hands,\" so the recruits are simply being given their gear. That rules out being charged, and the clerk only estimates sizes rather than measuring.",
  },
  {
    id: "pc-026",
    subject: "pc",
    topic: "Vocabulary in Context",
    difficulty: 1,
    passage:
      "A used car that looks clean can still hide expensive problems. Before you agree on a price, pay an independent mechanic to inspect it. The mechanic will put the car on a lift and check whether the frame is sound, since a frame that was bent in a crash and poorly repaired may never drive straight again. Rust on the surface of a panel can be fixed cheaply, but weakness in the structure underneath cannot. If the seller refuses to allow an inspection, walk away.",
    question: "As used in the passage, the word \"sound\" most nearly means",
    choices: ["making a noise", "freshly painted", "in good condition", "light in weight"],
    answer: 2,
    explanation:
      "The mechanic is checking for a bent frame or \"weakness in the structure,\" so a sound frame is one that is solid and undamaged. The everyday meaning, a noise, does not fit the sentence.",
  },
  {
    id: "pc-027",
    subject: "pc",
    topic: "Vocabulary in Context",
    difficulty: 2,
    passage:
      "Frances Perkins became Secretary of Labor in 1933, the first woman ever to serve in a president's cabinet. She arrived with a list of goals that many in Washington considered unrealistic: a minimum wage, limits on child labor, and pensions for the elderly. Perkins championed these ideas for years, pressing them on lawmakers who would have preferred to ignore her. Her persistence paid off. The Social Security Act became law in 1935, and a federal minimum wage followed three years later.",
    question: "As used in the passage, the word \"championed\" most nearly means",
    choices: ["fought for", "competed against", "took credit for", "gave up on"],
    answer: 0,
    explanation:
      "Perkins kept \"pressing\" her ideas on lawmakers, and the passage praises her \"persistence,\" so championed means actively supported or fought for. A champion can be a winner of a contest, but that sense does not fit here.",
  },
  {
    id: "pc-028",
    subject: "pc",
    topic: "Vocabulary in Context",
    difficulty: 2,
    passage:
      "When the recession arrived, three of the four hardware stores in town closed within a year. Paulsen's Hardware weathered the downturn by doing what the larger stores would not. The owner cut her own salary before anyone else's, stopped stocking slow-selling items, and began offering repairs on lawn mowers and window screens. Sales stayed low for two years, but the store never missed a payroll. When the economy recovered, Paulsen's was the only hardware store left, and its customers remembered who had stayed.",
    question: "As used in the passage, the word \"weathered\" most nearly means",
    choices: ["was worn away by", "saw in advance", "tried to ignore", "came safely through"],
    answer: 3,
    explanation:
      "The other stores closed, but Paulsen's \"never missed a payroll\" and was still open when the economy recovered, so it survived the downturn. \"Worn away\" is another meaning of weathered, but the store was not destroyed.",
  },
  {
    id: "pc-029",
    subject: "pc",
    topic: "Vocabulary in Context",
    difficulty: 2,
    passage:
      "In 1941 a Swiss engineer named George de Mestral returned from a walk in the mountains and found his dog's fur covered with burrs. Curious about why they clung so stubbornly, he put one under a microscope and saw that it was covered with tiny hooks that caught on anything shaped like a loop. The observation gave him a novel idea for a fastener: two strips of fabric, one covered with hooks and the other with loops. Nothing like it existed. After years of experiments, he patented the invention, which became known as Velcro.",
    question: "As used in the passage, the word \"novel\" most nearly means",
    choices: ["new and original", "found in a story", "cheap and simple", "old and proven"],
    answer: 0,
    explanation:
      "The sentence \"Nothing like it existed\" shows the idea was completely new. A novel is also a book, but here the word is an adjective describing the idea.",
  },
  {
    id: "pc-030",
    subject: "pc",
    topic: "Vocabulary in Context",
    difficulty: 2,
    passage:
      "The maintenance team has received several reports of water collecting on the floor near the loading dock doors after heavy rain. Until the problem is addressed, employees should treat the area as a slip hazard. Yellow warning cones have been placed along the wet section, and forklifts are limited to walking speed when passing through. A contractor is scheduled to inspect the door seals and the drain on Thursday. Please report any new leaks to your shift supervisor.",
    question: "As used in the passage, the word \"addressed\" most nearly means",
    choices: ["spoken to", "sent by mail", "dealt with", "written down"],
    answer: 2,
    explanation:
      "The area stays a hazard until the leak is fixed, and a contractor is coming to inspect the seals and drain, so addressed means dealt with or taken care of. The problem has already been reported, so it is not waiting to be written down.",
  },
  {
    id: "pc-031",
    subject: "pc",
    topic: "Vocabulary in Context",
    difficulty: 3,
    passage:
      "The first test flights of the new aircraft went better than anyone had predicted, and the mood in the hangar was close to celebration. The chief engineer tempered the excitement with a reminder. The plane had flown only in clear weather, at low altitude, and with half its fuel load. The hard tests, she told the team, were still ahead. People went back to their stations a little quieter, and the checklists for the next flight were reviewed twice.",
    question: "As used in the passage, the word \"tempered\" most nearly means",
    choices: ["made harder", "grew angry at", "joined in", "toned down"],
    answer: 3,
    explanation:
      "After the engineer's reminder, people returned to work \"a little quieter,\" so she reduced the excitement rather than adding to it. Tempering can also mean hardening metal, and temper can mean anger, but neither sense fits this sentence.",
  },
  {
    id: "pc-032",
    subject: "pc",
    topic: "Vocabulary in Context",
    difficulty: 3,
    passage:
      "The city council gave the stadium proposal only qualified support at Tuesday's meeting. Members agreed that a new stadium could bring visitors and jobs downtown, but they refused to commit public money until the team's owners put their own share in writing. Two members also asked for an independent study of traffic and parking. The mayor called the vote a step forward. The owners, who had hoped to leave with a signed agreement, called it a delay.",
    question: "As used in the passage, the word \"qualified\" most nearly means",
    choices: [
      "trained and skilled",
      "limited by conditions",
      "strong and eager",
      "final and binding",
    ],
    answer: 1,
    explanation:
      "The council's support came with conditions: no public money until the owners commit in writing, plus a traffic study. The word \"only\" before qualified also signals that the support was partial, not strong or final.",
  },

  // ───────────────────────── Author's Purpose & Tone ─────────────────────────
  {
    id: "pc-033",
    subject: "pc",
    topic: "Author's Purpose & Tone",
    difficulty: 1,
    passage:
      "For a minor burn, hold the area under cool running water for at least ten minutes. Do not use ice, which can damage the skin further. Remove rings or other tight items near the burn before swelling begins. Once the burn has cooled, cover it loosely with a clean bandage. Do not break any blisters that form. If the burn is larger than about three inches across, or if it is on the face, hands, or a major joint, see a medical professional.",
    question: "The author's main purpose in writing this passage is to",
    choices: [
      "warn readers about the dangers of cooking at home",
      "describe how a burn damages layers of skin",
      "persuade readers to take a first-aid course",
      "explain how to treat a minor burn correctly",
    ],
    answer: 3,
    explanation:
      "The passage is a series of direct instructions (hold, remove, cover, do not break) for caring for a minor burn. It never mentions cooking, first-aid courses, or how burns affect skin layers.",
  },
  {
    id: "pc-034",
    subject: "pc",
    topic: "Author's Purpose & Tone",
    difficulty: 1,
    passage:
      "If you have a free Saturday, spend it on the Ridgeline Trail. The first mile climbs steadily through pine forest, and just when your legs start to complain, the trees open onto a view of the whole valley that is worth every step. The path is wide, well marked, and shaded for most of its length. Bring water and a lunch, because you will not want to hurry back. I have hiked in this county for twenty years, and I cannot think of a better way to spend a morning.",
    question: "The author's attitude toward the Ridgeline Trail can best be described as",
    choices: ["enthusiastic", "cautious", "indifferent", "critical"],
    answer: 0,
    explanation:
      "Phrases such as \"worth every step\" and \"I cannot think of a better way to spend a morning\" show strong approval. The advice to bring water is practical, not a warning.",
  },
  {
    id: "pc-035",
    subject: "pc",
    topic: "Author's Purpose & Tone",
    difficulty: 2,
    passage:
      "The county plans to save money by closing the public library on Sundays. On paper the savings look sensible. In practice, Sunday is the one day many working families can visit at all. It is when students without internet at home finish their assignments, when job seekers use the computers to fill out applications, and when parents who work six days a week bring their children to choose books. The county would save less than one percent of its budget. The people who would lose the most are those with the fewest other options.",
    question: "The author wrote this passage primarily to",
    choices: [
      "explain how the county sets its yearly budget",
      "argue against closing the library on Sundays",
      "describe the services a public library offers",
      "encourage families to visit the library more often",
    ],
    answer: 1,
    explanation:
      "The author sets small savings against a large cost to the people who depend on Sunday hours, which is an argument against the plan. The library's services are listed as reasons for that argument, not as the point of the passage.",
  },
  {
    id: "pc-036",
    subject: "pc",
    topic: "Author's Purpose & Tone",
    difficulty: 2,
    passage:
      "People like to say that great musicians are born, not made. It is a comforting idea, because it excuses the rest of us from trying. But ask any accomplished player how the skill was acquired, and the answer is rarely a story about gifts. It is a story about scales repeated until they were dull, about slow practice with a metronome, about a teacher who would not accept almost right. Talent may decide who starts out ahead. It does not decide who is still improving ten years later.",
    question: "The author of the passage would most likely agree with which statement?",
    choices: [
      "Natural talent plays no part at all in learning music.",
      "Most people give up music because good teachers are rare.",
      "Over time, steady practice matters more than natural talent.",
      "Great musicians rarely explain how they learned to play.",
    ],
    answer: 2,
    explanation:
      "The last two sentences say talent may give a head start but does not decide who keeps improving, and the middle of the passage credits long, disciplined practice. The author admits talent \"may decide who starts out ahead,\" so saying it plays no part goes too far.",
  },
  {
    id: "pc-037",
    subject: "pc",
    topic: "Author's Purpose & Tone",
    difficulty: 2,
    passage:
      "A century ago, a person standing almost anywhere in the United States could look up on a clear night and see the Milky Way. Today most Americans live where it can no longer be seen. Outdoor lighting has brightened the night sky a little more each year, and the loss has gone largely unnoticed. Yet the fix is neither difficult nor costly: shielded fixtures that aim light downward, and switches that turn it off when no one is there. We are giving up one of the oldest sights in human experience for want of a lampshade.",
    question: "The tone of the passage is best described as",
    choices: ["amused", "concerned", "detached", "hopeless"],
    answer: 1,
    explanation:
      "Words such as \"loss\" and \"giving up one of the oldest sights in human experience\" show the author is troubled by the change. The author also says the fix \"is neither difficult nor costly,\" so the tone is not hopeless.",
  },
  {
    id: "pc-038",
    subject: "pc",
    topic: "Author's Purpose & Tone",
    difficulty: 2,
    passage:
      "Shoppers comparing computers often confuse memory with storage, and the labels do not help, since both are measured in gigabytes. Storage is where files and programs are kept when the computer is off; it works like a filing cabinet. Memory is the space the computer uses for whatever it is doing right now; it works like the top of a desk. A bigger desk lets you spread out more work at once, while a bigger cabinet lets you keep more in total. A machine that slows down when many programs are open usually needs more memory, not more storage.",
    question: "The author's main purpose in writing this passage is to",
    choices: [
      "clear up a common confusion between two computer terms",
      "recommend a particular kind of computer to shoppers",
      "argue that computer labels should be easier to read",
      "show readers how to add more memory to a computer",
    ],
    answer: 0,
    explanation:
      "The passage opens by saying shoppers confuse memory with storage and then explains each with a comparison. The remark about labels is a passing comment, and no product or installation steps are given.",
  },
  {
    id: "pc-039",
    subject: "pc",
    topic: "Author's Purpose & Tone",
    difficulty: 3,
    passage:
      "The makers of the FocusBand claim that wearing their device for twenty minutes a day will sharpen memory, improve sleep, and raise test scores. Their evidence is a single study of thirty-one volunteers, paid for by the company and never published in a scientific journal. The volunteers who wore the band did report feeling more alert. So, one suspects, would volunteers handed any impressive-looking gadget and told it would help. Until an independent laboratory repeats the results, buyers might do better to spend the 200 dollars on a good mattress.",
    question:
      "The author most likely mentions that the study was paid for by the company in order to",
    choices: [
      "show that the company believes in its product",
      "explain why the device costs 200 dollars",
      "suggest that the results may not be trustworthy",
      "prove that the device has no effect on users",
    ],
    answer: 2,
    explanation:
      "The detail appears in a list of weaknesses (one small study, company funded, unpublished), and the author then asks for an \"independent laboratory\" to repeat it, so the point is that the evidence may be biased. The author doubts the claims but stops short of saying the device has been proven useless.",
  },
  {
    id: "pc-040",
    subject: "pc",
    topic: "Author's Purpose & Tone",
    difficulty: 3,
    passage:
      "Surgeons and pilots are among the most highly trained people in any workforce, and for years many of them resisted the idea that a printed checklist could teach them anything. The resistance was understandable; a checklist can feel like an insult to expertise. But the steps experts skip are seldom the difficult ones. They are the routine ones, forgotten precisely because they have been done a thousand times. Hospitals that adopted a short surgical checklist saw complications fall. Skill, it seems, is no protection against a lapse of attention, and pride is a poor reason to refuse a tool that works.",
    question: "The author of the passage would most likely agree with which statement?",
    choices: [
      "Checklists are mainly useful for workers still in training.",
      "Experts who resist checklists do not care about safety.",
      "Highly trained people make more mistakes than beginners do.",
      "Even experts benefit from simple tools that catch routine errors.",
    ],
    answer: 3,
    explanation:
      "The author says skill \"is no protection against a lapse of attention\" and calls the checklist \"a tool that works\" for highly trained people. The author also calls the resistance \"understandable,\" so accusing experts of not caring about safety is too harsh.",
  },
];
