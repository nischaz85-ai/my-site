import type { Question } from "@/lib/types";

export const questions: Question[] = [
  // ───────────────────────── Electricity Fundamentals ─────────────────────────
  {
    id: "ei-001",
    subject: "ei",
    topic: "Electricity Fundamentals",
    difficulty: 1,
    question: "What unit is used to measure electrical resistance?",
    choices: ["Volt", "Ampere", "Ohm", "Watt"],
    answer: 2,
    explanation:
      "Resistance is measured in ohms (Ω). Volts measure voltage, amperes measure current, and watts measure power.",
  },
  {
    id: "ei-002",
    subject: "ei",
    topic: "Electricity Fundamentals",
    difficulty: 1,
    question: "Which instrument is used to measure the voltage between two points in a circuit?",
    choices: ["Voltmeter", "Ammeter", "Ohmmeter", "Wattmeter"],
    answer: 0,
    explanation:
      "A voltmeter measures voltage, the difference in electrical pressure between two points. An ammeter measures current, an ohmmeter measures resistance, and a wattmeter measures power.",
  },
  {
    id: "ei-003",
    subject: "ei",
    topic: "Electricity Fundamentals",
    difficulty: 1,
    question: "Which of these materials is the best conductor of electricity?",
    choices: ["Rubber", "Glass", "Dry wood", "Copper"],
    answer: 3,
    explanation:
      "Copper is a metal whose electrons move freely, so it conducts very well and is the standard material for wiring. Rubber, glass and dry wood are insulators that block current.",
  },
  {
    id: "ei-004",
    subject: "ei",
    topic: "Electricity Fundamentals",
    difficulty: 1,
    question: "Which term describes the electrical pressure that pushes charge through a circuit?",
    choices: ["Current", "Voltage", "Resistance", "Power"],
    answer: 1,
    explanation:
      "Voltage is the push, like water pressure in a pipe. Current is the flow that results, resistance opposes the flow, and power is the rate at which energy is used.",
  },
  {
    id: "ei-005",
    subject: "ei",
    topic: "Electricity Fundamentals",
    difficulty: 2,
    question:
      "A lamp is connected to a battery with two wires. In which direction do the electrons actually move?",
    choices: [
      "From the positive terminal, through the lamp, to the negative terminal",
      "From the negative terminal, through the lamp, to the positive terminal",
      "Out of both terminals at once, meeting inside the lamp",
      "Back and forth, reversing direction many times each second",
    ],
    answer: 1,
    explanation:
      "Electrons carry a negative charge, so they are pushed away from the negative terminal and pulled toward the positive terminal. Conventional current is drawn the opposite way, but the electrons themselves travel from negative to positive.",
  },
  {
    id: "ei-006",
    subject: "ei",
    topic: "Electricity Fundamentals",
    difficulty: 2,
    question: "A resistor is marked 4.7 MΩ. What is its resistance in ohms?",
    choices: ["4,700 Ω", "47,000 Ω", "470,000 Ω", "4,700,000 Ω"],
    answer: 3,
    explanation:
      "The prefix mega (M) means one million. 4.7 × 1,000,000 = 4,700,000 Ω.",
  },
  {
    id: "ei-007",
    subject: "ei",
    topic: "Electricity Fundamentals",
    difficulty: 2,
    question: "A sensor draws 250 mA. How many amperes is that?",
    choices: ["0.25 A", "2.5 A", "25 A", "0.025 A"],
    answer: 0,
    explanation:
      "The prefix milli (m) means one-thousandth, so divide by 1,000: 250 ÷ 1,000 = 0.25 A.",
  },
  {
    id: "ei-008",
    subject: "ei",
    topic: "Electricity Fundamentals",
    difficulty: 2,
    question:
      "In the American Wire Gauge (AWG) system, how does 18-gauge copper wire compare with 12-gauge copper wire?",
    choices: [
      "It is thicker and can safely carry more current",
      "It is thicker but can safely carry less current",
      "It is thinner and can safely carry less current",
      "It is thinner but can safely carry more current",
    ],
    answer: 2,
    explanation:
      "AWG numbers run backwards: the larger the gauge number, the thinner the wire. A thinner wire has more resistance and overheats sooner, so it can safely carry less current.",
  },
  {
    id: "ei-009",
    subject: "ei",
    topic: "Electricity Fundamentals",
    difficulty: 2,
    question:
      "Silicon is widely used to make diodes and transistors because it is which type of material?",
    choices: ["A semiconductor", "A conductor", "An insulator", "A superconductor"],
    answer: 0,
    explanation:
      "Silicon is a semiconductor: it conducts better than an insulator but worse than a metal, and its conductivity can be controlled. That control is what makes diodes, transistors and chips possible.",
  },
  {
    id: "ei-010",
    subject: "ei",
    topic: "Electricity Fundamentals",
    difficulty: 2,
    question:
      "You rub a balloon on your hair and the balloon picks up extra electrons. What charge does the balloon now have?",
    choices: [
      "A positive charge",
      "No net charge",
      "A negative charge",
      "A charge that alternates between positive and negative",
    ],
    answer: 2,
    explanation:
      "Electrons carry negative charge, so an object with extra electrons is negatively charged. Your hair, having lost those electrons, is left with a positive charge.",
  },
  {
    id: "ei-011",
    subject: "ei",
    topic: "Electricity Fundamentals",
    difficulty: 3,
    question:
      "What is the main purpose of the third (round) grounding prong on a three-prong appliance plug?",
    choices: [
      "It lets the appliance draw extra current when it needs more power",
      "It gives fault current a safe path to earth if the metal case becomes live",
      "It converts the AC from the outlet into DC for the appliance",
      "It carries the normal return current from the appliance back to the outlet",
    ],
    answer: 1,
    explanation:
      "The grounding prong connects the appliance's metal case to earth. If a live wire touches the case, the fault current flows through the ground wire and trips the breaker instead of passing through the person touching the appliance. Normal return current uses the neutral wire, not the ground.",
  },
  {
    id: "ei-012",
    subject: "ei",
    topic: "Electricity Fundamentals",
    difficulty: 3,
    question: "To measure the current flowing through a lamp, how should an ammeter be connected?",
    choices: [
      "In parallel with the lamp, across its two terminals",
      "Across the battery terminals, with the lamp removed",
      "Between the lamp's metal housing and earth ground",
      "In series with the lamp, so the same current flows through both",
    ],
    answer: 3,
    explanation:
      "An ammeter must be placed in the path of the current, in series with the part being measured, so that all of that current passes through the meter. A voltmeter is the meter that connects in parallel, across a part.",
  },

  // ───────────────────────────── Ohm's Law & Power ─────────────────────────────
  {
    id: "ei-013",
    subject: "ei",
    topic: "Ohm's Law & Power",
    difficulty: 1,
    question: "A 12 V battery is connected across a 4 Ω resistor. How much current flows?",
    choices: ["48 A", "8 A", "0.33 A", "3 A"],
    answer: 3,
    explanation: "Use I = V ÷ R: 12 V ÷ 4 Ω = 3 A.",
  },
  {
    id: "ei-014",
    subject: "ei",
    topic: "Ohm's Law & Power",
    difficulty: 1,
    question:
      "A current of 2 A flows through a 10 Ω resistor. What is the voltage across the resistor?",
    choices: ["5 V", "20 V", "12 V", "0.2 V"],
    answer: 1,
    explanation: "Use V = I × R: 2 A × 10 Ω = 20 V.",
  },
  {
    id: "ei-015",
    subject: "ei",
    topic: "Ohm's Law & Power",
    difficulty: 1,
    question: "Which equation correctly states Ohm's law?",
    choices: ["V = I ÷ R", "V = R ÷ I", "V = I × R", "V = I + R"],
    answer: 2,
    explanation:
      "Ohm's law says voltage equals current times resistance, V = I × R. It can be rearranged to I = V ÷ R or R = V ÷ I.",
  },
  {
    id: "ei-016",
    subject: "ei",
    topic: "Ohm's Law & Power",
    difficulty: 2,
    question: "A toaster plugged into a 120 V outlet draws 10 A. How much power does it use?",
    choices: ["1,200 W", "12 W", "130 W", "110 W"],
    answer: 0,
    explanation: "Use P = V × I: 120 V × 10 A = 1,200 W.",
  },
  {
    id: "ei-017",
    subject: "ei",
    topic: "Ohm's Law & Power",
    difficulty: 2,
    question:
      "A circuit has 24 V applied and a current of 0.5 A. What is the resistance of the circuit?",
    choices: ["12 Ω", "24.5 Ω", "48 Ω", "4.8 Ω"],
    answer: 2,
    explanation:
      "Use R = V ÷ I: 24 V ÷ 0.5 A = 48 Ω. Dividing by one-half is the same as multiplying by 2.",
  },
  {
    id: "ei-018",
    subject: "ei",
    topic: "Ohm's Law & Power",
    difficulty: 2,
    question: "A 60 W lamp operates on 120 V. How much current does it draw?",
    choices: ["2 A", "60 A", "7,200 A", "0.5 A"],
    answer: 3,
    explanation: "Rearrange P = V × I to get I = P ÷ V: 60 W ÷ 120 V = 0.5 A.",
  },
  {
    id: "ei-019",
    subject: "ei",
    topic: "Ohm's Law & Power",
    difficulty: 2,
    question:
      "The voltage across a fixed resistor is doubled. What happens to the current through it?",
    choices: [
      "It is cut in half",
      "It doubles",
      "It stays the same",
      "It becomes four times as large",
    ],
    answer: 1,
    explanation:
      "From I = V ÷ R, current is directly proportional to voltage when resistance does not change. Twice the voltage pushes twice the current.",
  },
  {
    id: "ei-020",
    subject: "ei",
    topic: "Ohm's Law & Power",
    difficulty: 2,
    question:
      "The resistance of a circuit is tripled while the voltage stays the same. What happens to the current?",
    choices: [
      "It drops to one-third of its original value",
      "It rises to three times its original value",
      "It drops to one-ninth of its original value",
      "It stays the same because the voltage did not change",
    ],
    answer: 0,
    explanation:
      "From I = V ÷ R, current is inversely proportional to resistance. Three times the resistance with the same voltage gives one-third of the current.",
  },
  {
    id: "ei-021",
    subject: "ei",
    topic: "Ohm's Law & Power",
    difficulty: 2,
    question: "A 1,500 W space heater runs for 4 hours. How much energy does it use?",
    choices: ["6 kWh", "60 kWh", "375 kWh", "6,000 kWh"],
    answer: 0,
    explanation:
      "Energy = power × time. Convert to kilowatts first: 1,500 W = 1.5 kW, and 1.5 kW × 4 h = 6 kWh.",
  },
  {
    id: "ei-022",
    subject: "ei",
    topic: "Ohm's Law & Power",
    difficulty: 3,
    question:
      "A current of 3 A flows through a 5 Ω resistor. How much power does the resistor dissipate?",
    choices: ["15 W", "45 W", "75 W", "225 W"],
    answer: 1,
    explanation:
      "First find the voltage: V = I × R = 3 × 5 = 15 V. Then P = V × I = 15 × 3 = 45 W. The shortcut P = I² × R gives the same result: 9 × 5 = 45 W.",
  },
  {
    id: "ei-023",
    subject: "ei",
    topic: "Ohm's Law & Power",
    difficulty: 3,
    question:
      "A 100 W lamp is left on 10 hours a day for 30 days. If electricity costs $0.15 per kilowatt-hour, what does it cost to run the lamp for that period?",
    choices: ["$0.15", "$0.45", "$45.00", "$4.50"],
    answer: 3,
    explanation:
      "100 W = 0.1 kW, and the lamp runs 10 × 30 = 300 hours. Energy = 0.1 kW × 300 h = 30 kWh, and 30 × $0.15 = $4.50.",
  },
  {
    id: "ei-024",
    subject: "ei",
    topic: "Ohm's Law & Power",
    difficulty: 3,
    question:
      "A heating element connected to a 12 V supply uses 36 W of power. What is the resistance of the element?",
    choices: ["3 Ω", "0.33 Ω", "4 Ω", "432 Ω"],
    answer: 2,
    explanation:
      "First find the current: I = P ÷ V = 36 ÷ 12 = 3 A. Then use Ohm's law: R = V ÷ I = 12 ÷ 3 = 4 Ω.",
  },

  // ───────────────────────── Series & Parallel Circuits ─────────────────────────
  {
    id: "ei-025",
    subject: "ei",
    topic: "Series & Parallel Circuits",
    difficulty: 1,
    question:
      "Resistors of 2 Ω, 3 Ω and 5 Ω are connected in series. What is the total resistance?",
    choices: ["30 Ω", "10 Ω", "About 0.97 Ω", "About 3.3 Ω"],
    answer: 1,
    explanation: "Resistances in series simply add: 2 + 3 + 5 = 10 Ω.",
  },
  {
    id: "ei-026",
    subject: "ei",
    topic: "Series & Parallel Circuits",
    difficulty: 1,
    question:
      "A string of holiday lights is wired in series. What happens when one bulb burns out and leaves a gap in the circuit?",
    choices: [
      "All of the bulbs go out",
      "Only the burned-out bulb goes dark",
      "The remaining bulbs get brighter",
      "The remaining bulbs get dimmer but stay lit",
    ],
    answer: 0,
    explanation:
      "A series circuit has only one path for current. A gap anywhere opens that path, so current stops everywhere and every bulb goes dark.",
  },
  {
    id: "ei-027",
    subject: "ei",
    topic: "Series & Parallel Circuits",
    difficulty: 1,
    question: "Which statement is true of a series circuit?",
    choices: [
      "Each component has its own separate path back to the source",
      "The total resistance is less than the smallest resistor",
      "The same current flows through every component",
      "Every component always has the full source voltage across it",
    ],
    answer: 2,
    explanation:
      "A series circuit has a single path, so the same current must pass through every component. The other statements describe parallel circuits.",
  },
  {
    id: "ei-028",
    subject: "ei",
    topic: "Series & Parallel Circuits",
    difficulty: 2,
    question: "Two 10 Ω resistors are connected in parallel. What is their combined resistance?",
    choices: ["20 Ω", "10 Ω", "100 Ω", "5 Ω"],
    answer: 3,
    explanation:
      "For equal resistors in parallel, divide one resistor's value by the number of resistors: 10 ÷ 2 = 5 Ω. The general formula agrees: (10 × 10) ÷ (10 + 10) = 100 ÷ 20 = 5 Ω.",
  },
  {
    id: "ei-029",
    subject: "ei",
    topic: "Series & Parallel Circuits",
    difficulty: 2,
    question:
      "Three lamps are wired in parallel across a 120 V supply. If one lamp burns out, what happens to the other two?",
    choices: [
      "They both go out because the circuit is broken",
      "They glow dimmer because the voltage is shared",
      "They burn out too because the current doubles",
      "They stay lit at the same brightness as before",
    ],
    answer: 3,
    explanation:
      "Each lamp in a parallel circuit is on its own branch and has the full 120 V across it. Opening one branch does not change the voltage or the current in the other branches, so they keep working as before.",
  },
  {
    id: "ei-030",
    subject: "ei",
    topic: "Series & Parallel Circuits",
    difficulty: 2,
    question:
      "A flashlight uses four 1.5 V cells connected in series. What total voltage do they supply?",
    choices: ["1.5 V", "3 V", "6 V", "0.375 V"],
    answer: 2,
    explanation: "Voltages of cells in series add: 4 × 1.5 V = 6 V.",
  },
  {
    id: "ei-031",
    subject: "ei",
    topic: "Series & Parallel Circuits",
    difficulty: 2,
    question:
      "Two identical 12 V batteries are connected in parallel (positive to positive, negative to negative). What does the combination provide?",
    choices: [
      "12 V, with more current capacity than one battery",
      "24 V, with more current capacity than one battery",
      "24 V, with the same current capacity as one battery",
      "6 V, with the same current capacity as one battery",
    ],
    answer: 0,
    explanation:
      "Batteries in parallel keep the same voltage, 12 V, but their capacities add, so the pair can supply more current or last longer. Connecting them in series is what would give 24 V.",
  },
  {
    id: "ei-032",
    subject: "ei",
    topic: "Series & Parallel Circuits",
    difficulty: 2,
    question: "How must a fuse be connected in order to protect a circuit?",
    choices: [
      "In parallel with the load, so it shares the load's current",
      "In series with the circuit, so all of the current passes through it",
      "Directly across the two terminals of the power source",
      "Between the load and ground, so it carries current only during a fault",
    ],
    answer: 1,
    explanation:
      "A fuse goes in series so that every bit of the circuit's current flows through it. When the current exceeds the fuse's rating, the fuse melts, opens the single path, and stops the current.",
  },
  {
    id: "ei-033",
    subject: "ei",
    topic: "Series & Parallel Circuits",
    difficulty: 2,
    question:
      "A bare wire accidentally touches across the two terminals of a battery, bypassing the lamp it was powering. What is this condition called, and what happens to the current?",
    choices: [
      "An open circuit; the current drops to zero",
      "A short circuit; the current rises sharply",
      "An open circuit; the current rises sharply",
      "A short circuit; the current drops to zero",
    ],
    answer: 1,
    explanation:
      "A short circuit is an unintended path of very low resistance that bypasses the load. Since I = V ÷ R, a very small resistance means a very large current.",
  },
  {
    id: "ei-034",
    subject: "ei",
    topic: "Series & Parallel Circuits",
    difficulty: 3,
    question:
      "A 6 Ω resistor and a 3 Ω resistor are connected in parallel across a 12 V battery. What total current does the battery supply?",
    choices: ["About 1.3 A", "2 A", "6 A", "4 A"],
    answer: 2,
    explanation:
      "Each branch has the full 12 V across it. The 6 Ω branch draws 12 ÷ 6 = 2 A and the 3 Ω branch draws 12 ÷ 3 = 4 A, so the total is 2 + 4 = 6 A.",
  },
  {
    id: "ei-035",
    subject: "ei",
    topic: "Series & Parallel Circuits",
    difficulty: 3,
    question:
      "A 4 Ω resistor and an 8 Ω resistor are connected in series across a 24 V battery. What is the voltage across the 8 Ω resistor?",
    choices: ["8 V", "12 V", "24 V", "16 V"],
    answer: 3,
    explanation:
      "Total resistance is 4 + 8 = 12 Ω, so the current is 24 ÷ 12 = 2 A. The voltage across the 8 Ω resistor is 2 A × 8 Ω = 16 V (the other 8 V is across the 4 Ω resistor).",
  },
  {
    id: "ei-036",
    subject: "ei",
    topic: "Series & Parallel Circuits",
    difficulty: 3,
    question:
      "A 6 Ω resistor is connected in series with a pair of 12 Ω resistors that are in parallel with each other. What is the total resistance of the combination?",
    choices: ["12 Ω", "30 Ω", "3 Ω", "18 Ω"],
    answer: 0,
    explanation:
      "Solve the parallel pair first: two equal 12 Ω resistors in parallel make 12 ÷ 2 = 6 Ω. Then add the series resistor: 6 + 6 = 12 Ω.",
  },

  // ──────────────────────────────── Components ────────────────────────────────
  {
    id: "ei-037",
    subject: "ei",
    topic: "Components",
    difficulty: 1,
    question:
      "Which component stores electrical energy as charge on two plates separated by an insulator?",
    choices: ["Capacitor", "Resistor", "Inductor", "Diode"],
    answer: 0,
    explanation:
      "A capacitor is two conducting plates with an insulator between them, and it stores energy as charge on those plates. An inductor also stores energy, but in the magnetic field of a coil.",
  },
  {
    id: "ei-038",
    subject: "ei",
    topic: "Components",
    difficulty: 1,
    question: "What is the main job of a diode?",
    choices: [
      "To store charge and release it later",
      "To raise the voltage of an AC supply",
      "To limit current by turning energy into heat",
      "To let current flow in only one direction",
    ],
    answer: 3,
    explanation:
      "A diode acts like a one-way valve: it conducts in the forward direction and blocks current in the reverse direction. The other jobs belong to a capacitor, a transformer and a resistor.",
  },
  {
    id: "ei-039",
    subject: "ei",
    topic: "Components",
    difficulty: 1,
    question: "What do the colored bands painted on a resistor tell you?",
    choices: [
      "The maximum voltage it can withstand",
      "The direction current must flow through it",
      "Its resistance value and tolerance",
      "The date and place it was manufactured",
    ],
    answer: 2,
    explanation:
      "The color code gives the resistance in ohms and the tolerance, which is how far the actual value may differ from the marked value. A resistor works the same in either direction.",
  },
  {
    id: "ei-040",
    subject: "ei",
    topic: "Components",
    difficulty: 1,
    question: "Capacitance is measured in which unit?",
    choices: ["Henry", "Farad", "Ohm", "Hertz"],
    answer: 1,
    explanation:
      "Capacitance is measured in farads (F). The henry measures inductance, the ohm measures resistance, and the hertz measures frequency.",
  },
  {
    id: "ei-041",
    subject: "ei",
    topic: "Components",
    difficulty: 2,
    question:
      "An inductor is a coil of wire. When current flows through it, where does it store energy?",
    choices: [
      "In an electric field between two plates",
      "In a chemical reaction inside the coil",
      "In a magnetic field around the coil",
      "In the heat built up in its insulation",
    ],
    answer: 2,
    explanation:
      "Current through a coil creates a magnetic field, and an inductor stores its energy in that field. Storing energy in an electric field between plates describes a capacitor.",
  },
  {
    id: "ei-042",
    subject: "ei",
    topic: "Components",
    difficulty: 2,
    question: "What are the two most common uses of a transistor?",
    choices: [
      "Storing charge and smoothing out voltage ripple",
      "Amplifying signals and switching current on and off",
      "Stepping AC voltage up and stepping it down",
      "Opening a circuit during overloads and short circuits",
    ],
    answer: 1,
    explanation:
      "A transistor lets a small signal control a much larger current, so it is used as an amplifier or as an electronic switch. The other choices describe a capacitor, a transformer and a fuse.",
  },
  {
    id: "ei-043",
    subject: "ei",
    topic: "Components",
    difficulty: 2,
    question: "Which description best fits a relay?",
    choices: [
      "A switch operated by an electromagnet, so a small current can control a larger one",
      "A coil that opposes changes in current and stores energy in a magnetic field",
      "A strip of metal that melts and opens the circuit when the current is too high",
      "A pair of windings on an iron core that raises or lowers an AC voltage",
    ],
    answer: 0,
    explanation:
      "A relay is an electrically operated switch. A small current through its coil creates a magnetic pull that moves the contacts, which can switch a much larger current. The other choices describe an inductor, a fuse and a transformer.",
  },
  {
    id: "ei-044",
    subject: "ei",
    topic: "Components",
    difficulty: 2,
    question: "On a schematic diagram, what component does a zigzag line represent?",
    choices: ["A capacitor", "An inductor", "A battery", "A resistor"],
    answer: 3,
    explanation:
      "A zigzag line is the schematic symbol for a resistor. A capacitor is drawn as two parallel lines with a gap, an inductor as a row of loops, and a battery as alternating long and short parallel lines.",
  },
  {
    id: "ei-045",
    subject: "ei",
    topic: "Components",
    difficulty: 2,
    question: "Under what condition does a light-emitting diode (LED) give off light?",
    choices: [
      "When its filament is heated until it glows",
      "When current flows through it in the reverse direction",
      "When it is fully charged and no current flows",
      "When current flows through it in the forward direction",
    ],
    answer: 3,
    explanation:
      "An LED is a diode, so it conducts in only one direction, and it emits light while forward current flows through it. It has no filament, and it stays dark if connected backwards.",
  },
  {
    id: "ei-046",
    subject: "ei",
    topic: "Components",
    difficulty: 2,
    question: "What advantage does a circuit breaker have over a fuse?",
    choices: [
      "It can be reset and used again after it trips",
      "It allows more current than the wiring is rated for",
      "It protects a circuit without interrupting the current",
      "It works on DC circuits, while a fuse does not",
    ],
    answer: 0,
    explanation:
      "Both devices open the circuit when the current is too high. A fuse does it by melting and must be replaced, while a breaker trips like a switch and can simply be reset.",
  },
  {
    id: "ei-047",
    subject: "ei",
    topic: "Components",
    difficulty: 3,
    question: "What are the three terminals of a bipolar junction transistor called?",
    choices: [
      "Anode, cathode and gate",
      "Emitter, base and collector",
      "Source, gate and drain",
      "Primary, secondary and core",
    ],
    answer: 1,
    explanation:
      "A bipolar junction transistor has an emitter, a base and a collector; a small base current controls a larger current between collector and emitter. Source, gate and drain belong to a field-effect transistor, and anode and cathode are the terminals of a diode.",
  },
  {
    id: "ei-048",
    subject: "ei",
    topic: "Components",
    difficulty: 3,
    question:
      "A capacitor is connected in series with a lamp and a battery. Once the capacitor is fully charged, what happens to the current in the circuit?",
    choices: [
      "It keeps flowing at a steady rate through the capacitor",
      "It rises steadily until the fuse blows",
      "It stops, because a charged capacitor blocks steady DC",
      "It reverses direction and flows back into the battery",
    ],
    answer: 2,
    explanation:
      "Current flows only while the capacitor is charging. When the voltage across the capacitor equals the battery voltage, there is nothing left to push charge, and the insulator between the plates blocks steady DC.",
  },

  // ──────────────────────────── AC, DC & Magnetism ────────────────────────────
  {
    id: "ei-049",
    subject: "ei",
    topic: "AC, DC & Magnetism",
    difficulty: 1,
    question: "What is the name for electric current that always flows in the same direction?",
    choices: ["Alternating current", "Direct current", "Three-phase current", "Eddy current"],
    answer: 1,
    explanation:
      "Direct current (DC) flows in one direction only, as from a battery. Alternating current (AC) repeatedly reverses direction.",
  },
  {
    id: "ei-050",
    subject: "ei",
    topic: "AC, DC & Magnetism",
    difficulty: 1,
    question:
      "What are the standard voltage and frequency at an ordinary household wall outlet in the United States?",
    choices: ["240 V at 50 Hz", "120 V at 50 Hz", "12 V at 60 Hz", "120 V at 60 Hz"],
    answer: 3,
    explanation:
      "Standard US household outlets supply about 120 V AC at a frequency of 60 Hz. Many other countries use roughly 230 V at 50 Hz.",
  },
  {
    id: "ei-051",
    subject: "ei",
    topic: "AC, DC & Magnetism",
    difficulty: 2,
    question: "As the frequency of a radio wave increases, what happens to its wavelength?",
    choices: [
      "It gets longer",
      "It stays the same",
      "It gets shorter",
      "It doubles each time the frequency doubles",
    ],
    answer: 2,
    explanation:
      "All radio waves travel at the same speed, the speed of light, and wavelength = speed ÷ frequency. A higher frequency therefore means a shorter wavelength.",
  },
  {
    id: "ei-052",
    subject: "ei",
    topic: "AC, DC & Magnetism",
    difficulty: 1,
    question: "Which of these supplies direct current (DC)?",
    choices: [
      "A flashlight battery",
      "A household wall outlet",
      "The secondary winding of a transformer",
      "A power-plant alternator",
    ],
    answer: 0,
    explanation:
      "A battery produces current chemically, and that current always flows in one direction, so it is a DC source. Wall outlets, transformers and alternators all deliver AC.",
  },
  {
    id: "ei-053",
    subject: "ei",
    topic: "AC, DC & Magnetism",
    difficulty: 2,
    question:
      "Household power in the United States has a frequency of 60 Hz. What does that mean?",
    choices: [
      "The current completes 60 full cycles every second",
      "The current reverses direction 60 times every minute",
      "The voltage reaches a peak of 60 V in each cycle",
      "The current completes one full cycle every 60 seconds",
    ],
    answer: 0,
    explanation:
      "Frequency is the number of complete cycles per second, and one hertz is one cycle per second. So 60 Hz means 60 complete cycles each second.",
  },
  {
    id: "ei-054",
    subject: "ei",
    topic: "AC, DC & Magnetism",
    difficulty: 1,
    question: "What energy conversion takes place in an electric motor?",
    choices: [
      "Mechanical energy into electrical energy",
      "Chemical energy into electrical energy",
      "Electrical energy into mechanical energy",
      "Electrical energy into chemical energy",
    ],
    answer: 2,
    explanation:
      "A motor uses electric current to create magnetic forces that turn a shaft, changing electrical energy into mechanical energy. A generator does the reverse.",
  },
  {
    id: "ei-055",
    subject: "ei",
    topic: "AC, DC & Magnetism",
    difficulty: 2,
    question: "Which change would make an electromagnet stronger?",
    choices: [
      "Replacing its iron core with a wooden one",
      "Removing half the turns of wire from its coil",
      "Reversing the connections to its battery",
      "Increasing the current through its coil",
    ],
    answer: 3,
    explanation:
      "An electromagnet's strength grows with the current in the coil, the number of turns, and the use of an iron core. Reversing the battery only swaps the north and south poles.",
  },
  {
    id: "ei-056",
    subject: "ei",
    topic: "AC, DC & Magnetism",
    difficulty: 2,
    question:
      "Why does a transformer not work when steady DC is applied to its primary winding?",
    choices: [
      "Steady DC cannot pass through a coil of copper wire",
      "A constant magnetic field induces no voltage in the secondary",
      "Steady DC has too high a frequency for the iron core",
      "The iron core blocks any current that flows only one way",
    ],
    answer: 1,
    explanation:
      "A voltage is induced in the secondary only while the magnetic field through it is changing. AC produces a constantly changing field, but steady DC produces a constant field, so nothing is induced.",
  },
  {
    id: "ei-057",
    subject: "ei",
    topic: "AC, DC & Magnetism",
    difficulty: 2,
    question:
      "A phone charger changes the AC from a wall outlet into DC. What is the process of changing AC into DC called?",
    choices: ["Amplification", "Modulation", "Rectification", "Induction"],
    answer: 2,
    explanation:
      "Rectification is the conversion of AC into DC. It is done with diodes, which allow current to pass in only one direction.",
  },
  {
    id: "ei-058",
    subject: "ei",
    topic: "AC, DC & Magnetism",
    difficulty: 2,
    question:
      "A transformer has more turns of wire on its secondary winding than on its primary winding. What does it do?",
    choices: [
      "It steps the AC voltage up",
      "It steps the AC voltage down",
      "It changes the AC into DC",
      "It raises the AC frequency",
    ],
    answer: 0,
    explanation:
      "The voltage ratio of a transformer matches its turns ratio. More turns on the secondary than on the primary gives a higher secondary voltage, which makes it a step-up transformer. A transformer does not change the frequency.",
  },
  {
    id: "ei-059",
    subject: "ei",
    topic: "AC, DC & Magnetism",
    difficulty: 3,
    question:
      "A transformer has 500 turns on its primary winding and 50 turns on its secondary. If 120 V AC is applied to the primary, what is the secondary voltage?",
    choices: ["1,200 V", "12 V", "10 V", "2.4 V"],
    answer: 1,
    explanation:
      "Secondary voltage = primary voltage × (secondary turns ÷ primary turns) = 120 × (50 ÷ 500) = 120 × 0.1 = 12 V. Fewer secondary turns means a step-down transformer.",
  },
  {
    id: "ei-060",
    subject: "ei",
    topic: "AC, DC & Magnetism",
    difficulty: 3,
    question:
      "An ideal transformer steps 120 V up to 240 V. How does the current available from the secondary compare with the current drawn by the primary?",
    choices: [
      "It is twice as large",
      "It is the same",
      "It is four times as large",
      "It is half as large",
    ],
    answer: 3,
    explanation:
      "A transformer cannot create power: ideally, power in equals power out, and P = V × I. If the voltage doubles, the current must be cut in half to keep the power the same.",
  },
];
