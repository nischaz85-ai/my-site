import type { Lesson } from "@/lib/types";

export const lessons: Lesson[] = [
  // ───────────────────────── Electricity Fundamentals ─────────────────────────
  {
    id: "ei-electricity-fundamentals",
    subject: "ei",
    topic: "Electricity Fundamentals",
    title: "Electricity Fundamentals: Charge, Voltage, Current and Resistance",
    summary:
      "What charge, voltage, current and resistance are, the units and meters that go with them, and the basics of conductors, metric prefixes, wire gauge and grounding.",
    minutes: 6,
    sections: [
      {
        heading: "Charge and electron flow",
        blocks: [
          {
            type: "p",
            text: "Everything is made of atoms, and atoms contain charged particles. Protons carry a positive charge and stay in the center of the atom. Electrons carry a negative charge and, in some materials, can move from atom to atom. Like charges repel each other and opposite charges attract.",
          },
          {
            type: "p",
            text: "An object that gains extra electrons becomes negatively charged; an object that loses electrons becomes positively charged. Static electricity is charge that builds up and sits on a surface. Rub a balloon on your hair and the balloon picks up electrons, so it ends up negative. The snap you feel on touching a doorknob is that charge jumping away.",
          },
          {
            type: "p",
            text: "Current electricity is charge that keeps moving around a closed loop called a circuit. In a battery circuit the electrons leave the negative terminal, travel through the wires and the load (a lamp, for example), and return to the positive terminal.",
          },
          {
            type: "tip",
            text: "Many diagrams show conventional current, which is drawn from positive to negative. If a question asks which way the electrons actually move, the answer is from negative to positive.",
          },
        ],
      },
      {
        heading: "Voltage, current and resistance",
        blocks: [
          {
            type: "p",
            text: "Picture water being pumped through a pipe. Voltage is the pressure from the pump: the push that makes charge move. Current is the flow rate: how much charge passes a point each second. Resistance is anything that narrows the pipe and holds the flow back.",
          },
          {
            type: "table",
            headers: ["Quantity", "What it is", "Unit", "Letter in formulas", "Measured with"],
            rows: [
              ["Voltage", "Electrical pressure (push)", "Volt (V)", "V or E", "Voltmeter"],
              ["Current", "Rate of charge flow", "Ampere (A)", "I", "Ammeter"],
              ["Resistance", "Opposition to current", "Ohm (Ω)", "R", "Ohmmeter"],
              ["Power", "Rate of using energy", "Watt (W)", "P", "Wattmeter"],
            ],
          },
          {
            type: "p",
            text: "A multimeter combines the first three meters in one tool. How a meter is connected matters. An ammeter goes in series: the circuit is opened and the meter is inserted in the path, so the current flows through it. A voltmeter goes in parallel: its two probes touch the two ends of the part being measured. An ohmmeter is used only with the power off.",
          },
        ],
      },
      {
        heading: "Conductors, insulators and semiconductors",
        blocks: [
          {
            type: "list",
            items: [
              "Conductors let electrons move easily. Most metals are conductors. Silver, copper, gold and aluminum are among the best, and copper is the usual choice for wiring.",
              "Insulators hold their electrons tightly and block current. Rubber, plastic, glass, dry wood and air are insulators, which is why wires are coated in plastic.",
              "Semiconductors, such as silicon and germanium, fall in between. Their ability to conduct can be controlled, which makes them the raw material for diodes, transistors and computer chips.",
            ],
          },
        ],
      },
      {
        heading: "Metric prefixes",
        blocks: [
          {
            type: "p",
            text: "Electrical values range from tiny to huge, so units are usually written with a prefix. To convert to the base unit, multiply or divide by the value of the prefix.",
          },
          {
            type: "table",
            headers: ["Prefix", "Symbol", "Means", "Example"],
            rows: [
              ["mega", "M", "× 1,000,000", "2 MΩ = 2,000,000 Ω"],
              ["kilo", "k", "× 1,000", "3.3 kΩ = 3,300 Ω"],
              ["milli", "m", "÷ 1,000", "500 mA = 0.5 A"],
              ["micro", "µ", "÷ 1,000,000", "10 µF = 0.00001 F"],
            ],
          },
          {
            type: "example",
            title: "Converting milliamperes",
            problem: "A small motor draws 75 mA. How many amperes is that?",
            steps: [
              "Milli means one-thousandth, so divide by 1,000.",
              "75 ÷ 1,000 = 0.075",
            ],
            answer: "0.075 A",
          },
        ],
      },
      {
        heading: "Wire gauge, grounding and safety",
        blocks: [
          {
            type: "p",
            text: "In the United States wire thickness is given as an American Wire Gauge (AWG) number, and the scale runs backwards: the larger the number, the thinner the wire. A thin wire has more resistance and can safely carry less current than a thick one, so 12-gauge wire can carry more current than 18-gauge wire.",
          },
          {
            type: "p",
            text: "Grounding is a safety connection to the earth. The third, round prong on a plug connects the metal case of an appliance to ground. If a loose live wire ever touches the case, the current rushes through the ground wire instead of through the person holding the appliance, and that surge trips the breaker or blows the fuse.",
          },
          {
            type: "list",
            items: [
              "Switch off the breaker or unplug the equipment before working on it.",
              "Keep electricity away from water. Wet skin has much lower resistance, so more current flows through the body.",
              "It is the current through the body that injures, and even a fraction of an ampere can be deadly.",
              "Never defeat a ground prong or replace a fuse with one of a higher rating.",
            ],
          },
          {
            type: "tip",
            text: "Unit questions are easy points. Memorize the pairs: volts and voltmeter, amperes and ammeter, ohms and ohmmeter, watts for power.",
          },
        ],
      },
    ],
    keyPoints: [
      "Electrons are negative and flow from the negative terminal to the positive terminal.",
      "Voltage (volts) is the push, current (amperes) is the flow, and resistance (ohms) opposes the flow.",
      "Ammeters connect in series; voltmeters connect in parallel, across the part.",
      "Metals such as copper conduct, rubber and glass insulate, and silicon is a semiconductor.",
      "Mega is a million, kilo is a thousand, milli is a thousandth, and micro is a millionth.",
      "A larger AWG number means a thinner wire; the ground prong gives fault current a safe path to earth.",
    ],
  },

  // ───────────────────────────── Ohm's Law & Power ─────────────────────────────
  {
    id: "ei-ohms-law-power",
    subject: "ei",
    topic: "Ohm's Law & Power",
    title: "Ohm's Law and Electrical Power",
    summary:
      "The two formulas behind most ASVAB electronics math, V = I × R and P = V × I, plus energy in kilowatt-hours.",
    minutes: 6,
    sections: [
      {
        heading: "Ohm's law",
        blocks: [
          {
            type: "p",
            text: "Ohm's law ties together the three basic quantities of a circuit: voltage (V, in volts), current (I, in amperes) and resistance (R, in ohms). In the water picture, more pressure pushes more water through a pipe, and a narrower pipe lets less through. Electricity behaves the same way: more voltage drives more current, and more resistance cuts the current down.",
          },
          {
            type: "formula",
            label: "Ohm's law",
            formula: "V = I × R",
            note: "Voltage in volts = current in amperes × resistance in ohms.",
          },
          {
            type: "formula",
            label: "To find current",
            formula: "I = V ÷ R",
          },
          {
            type: "formula",
            label: "To find resistance",
            formula: "R = V ÷ I",
            note: "In both rearranged forms the voltage is on top. Divide it by the quantity you know to get the one you want.",
          },
        ],
      },
      {
        heading: "Worked examples with Ohm's law",
        blocks: [
          {
            type: "example",
            title: "Finding current",
            problem: "A 9 V battery is connected across a 3 Ω resistor. How much current flows?",
            steps: ["You want current, so use I = V ÷ R.", "I = 9 ÷ 3 = 3"],
            answer: "3 A",
          },
          {
            type: "example",
            title: "Finding resistance",
            problem: "A lamp connected to a 6 V supply draws 0.2 A. What is the lamp's resistance?",
            steps: ["You want resistance, so use R = V ÷ I.", "R = 6 ÷ 0.2 = 30"],
            answer: "30 Ω",
          },
          {
            type: "tip",
            text: "Put every value in base units before you calculate. Change milliamperes to amperes and kilohms to ohms first: 500 mA is 0.5 A, and 2 kΩ is 2,000 Ω.",
          },
        ],
      },
      {
        heading: "What happens when something changes",
        blocks: [
          {
            type: "p",
            text: "Many questions give no numbers at all. They ask what happens to the current when the voltage or the resistance changes. Read the answer straight from I = V ÷ R.",
          },
          {
            type: "list",
            items: [
              "Current is directly proportional to voltage. With the resistance fixed, doubling the voltage doubles the current, and halving the voltage halves it.",
              "Current is inversely proportional to resistance. With the voltage fixed, doubling the resistance cuts the current in half, and tripling it leaves one-third of the current.",
              "If the resistance falls toward zero, as in a short circuit, the current becomes very large.",
            ],
          },
        ],
      },
      {
        heading: "Power",
        blocks: [
          {
            type: "p",
            text: "Power is the rate at which a device uses electrical energy, measured in watts (W). A 100 W lamp uses energy twice as fast as a 50 W lamp. Power depends on both the voltage and the current.",
          },
          {
            type: "formula",
            label: "Power",
            formula: "P = V × I",
            note: "Watts = volts × amperes. Rearranged: I = P ÷ V and V = P ÷ I.",
          },
          {
            type: "formula",
            label: "Power from current and resistance",
            formula: "P = I² × R",
            note: "This comes from putting V = I × R into P = V × I. If you know only voltage and resistance, use P = V² ÷ R.",
          },
          {
            type: "example",
            title: "Finding power",
            problem: "A hair dryer on a 120 V outlet draws 12.5 A. How much power does it use?",
            steps: ["Use P = V × I.", "P = 120 × 12.5 = 1,500"],
            answer: "1,500 W (1.5 kW)",
          },
          {
            type: "example",
            title: "A two-step problem",
            problem: "A heater uses 48 W when connected to a 24 V supply. What is its resistance?",
            steps: [
              "First find the current: I = P ÷ V = 48 ÷ 24 = 2 A.",
              "Then use Ohm's law: R = V ÷ I = 24 ÷ 2 = 12.",
            ],
            answer: "12 Ω",
          },
        ],
      },
      {
        heading: "Energy and the kilowatt-hour",
        blocks: [
          {
            type: "p",
            text: "Energy is power multiplied by the time it is used. Electric companies bill by the kilowatt-hour (kWh), which is the energy used by a 1,000 W load running for one hour. To find kilowatt-hours, change watts to kilowatts by dividing by 1,000, then multiply by the number of hours.",
          },
          {
            type: "formula",
            label: "Energy",
            formula: "Energy (kWh) = power (kW) × time (hours)",
            note: "Cost = energy in kWh × price per kWh.",
          },
          {
            type: "example",
            title: "Energy and cost",
            problem:
              "A 2,000 W heater runs for 3 hours. Electricity costs $0.12 per kWh. How much energy is used, and what does it cost?",
            steps: [
              "Convert to kilowatts: 2,000 W ÷ 1,000 = 2 kW.",
              "Energy = 2 kW × 3 h = 6 kWh.",
              "Cost = 6 × $0.12 = $0.72.",
            ],
            answer: "6 kWh, costing $0.72",
          },
          {
            type: "tip",
            text: "Wrong choices are usually built from the classic slips: multiplying when you should divide, or forgetting to convert watts to kilowatts. Write the formula down before you plug in numbers.",
          },
        ],
      },
    ],
    keyPoints: [
      "Ohm's law: V = I × R, so I = V ÷ R and R = V ÷ I.",
      "More voltage means more current; more resistance means less current.",
      "Power: P = V × I, measured in watts. Also P = I² × R and P = V² ÷ R.",
      "Energy in kilowatt-hours = kilowatts × hours; cost = kWh × price per kWh.",
      "Convert prefixes (mA, kΩ, W to kW) to the right units before calculating.",
    ],
  },

  // ───────────────────────── Series & Parallel Circuits ─────────────────────────
  {
    id: "ei-series-parallel-circuits",
    subject: "ei",
    topic: "Series & Parallel Circuits",
    title: "Series and Parallel Circuits",
    summary:
      "How resistance, current and voltage behave when parts share one path or sit on separate branches, plus open circuits, short circuits, batteries and fuses.",
    minutes: 7,
    sections: [
      {
        heading: "Closed, open and short circuits",
        blocks: [
          {
            type: "p",
            text: "Current flows only around a complete loop: out of the source, through the load, and back to the source. That is a closed circuit.",
          },
          {
            type: "list",
            items: [
              "Open circuit: the loop is broken somewhere, for example by an open switch, a broken wire or a burned-out bulb. No current flows.",
              "Short circuit: current takes a path of almost no resistance that bypasses the load, such as a bare wire across the battery terminals. Because I = V ÷ R, the current rises sharply and the wires overheat.",
            ],
          },
        ],
      },
      {
        heading: "Series circuits",
        blocks: [
          {
            type: "p",
            text: "In a series circuit the parts are connected end to end, so there is only one path. Think of a single-lane road: every car must pass every point.",
          },
          {
            type: "list",
            items: [
              "The current is the same through every component.",
              "The resistances add up.",
              "The source voltage is divided among the components, with the largest resistance taking the largest share. The voltage drops add up to the source voltage.",
              "If any one part fails open, everything stops, which is why a simple series string of lights goes dark when one bulb burns out.",
            ],
          },
          {
            type: "formula",
            label: "Total resistance in series",
            formula: "R total = R1 + R2 + R3 + ...",
            note: "The total is always larger than the largest single resistor.",
          },
          {
            type: "example",
            title: "A series circuit",
            problem:
              "A 2 Ω resistor and a 4 Ω resistor are connected in series across a 12 V battery. Find the current and the voltage across each resistor.",
            steps: [
              "Total resistance = 2 + 4 = 6 Ω.",
              "Current = V ÷ R = 12 ÷ 6 = 2 A, the same everywhere in the loop.",
              "Voltage across the 2 Ω resistor = 2 A × 2 Ω = 4 V.",
              "Voltage across the 4 Ω resistor = 2 A × 4 Ω = 8 V.",
              "Check: 4 V + 8 V = 12 V, the battery voltage.",
            ],
            answer: "2 A; 4 V across the 2 Ω resistor and 8 V across the 4 Ω resistor",
          },
        ],
      },
      {
        heading: "Parallel circuits",
        blocks: [
          {
            type: "p",
            text: "In a parallel circuit each component sits on its own branch, connected directly across the source. Think of checkout lanes: opening another lane lets more customers through in total.",
          },
          {
            type: "list",
            items: [
              "Every branch has the same voltage, equal to the source voltage.",
              "Each branch draws its own current, I = V ÷ R, and the branch currents add up to the total.",
              "Adding a branch lowers the total resistance and raises the total current.",
              "If one branch fails open, the others keep working. Homes are wired in parallel for this reason.",
            ],
          },
          {
            type: "formula",
            label: "Total resistance in parallel",
            formula: "1 ÷ R total = 1 ÷ R1 + 1 ÷ R2 + 1 ÷ R3 + ...",
            note: "The total is always smaller than the smallest branch resistor. Shortcuts: for two resistors, R total = (R1 × R2) ÷ (R1 + R2); for equal resistors, divide one resistor's value by how many there are.",
          },
          {
            type: "example",
            title: "A parallel circuit",
            problem:
              "A 12 Ω resistor and a 6 Ω resistor are connected in parallel across a 12 V battery. Find the total current and the total resistance.",
            steps: [
              "Each branch has the full 12 V across it.",
              "Current in the 12 Ω branch = 12 ÷ 12 = 1 A.",
              "Current in the 6 Ω branch = 12 ÷ 6 = 2 A.",
              "Total current = 1 + 2 = 3 A.",
              "Total resistance = V ÷ I = 12 ÷ 3 = 4 Ω. The shortcut agrees: (12 × 6) ÷ (12 + 6) = 4 Ω.",
            ],
            answer: "3 A total; 4 Ω total resistance",
          },
        ],
      },
      {
        heading: "Series and parallel side by side",
        blocks: [
          {
            type: "table",
            headers: ["Feature", "Series", "Parallel"],
            rows: [
              ["Paths for current", "One", "Two or more"],
              ["Current", "Same everywhere", "Divides among branches; branch currents add"],
              ["Voltage", "Divides among parts; drops add", "Same across every branch"],
              ["Total resistance", "Sum of all resistors", "Less than the smallest resistor"],
              ["One part fails open", "Everything stops", "Other branches keep working"],
            ],
          },
          {
            type: "example",
            title: "A combination circuit",
            problem:
              "A 4 Ω resistor is in series with two 8 Ω resistors that are in parallel with each other. What is the total resistance?",
            steps: [
              "Solve the parallel pair first: two equal 8 Ω resistors give 8 ÷ 2 = 4 Ω.",
              "Add the series resistor: 4 + 4 = 8 Ω.",
            ],
            answer: "8 Ω",
          },
        ],
      },
      {
        heading: "Batteries, fuses and circuit breakers",
        blocks: [
          {
            type: "list",
            items: [
              "Batteries in series (positive of one to negative of the next): the voltages add, so two 1.5 V cells give 3 V.",
              "Batteries in parallel (positive to positive, negative to negative): the voltage stays the same, but the pack lasts longer and can deliver more current.",
              "A fuse or circuit breaker is wired in series with the circuit it protects, so all of the current passes through it. When the current goes above its rating, it opens and the circuit goes dead.",
              "Every appliance plugged into a household circuit is another parallel branch. Plug in too many and the total current exceeds the breaker's rating, so it trips.",
            ],
          },
          {
            type: "tip",
            text: "Quick check: a series total must be bigger than the largest resistor, and a parallel total must be smaller than the smallest. That often eliminates two choices before you calculate.",
          },
        ],
      },
    ],
    keyPoints: [
      "Series: one path, same current everywhere, resistances add, voltage divides.",
      "Parallel: separate branches, same voltage on each, branch currents add, total resistance is less than the smallest branch.",
      "An open circuit stops current; a short circuit causes very high current.",
      "One open part kills a whole series circuit but only its own branch in a parallel circuit.",
      "Batteries in series add voltage; batteries in parallel keep the voltage and add capacity.",
      "Fuses and breakers go in series with the circuit they protect.",
    ],
  },

  // ──────────────────────────────── Components ────────────────────────────────
  {
    id: "ei-components",
    subject: "ei",
    topic: "Components",
    title: "Electronic Components and What They Do",
    summary:
      "A field guide to resistors, capacitors, inductors, diodes, transistors, transformers, switches, relays and fuses, with their units and schematic symbols.",
    minutes: 6,
    sections: [
      {
        heading: "Resistors, capacitors and inductors",
        blocks: [
          {
            type: "p",
            text: "A resistor limits current and drops voltage, turning the energy it removes into heat. Its resistance is measured in ohms (Ω). Small resistors have no room for printed numbers, so colored bands are painted on the body. The bands give the resistance value and the tolerance, which is how far the real value may be from the marked one. A variable resistor, called a potentiometer, has a knob or slider that changes the resistance. A volume knob is a classic example.",
          },
          {
            type: "p",
            text: "A capacitor is two metal plates separated by an insulator. It stores energy as charge on the plates, in an electric field, and its capacitance is measured in farads (F). In a DC circuit, current flows only while the capacitor charges; once it is full, it blocks steady DC. AC keeps charging and discharging it, so AC effectively passes. Capacitors are used to smooth power supplies and in timing and tuning circuits.",
          },
          {
            type: "p",
            text: "An inductor is a coil of wire. Current through the coil builds a magnetic field, and the inductor stores energy in that field. It resists any change in current, so it passes steady DC easily but opposes AC. Inductance is measured in henrys (H).",
          },
        ],
      },
      {
        heading: "Diodes, LEDs and transistors",
        blocks: [
          {
            type: "p",
            text: "These parts are made from semiconductors such as silicon.",
          },
          {
            type: "list",
            items: [
              "Diode: a one-way valve for current. It conducts in the forward direction, from its anode to its cathode, and blocks current the other way. Diodes are used in rectifiers, the circuits that change AC into DC.",
              "LED (light-emitting diode): a diode that gives off light when current flows through it in the forward direction. It has no filament, runs cool and uses little power. Connected backwards, it stays dark.",
              "Transistor: a three-terminal device used to amplify signals or to switch current on and off. In a bipolar junction transistor the terminals are the emitter, base and collector, and a small current at the base controls a much larger current between collector and emitter.",
            ],
          },
        ],
      },
      {
        heading: "Switches, relays, fuses and breakers",
        blocks: [
          {
            type: "list",
            items: [
              "Switch: opens or closes a path by hand. Open means off (no current); closed means on.",
              "Relay: a switch operated by an electromagnet. A small current through the relay's coil pulls the contacts together, letting a low-power circuit control a high-power one. A car's starter circuit works this way.",
              "Fuse: a thin strip of metal that melts and opens the circuit when the current exceeds its rating. A blown fuse must be replaced.",
              "Circuit breaker: does the same job as a fuse, but it trips like a switch and can be reset and used again.",
            ],
          },
          {
            type: "tip",
            text: "Fuses and breakers are rated in amperes and protect the wiring from too much current. Never swap in a fuse with a higher rating than the circuit calls for.",
          },
        ],
      },
      {
        heading: "Transformers and rectifiers",
        blocks: [
          {
            type: "p",
            text: "A transformer is two coils of wire, the primary and the secondary, wound on a shared iron core. It raises or lowers AC voltage, and it works only with AC. A rectifier uses one or more diodes to change AC into DC, and a capacitor after it smooths the result. A phone charger uses both ideas: it lowers the wall voltage and rectifies it into low-voltage DC.",
          },
        ],
      },
      {
        heading: "Units and schematic symbols",
        blocks: [
          {
            type: "p",
            text: "A schematic is a wiring diagram drawn with standard symbols.",
          },
          {
            type: "table",
            headers: ["Component", "What it does", "Unit or rating", "Schematic symbol"],
            rows: [
              ["Resistor", "Limits current", "Ohm (Ω)", "Zigzag line"],
              ["Capacitor", "Stores charge; blocks DC", "Farad (F)", "Two parallel lines with a gap between them"],
              ["Inductor", "Stores energy in a magnetic field", "Henry (H)", "Row of loops, like a coiled spring"],
              ["Diode", "Lets current flow one way", "No special unit", "Triangle pointing at a short bar"],
              ["LED", "Diode that emits light", "No special unit", "Diode symbol with small arrows pointing away"],
              ["Transistor", "Amplifies or switches", "No special unit", "Circle with three leads, one carrying an arrow"],
              ["Transformer", "Steps AC voltage up or down", "Turns ratio", "Two coils side by side with lines between them"],
              ["Fuse", "Opens on too much current", "Rated in amperes (A)", "S-shaped curve in the wire"],
              ["Switch", "Opens or closes a path", "Rated in amperes (A)", "Gap in the wire with a hinged arm"],
              ["Battery", "Supplies DC voltage", "Volt (V)", "Alternating long and short parallel lines"],
              ["Ground", "Common return point", "No unit", "Three stacked lines, each shorter than the one above"],
            ],
          },
          {
            type: "tip",
            text: "Match each energy-storing part to its field and unit. Capacitor: electric field, farads. Inductor: magnetic field, henrys.",
          },
        ],
      },
    ],
    keyPoints: [
      "Resistors limit current (ohms); their color bands show resistance value and tolerance.",
      "Capacitors store charge in an electric field (farads) and block steady DC once charged.",
      "Inductors are coils that store energy in a magnetic field (henrys).",
      "Diodes pass current one way only; LEDs are diodes that light up with forward current.",
      "Transistors amplify or switch; a bipolar transistor has an emitter, base and collector.",
      "A relay is an electromagnet-operated switch; a fuse melts and is replaced, while a breaker trips and is reset.",
    ],
  },

  // ──────────────────────────── AC, DC & Magnetism ────────────────────────────
  {
    id: "ei-ac-dc-magnetism",
    subject: "ei",
    topic: "AC, DC & Magnetism",
    title: "AC, DC and Magnetism",
    summary:
      "Direct versus alternating current, frequency, how electricity and magnetism create each other, and how generators, motors and transformers use that link.",
    minutes: 7,
    sections: [
      {
        heading: "Direct current and alternating current",
        blocks: [
          {
            type: "p",
            text: "Direct current (DC) flows in one direction only. Batteries, solar cells and the output of a phone charger are DC sources, and nearly all electronics run on DC inside. Alternating current (AC) reverses direction over and over, many times each second. Power plants generate AC, and it is what comes out of a wall outlet.",
          },
          {
            type: "table",
            headers: ["Feature", "DC", "AC"],
            rows: [
              ["Direction of flow", "One way only", "Reverses back and forth"],
              ["Typical sources", "Batteries, solar cells, chargers", "Power plants, wall outlets, alternators"],
              ["Works with a transformer", "No", "Yes"],
              ["Everyday example", "1.5 V cell, 12 V car battery", "120 V, 60 Hz household outlet"],
            ],
          },
        ],
      },
      {
        heading: "Frequency and hertz",
        blocks: [
          {
            type: "p",
            text: "One cycle of AC is one complete swing: forward, back, and ready to repeat. Frequency is the number of cycles completed each second, measured in hertz (Hz). Household power in the United States is 120 V AC at 60 Hz, so the current completes 60 full cycles every second. Many other countries use about 230 V at 50 Hz.",
          },
          {
            type: "p",
            text: "Radio waves are electromagnetic waves with much higher frequencies, measured in kilohertz (kHz, thousands of hertz) and megahertz (MHz, millions of hertz). AM radio stations broadcast in the kilohertz range and FM stations in the megahertz range. All radio waves travel at the speed of light, so the higher the frequency, the shorter the wavelength.",
          },
          {
            type: "formula",
            label: "Wavelength",
            formula: "wavelength = speed of the wave ÷ frequency",
            note: "Frequency and wavelength move in opposite directions: double the frequency and the wavelength is cut in half.",
          },
        ],
      },
      {
        heading: "Magnetism and electromagnets",
        blocks: [
          {
            type: "p",
            text: "Every magnet has a north pole and a south pole. Like poles repel and unlike poles attract. Electricity and magnetism are closely linked: any wire carrying current has a magnetic field around it. Wind the wire into a coil and the field is concentrated, creating an electromagnet that can be switched on and off with the current. Three things make an electromagnet stronger:",
          },
          {
            type: "list",
            items: [
              "More current through the coil",
              "More turns of wire in the coil",
              "An iron core inside the coil in place of air, wood or plastic",
            ],
          },
          {
            type: "p",
            text: "Reversing the current swaps the north and south poles but does not change the strength.",
          },
        ],
      },
      {
        heading: "Generators and motors",
        blocks: [
          {
            type: "p",
            text: "The link works in the other direction too. When the magnetic field through a coil changes, because a magnet moves past the coil or the coil spins between the poles of a magnet, a voltage is induced in the coil. This is called electromagnetic induction.",
          },
          {
            type: "list",
            items: [
              "Generator: turns mechanical energy into electrical energy. A steam turbine, falling water or an engine spins a coil in a magnetic field. A generator built to produce AC is called an alternator.",
              "Motor: turns electrical energy into mechanical energy. Current in a coil makes a magnetic field that pushes against other magnets, and the push turns the shaft.",
            ],
          },
          {
            type: "tip",
            text: "Generator and motor questions are about the direction of the conversion. Generator: motion in, electricity out. Motor: electricity in, motion out.",
          },
        ],
      },
      {
        heading: "Transformers",
        blocks: [
          {
            type: "p",
            text: "A transformer has two coils, the primary (input) and the secondary (output), wound on one iron core. AC in the primary creates a magnetic field that is always changing, and that changing field induces a voltage in the secondary. Steady DC makes a constant field, which induces nothing, so transformers work only on AC.",
          },
          {
            type: "formula",
            label: "Turns ratio",
            formula: "secondary voltage ÷ primary voltage = secondary turns ÷ primary turns",
            note: "More turns on the secondary: step-up (higher voltage). Fewer turns on the secondary: step-down (lower voltage).",
          },
          {
            type: "example",
            title: "Using the turns ratio",
            problem:
              "A transformer has 200 turns on its primary and 800 turns on its secondary. If 30 V AC is applied to the primary, what is the secondary voltage?",
            steps: [
              "Turns ratio = 800 ÷ 200 = 4, so this is a step-up transformer.",
              "Secondary voltage = 30 V × 4 = 120 V.",
            ],
            answer: "120 V",
          },
          {
            type: "p",
            text: "A transformer does not create power. Ideally, power in equals power out, so when the voltage is stepped up the available current goes down by the same factor: double the voltage, half the current. Power lines run at very high voltage for this reason: lower current means less energy lost as heat. A transformer does not change the frequency.",
          },
        ],
      },
      {
        heading: "Rectification: turning AC into DC",
        blocks: [
          {
            type: "p",
            text: "Electronics need DC, but the wall supplies AC. Rectification is the process of changing AC into DC. It is done with diodes, which pass current in only one direction, and a capacitor then smooths the bumpy output. The opposite device, an inverter, changes DC into AC.",
          },
        ],
      },
    ],
    keyPoints: [
      "DC flows one way (batteries); AC keeps reversing (wall outlets).",
      "Frequency is cycles per second, in hertz. US household power is 120 V AC at 60 Hz.",
      "Higher radio frequency means shorter wavelength.",
      "Electromagnets get stronger with more current, more turns or an iron core.",
      "Generators change mechanical energy to electrical; motors do the reverse.",
      "Transformers work only on AC; voltage follows the turns ratio, and stepping voltage up steps current down. Rectifiers change AC to DC.",
    ],
  },
];
