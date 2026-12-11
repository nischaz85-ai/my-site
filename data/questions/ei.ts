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
  // ───────────────────────── Diagram questions ─────────────────────────
  {
    id: "ei-061",
    subject: "ei",
    topic: "Components",
    difficulty: 1,
    figure: {
      alt: "A schematic symbol: two parallel vertical lines of equal length separated by a small gap, with a straight lead running out from the middle of each line.",
      svg: "<svg viewBox=\"0 0 360 160\" xmlns=\"http://www.w3.org/2000/svg\" fill=\"none\" stroke=\"currentColor\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><line x1=\"60\" y1=\"80\" x2=\"168\" y2=\"80\"/><line x1=\"192\" y1=\"80\" x2=\"300\" y2=\"80\"/><line x1=\"168\" y1=\"38\" x2=\"168\" y2=\"122\" stroke-width=\"4\"/><line x1=\"192\" y1=\"38\" x2=\"192\" y2=\"122\" stroke-width=\"4\"/></svg>",
    },
    question: "What component does this schematic symbol represent?",
    choices: ["Resistor", "Battery", "Capacitor", "Fuse"],
    answer: 2,
    explanation:
      "Two equal parallel plates with a gap between them is the symbol for a capacitor, which stores charge on its plates. A battery cell looks similar, but its two lines are different lengths.",
  },
  {
    id: "ei-062",
    subject: "ei",
    topic: "Components",
    difficulty: 1,
    figure: {
      alt: "A schematic symbol: a solid triangle lying on its side between two straight leads, with its point touching a short bar drawn across the right-hand lead.",
      svg: "<svg viewBox=\"0 0 360 160\" xmlns=\"http://www.w3.org/2000/svg\" fill=\"none\" stroke=\"currentColor\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><line x1=\"60\" y1=\"80\" x2=\"152\" y2=\"80\"/><line x1=\"208\" y1=\"80\" x2=\"300\" y2=\"80\"/><path d=\"M152 46 L152 114 L208 80 Z\" fill=\"var(--sunken)\"/><line x1=\"208\" y1=\"46\" x2=\"208\" y2=\"114\" stroke-width=\"3\"/></svg>",
    },
    question: "What component does this schematic symbol represent?",
    choices: ["Diode", "Capacitor", "Switch", "Inductor"],
    answer: 0,
    explanation:
      "A triangle pointing at a bar is the symbol for a diode. The triangle points in the direction conventional current is allowed to flow, and the bar marks the side that blocks reverse current.",
  },
  {
    id: "ei-063",
    subject: "ei",
    topic: "Components",
    difficulty: 1,
    figure: {
      alt: "A schematic symbol: a vertical lead that ends at three horizontal lines stacked beneath it, each line shorter than the one above.",
      svg: "<svg viewBox=\"0 0 360 160\" xmlns=\"http://www.w3.org/2000/svg\" fill=\"none\" stroke=\"currentColor\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><line x1=\"180\" y1=\"24\" x2=\"180\" y2=\"88\"/><line x1=\"138\" y1=\"88\" x2=\"222\" y2=\"88\" stroke-width=\"3\"/><line x1=\"153\" y1=\"106\" x2=\"207\" y2=\"106\" stroke-width=\"3\"/><line x1=\"168\" y1=\"124\" x2=\"192\" y2=\"124\" stroke-width=\"3\"/></svg>",
    },
    question: "What does this schematic symbol represent?",
    choices: ["An antenna", "A battery", "A capacitor", "A ground connection"],
    answer: 3,
    explanation:
      "A lead ending in three horizontal lines that get shorter toward the bottom is the symbol for ground, the common return point of a circuit. An antenna symbol points upward instead, and a battery has leads on both sides.",
  },
  {
    id: "ei-064",
    subject: "ei",
    topic: "Components",
    difficulty: 2,
    figure: {
      alt: "A schematic symbol: a row of four connected semicircular loops, like humps, between two straight leads.",
      svg: "<svg viewBox=\"0 0 360 160\" xmlns=\"http://www.w3.org/2000/svg\" fill=\"none\" stroke=\"currentColor\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><line x1=\"50\" y1=\"96\" x2=\"108\" y2=\"96\"/><path d=\"M108 96 a18 18 0 0 1 36 0 a18 18 0 0 1 36 0 a18 18 0 0 1 36 0 a18 18 0 0 1 36 0\" stroke-width=\"2.5\"/><line x1=\"252\" y1=\"96\" x2=\"310\" y2=\"96\"/></svg>",
    },
    question: "What component does this schematic symbol represent?",
    choices: ["Resistor", "Inductor (coil)", "Fuse", "Capacitor"],
    answer: 1,
    explanation:
      "A row of loops is the symbol for an inductor, which is simply a coil of wire. A resistor is drawn as a sharp zigzag, not as rounded loops.",
  },
  {
    id: "ei-065",
    subject: "ei",
    topic: "Components",
    difficulty: 2,
    figure: {
      alt: "A schematic symbol: a zigzag line between two straight leads, with a long diagonal arrow drawn through the zigzag from lower left to upper right.",
      svg: "<svg viewBox=\"0 0 360 160\" xmlns=\"http://www.w3.org/2000/svg\" fill=\"none\" stroke=\"currentColor\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><line x1=\"50\" y1=\"84\" x2=\"130\" y2=\"84\"/><path d=\"M130 84 l8 -14 l14 28 l14 -28 l14 28 l14 -28 l14 28 l14 -28 l8 14\"/><line x1=\"230\" y1=\"84\" x2=\"310\" y2=\"84\"/><line x1=\"140\" y1=\"132\" x2=\"216\" y2=\"40\" stroke=\"var(--accent)\"/><path d=\"M222 33 L217.5 47.9 L208.3 40.3 Z\" fill=\"var(--accent)\" stroke=\"var(--accent)\"/></svg>",
    },
    question: "What component does this schematic symbol represent?",
    choices: ["Fixed resistor", "Variable resistor", "Variable capacitor", "Light-emitting diode"],
    answer: 1,
    explanation:
      "A zigzag is a resistor, and an arrow drawn through a symbol means its value can be adjusted. Together they show a variable resistor, such as the one behind a volume or dimmer knob.",
  },
  {
    id: "ei-066",
    subject: "ei",
    topic: "Components",
    difficulty: 2,
    figure: {
      alt: "A schematic symbol: a triangle on its side whose point touches a bar, between two straight leads, with two small arrows above it pointing up and away from the symbol.",
      svg: "<svg viewBox=\"0 0 360 170\" xmlns=\"http://www.w3.org/2000/svg\" fill=\"none\" stroke=\"currentColor\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><line x1=\"60\" y1=\"104\" x2=\"152\" y2=\"104\"/><line x1=\"208\" y1=\"104\" x2=\"300\" y2=\"104\"/><path d=\"M152 70 L152 138 L208 104 Z\" fill=\"var(--sunken)\"/><line x1=\"208\" y1=\"70\" x2=\"208\" y2=\"138\" stroke-width=\"3\"/><g stroke=\"var(--accent)\" fill=\"var(--accent)\"><line x1=\"176\" y1=\"62\" x2=\"196\" y2=\"38\"/><path d=\"M201 32 L198.4 44.1 L190.7 37.7 Z\"/><line x1=\"200\" y1=\"72\" x2=\"220\" y2=\"48\"/><path d=\"M225 42 L222.4 54.1 L214.7 47.7 Z\"/></g></svg>",
    },
    question: "What component does this schematic symbol represent?",
    choices: ["Zener diode", "Fuse", "NPN transistor", "Light-emitting diode (LED)"],
    answer: 3,
    explanation:
      "The triangle and bar make a diode, and the two arrows pointing away from it show light leaving the part. That combination is the symbol for a light-emitting diode.",
  },
  {
    id: "ei-067",
    subject: "ei",
    topic: "Components",
    difficulty: 3,
    figure: {
      alt: "A schematic symbol: a circle containing a short vertical bar. One lead enters the bar from the left, and two angled leads leave the bar toward the upper right and lower right. The lower angled lead has an arrowhead pointing away from the bar.",
      svg: "<svg viewBox=\"0 0 360 210\" xmlns=\"http://www.w3.org/2000/svg\" fill=\"none\" stroke=\"currentColor\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><circle cx=\"184\" cy=\"105\" r=\"46\"/><line x1=\"80\" y1=\"105\" x2=\"166\" y2=\"105\"/><line x1=\"166\" y1=\"77\" x2=\"166\" y2=\"133\" stroke-width=\"4\"/><path d=\"M166 93 L200 70 L200 18\"/><path d=\"M166 117 L200 140 L200 192\"/><path d=\"M200 140 L187.2 138.1 L193.4 129 Z\" fill=\"currentColor\"/></svg>",
    },
    question: "What component does this schematic symbol represent?",
    choices: ["NPN transistor", "PNP transistor", "Light-emitting diode", "Transformer"],
    answer: 0,
    explanation:
      "Three leads meeting at a bar inside a circle is a bipolar transistor, and the arrow is always on the emitter. An arrow pointing outward, away from the base, marks an NPN transistor; on a PNP transistor it points inward.",
  },
  {
    id: "ei-068",
    subject: "ei",
    topic: "Components",
    difficulty: 2,
    figure: {
      alt: "A circuit loop containing a battery, an open switch, a lamp drawn as a circle with a cross inside, and a part labeled X that is drawn as a single S-shaped curve in the wire.",
      svg: "<svg viewBox=\"0 0 360 220\" xmlns=\"http://www.w3.org/2000/svg\" fill=\"none\" stroke=\"currentColor\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><path d=\"M60 108 L60 60 L104 60\"/><line x1=\"104\" y1=\"60\" x2=\"138\" y2=\"40\"/><circle cx=\"104\" cy=\"60\" r=\"3\" fill=\"currentColor\"/><circle cx=\"144\" cy=\"60\" r=\"3\" fill=\"currentColor\"/><line x1=\"144\" y1=\"60\" x2=\"196\" y2=\"60\"/><path d=\"M196 60 q14 -26 28 0 q14 26 28 0\" stroke=\"var(--accent)\" stroke-width=\"2.5\"/><text x=\"224\" y=\"30\" text-anchor=\"middle\" fill=\"var(--accent)\" stroke=\"none\" font-size=\"14\">X</text><path d=\"M252 60 L300 60 L300 106\"/><circle cx=\"300\" cy=\"120\" r=\"14\"/><line x1=\"290\" y1=\"110\" x2=\"310\" y2=\"130\"/><line x1=\"310\" y1=\"110\" x2=\"290\" y2=\"130\"/><path d=\"M300 134 L300 180 L60 180 L60 132\"/><line x1=\"44\" y1=\"108\" x2=\"76\" y2=\"108\"/><line x1=\"52\" y1=\"116\" x2=\"68\" y2=\"116\" stroke-width=\"4\"/><line x1=\"44\" y1=\"124\" x2=\"76\" y2=\"124\"/><line x1=\"52\" y1=\"132\" x2=\"68\" y2=\"132\" stroke-width=\"4\"/><text x=\"90\" y=\"108\" text-anchor=\"middle\" fill=\"var(--muted)\" stroke=\"none\">+</text><text x=\"90\" y=\"140\" text-anchor=\"middle\" fill=\"var(--muted)\" stroke=\"none\">−</text></svg>",
    },
    question: "Which component is labeled X in this circuit?",
    choices: ["A switch", "A lamp", "A fuse", "A resistor"],
    answer: 2,
    explanation:
      "A single S-shaped curve in a wire is the symbol for a fuse, which melts and opens the circuit if the current gets too high. The switch is the hinged gap, the lamp is the circle with a cross, and a resistor would be a zigzag.",
  },
  {
    id: "ei-069",
    subject: "ei",
    topic: "Series & Parallel Circuits",
    difficulty: 1,
    figure: {
      alt: "A battery connected in a single loop to three resistors one after another: R1 = 15 Ω, R2 = 25 Ω and R3 = 10 Ω.",
      svg: "<svg viewBox=\"0 0 360 220\" xmlns=\"http://www.w3.org/2000/svg\" fill=\"none\" stroke=\"currentColor\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><path d=\"M60 108 L60 60 L150 60\"/><path d=\"M150 60 l5 -8 l10 16 l10 -16 l10 16 l10 -16 l10 16 l5 -8\"/><path d=\"M210 60 L300 60 L300 90\"/><path d=\"M300 90 l-8 5 l16 10 l-16 10 l16 10 l-16 10 l16 10 l-8 5\"/><path d=\"M300 150 L300 180 L210 180\"/><path d=\"M150 180 l5 -8 l10 16 l10 -16 l10 16 l10 -16 l10 16 l5 -8\"/><path d=\"M150 180 L60 180 L60 132\"/><line x1=\"44\" y1=\"108\" x2=\"76\" y2=\"108\"/><line x1=\"52\" y1=\"116\" x2=\"68\" y2=\"116\" stroke-width=\"4\"/><line x1=\"44\" y1=\"124\" x2=\"76\" y2=\"124\"/><line x1=\"52\" y1=\"132\" x2=\"68\" y2=\"132\" stroke-width=\"4\"/><text x=\"90\" y=\"108\" text-anchor=\"middle\" fill=\"var(--muted)\" stroke=\"none\">+</text><text x=\"90\" y=\"140\" text-anchor=\"middle\" fill=\"var(--muted)\" stroke=\"none\">−</text><text x=\"180\" y=\"38\" text-anchor=\"middle\" fill=\"currentColor\" stroke=\"none\">R1 = 15 Ω</text><text x=\"282\" y=\"124\" text-anchor=\"end\" fill=\"currentColor\" stroke=\"none\">R2 = 25 Ω</text><text x=\"180\" y=\"208\" text-anchor=\"middle\" fill=\"currentColor\" stroke=\"none\">R3 = 10 Ω</text></svg>",
    },
    question: "What is the total resistance of this circuit?",
    choices: ["About 4.8 Ω", "10 Ω", "25 Ω", "50 Ω"],
    answer: 3,
    explanation:
      "The three resistors form a single path, so they are in series and their values add: 15 + 25 + 10 = 50 Ω.",
  },
  {
    id: "ei-070",
    subject: "ei",
    topic: "Series & Parallel Circuits",
    difficulty: 2,
    figure: {
      alt: "A battery with two resistors connected side by side across it, each on its own branch: R1 is 20 Ω and R2 is 30 Ω.",
      svg: "<svg viewBox=\"0 0 360 220\" xmlns=\"http://www.w3.org/2000/svg\" fill=\"none\" stroke=\"currentColor\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><path d=\"M60 98 L60 50 L290 50 L290 80\"/><path d=\"M290 80 l-8 5 l16 10 l-16 10 l16 10 l-16 10 l16 10 l-8 5\"/><path d=\"M290 140 L290 170 L60 170 L60 122\"/><line x1=\"190\" y1=\"50\" x2=\"190\" y2=\"80\"/><path d=\"M190 80 l-8 5 l16 10 l-16 10 l16 10 l-16 10 l16 10 l-8 5\"/><line x1=\"190\" y1=\"140\" x2=\"190\" y2=\"170\"/><circle cx=\"190\" cy=\"50\" r=\"3\" fill=\"currentColor\"/><circle cx=\"190\" cy=\"170\" r=\"3\" fill=\"currentColor\"/><line x1=\"44\" y1=\"98\" x2=\"76\" y2=\"98\"/><line x1=\"52\" y1=\"106\" x2=\"68\" y2=\"106\" stroke-width=\"4\"/><line x1=\"44\" y1=\"114\" x2=\"76\" y2=\"114\"/><line x1=\"52\" y1=\"122\" x2=\"68\" y2=\"122\" stroke-width=\"4\"/><text x=\"90\" y=\"98\" text-anchor=\"middle\" fill=\"var(--muted)\" stroke=\"none\">+</text><text x=\"90\" y=\"130\" text-anchor=\"middle\" fill=\"var(--muted)\" stroke=\"none\">−</text><text x=\"172\" y=\"106\" text-anchor=\"end\" fill=\"currentColor\" stroke=\"none\">R1</text><text x=\"172\" y=\"124\" text-anchor=\"end\" fill=\"currentColor\" stroke=\"none\">20 Ω</text><text x=\"272\" y=\"106\" text-anchor=\"end\" fill=\"currentColor\" stroke=\"none\">R2</text><text x=\"272\" y=\"124\" text-anchor=\"end\" fill=\"currentColor\" stroke=\"none\">30 Ω</text><text x=\"175\" y=\"204\" text-anchor=\"middle\" fill=\"var(--accent)\" stroke=\"none\">total resistance = ?</text></svg>",
    },
    question: "What is the total resistance that the battery sees in this circuit?",
    choices: ["10 Ω", "12 Ω", "25 Ω", "50 Ω"],
    answer: 1,
    explanation:
      "Each resistor is on its own branch, so they are in parallel. For two parallel resistors, R = (R1 × R2) ÷ (R1 + R2) = (20 × 30) ÷ (20 + 30) = 600 ÷ 50 = 12 Ω, which is less than either resistor alone.",
  },
  {
    id: "ei-071",
    subject: "ei",
    topic: "Series & Parallel Circuits",
    difficulty: 2,
    figure: {
      alt: "A battery circuit with three lamps. Lamp A is in the main wire leaving the battery. After lamp A the wire splits into two side-by-side branches, one holding lamp B and the other holding lamp C, which rejoin and return to the battery.",
      svg: "<svg viewBox=\"0 0 360 220\" xmlns=\"http://www.w3.org/2000/svg\" fill=\"none\" stroke=\"currentColor\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><path d=\"M60 108 L60 60 L116 60\"/><circle cx=\"130\" cy=\"60\" r=\"14\"/><line x1=\"120\" y1=\"50\" x2=\"140\" y2=\"70\"/><line x1=\"140\" y1=\"50\" x2=\"120\" y2=\"70\"/><path d=\"M144 60 L290 60 L290 106\"/><circle cx=\"290\" cy=\"120\" r=\"14\"/><line x1=\"280\" y1=\"110\" x2=\"300\" y2=\"130\"/><line x1=\"300\" y1=\"110\" x2=\"280\" y2=\"130\"/><path d=\"M290 134 L290 180 L60 180 L60 132\"/><line x1=\"200\" y1=\"60\" x2=\"200\" y2=\"106\"/><circle cx=\"200\" cy=\"120\" r=\"14\"/><line x1=\"190\" y1=\"110\" x2=\"210\" y2=\"130\"/><line x1=\"210\" y1=\"110\" x2=\"190\" y2=\"130\"/><line x1=\"200\" y1=\"134\" x2=\"200\" y2=\"180\"/><circle cx=\"200\" cy=\"60\" r=\"3\" fill=\"currentColor\"/><circle cx=\"200\" cy=\"180\" r=\"3\" fill=\"currentColor\"/><line x1=\"44\" y1=\"108\" x2=\"76\" y2=\"108\"/><line x1=\"52\" y1=\"116\" x2=\"68\" y2=\"116\" stroke-width=\"4\"/><line x1=\"44\" y1=\"124\" x2=\"76\" y2=\"124\"/><line x1=\"52\" y1=\"132\" x2=\"68\" y2=\"132\" stroke-width=\"4\"/><text x=\"90\" y=\"108\" text-anchor=\"middle\" fill=\"var(--muted)\" stroke=\"none\">+</text><text x=\"90\" y=\"140\" text-anchor=\"middle\" fill=\"var(--muted)\" stroke=\"none\">−</text><text x=\"130\" y=\"34\" text-anchor=\"middle\" fill=\"currentColor\" stroke=\"none\" font-size=\"14\">A</text><text x=\"224\" y=\"125\" text-anchor=\"middle\" fill=\"currentColor\" stroke=\"none\" font-size=\"14\">B</text><text x=\"314\" y=\"125\" text-anchor=\"middle\" fill=\"currentColor\" stroke=\"none\" font-size=\"14\">C</text></svg>",
    },
    question: "All three lamps are lit. If the filament of lamp A burns out, which lamps will be dark?",
    choices: ["Lamps A, B and C", "Lamp A only", "Lamps A and B only", "Lamps A and C only"],
    answer: 0,
    explanation:
      "Lamp A is in series with everything else, so all of the current must pass through it. When its filament breaks, the only path back to the battery is open, and lamps B and C lose their current too.",
  },
  {
    id: "ei-072",
    subject: "ei",
    topic: "Series & Parallel Circuits",
    difficulty: 1,
    figure: {
      alt: "A battery with three lamps, A, B and C, each on its own branch across the battery. The branch holding lamp B also contains a switch labeled S, which is drawn open. The branches for lamps A and C have no switch.",
      svg: "<svg viewBox=\"0 0 360 230\" xmlns=\"http://www.w3.org/2000/svg\" fill=\"none\" stroke=\"currentColor\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><path d=\"M50 103 L50 40 L310 40 L310 126\"/><circle cx=\"310\" cy=\"140\" r=\"14\"/><line x1=\"300\" y1=\"130\" x2=\"320\" y2=\"150\"/><line x1=\"320\" y1=\"130\" x2=\"300\" y2=\"150\"/><path d=\"M310 154 L310 190 L50 190 L50 127\"/><line x1=\"150\" y1=\"40\" x2=\"150\" y2=\"126\"/><circle cx=\"150\" cy=\"140\" r=\"14\"/><line x1=\"140\" y1=\"130\" x2=\"160\" y2=\"150\"/><line x1=\"160\" y1=\"130\" x2=\"140\" y2=\"150\"/><line x1=\"150\" y1=\"154\" x2=\"150\" y2=\"190\"/><line x1=\"230\" y1=\"40\" x2=\"230\" y2=\"64\"/><line x1=\"230\" y1=\"102\" x2=\"249\" y2=\"70\" stroke=\"var(--accent)\"/><circle cx=\"230\" cy=\"64\" r=\"3\" fill=\"currentColor\"/><circle cx=\"230\" cy=\"102\" r=\"3\" fill=\"currentColor\"/><line x1=\"230\" y1=\"102\" x2=\"230\" y2=\"126\"/><circle cx=\"230\" cy=\"140\" r=\"14\"/><line x1=\"220\" y1=\"130\" x2=\"240\" y2=\"150\"/><line x1=\"240\" y1=\"130\" x2=\"220\" y2=\"150\"/><line x1=\"230\" y1=\"154\" x2=\"230\" y2=\"190\"/><circle cx=\"150\" cy=\"40\" r=\"3\" fill=\"currentColor\"/><circle cx=\"230\" cy=\"40\" r=\"3\" fill=\"currentColor\"/><circle cx=\"150\" cy=\"190\" r=\"3\" fill=\"currentColor\"/><circle cx=\"230\" cy=\"190\" r=\"3\" fill=\"currentColor\"/><line x1=\"34\" y1=\"103\" x2=\"66\" y2=\"103\"/><line x1=\"42\" y1=\"111\" x2=\"58\" y2=\"111\" stroke-width=\"4\"/><line x1=\"34\" y1=\"119\" x2=\"66\" y2=\"119\"/><line x1=\"42\" y1=\"127\" x2=\"58\" y2=\"127\" stroke-width=\"4\"/><text x=\"80\" y=\"103\" text-anchor=\"middle\" fill=\"var(--muted)\" stroke=\"none\">+</text><text x=\"80\" y=\"135\" text-anchor=\"middle\" fill=\"var(--muted)\" stroke=\"none\">−</text><text x=\"174\" y=\"145\" text-anchor=\"middle\" fill=\"currentColor\" stroke=\"none\" font-size=\"14\">A</text><text x=\"254\" y=\"145\" text-anchor=\"middle\" fill=\"currentColor\" stroke=\"none\" font-size=\"14\">B</text><text x=\"334\" y=\"145\" text-anchor=\"middle\" fill=\"currentColor\" stroke=\"none\" font-size=\"14\">C</text><text x=\"214\" y=\"89\" text-anchor=\"middle\" fill=\"var(--accent)\" stroke=\"none\" font-size=\"14\">S</text></svg>",
    },
    question: "With switch S open as shown, which lamps are lit?",
    choices: ["Lamp A only", "Lamp B only", "Lamps A and C", "None of the lamps"],
    answer: 2,
    explanation:
      "The lamps are in parallel, so each branch is its own complete path across the battery. The open switch breaks only the branch that holds lamp B; lamps A and C still have full battery voltage and stay lit.",
  },
  {
    id: "ei-073",
    subject: "ei",
    topic: "Series & Parallel Circuits",
    difficulty: 3,
    figure: {
      alt: "An 18 V battery connected in a single loop to two resistors in series: R1 = 3 Ω and R2 = 6 Ω. R2 is highlighted.",
      svg: "<svg viewBox=\"0 0 360 220\" xmlns=\"http://www.w3.org/2000/svg\" fill=\"none\" stroke=\"currentColor\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><path d=\"M60 108 L60 60 L150 60\"/><path d=\"M150 60 l5 -8 l10 16 l10 -16 l10 16 l10 -16 l10 16 l5 -8\"/><path d=\"M210 60 L300 60 L300 90\"/><path d=\"M300 90 l-8 5 l16 10 l-16 10 l16 10 l-16 10 l16 10 l-8 5\" stroke=\"var(--accent)\"/><path d=\"M300 150 L300 180 L60 180 L60 132\"/><line x1=\"44\" y1=\"108\" x2=\"76\" y2=\"108\"/><line x1=\"52\" y1=\"116\" x2=\"68\" y2=\"116\" stroke-width=\"4\"/><line x1=\"44\" y1=\"124\" x2=\"76\" y2=\"124\"/><line x1=\"52\" y1=\"132\" x2=\"68\" y2=\"132\" stroke-width=\"4\"/><text x=\"90\" y=\"108\" text-anchor=\"middle\" fill=\"var(--muted)\" stroke=\"none\">+</text><text x=\"90\" y=\"140\" text-anchor=\"middle\" fill=\"var(--muted)\" stroke=\"none\">−</text><text x=\"34\" y=\"125\" text-anchor=\"end\" fill=\"currentColor\" stroke=\"none\">18 V</text><text x=\"180\" y=\"38\" text-anchor=\"middle\" fill=\"currentColor\" stroke=\"none\">R1 = 3 Ω</text><text x=\"282\" y=\"124\" text-anchor=\"end\" fill=\"var(--accent)\" stroke=\"none\">R2 = 6 Ω</text></svg>",
    },
    question: "What is the voltage across resistor R2?",
    choices: ["6 V", "9 V", "12 V", "18 V"],
    answer: 2,
    explanation:
      "Total resistance is 3 + 6 = 9 Ω, so the current is 18 ÷ 9 = 2 A everywhere in the loop. The voltage across R2 is 2 A × 6 Ω = 12 V; the other 6 V is across R1.",
  },
  {
    id: "ei-074",
    subject: "ei",
    topic: "Series & Parallel Circuits",
    difficulty: 2,
    figure: {
      alt: "Two 1.5 V cells drawn side by side with both positive terminals joined to the top wire and both negative terminals joined to the bottom wire. The two wires run to a single lamp.",
      svg: "<svg viewBox=\"0 0 360 210\" xmlns=\"http://www.w3.org/2000/svg\" fill=\"none\" stroke=\"currentColor\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><path d=\"M70 104 L70 50 L300 50 L300 96\"/><circle cx=\"300\" cy=\"110\" r=\"14\"/><line x1=\"290\" y1=\"100\" x2=\"310\" y2=\"120\"/><line x1=\"310\" y1=\"100\" x2=\"290\" y2=\"120\"/><path d=\"M300 124 L300 170 L70 170 L70 116\"/><line x1=\"180\" y1=\"50\" x2=\"180\" y2=\"104\"/><line x1=\"180\" y1=\"116\" x2=\"180\" y2=\"170\"/><circle cx=\"180\" cy=\"50\" r=\"3\" fill=\"currentColor\"/><circle cx=\"180\" cy=\"170\" r=\"3\" fill=\"currentColor\"/><line x1=\"54\" y1=\"104\" x2=\"86\" y2=\"104\"/><line x1=\"62\" y1=\"116\" x2=\"78\" y2=\"116\" stroke-width=\"4\"/><line x1=\"164\" y1=\"104\" x2=\"196\" y2=\"104\"/><line x1=\"172\" y1=\"116\" x2=\"188\" y2=\"116\" stroke-width=\"4\"/><text x=\"98\" y=\"100\" text-anchor=\"middle\" fill=\"var(--muted)\" stroke=\"none\">+</text><text x=\"98\" y=\"130\" text-anchor=\"middle\" fill=\"var(--muted)\" stroke=\"none\">−</text><text x=\"208\" y=\"100\" text-anchor=\"middle\" fill=\"var(--muted)\" stroke=\"none\">+</text><text x=\"208\" y=\"130\" text-anchor=\"middle\" fill=\"var(--muted)\" stroke=\"none\">−</text><text x=\"46\" y=\"115\" text-anchor=\"end\" fill=\"currentColor\" stroke=\"none\">1.5 V</text><text x=\"156\" y=\"115\" text-anchor=\"end\" fill=\"currentColor\" stroke=\"none\">1.5 V</text><text x=\"278\" y=\"114\" text-anchor=\"end\" fill=\"var(--muted)\" stroke=\"none\" font-size=\"12\">lamp</text></svg>",
    },
    question: "Two identical cells are wired to a lamp as shown. What voltage is applied to the lamp?",
    choices: ["1.5 V", "3 V", "0.75 V", "0 V"],
    answer: 0,
    explanation:
      "The cells are joined positive to positive and negative to negative, which is a parallel connection. Cells in parallel give the same voltage as one cell, 1.5 V, but can supply current for longer; wiring them end to end in series is what would give 3 V.",
  },
  {
    id: "ei-075",
    subject: "ei",
    topic: "Ohm's Law & Power",
    difficulty: 1,
    figure: {
      alt: "A 6 V battery connected in a loop to an ammeter and a 12 Ω resistor. The ammeter reading is marked with a question mark.",
      svg: "<svg viewBox=\"0 0 360 220\" xmlns=\"http://www.w3.org/2000/svg\" fill=\"none\" stroke=\"currentColor\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><path d=\"M60 108 L60 60 L164 60\"/><circle cx=\"180\" cy=\"60\" r=\"16\" stroke=\"var(--accent)\"/><text x=\"180\" y=\"65\" text-anchor=\"middle\" fill=\"var(--accent)\" stroke=\"none\" font-size=\"14\">A</text><text x=\"180\" y=\"30\" text-anchor=\"middle\" fill=\"var(--accent)\" stroke=\"none\">I = ?</text><path d=\"M196 60 L300 60 L300 90\"/><path d=\"M300 90 l-8 5 l16 10 l-16 10 l16 10 l-16 10 l16 10 l-8 5\"/><path d=\"M300 150 L300 180 L60 180 L60 132\"/><line x1=\"44\" y1=\"108\" x2=\"76\" y2=\"108\"/><line x1=\"52\" y1=\"116\" x2=\"68\" y2=\"116\" stroke-width=\"4\"/><line x1=\"44\" y1=\"124\" x2=\"76\" y2=\"124\"/><line x1=\"52\" y1=\"132\" x2=\"68\" y2=\"132\" stroke-width=\"4\"/><text x=\"90\" y=\"108\" text-anchor=\"middle\" fill=\"var(--muted)\" stroke=\"none\">+</text><text x=\"90\" y=\"140\" text-anchor=\"middle\" fill=\"var(--muted)\" stroke=\"none\">−</text><text x=\"34\" y=\"125\" text-anchor=\"end\" fill=\"currentColor\" stroke=\"none\">6 V</text><text x=\"282\" y=\"125\" text-anchor=\"end\" fill=\"currentColor\" stroke=\"none\">12 Ω</text></svg>",
    },
    question: "What current does the ammeter in this circuit read?",
    choices: ["2 A", "0.5 A", "18 A", "72 A"],
    answer: 1,
    explanation:
      "Use I = V ÷ R: 6 V ÷ 12 Ω = 0.5 A. Dividing the resistance by the voltage instead gives the wrong answer of 2.",
  },
  {
    id: "ei-076",
    subject: "ei",
    topic: "Ohm's Law & Power",
    difficulty: 2,
    figure: {
      alt: "A 12 V battery connected in a loop to a resistor labeled R and an ammeter that reads 0.2 A. The value of R is marked with a question mark.",
      svg: "<svg viewBox=\"0 0 360 220\" xmlns=\"http://www.w3.org/2000/svg\" fill=\"none\" stroke=\"currentColor\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><path d=\"M60 108 L60 60 L150 60\"/><path d=\"M150 60 l5 -8 l10 16 l10 -16 l10 16 l10 -16 l10 16 l5 -8\" stroke=\"var(--accent)\"/><text x=\"180\" y=\"36\" text-anchor=\"middle\" fill=\"var(--accent)\" stroke=\"none\">R = ?</text><path d=\"M210 60 L300 60 L300 104\"/><circle cx=\"300\" cy=\"120\" r=\"16\"/><text x=\"300\" y=\"125\" text-anchor=\"middle\" fill=\"currentColor\" stroke=\"none\" font-size=\"14\">A</text><text x=\"274\" y=\"125\" text-anchor=\"end\" fill=\"currentColor\" stroke=\"none\">0.2 A</text><path d=\"M300 136 L300 180 L60 180 L60 132\"/><line x1=\"44\" y1=\"108\" x2=\"76\" y2=\"108\"/><line x1=\"52\" y1=\"116\" x2=\"68\" y2=\"116\" stroke-width=\"4\"/><line x1=\"44\" y1=\"124\" x2=\"76\" y2=\"124\"/><line x1=\"52\" y1=\"132\" x2=\"68\" y2=\"132\" stroke-width=\"4\"/><text x=\"90\" y=\"108\" text-anchor=\"middle\" fill=\"var(--muted)\" stroke=\"none\">+</text><text x=\"90\" y=\"140\" text-anchor=\"middle\" fill=\"var(--muted)\" stroke=\"none\">−</text><text x=\"34\" y=\"125\" text-anchor=\"end\" fill=\"currentColor\" stroke=\"none\">12 V</text></svg>",
    },
    question: "The ammeter shows the current in this circuit. What is the resistance of R?",
    choices: ["2.4 Ω", "6 Ω", "12.2 Ω", "60 Ω"],
    answer: 3,
    explanation:
      "Use R = V ÷ I: 12 V ÷ 0.2 A = 60 Ω. Dividing by 0.2 is the same as multiplying by 5.",
  },
  {
    id: "ei-077",
    subject: "ei",
    topic: "Ohm's Law & Power",
    difficulty: 2,
    figure: {
      alt: "A 9 V battery connected in a loop to an ammeter that reads 2 A and a lamp. The power used by the lamp is marked with a question mark.",
      svg: "<svg viewBox=\"0 0 360 220\" xmlns=\"http://www.w3.org/2000/svg\" fill=\"none\" stroke=\"currentColor\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><path d=\"M60 108 L60 60 L164 60\"/><circle cx=\"180\" cy=\"60\" r=\"16\"/><text x=\"180\" y=\"65\" text-anchor=\"middle\" fill=\"currentColor\" stroke=\"none\" font-size=\"14\">A</text><text x=\"180\" y=\"30\" text-anchor=\"middle\" fill=\"currentColor\" stroke=\"none\">2 A</text><path d=\"M196 60 L300 60 L300 106\"/><circle cx=\"300\" cy=\"120\" r=\"14\" stroke=\"var(--accent)\"/><line x1=\"290\" y1=\"110\" x2=\"310\" y2=\"130\" stroke=\"var(--accent)\"/><line x1=\"310\" y1=\"110\" x2=\"290\" y2=\"130\" stroke=\"var(--accent)\"/><text x=\"276\" y=\"125\" text-anchor=\"end\" fill=\"var(--accent)\" stroke=\"none\">P = ?</text><path d=\"M300 134 L300 180 L60 180 L60 132\"/><line x1=\"44\" y1=\"108\" x2=\"76\" y2=\"108\"/><line x1=\"52\" y1=\"116\" x2=\"68\" y2=\"116\" stroke-width=\"4\"/><line x1=\"44\" y1=\"124\" x2=\"76\" y2=\"124\"/><line x1=\"52\" y1=\"132\" x2=\"68\" y2=\"132\" stroke-width=\"4\"/><text x=\"90\" y=\"108\" text-anchor=\"middle\" fill=\"var(--muted)\" stroke=\"none\">+</text><text x=\"90\" y=\"140\" text-anchor=\"middle\" fill=\"var(--muted)\" stroke=\"none\">−</text><text x=\"34\" y=\"125\" text-anchor=\"end\" fill=\"currentColor\" stroke=\"none\">9 V</text></svg>",
    },
    question: "How much power does the lamp in this circuit use?",
    choices: ["18 W", "4.5 W", "11 W", "36 W"],
    answer: 0,
    explanation:
      "Use P = V × I: 9 V × 2 A = 18 W. The lamp is the only load, so it has the full battery voltage across it.",
  },
  {
    id: "ei-078",
    subject: "ei",
    topic: "Ohm's Law & Power",
    difficulty: 3,
    figure: {
      alt: "A 12 V battery connected in a loop to a single 6 Ω resistor.",
      svg: "<svg viewBox=\"0 0 360 220\" xmlns=\"http://www.w3.org/2000/svg\" fill=\"none\" stroke=\"currentColor\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><path d=\"M60 108 L60 60 L300 60 L300 90\"/><path d=\"M300 90 l-8 5 l16 10 l-16 10 l16 10 l-16 10 l16 10 l-8 5\"/><path d=\"M300 150 L300 180 L60 180 L60 132\"/><line x1=\"44\" y1=\"108\" x2=\"76\" y2=\"108\"/><line x1=\"52\" y1=\"116\" x2=\"68\" y2=\"116\" stroke-width=\"4\"/><line x1=\"44\" y1=\"124\" x2=\"76\" y2=\"124\"/><line x1=\"52\" y1=\"132\" x2=\"68\" y2=\"132\" stroke-width=\"4\"/><text x=\"90\" y=\"108\" text-anchor=\"middle\" fill=\"var(--muted)\" stroke=\"none\">+</text><text x=\"90\" y=\"140\" text-anchor=\"middle\" fill=\"var(--muted)\" stroke=\"none\">−</text><text x=\"34\" y=\"125\" text-anchor=\"end\" fill=\"currentColor\" stroke=\"none\">12 V</text><text x=\"282\" y=\"125\" text-anchor=\"end\" fill=\"currentColor\" stroke=\"none\">6 Ω</text><text x=\"180\" y=\"125\" text-anchor=\"middle\" fill=\"var(--accent)\" stroke=\"none\">P = ?</text></svg>",
    },
    question: "How much power does the resistor in this circuit dissipate?",
    choices: ["2 W", "18 W", "24 W", "72 W"],
    answer: 2,
    explanation:
      "First find the current: I = V ÷ R = 12 ÷ 6 = 2 A. Then P = V × I = 12 × 2 = 24 W. The shortcut P = V² ÷ R gives the same result: 144 ÷ 6 = 24 W.",
  },
  {
    id: "ei-079",
    subject: "ei",
    topic: "AC, DC & Magnetism",
    difficulty: 2,
    figure: {
      alt: "A graph of voltage against time showing a smooth wave that swings equally above and below the zero line. Between 0 and 1 second on the time axis the wave completes four full cycles, two of them before the 0.5 second mark.",
      svg: "<svg viewBox=\"0 0 360 210\" xmlns=\"http://www.w3.org/2000/svg\" fill=\"none\" stroke=\"currentColor\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><g stroke=\"var(--line)\" stroke-width=\"1.5\" stroke-dasharray=\"4 4\"><line x1=\"180\" y1=\"40\" x2=\"180\" y2=\"174\"/><line x1=\"310\" y1=\"40\" x2=\"310\" y2=\"174\"/></g><g stroke=\"var(--muted)\" stroke-width=\"1.5\"><line x1=\"50\" y1=\"32\" x2=\"50\" y2=\"174\"/><line x1=\"50\" y1=\"100\" x2=\"344\" y2=\"100\"/></g><path d=\"M50 100 c13.8 -66.7 18.7 -66.7 32.5 0 s18.7 66.7 32.5 0 s18.7 -66.7 32.5 0 s18.7 66.7 32.5 0 s18.7 -66.7 32.5 0 s18.7 66.7 32.5 0 s18.7 -66.7 32.5 0 s18.7 66.7 32.5 0\" stroke=\"var(--accent)\" stroke-width=\"2.5\"/><text x=\"50\" y=\"20\" text-anchor=\"middle\" fill=\"var(--muted)\" stroke=\"none\" font-size=\"12\">Voltage</text><text x=\"350\" y=\"90\" text-anchor=\"end\" fill=\"var(--muted)\" stroke=\"none\" font-size=\"12\">Time</text><text x=\"50\" y=\"194\" text-anchor=\"middle\" fill=\"currentColor\" stroke=\"none\">0</text><text x=\"180\" y=\"194\" text-anchor=\"middle\" fill=\"currentColor\" stroke=\"none\">0.5 s</text><text x=\"310\" y=\"194\" text-anchor=\"middle\" fill=\"currentColor\" stroke=\"none\">1 s</text></svg>",
    },
    question: "The graph shows an AC voltage over a period of 1 second. What is the frequency of this voltage?",
    choices: ["0.25 Hz", "2 Hz", "8 Hz", "4 Hz"],
    answer: 3,
    explanation:
      "Frequency is the number of complete cycles per second, and one cycle is one rise above zero plus one dip below it. The wave completes 4 full cycles in 1 second, so its frequency is 4 Hz.",
  },
  {
    id: "ei-080",
    subject: "ei",
    topic: "AC, DC & Magnetism",
    difficulty: 1,
    figure: {
      alt: "Two graphs of voltage against time. In Graph 1 the trace is a flat horizontal line above the zero axis. In Graph 2 the trace is a smooth wave that swings repeatedly above and below the zero axis.",
      svg: "<svg viewBox=\"0 0 360 200\" xmlns=\"http://www.w3.org/2000/svg\" fill=\"none\" stroke=\"currentColor\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><g stroke=\"var(--muted)\" stroke-width=\"1.5\"><line x1=\"36\" y1=\"38\" x2=\"36\" y2=\"152\"/><line x1=\"36\" y1=\"95\" x2=\"164\" y2=\"95\"/><line x1=\"212\" y1=\"38\" x2=\"212\" y2=\"152\"/><line x1=\"212\" y1=\"95\" x2=\"340\" y2=\"95\"/></g><line x1=\"36\" y1=\"60\" x2=\"156\" y2=\"60\" stroke=\"var(--accent)\" stroke-width=\"2.5\"/><path d=\"M212 95 c12.7 -46.7 17.3 -46.7 30 0 s17.3 46.7 30 0 s17.3 -46.7 30 0 s17.3 46.7 30 0\" stroke=\"var(--accent)\" stroke-width=\"2.5\"/><text x=\"36\" y=\"26\" text-anchor=\"middle\" fill=\"var(--muted)\" stroke=\"none\" font-size=\"12\">Voltage</text><text x=\"212\" y=\"26\" text-anchor=\"middle\" fill=\"var(--muted)\" stroke=\"none\" font-size=\"12\">Voltage</text><text x=\"22\" y=\"99\" text-anchor=\"middle\" fill=\"var(--muted)\" stroke=\"none\" font-size=\"12\">0</text><text x=\"198\" y=\"99\" text-anchor=\"middle\" fill=\"var(--muted)\" stroke=\"none\" font-size=\"12\">0</text><text x=\"164\" y=\"150\" text-anchor=\"end\" fill=\"var(--muted)\" stroke=\"none\" font-size=\"12\">Time</text><text x=\"340\" y=\"150\" text-anchor=\"end\" fill=\"var(--muted)\" stroke=\"none\" font-size=\"12\">Time</text><text x=\"100\" y=\"186\" text-anchor=\"middle\" fill=\"currentColor\" stroke=\"none\" font-size=\"14\">Graph 1</text><text x=\"276\" y=\"186\" text-anchor=\"middle\" fill=\"currentColor\" stroke=\"none\" font-size=\"14\">Graph 2</text></svg>",
    },
    question: "Each graph shows a voltage plotted against time. Which statement about the two graphs is correct?",
    choices: ["Graph 1 shows AC and Graph 2 shows DC", "Graph 1 shows DC and Graph 2 shows AC", "Both graphs show AC", "Both graphs show DC"],
    answer: 1,
    explanation:
      "Direct current holds a steady value with one polarity, so it plots as a flat line like Graph 1. Alternating current keeps reversing polarity, so it plots as a wave that crosses above and below zero like Graph 2.",
  },
  {
    id: "ei-081",
    subject: "ei",
    topic: "AC, DC & Magnetism",
    difficulty: 3,
    figure: {
      alt: "A transformer drawn as two coils on either side of an iron core. The primary coil has 100 turns and is connected to 24 V AC. The secondary coil has 400 turns, and its voltage is marked with a question mark.",
      svg: "<svg viewBox=\"0 0 360 220\" xmlns=\"http://www.w3.org/2000/svg\" fill=\"none\" stroke=\"currentColor\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><path d=\"M64 50 L140 50 a20 20 0 0 1 0 40 a20 20 0 0 1 0 40 a20 20 0 0 1 0 40 L64 170\"/><path d=\"M296 50 L220 50 a10 10 0 0 0 0 20 a10 10 0 0 0 0 20 a10 10 0 0 0 0 20 a10 10 0 0 0 0 20 a10 10 0 0 0 0 20 a10 10 0 0 0 0 20 L296 170\"/><line x1=\"180\" y1=\"44\" x2=\"180\" y2=\"176\"/><line x1=\"190\" y1=\"44\" x2=\"190\" y2=\"176\"/><circle cx=\"60\" cy=\"50\" r=\"4\" fill=\"var(--surface)\"/><circle cx=\"60\" cy=\"170\" r=\"4\" fill=\"var(--surface)\"/><circle cx=\"300\" cy=\"50\" r=\"4\" fill=\"var(--surface)\"/><circle cx=\"300\" cy=\"170\" r=\"4\" fill=\"var(--surface)\"/><text x=\"76\" y=\"115\" text-anchor=\"middle\" fill=\"currentColor\" stroke=\"none\">24 V AC</text><text x=\"290\" y=\"115\" text-anchor=\"middle\" fill=\"var(--accent)\" stroke=\"none\">V = ?</text><text x=\"120\" y=\"26\" text-anchor=\"middle\" fill=\"var(--muted)\" stroke=\"none\" font-size=\"12\">Primary</text><text x=\"240\" y=\"26\" text-anchor=\"middle\" fill=\"var(--muted)\" stroke=\"none\" font-size=\"12\">Secondary</text><text x=\"120\" y=\"202\" text-anchor=\"middle\" fill=\"currentColor\" stroke=\"none\">100 turns</text><text x=\"240\" y=\"202\" text-anchor=\"middle\" fill=\"currentColor\" stroke=\"none\">400 turns</text></svg>",
    },
    question: "What voltage appears across the secondary winding of this transformer?",
    choices: ["6 V", "24 V", "9,600 V", "96 V"],
    answer: 3,
    explanation:
      "The voltage ratio equals the turns ratio. The secondary has 400 ÷ 100 = 4 times as many turns as the primary, so this is a step-up transformer and the secondary voltage is 24 V × 4 = 96 V.",
  },
  {
    id: "ei-082",
    subject: "ei",
    topic: "AC, DC & Magnetism",
    difficulty: 1,
    figure: {
      alt: "Two bar magnets lying end to end with a small gap between them. Magnet 1, on the left, has its S pole on the left end and its N pole on the right end. Magnet 2, on the right, has its N pole on the left end and its S pole on the right end.",
      svg: "<svg viewBox=\"0 0 360 160\" xmlns=\"http://www.w3.org/2000/svg\" fill=\"none\" stroke=\"currentColor\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><rect x=\"90\" y=\"50\" width=\"60\" height=\"44\" fill=\"var(--sunken)\" stroke=\"none\"/><rect x=\"210\" y=\"50\" width=\"60\" height=\"44\" fill=\"var(--sunken)\" stroke=\"none\"/><rect x=\"30\" y=\"50\" width=\"120\" height=\"44\"/><line x1=\"90\" y1=\"50\" x2=\"90\" y2=\"94\"/><rect x=\"210\" y=\"50\" width=\"120\" height=\"44\"/><line x1=\"270\" y1=\"50\" x2=\"270\" y2=\"94\"/><text x=\"60\" y=\"77\" text-anchor=\"middle\" fill=\"currentColor\" stroke=\"none\" font-size=\"14\">S</text><text x=\"120\" y=\"77\" text-anchor=\"middle\" fill=\"currentColor\" stroke=\"none\" font-size=\"14\">N</text><text x=\"240\" y=\"77\" text-anchor=\"middle\" fill=\"currentColor\" stroke=\"none\" font-size=\"14\">N</text><text x=\"300\" y=\"77\" text-anchor=\"middle\" fill=\"currentColor\" stroke=\"none\" font-size=\"14\">S</text><text x=\"90\" y=\"124\" text-anchor=\"middle\" fill=\"var(--muted)\" stroke=\"none\" font-size=\"12\">Magnet 1</text><text x=\"270\" y=\"124\" text-anchor=\"middle\" fill=\"var(--muted)\" stroke=\"none\" font-size=\"12\">Magnet 2</text></svg>",
    },
    question: "Two bar magnets lie end to end as shown. What happens between the two ends that face each other?",
    choices: ["They attract each other", "They neither attract nor repel", "They repel each other", "They attract at first and then repel"],
    answer: 2,
    explanation:
      "The ends that face each other are both north poles. Like magnetic poles repel and unlike poles attract, so the two magnets push each other apart.",
  },
  {
    id: "ei-083",
    subject: "ei",
    topic: "Electricity Fundamentals",
    difficulty: 3,
    figure: {
      alt: "A battery connected in a loop to a resistor R. Meter M1 is placed in the loop itself, in line with the wire between the battery and the resistor. Meter M2 is on a side path connected to the two ends of the resistor.",
      svg: "<svg viewBox=\"0 0 360 220\" xmlns=\"http://www.w3.org/2000/svg\" fill=\"none\" stroke=\"currentColor\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><path d=\"M50 108 L50 60 L124 60\"/><circle cx=\"140\" cy=\"60\" r=\"16\" stroke=\"var(--accent)\"/><text x=\"140\" y=\"64\" text-anchor=\"middle\" fill=\"var(--accent)\" stroke=\"none\" font-size=\"12\">M1</text><path d=\"M156 60 L240 60 L240 90\"/><path d=\"M240 90 l-8 5 l16 10 l-16 10 l16 10 l-16 10 l16 10 l-8 5\"/><path d=\"M240 150 L240 180 L50 180 L50 132\"/><path d=\"M240 75 L310 75 L310 104\"/><circle cx=\"310\" cy=\"120\" r=\"16\" stroke=\"var(--accent)\"/><text x=\"310\" y=\"124\" text-anchor=\"middle\" fill=\"var(--accent)\" stroke=\"none\" font-size=\"12\">M2</text><path d=\"M310 136 L310 165 L240 165\"/><circle cx=\"240\" cy=\"75\" r=\"3\" fill=\"currentColor\"/><circle cx=\"240\" cy=\"165\" r=\"3\" fill=\"currentColor\"/><line x1=\"34\" y1=\"108\" x2=\"66\" y2=\"108\"/><line x1=\"42\" y1=\"116\" x2=\"58\" y2=\"116\" stroke-width=\"4\"/><line x1=\"34\" y1=\"124\" x2=\"66\" y2=\"124\"/><line x1=\"42\" y1=\"132\" x2=\"58\" y2=\"132\" stroke-width=\"4\"/><text x=\"80\" y=\"108\" text-anchor=\"middle\" fill=\"var(--muted)\" stroke=\"none\">+</text><text x=\"80\" y=\"140\" text-anchor=\"middle\" fill=\"var(--muted)\" stroke=\"none\">−</text><text x=\"220\" y=\"125\" text-anchor=\"end\" fill=\"currentColor\" stroke=\"none\">R</text></svg>",
    },
    question: "Both meters in this circuit are connected correctly for what they measure. What type of meter is each one?",
    choices: ["M1 is an ammeter and M2 is a voltmeter", "M1 is a voltmeter and M2 is an ammeter", "M1 and M2 are both ammeters", "M1 and M2 are both voltmeters"],
    answer: 0,
    explanation:
      "An ammeter goes in series, in the path of the current, so that the current being measured flows through it; that is M1. A voltmeter goes in parallel, across the two ends of a part, to measure the voltage between them; that is M2.",
  },
  {
    id: "ei-084",
    subject: "ei",
    topic: "Electricity Fundamentals",
    difficulty: 2,
    figure: {
      alt: "A battery with its positive terminal at the top is wired to a lamp. Arrows beside the wires run from the battery's negative terminal along the bottom wire, up through the lamp, and back along the top wire to the positive terminal.",
      svg: "<svg viewBox=\"0 0 360 220\" xmlns=\"http://www.w3.org/2000/svg\" fill=\"none\" stroke=\"currentColor\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><path d=\"M70 103 L70 55 L290 55 L290 101\"/><circle cx=\"290\" cy=\"115\" r=\"14\"/><line x1=\"280\" y1=\"105\" x2=\"300\" y2=\"125\"/><line x1=\"300\" y1=\"105\" x2=\"280\" y2=\"125\"/><path d=\"M290 129 L290 175 L70 175 L70 127\"/><line x1=\"54\" y1=\"103\" x2=\"86\" y2=\"103\"/><line x1=\"62\" y1=\"111\" x2=\"78\" y2=\"111\" stroke-width=\"4\"/><line x1=\"54\" y1=\"119\" x2=\"86\" y2=\"119\"/><line x1=\"62\" y1=\"127\" x2=\"78\" y2=\"127\" stroke-width=\"4\"/><text x=\"100\" y=\"103\" text-anchor=\"middle\" fill=\"currentColor\" stroke=\"none\" font-size=\"14\">+</text><text x=\"100\" y=\"136\" text-anchor=\"middle\" fill=\"currentColor\" stroke=\"none\" font-size=\"14\">−</text><g stroke=\"var(--accent)\" fill=\"var(--accent)\"><line x1=\"220\" y1=\"76\" x2=\"150\" y2=\"76\"/><path d=\"M140 76 L152 70.5 L152 81.5 Z\"/><line x1=\"140\" y1=\"154\" x2=\"210\" y2=\"154\"/><path d=\"M220 154 L208 148.5 L208 159.5 Z\"/><line x1=\"258\" y1=\"142\" x2=\"258\" y2=\"98\"/><path d=\"M258 88 L252.5 100 L263.5 100 Z\"/></g><text x=\"312\" y=\"119\" fill=\"var(--muted)\" stroke=\"none\" font-size=\"12\">lamp</text></svg>",
    },
    question: "The arrows show the direction in which something travels around this circuit. What do the arrows show?",
    choices: ["The direction of conventional current", "The direction of electron flow", "The direction of alternating current", "The direction of the battery's magnetic field"],
    answer: 1,
    explanation:
      "The arrows leave the battery's negative terminal and return to its positive terminal. Electrons are negatively charged, so that is the way they actually move; conventional current is drawn the opposite way, from positive to negative.",
  },
];
