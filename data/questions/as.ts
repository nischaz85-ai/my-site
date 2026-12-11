import type { Question } from "@/lib/types";

export const questions: Question[] = [
  // ---------------------------------------------------------------
  // Engines & Fuel Systems (as-001 to as-012)
  // ---------------------------------------------------------------
  {
    id: "as-001",
    subject: "as",
    topic: "Engines & Fuel Systems",
    difficulty: 1,
    question:
      "Which list gives the four strokes of a gasoline engine in the order they occur?",
    choices: [
      "Intake, power, compression, exhaust",
      "Compression, intake, power, exhaust",
      "Intake, compression, power, exhaust",
      "Intake, compression, exhaust, power",
    ],
    answer: 2,
    explanation:
      "The piston first draws in the air-fuel mixture (intake), then squeezes it (compression), is driven down by the burning mixture (power), and finally pushes out the burned gases (exhaust).",
  },
  {
    id: "as-002",
    subject: "as",
    topic: "Engines & Fuel Systems",
    difficulty: 1,
    question:
      "Which engine part changes the up-and-down motion of the pistons into the spinning motion that eventually turns the wheels?",
    choices: ["Camshaft", "Crankshaft", "Driveshaft", "Rocker arm"],
    answer: 1,
    explanation:
      "Each piston is joined by a connecting rod to an offset section of the crankshaft, so every push on a piston turns the crankshaft. The camshaft only opens the valves, and the driveshaft carries power that is already rotating.",
  },
  {
    id: "as-003",
    subject: "as",
    topic: "Engines & Fuel Systems",
    difficulty: 1,
    question: "What is the job of an engine's air filter?",
    choices: [
      "To trap dust and dirt before air enters the engine",
      "To remove water and dirt from the fuel",
      "To cool the air before it is burned",
      "To clean the exhaust gases leaving the engine",
    ],
    answer: 0,
    explanation:
      "An engine takes in a huge volume of air, and any grit in that air would wear the cylinders and piston rings. The air filter traps the dirt before the air reaches the engine.",
  },
  {
    id: "as-004",
    subject: "as",
    topic: "Engines & Fuel Systems",
    difficulty: 1,
    question: "What does the camshaft do in a four-stroke engine?",
    choices: [
      "Connects each piston to the crankshaft",
      "Mixes fuel with the incoming air",
      "Pumps oil to the engine bearings",
      "Opens the intake and exhaust valves",
    ],
    answer: 3,
    explanation:
      "The camshaft has egg-shaped lobes that push the intake and exhaust valves open at the right moments, and springs close them again. Connecting rods link the pistons to the crankshaft.",
  },
  {
    id: "as-005",
    subject: "as",
    topic: "Engines & Fuel Systems",
    difficulty: 2,
    question:
      "During the compression stroke of a four-stroke engine, what are the positions of the intake and exhaust valves?",
    choices: [
      "Intake valve open, exhaust valve closed",
      "Intake valve closed, exhaust valve open",
      "Both valves are open",
      "Both valves are closed",
    ],
    answer: 3,
    explanation:
      "The cylinder must be sealed so the rising piston can squeeze the air-fuel mixture, so both valves are closed. They also stay closed during the power stroke that follows.",
  },
  {
    id: "as-006",
    subject: "as",
    topic: "Engines & Fuel Systems",
    difficulty: 2,
    question: "How is the fuel ignited in a diesel engine?",
    choices: [
      "A spark plug fires near the top of the compression stroke",
      "Air is compressed until it is hot enough to ignite the injected fuel",
      "A hot exhaust valve lights the fuel as it enters the cylinder",
      "The carburetor heats the fuel until it begins to burn",
    ],
    answer: 1,
    explanation:
      "A diesel engine has no spark plugs. It compresses air so tightly that the air becomes very hot, and the fuel ignites by itself the moment it is injected into that hot air.",
  },
  {
    id: "as-007",
    subject: "as",
    topic: "Engines & Fuel Systems",
    difficulty: 2,
    question:
      "A car's tailpipe gives off blue-gray smoke, and the oil level keeps dropping between oil changes. What is the most likely cause?",
    choices: [
      "Oil is leaking past worn piston rings and burning",
      "Coolant is leaking into the cylinders and boiling",
      "Too much fuel is being mixed with the air",
      "The catalytic converter has become clogged",
    ],
    answer: 0,
    explanation:
      "Blue-gray smoke means the engine is burning oil, which usually gets into the cylinders past worn piston rings or valve seals. Coolant makes white smoke and too much fuel makes black smoke.",
  },
  {
    id: "as-008",
    subject: "as",
    topic: "Engines & Fuel Systems",
    difficulty: 2,
    question:
      "Thick white exhaust smoke with a sweet smell, along with a coolant level that keeps dropping, most likely points to which problem?",
    choices: [
      "Worn piston rings",
      "A clogged air filter",
      "A leaking head gasket",
      "A fouled spark plug",
    ],
    answer: 2,
    explanation:
      "Sweet-smelling white smoke is coolant turning to steam inside the cylinders. Coolant usually gets there through a failed head gasket, the seal between the cylinder head and the engine block.",
  },
  {
    id: "as-009",
    subject: "as",
    topic: "Engines & Fuel Systems",
    difficulty: 2,
    question:
      "Which part of the exhaust system uses a chemical reaction to change harmful gases such as carbon monoxide into less harmful ones?",
    choices: ["Muffler", "Catalytic converter", "Exhaust manifold", "Tailpipe"],
    answer: 1,
    explanation:
      "The catalytic converter contains metals that trigger chemical reactions, turning carbon monoxide, unburned fuel and nitrogen oxides into less harmful gases. The muffler only reduces noise.",
  },
  {
    id: "as-010",
    subject: "as",
    topic: "Engines & Fuel Systems",
    difficulty: 2,
    question: "On an older gasoline engine, what does the carburetor do?",
    choices: [
      "Mixes fuel with air in the correct proportion",
      "Pumps fuel from the tank to the engine",
      "Creates the high voltage for the spark plugs",
      "Filters dirt and water out of the fuel",
    ],
    answer: 0,
    explanation:
      "A carburetor uses the air rushing through it to draw in fuel and mix it with that air before it enters the cylinders. Modern engines do the same job with computer-controlled fuel injectors.",
  },
  {
    id: "as-011",
    subject: "as",
    topic: "Engines & Fuel Systems",
    difficulty: 3,
    question:
      "If the timing belt breaks while an engine is running, what happens right away?",
    choices: [
      "The alternator stops charging, but the engine keeps running",
      "The power steering gets heavy, but the engine keeps running",
      "The engine keeps running, but the air conditioning quits",
      "The engine stops, because the camshaft no longer turns",
    ],
    answer: 3,
    explanation:
      "The timing belt links the crankshaft to the camshaft so the valves open in step with the pistons. Without it the camshaft stops, the valves stop working and the engine cannot run. Accessories such as the alternator are driven by a separate belt.",
  },
  {
    id: "as-012",
    subject: "as",
    topic: "Engines & Fuel Systems",
    difficulty: 3,
    question:
      "For motor oil labeled 10W-30, what does the first number (10W) describe?",
    choices: [
      "How thick the oil is at normal engine temperature",
      "How many thousand miles the oil can be used",
      "How easily the oil flows when the engine is cold",
      "How much detergent additive the oil contains",
    ],
    answer: 2,
    explanation:
      "The W stands for winter: the first number rates how the oil flows when cold, and a lower number flows more easily on a cold start. The second number describes the oil's thickness at normal operating temperature.",
  },

  // ---------------------------------------------------------------
  // Drivetrain, Brakes & Chassis (as-013 to as-024)
  // ---------------------------------------------------------------
  {
    id: "as-013",
    subject: "as",
    topic: "Drivetrain, Brakes & Chassis",
    difficulty: 1,
    question: "What does the clutch do in a car with a manual transmission?",
    choices: [
      "It multiplies engine torque for climbing hills",
      "It connects and disconnects the engine from the transmission",
      "It lets the drive wheels turn at different speeds",
      "It holds the car in place when it is parked",
    ],
    answer: 1,
    explanation:
      "Pressing the clutch pedal separates the engine from the transmission so the driver can change gears or stop without stalling. Releasing the pedal reconnects them.",
  },
  {
    id: "as-014",
    subject: "as",
    topic: "Drivetrain, Brakes & Chassis",
    difficulty: 1,
    question:
      "When a car goes around a corner, the outside drive wheel must turn faster than the inside one. Which part makes this possible?",
    choices: ["Torque converter", "Universal joint", "Transfer case", "Differential"],
    answer: 3,
    explanation:
      "The differential is a set of gears that sends power to both drive wheels while letting them turn at different speeds. In a turn the outside wheel travels farther, so it has to turn faster.",
  },
  {
    id: "as-015",
    subject: "as",
    topic: "Drivetrain, Brakes & Chassis",
    difficulty: 1,
    question:
      "When the driver presses the brake pedal, which part turns that push into hydraulic pressure in the brake lines?",
    choices: ["Master cylinder", "Brake caliper", "Wheel cylinder", "Brake rotor"],
    answer: 0,
    explanation:
      "The pedal moves pistons inside the master cylinder, which push brake fluid through the lines. Calipers and wheel cylinders are at the wheels, where they turn that pressure back into force on the pads or shoes.",
  },
  {
    id: "as-016",
    subject: "as",
    topic: "Drivetrain, Brakes & Chassis",
    difficulty: 1,
    question:
      "In a disc brake, what do the brake pads squeeze against to slow the wheel?",
    choices: ["The brake drum", "The brake shoe", "The rotor", "The wheel rim"],
    answer: 2,
    explanation:
      "The rotor is a metal disc that spins with the wheel. The caliper squeezes a pad against each side of it, and the friction slows the car. Drums and shoes belong to drum brakes.",
  },
  {
    id: "as-017",
    subject: "as",
    topic: "Drivetrain, Brakes & Chassis",
    difficulty: 2,
    question:
      "In a car with an automatic transmission, which part uses fluid to pass engine power to the transmission, doing the job a clutch does in a manual car?",
    choices: ["Pressure plate", "Differential", "Torque converter", "Driveshaft"],
    answer: 2,
    explanation:
      "The torque converter is a fluid coupling between the engine and an automatic transmission. Because the connection is made through fluid, the engine can keep idling while the car is stopped in gear.",
  },
  {
    id: "as-018",
    subject: "as",
    topic: "Drivetrain, Brakes & Chassis",
    difficulty: 2,
    question: "What happens inside a drum brake when the brake pedal is pressed?",
    choices: [
      "Curved shoes are pushed outward against the inside of a drum",
      "Flat pads are squeezed against both sides of a rotor",
      "A steel band is tightened around the outside of the axle",
      "A caliper clamps down on the outer edge of the wheel",
    ],
    answer: 0,
    explanation:
      "In a drum brake a wheel cylinder pushes two curved shoes outward so they rub against the inner surface of a drum that spins with the wheel. Pads squeezing a rotor describes a disc brake.",
  },
  {
    id: "as-019",
    subject: "as",
    topic: "Drivetrain, Brakes & Chassis",
    difficulty: 2,
    question: "What is the main purpose of an anti-lock braking system (ABS)?",
    choices: [
      "To apply the brakes automatically before a collision",
      "To make the brake pads and rotors last longer",
      "To keep the brake fluid from overheating on hills",
      "To stop the wheels locking so the driver can still steer",
    ],
    answer: 3,
    explanation:
      "A locked wheel skids and cannot steer. ABS senses a wheel that is about to lock and rapidly pulses the brake pressure to it, so the tires keep gripping and the driver keeps steering control during a hard stop.",
  },
  {
    id: "as-020",
    subject: "as",
    topic: "Drivetrain, Brakes & Chassis",
    difficulty: 2,
    question:
      "A tire's tread is worn on both outer edges, while the center of the tread still looks good. What is the most likely cause?",
    choices: [
      "The tire has been overinflated",
      "The tire has been underinflated",
      "The wheel is out of balance",
      "The shock absorber is worn out",
    ],
    answer: 1,
    explanation:
      "A tire with too little air sags in the middle, so its two outer edges carry the load and wear first. Too much air does the opposite and wears the center of the tread.",
  },
  {
    id: "as-021",
    subject: "as",
    topic: "Drivetrain, Brakes & Chassis",
    difficulty: 2,
    question:
      "After driving over a bump, a car keeps bouncing up and down several times before settling. Which parts are most likely worn out?",
    choices: ["Shock absorbers", "Coil springs", "Tie rod ends", "Wheel bearings"],
    answer: 0,
    explanation:
      "Springs hold up the car and absorb the bump, but they would keep bouncing on their own. Shock absorbers damp that bouncing, so a car that keeps bobbing after a bump has worn shocks.",
  },
  {
    id: "as-022",
    subject: "as",
    topic: "Drivetrain, Brakes & Chassis",
    difficulty: 2,
    question:
      "A front-wheel-drive car makes a rapid clicking noise only while accelerating through sharp turns. Which part is most likely worn?",
    choices: ["A wheel bearing", "A brake pad", "A CV joint", "A shock absorber"],
    answer: 2,
    explanation:
      "CV (constant velocity) joints let the axle shafts deliver power while the front wheels steer and move up and down. A worn outer CV joint clicks in sharp turns, often after its rubber boot tears and the grease escapes.",
  },
  {
    id: "as-023",
    subject: "as",
    topic: "Drivetrain, Brakes & Chassis",
    difficulty: 3,
    question:
      "Which wheel alignment angle is the inward or outward tilt of the top of a tire when the car is viewed from the front?",
    choices: ["Caster", "Camber", "Toe-in", "Toe-out"],
    answer: 1,
    explanation:
      "Camber is the tilt of the top of the tire toward or away from the car, seen from the front. Toe is whether the fronts of the tires point in or out when seen from above, and caster is the forward or backward tilt of the steering pivot seen from the side.",
  },
  {
    id: "as-024",
    subject: "as",
    topic: "Drivetrain, Brakes & Chassis",
    difficulty: 3,
    question:
      "A brake pedal feels soft and spongy and sinks farther than normal before the brakes take hold. What is the most likely cause?",
    choices: [
      "The brake rotors are warped",
      "The brake pads are glazed",
      "The parking brake is stuck on",
      "There is air in the brake lines",
    ],
    answer: 3,
    explanation:
      "Brake fluid cannot be compressed, but air can. Air trapped in the lines squeezes down when the pedal is pressed, which makes the pedal feel spongy until the air is bled out. Warped rotors make the pedal pulse instead.",
  },

  // ---------------------------------------------------------------
  // Electrical & Cooling Systems (as-025 to as-036)
  // ---------------------------------------------------------------
  {
    id: "as-025",
    subject: "as",
    topic: "Electrical & Cooling Systems",
    difficulty: 1,
    question:
      "Which part recharges the battery and powers the electrical system while the engine is running?",
    choices: ["Alternator", "Starter motor", "Ignition coil", "Starter solenoid"],
    answer: 0,
    explanation:
      "The alternator is turned by a belt from the engine and generates electricity whenever the engine runs. It recharges the battery and supplies the lights, ignition and accessories.",
  },
  {
    id: "as-026",
    subject: "as",
    topic: "Electrical & Cooling Systems",
    difficulty: 2,
    question:
      "Which cooling system part stays closed while the engine is cold and then opens to let coolant flow to the radiator once the engine warms up?",
    choices: ["Water pump", "Radiator cap", "Thermostat", "Heater core"],
    answer: 2,
    explanation:
      "The thermostat is a heat-operated valve. Keeping it closed lets a cold engine warm up quickly, and when the coolant reaches operating temperature it opens so the radiator can start removing heat.",
  },
  {
    id: "as-027",
    subject: "as",
    topic: "Electrical & Cooling Systems",
    difficulty: 1,
    question: "What does a fuse do in a car's electrical system?",
    choices: [
      "It stores electricity for starting the engine",
      "It raises the voltage sent to the spark plugs",
      "It switches the headlights between high and low",
      "It breaks the circuit if too much current flows",
    ],
    answer: 3,
    explanation:
      "A fuse contains a thin metal strip that melts when the current is higher than its rating. That opens the circuit and protects the wiring and components from overheating.",
  },
  {
    id: "as-028",
    subject: "as",
    topic: "Electrical & Cooling Systems",
    difficulty: 2,
    question:
      "Which part changes the battery's 12 volts into the thousands of volts needed to jump the gap of a spark plug?",
    choices: ["Alternator", "Ignition coil", "Voltage regulator", "Starter solenoid"],
    answer: 1,
    explanation:
      "The ignition coil works like a step-up transformer, raising the battery's low voltage to many thousands of volts. Only that high voltage can jump the spark plug gap and ignite the mixture.",
  },
  {
    id: "as-029",
    subject: "as",
    topic: "Electrical & Cooling Systems",
    difficulty: 2,
    question:
      "When the key is turned, the engine cranks very slowly and the dashboard lights go dim. What is the most likely cause?",
    choices: [
      "A failed ignition coil",
      "A clogged fuel filter",
      "Worn spark plugs",
      "A weak or discharged battery",
    ],
    answer: 3,
    explanation:
      "Slow cranking with dimming lights means the starter is not getting enough electrical power, which points to the battery. Ignition and fuel faults would let the engine crank at normal speed without starting.",
  },
  {
    id: "as-030",
    subject: "as",
    topic: "Electrical & Cooling Systems",
    difficulty: 1,
    question: "Which part pushes coolant through the engine and the radiator?",
    choices: ["Thermostat", "Water pump", "Cooling fan", "Oil pump"],
    answer: 1,
    explanation:
      "The water pump, usually driven by a belt from the engine, keeps coolant circulating between the engine and the radiator. The thermostat only controls when the coolant may flow, and the fan moves air, not coolant.",
  },
  {
    id: "as-031",
    subject: "as",
    topic: "Electrical & Cooling Systems",
    difficulty: 2,
    question: "Why is antifreeze mixed with the water in a cooling system?",
    choices: [
      "It lowers the freezing point and raises the boiling point",
      "It lowers both the freezing point and the boiling point",
      "It raises the freezing point and lowers the boiling point",
      "It raises both the freezing point and the boiling point",
    ],
    answer: 0,
    explanation:
      "A mix of antifreeze and water freezes at a lower temperature and boils at a higher temperature than plain water. That protects the engine in winter and helps prevent boiling over in summer.",
  },
  {
    id: "as-032",
    subject: "as",
    topic: "Electrical & Cooling Systems",
    difficulty: 3,
    question:
      "A car overheats while idling in traffic but runs at normal temperature on the highway. What is the most likely cause?",
    choices: [
      "The thermostat is stuck open",
      "The thermostat is stuck closed",
      "The radiator fan is not working",
      "The battery is not being charged",
    ],
    answer: 2,
    explanation:
      "On the highway the car's speed forces air through the radiator, but at idle only the fan moves air. A thermostat stuck closed would cause overheating at any speed, and one stuck open makes the engine run too cool.",
  },
  {
    id: "as-033",
    subject: "as",
    topic: "Electrical & Cooling Systems",
    difficulty: 3,
    question: "Why does a radiator cap keep the cooling system under pressure?",
    choices: [
      "Pressure lowers the freezing point of the coolant",
      "Pressure raises the boiling point of the coolant",
      "Pressure pushes the coolant around without a pump",
      "Pressure pulls more outside air through the radiator",
    ],
    answer: 1,
    explanation:
      "A liquid under pressure boils at a higher temperature, so the pressurized coolant can absorb more heat without boiling away. This is also why the cap must never be removed from a hot engine.",
  },
  {
    id: "as-034",
    subject: "as",
    topic: "Electrical & Cooling Systems",
    difficulty: 2,
    question:
      "A car's battery is fully charged and the lights are bright, but turning the key gives only a single loud click and the engine does not crank. Which part is most likely at fault?",
    choices: ["Starter motor", "Alternator", "Ignition coil", "Fuel pump"],
    answer: 0,
    explanation:
      "The starter motor, switched on by the solenoid mounted on it, is what cranks the engine. A click with a good battery means the starter is not turning. A bad ignition coil or fuel pump would still let the engine crank.",
  },
  {
    id: "as-035",
    subject: "as",
    topic: "Electrical & Cooling Systems",
    difficulty: 2,
    question: "What does it mean when the check engine light comes on and stays on?",
    choices: [
      "The engine oil level is below the minimum mark",
      "The engine is due for its scheduled oil change",
      "The engine computer has detected and stored a fault",
      "The engine coolant has started to boil",
    ],
    answer: 2,
    explanation:
      "The engine computer constantly checks its sensors. When a reading is outside the normal range it stores a trouble code and turns on the check engine light, and a scan tool can read the code to show where to look.",
  },
  {
    id: "as-036",
    subject: "as",
    topic: "Electrical & Cooling Systems",
    difficulty: 3,
    question:
      "The engine computer uses the reading from an oxygen sensor in the exhaust mainly to do what?",
    choices: [
      "Set the charging voltage of the alternator",
      "Control when the radiator fan switches on",
      "Decide when the thermostat should open",
      "Adjust the air-fuel mixture going to the engine",
    ],
    answer: 3,
    explanation:
      "The amount of oxygen left in the exhaust shows whether the engine is burning too much or too little fuel. The computer uses that reading to correct how much fuel the injectors deliver.",
  },

  // ---------------------------------------------------------------
  // Hand & Power Tools (as-037 to as-048)
  // ---------------------------------------------------------------
  {
    id: "as-037",
    subject: "as",
    topic: "Hand & Power Tools",
    difficulty: 1,
    question:
      "Which pliers have long, thin, tapered jaws for holding small parts and bending wire in tight spaces?",
    choices: [
      "Slip-joint pliers",
      "Locking pliers",
      "Groove-joint pliers",
      "Needle-nose pliers",
    ],
    answer: 3,
    explanation:
      "Needle-nose pliers are named for their long, pointed jaws, which reach into tight spots and form small loops in wire. The other pliers have wider jaws meant for gripping larger objects.",
  },
  {
    id: "as-038",
    subject: "as",
    topic: "Hand & Power Tools",
    difficulty: 1,
    question:
      "A screwdriver whose tip is shaped like a plus sign fits which type of screw head?",
    choices: ["Phillips", "Slotted", "Torx", "Allen (hex)"],
    answer: 0,
    explanation:
      "A Phillips screw has a cross-shaped recess that matches the plus-shaped tip. A slotted head has one straight slot, a Torx head has a six-pointed star, and an Allen head has a six-sided hole.",
  },
  {
    id: "as-039",
    subject: "as",
    topic: "Hand & Power Tools",
    difficulty: 1,
    question: "What is the curved, forked end of a claw hammer's head used for?",
    choices: [
      "Driving nail heads below the surface",
      "Pulling nails out of wood",
      "Shaping and rounding sheet metal",
      "Splitting boards along the grain",
    ],
    answer: 1,
    explanation:
      "The claw slips under a nail head, and rocking the hammer back on its curved head levers the nail out. Nail heads are sunk below the surface with a nail set, and metal is shaped with a ball-peen hammer.",
  },
  {
    id: "as-040",
    subject: "as",
    topic: "Hand & Power Tools",
    difficulty: 1,
    question:
      "Which tool uses a bubble in a liquid-filled tube to show whether a surface is perfectly horizontal?",
    choices: ["Plumb bob", "Try square", "Level", "Chalk line"],
    answer: 2,
    explanation:
      "When the bubble in a level sits centered between the two marks on its tube, the surface is truly horizontal. A plumb bob shows a vertical line, a try square checks right angles, and a chalk line marks straight lines.",
  },
  {
    id: "as-041",
    subject: "as",
    topic: "Hand & Power Tools",
    difficulty: 2,
    question:
      "Which handsaw is designed for cutting a board along its length, in the same direction as the grain?",
    choices: ["Crosscut saw", "Ripsaw", "Coping saw", "Keyhole saw"],
    answer: 1,
    explanation:
      "A ripsaw has large, chisel-shaped teeth that chip out wood along the grain. A crosscut saw has smaller, knife-like teeth for slicing across the wood fibers.",
  },
  {
    id: "as-042",
    subject: "as",
    topic: "Hand & Power Tools",
    difficulty: 2,
    question:
      "A repair manual says each cylinder head bolt must be tightened to an exact number of foot-pounds. Which tool is needed?",
    choices: ["Adjustable wrench", "Pipe wrench", "Box-end wrench", "Torque wrench"],
    answer: 3,
    explanation:
      "A torque wrench measures the turning force being applied, in units such as foot-pounds, so a fastener can be tightened to an exact specification. Ordinary wrenches give no reading of how tight the bolt is.",
  },
  {
    id: "as-043",
    subject: "as",
    topic: "Hand & Power Tools",
    difficulty: 2,
    question:
      "Which wrench has a closed ring that completely surrounds a nut, making it less likely to slip and round off the corners?",
    choices: ["Open-end wrench", "Adjustable wrench", "Box-end wrench", "Pipe wrench"],
    answer: 2,
    explanation:
      "A box-end wrench encloses the nut and grips all of its corners, so the force is spread evenly. An open-end wrench touches only two flats and slips more easily.",
  },
  {
    id: "as-044",
    subject: "as",
    topic: "Hand & Power Tools",
    difficulty: 2,
    question:
      "An Allen wrench is an L-shaped bar of six-sided steel. What kind of fastener does it turn?",
    choices: [
      "A screw with a hexagonal recess in its head",
      "A screw with a cross-shaped slot in its head",
      "A bolt with a raised square head",
      "A nut with two flat wings on its sides",
    ],
    answer: 0,
    explanation:
      "An Allen wrench, also called a hex key, fits into a six-sided hole in the head of a socket-head screw or set screw. A cross-shaped recess takes a Phillips screwdriver.",
  },
  {
    id: "as-045",
    subject: "as",
    topic: "Hand & Power Tools",
    difficulty: 2,
    question:
      "Which portable power saw moves a short, narrow blade rapidly up and down and is best for cutting curves in plywood?",
    choices: ["Jigsaw", "Circular saw", "Miter saw", "Table saw"],
    answer: 0,
    explanation:
      "A jigsaw's narrow blade moves up and down and can be steered around curves. Circular saws, miter saws and table saws all use a spinning round blade that can only cut in a straight line.",
  },
  {
    id: "as-046",
    subject: "as",
    topic: "Hand & Power Tools",
    difficulty: 2,
    question: "Which part of a power drill has jaws that tighten to grip the drill bit?",
    choices: ["Arbor", "Chuck", "Shank", "Flute"],
    answer: 1,
    explanation:
      "The chuck is the clamp on the front of the drill whose jaws close around the bit. The shank is the smooth end of the bit that the chuck grips, and the flutes are the spiral grooves that carry chips out of the hole.",
  },
  {
    id: "as-047",
    subject: "as",
    topic: "Hand & Power Tools",
    difficulty: 3,
    question:
      "The struck end of a cold chisel has spread out into a mushroom shape from repeated hammering. What should be done before it is used again?",
    choices: [
      "Strike it only with a heavier hammer",
      "Wrap the spread end tightly with tape",
      "Grind the spread metal off the end",
      "Heat the end until the metal softens",
    ],
    answer: 2,
    explanation:
      "The curled edges of a mushroomed head can break off and fly like shrapnel when the chisel is struck. Grinding the head back to a clean, slightly beveled shape removes the hazard.",
  },
  {
    id: "as-048",
    subject: "as",
    topic: "Hand & Power Tools",
    difficulty: 3,
    question:
      "When cutting metal with a hacksaw, on which stroke should the cutting pressure be applied?",
    choices: [
      "On the backward (pull) stroke only",
      "On both strokes with equal pressure",
      "On neither stroke, since the saw's weight is enough",
      "On the forward (push) stroke only",
    ],
    answer: 3,
    explanation:
      "A hacksaw blade is installed with its teeth pointing away from the handle, so it cuts on the push stroke. Easing off on the return stroke keeps the teeth from dulling.",
  },

  // ---------------------------------------------------------------
  // Fasteners, Materials & Measuring (as-049 to as-060)
  // ---------------------------------------------------------------
  {
    id: "as-049",
    subject: "as",
    topic: "Fasteners, Materials & Measuring",
    difficulty: 1,
    question:
      "What is the main purpose of a flat washer placed under a nut or bolt head?",
    choices: [
      "To lock the nut so it can never be removed",
      "To make the bolt easier to turn by hand",
      "To spread the clamping force over a wider area",
      "To seal the threads against water leaks",
    ],
    answer: 2,
    explanation:
      "A flat washer gives the nut or bolt head a larger bearing surface, so the clamping force is spread out and the fastener does not dig into or pull through the material.",
  },
  {
    id: "as-050",
    subject: "as",
    topic: "Fasteners, Materials & Measuring",
    difficulty: 1,
    question: "Which of these woods is a hardwood?",
    choices: ["Oak", "Pine", "Cedar", "Spruce"],
    answer: 0,
    explanation:
      "Hardwoods come from broad-leaved trees that drop their leaves, such as oak, maple and walnut. Pine, cedar and spruce are softwoods, which come from cone-bearing evergreen trees.",
  },
  {
    id: "as-051",
    subject: "as",
    topic: "Fasteners, Materials & Measuring",
    difficulty: 1,
    question: "Which of these metals will rust if left unprotected in damp air?",
    choices: ["Aluminum", "Copper", "Brass", "Steel"],
    answer: 3,
    explanation:
      "Rust is iron oxide, so only metals that contain iron, such as steel, can rust. Aluminum, copper and brass contain no iron; they may dull or tarnish, but they do not rust.",
  },
  {
    id: "as-052",
    subject: "as",
    topic: "Fasteners, Materials & Measuring",
    difficulty: 2,
    question:
      "Which fastener has a straight shank with uniform threads and is made to screw into a nut or a threaded hole in metal?",
    choices: ["Wood screw", "Machine screw", "Lag screw", "Drywall screw"],
    answer: 1,
    explanation:
      "A machine screw has the same even threads all along a straight shank, so it needs a matching nut or tapped hole. Wood, lag and drywall screws have pointed tips and coarse threads that cut their own grip in the material.",
  },
  {
    id: "as-053",
    subject: "as",
    topic: "Fasteners, Materials & Measuring",
    difficulty: 2,
    question:
      "Which nail has a very small head so it can be driven just below the wood's surface and hidden with putty?",
    choices: ["Common nail", "Roofing nail", "Duplex nail", "Finishing nail"],
    answer: 3,
    explanation:
      "A finishing nail's small head is sunk below the surface with a nail set and then covered, leaving a clean look on trim and furniture. Common and roofing nails have wide heads, and a duplex nail has two heads for easy removal.",
  },
  {
    id: "as-054",
    subject: "as",
    topic: "Fasteners, Materials & Measuring",
    difficulty: 2,
    question:
      "On a ruler marked in sixteenths of an inch, which measurement is exactly halfway between 3/8 inch and 1/2 inch?",
    choices: ["5/16 inch", "5/8 inch", "7/16 inch", "9/16 inch"],
    answer: 2,
    explanation:
      "Change both to sixteenths: 3/8 is 6/16 and 1/2 is 8/16. The mark halfway between 6/16 and 8/16 is 7/16.",
  },
  {
    id: "as-055",
    subject: "as",
    topic: "Fasteners, Materials & Measuring",
    difficulty: 2,
    question:
      "Which fastener permanently joins two sheets of metal by being pushed through a drilled hole and then having its plain end flattened?",
    choices: ["Rivet", "Cotter pin", "Set screw", "Machine bolt"],
    answer: 0,
    explanation:
      "A rivet is a metal pin with a head on one end. Once it is through the hole, the other end is hammered or pulled until it spreads, locking the sheets together permanently.",
  },
  {
    id: "as-056",
    subject: "as",
    topic: "Fasteners, Materials & Measuring",
    difficulty: 2,
    question: "How does welding differ from soldering?",
    choices: [
      "Welding uses a filler metal, while soldering never does",
      "Welding melts the base metals, while soldering melts only the filler",
      "Welding works only on copper, while soldering works only on steel",
      "Welding is done at a lower temperature than soldering",
    ],
    answer: 1,
    explanation:
      "Welding uses very high heat to melt the edges of the pieces themselves so they fuse into one. Soldering melts only a soft filler metal with a low melting point, which bonds to the surfaces without melting them.",
  },
  {
    id: "as-057",
    subject: "as",
    topic: "Fasteners, Materials & Measuring",
    difficulty: 2,
    question:
      "Plywood is made of thin layers of wood glued with the grain of each layer at a right angle to the next. What is the main reason for this?",
    choices: [
      "It makes the sheet lighter than solid wood",
      "It makes the sheet strong in both directions",
      "It lets the sheet bend easily around curves",
      "It hides knots in the outer layers",
    ],
    answer: 1,
    explanation:
      "Wood is strong along its grain but splits easily across it. Crossing the grain of each layer gives plywood strength along both its length and its width and makes it resist splitting and warping.",
  },
  {
    id: "as-058",
    subject: "as",
    topic: "Fasteners, Materials & Measuring",
    difficulty: 3,
    question:
      "On an inch micrometer, the sleeve shows 0.275 inch and the thimble mark lined up with the sleeve's center line is 12. What is the reading?",
    choices: ["0.263 inch", "0.2762 inch", "0.395 inch", "0.287 inch"],
    answer: 3,
    explanation:
      "Each mark on the thimble equals one thousandth of an inch (0.001), so 12 marks add 0.012 inch. The reading is 0.275 + 0.012 = 0.287 inch.",
  },
  {
    id: "as-059",
    subject: "as",
    topic: "Fasteners, Materials & Measuring",
    difficulty: 3,
    question: "Why are steel reinforcing bars (rebar) placed in concrete?",
    choices: [
      "Concrete is weak when stretched or bent, and steel adds that strength",
      "Concrete is weak when squeezed, and steel carries the crushing loads",
      "Steel carries heat out of the concrete so that it cures faster",
      "Steel keeps water from soaking into the concrete and freezing",
    ],
    answer: 0,
    explanation:
      "Concrete is very strong in compression (being squeezed) but cracks easily in tension (being pulled or bent). Steel is strong in tension, so rebar carries the pulling forces the concrete cannot.",
  },
  {
    id: "as-060",
    subject: "as",
    topic: "Fasteners, Materials & Measuring",
    difficulty: 3,
    question: "A bolt is labeled 1/4-20. What does the 20 mean?",
    choices: [
      "The bolt is 20 millimeters long",
      "The bolt needs a 20 millimeter wrench",
      "The bolt has 20 threads per inch",
      "The bolt is tightened to 20 foot-pounds",
    ],
    answer: 2,
    explanation:
      "Inch-size bolts are labeled with the diameter first and the number of threads per inch second. A 1/4-20 bolt is 1/4 inch in diameter with 20 threads per inch, which is a coarse thread; 1/4-28 is the fine thread.",
  },
  // ───────────────────────── Diagram questions ─────────────────────────
  {
    id: "as-061",
    subject: "as",
    topic: "Hand & Power Tools",
    difficulty: 1,
    figure: {
      alt: "Side view of a hammer with a long handle. One end of its head is a flat round striking face and the other end is a rounded ball.",
      svg: "<svg viewBox=\"0 0 360 200\" xmlns=\"http://www.w3.org/2000/svg\" fill=\"none\" stroke=\"currentColor\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><path d=\"M124 91 L318 84 Q340 100 318 116 L124 109 Z\" fill=\"var(--sunken)\"/><path d=\"M178 89 L178 111\" stroke-width=\"1.25\" stroke=\"var(--muted)\"/><path d=\"M98 74 L102 58 L118 58 L122 74 Z\" fill=\"var(--sunken)\"/><circle cx=\"110\" cy=\"40\" r=\"22\" fill=\"var(--sunken)\"/><path d=\"M96 126 L92 140 L128 140 L124 126 Z\" fill=\"var(--sunken)\"/><rect x=\"82\" y=\"140\" width=\"56\" height=\"34\" rx=\"4\" fill=\"var(--sunken)\"/><rect x=\"90\" y=\"74\" width=\"40\" height=\"52\" rx=\"3\" fill=\"var(--sunken)\"/></svg>",
    },
    question: "What type of hammer is shown?",
    choices: ["Claw hammer", "Sledgehammer", "Ball-peen hammer", "Rubber mallet"],
    answer: 2,
    explanation:
      "A ball-peen hammer has a rounded ball (the peen) on its head opposite the flat striking face. It is the metalworker's hammer, used for striking punches and chisels and for rounding over rivets. A claw hammer has a forked claw there instead, for pulling nails.",
  },
  {
    id: "as-062",
    subject: "as",
    topic: "Hand & Power Tools",
    difficulty: 1,
    figure: {
      alt: "Side view of a wrench with a long handle. Its head has an upper jaw that is part of the handle and a separate lower jaw, with a small ridged thumbwheel set into the head just behind the lower jaw. An arrow points to the thumbwheel.",
      svg: "<svg viewBox=\"0 0 360 190\" xmlns=\"http://www.w3.org/2000/svg\" fill=\"none\" stroke=\"currentColor\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><path d=\"M330 78 L164 74 L130 54 L52 48 Q42 50 44 60 L46 72 L106 72 L106 136 Q114 150 134 146 L166 110 L330 104 Q344 91 330 78 Z\" fill=\"var(--sunken)\"/><path d=\"M46 98 L106 98 L106 136 L92 136 L50 122 Q44 120 44 112 Z\" fill=\"var(--sunken)\"/><rect x=\"112\" y=\"98\" width=\"26\" height=\"32\" rx=\"3\" fill=\"var(--surface)\"/><rect x=\"115\" y=\"101\" width=\"20\" height=\"26\" rx=\"5\" fill=\"var(--sunken)\"/><path d=\"M116 108 L134 105 M116 114 L134 111 M116 120 L134 117 M117 125 L133 123\" stroke-width=\"1.25\"/><circle cx=\"318\" cy=\"91\" r=\"5\" fill=\"var(--surface)\"/><line x1=\"196\" y1=\"162\" x2=\"138\" y2=\"128\" stroke=\"var(--accent)\"/><path d=\"M150.9 128.3 L138 128 L144.5 139.1\" stroke=\"var(--accent)\"/><text x=\"202\" y=\"170\" text-anchor=\"start\" fill=\"var(--accent)\" stroke=\"none\">thumbwheel</text></svg>",
    },
    question: "On the wrench shown, what happens when the ridged thumbwheel marked by the arrow is turned?",
    choices: ["The lower jaw moves to fit a different size of nut", "The jaws lock onto the nut so the handle can be released", "The wrench reverses the direction in which it ratchets", "The wrench is set to click at a chosen amount of torque"],
    answer: 0,
    explanation:
      "This is an adjustable wrench. Its thumbwheel is a worm screw that moves the lower jaw toward or away from the fixed upper jaw, so one wrench fits many sizes of nuts and bolt heads.",
  },
  {
    id: "as-063",
    subject: "as",
    topic: "Hand & Power Tools",
    difficulty: 2,
    figure: {
      alt: "Four tools labeled A to D. Tool A has a closed ring at both ends. Tool B has an open U-shaped jaw at both ends. Tool C is an L-shaped bar with a six-sided cross-section. Tool D has an open U-shaped jaw at one end and a closed ring at the other.",
      svg: "<svg viewBox=\"0 0 360 250\" xmlns=\"http://www.w3.org/2000/svg\" fill=\"none\" stroke=\"currentColor\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><path d=\"M90.7 27 A20 20 0 1 0 90.7 41 L293.3 41 A20 20 0 1 0 293.3 27 Z\" fill=\"var(--sunken)\"/><path d=\"M83.5 34 L77.8 44 L66.3 44 L60.5 34 L66.3 24 L77.8 24 Z\" fill=\"var(--surface)\"/><path d=\"M323.5 34 L317.8 44 L306.3 44 L300.5 34 L306.3 24 L317.8 24 Z\" fill=\"var(--surface)\"/><path d=\"M54 82 L72 82 A8 8 0 0 0 72 98 L54 98 A20 20 0 0 0 90.7 97 L293.3 97 A20 20 0 0 0 330 98 L312 98 A8 8 0 0 0 312 82 L330 82 A20 20 0 0 0 293.3 83 L90.7 83 A20 20 0 0 0 54 82 Z\" fill=\"var(--sunken)\"/><path d=\"M64 140 L300 140 Q312 140 312 152 L312 186 L300 186 L300 156 Q300 152 296 152 L64 152 Z\" fill=\"var(--sunken)\"/><path d=\"M47 146 L43.5 152.1 L36.5 152.1 L33 146 L36.5 139.9 L43.5 139.9 Z\" fill=\"var(--sunken)\" stroke-width=\"1.5\"/><path d=\"M54 200 L72 200 A8 8 0 0 0 72 216 L54 216 A20 20 0 0 0 90.7 215 L293.3 215 A20 20 0 1 0 293.3 201 L90.7 201 A20 20 0 0 0 54 200 Z\" fill=\"var(--sunken)\"/><path d=\"M323.5 208 L317.8 218 L306.3 218 L300.5 208 L306.3 198 L317.8 198 Z\" fill=\"var(--surface)\"/><text x=\"18\" y=\"39\" text-anchor=\"middle\" fill=\"currentColor\" stroke=\"none\" font-size=\"14\" font-weight=\"bold\">A</text><text x=\"18\" y=\"95\" text-anchor=\"middle\" fill=\"currentColor\" stroke=\"none\" font-size=\"14\" font-weight=\"bold\">B</text><text x=\"18\" y=\"151\" text-anchor=\"middle\" fill=\"currentColor\" stroke=\"none\" font-size=\"14\" font-weight=\"bold\">C</text><text x=\"18\" y=\"213\" text-anchor=\"middle\" fill=\"currentColor\" stroke=\"none\" font-size=\"14\" font-weight=\"bold\">D</text></svg>",
    },
    question: "Which of the tools shown is a combination wrench?",
    choices: ["Tool A", "Tool B", "Tool C", "Tool D"],
    answer: 3,
    explanation:
      "A combination wrench has an open end on one side and a box (closed ring) end of the same size on the other, as on tool D. Tool A is a double box-end wrench, tool B is a double open-end wrench, and tool C is an Allen (hex) key.",
  },
  {
    id: "as-064",
    subject: "as",
    topic: "Hand & Power Tools",
    difficulty: 1,
    figure: {
      alt: "A tool with a heavy frame shaped like the letter C. A long threaded screw passes up through the lower arm of the frame, with a sliding bar handle at its bottom end and a small flat pad at its top end facing the upper arm.",
      svg: "<svg viewBox=\"0 0 360 250\" xmlns=\"http://www.w3.org/2000/svg\" fill=\"none\" stroke=\"currentColor\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><path d=\"M246 24 L140 24 Q116 24 116 48 L116 168 Q116 192 140 192 L252 192 L252 166 L150 166 Q142 166 142 158 L142 58 Q142 50 150 50 L246 50 Z\" fill=\"var(--sunken)\"/><rect x=\"212\" y=\"50\" width=\"34\" height=\"9\" rx=\"2\" fill=\"var(--sunken)\"/><rect x=\"222\" y=\"98\" width=\"14\" height=\"68\" fill=\"var(--sunken)\"/><rect x=\"222\" y=\"192\" width=\"14\" height=\"30\" fill=\"var(--sunken)\"/><path d=\"M222 102 L236 105 M222 108 L236 111 M222 114 L236 117 M222 120 L236 123 M222 126 L236 129 M222 132 L236 135 M222 138 L236 141 M222 144 L236 147 M222 150 L236 153 M222 156 L236 159\" stroke-width=\"1.25\"/><path d=\"M222 195 L236 198 M222 201 L236 204 M222 207 L236 210 M222 213 L236 216\" stroke-width=\"1.25\"/><rect x=\"212\" y=\"88\" width=\"34\" height=\"10\" rx=\"2\" fill=\"var(--sunken)\"/><line x1=\"192\" y1=\"226\" x2=\"266\" y2=\"226\" stroke-width=\"5\"/><circle cx=\"192\" cy=\"226\" r=\"5\" fill=\"currentColor\"/><circle cx=\"266\" cy=\"226\" r=\"5\" fill=\"currentColor\"/></svg>",
    },
    question: "What is the tool shown used for?",
    choices: ["Measuring the outside diameter of a pipe or rod", "Holding pieces of work tightly together or against a bench", "Pulling a gear or pulley off the end of a shaft", "Cutting new threads on the outside of a metal rod"],
    answer: 1,
    explanation:
      "This is a C-clamp, named for the shape of its frame. Turning the handle drives the screw toward the fixed jaw, squeezing the work so it stays put while it is glued, drilled, sawed or welded.",
  },
  {
    id: "as-065",
    subject: "as",
    topic: "Hand & Power Tools",
    difficulty: 2,
    figure: {
      alt: "A saw made of a long, shallow metal frame shaped like an upside-down U, with a pistol-grip handle at one end. A thin, narrow blade with many very small teeth is stretched straight across the open side of the frame.",
      svg: "<svg viewBox=\"0 0 360 200\" xmlns=\"http://www.w3.org/2000/svg\" fill=\"none\" stroke=\"currentColor\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><path d=\"M50 136 L50 54 Q50 42 62 42 L262 42 L262 54 L66 54 Q62 54 62 58 L62 136 Z\" fill=\"var(--sunken)\"/><path d=\"M262 42 L318 42 Q336 44 334 62 L322 158 Q320 170 308 168 L290 166 Q278 164 280 152 L282 138 L262 138 Z\" fill=\"var(--sunken)\"/><path d=\"M286 62 L310 62 Q316 62 315 68 L308 132 Q307 138 301 138 L292 138 Q286 138 286 132 Z\" fill=\"var(--surface)\"/><rect x=\"54\" y=\"124\" width=\"216\" height=\"8\" fill=\"var(--surface)\"/><path d=\"M60 132 L62 136 L64 132 L66 136 L68 132 L70 136 L72 132 L74 136 L76 132 L78 136 L80 132 L82 136 L84 132 L86 136 L88 132 L90 136 L92 132 L94 136 L96 132 L98 136 L100 132 L102 136 L104 132 L106 136 L108 132 L110 136 L112 132 L114 136 L116 132 L118 136 L120 132 L122 136 L124 132 L126 136 L128 132 L130 136 L132 132 L134 136 L136 132 L138 136 L140 132 L142 136 L144 132 L146 136 L148 132 L150 136 L152 132 L154 136 L156 132 L158 136 L160 132 L162 136 L164 132 L166 136 L168 132 L170 136 L172 132 L174 136 L176 132 L178 136 L180 132 L182 136 L184 132 L186 136 L188 132 L190 136 L192 132 L194 136 L196 132 L198 136 L200 132 L202 136 L204 132 L206 136 L208 132 L210 136 L212 132 L214 136 L216 132 L218 136 L220 132 L222 136 L224 132 L226 136 L228 132 L230 136 L232 132 L234 136 L236 132 L238 136 L240 132 L242 136 L244 132 L246 136 L248 132 L250 136 L252 132 L254 136 L256 132 L258 136 L260 132 L262 136 L264 132\" stroke-width=\"1.25\"/><circle cx=\"56\" cy=\"128\" r=\"2\" fill=\"currentColor\"/><circle cx=\"266\" cy=\"128\" r=\"2\" fill=\"currentColor\"/><text x=\"160\" y=\"160\" text-anchor=\"middle\" fill=\"var(--muted)\" stroke=\"none\" font-size=\"12\">thin blade, very fine teeth</text></svg>",
    },
    question: "The saw shown is designed mainly for cutting which material?",
    choices: ["Boards, along the grain", "Metal such as bolts, pipe and bar stock", "Boards, across the grain", "Green tree branches"],
    answer: 1,
    explanation:
      "This is a hacksaw: a thin, replaceable blade with very fine teeth held under tension in a metal frame. The small, hard teeth are made for cutting metal, while wood saws have a wide blade with much larger teeth.",
  },
  {
    id: "as-066",
    subject: "as",
    topic: "Hand & Power Tools",
    difficulty: 3,
    figure: {
      alt: "A long bar-shaped tool resting on a shelf. In the middle of the bar is a small glass tube with two lines marked on it, and the bubble inside the tube sits to the right of both lines, toward the right end.",
      svg: "<svg viewBox=\"0 0 360 170\" xmlns=\"http://www.w3.org/2000/svg\" fill=\"none\" stroke=\"currentColor\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><line x1=\"14\" y1=\"112\" x2=\"346\" y2=\"112\" stroke=\"var(--muted)\"/><rect x=\"30\" y=\"58\" width=\"300\" height=\"52\" rx=\"4\" fill=\"var(--sunken)\"/><rect x=\"132\" y=\"70\" width=\"96\" height=\"28\" rx=\"14\" fill=\"var(--surface)\"/><path d=\"M166 70 L166 98 M194 70 L194 98\" stroke-width=\"1.5\"/><ellipse cx=\"208\" cy=\"84\" rx=\"11\" ry=\"8\" stroke=\"var(--accent)\" stroke-width=\"2.5\"/><circle cx=\"62\" cy=\"84\" r=\"9\" fill=\"var(--surface)\"/><circle cx=\"298\" cy=\"84\" r=\"9\" fill=\"var(--surface)\"/><text x=\"62\" y=\"140\" text-anchor=\"middle\" fill=\"var(--muted)\" stroke=\"none\" font-size=\"12\">left end</text><text x=\"298\" y=\"140\" text-anchor=\"middle\" fill=\"var(--muted)\" stroke=\"none\" font-size=\"12\">right end</text><text x=\"180\" y=\"30\" text-anchor=\"middle\" fill=\"var(--accent)\" stroke=\"none\" font-size=\"12\">bubble</text><line x1=\"188\" y1=\"36\" x2=\"204\" y2=\"72\" stroke=\"var(--accent)\" stroke-width=\"1.25\"/></svg>",
    },
    question: "A level is set on a shelf, and its bubble comes to rest as shown. What does this tell you about the shelf?",
    choices: ["The shelf is perfectly level", "The left end of the shelf is higher", "The shelf is level but bowed in the middle", "The right end of the shelf is higher"],
    answer: 3,
    explanation:
      "The air bubble in a level floats to the highest part of its tube, so it always moves toward the high end. Here the bubble sits to the right of the two center marks, so the right end is higher. A level surface puts the bubble exactly between the marks.",
  },
  {
    id: "as-067",
    subject: "as",
    topic: "Hand & Power Tools",
    difficulty: 1,
    figure: {
      alt: "A flat metal tool shaped like a large letter L, made of a long arm and a shorter arm that meet at a square corner, with ruler markings along its outer edges.",
      svg: "<svg viewBox=\"0 0 360 230\" xmlns=\"http://www.w3.org/2000/svg\" fill=\"none\" stroke=\"currentColor\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><path d=\"M60 24 L92 24 L92 174 L316 174 L316 206 L60 206 Z\" fill=\"var(--sunken)\"/><path d=\"M60 197 L66 197 M60 188 L66 188 M60 179 L66 179 M60 170 L72 170 M60 161 L66 161 M60 152 L66 152 M60 143 L66 143 M60 134 L72 134 M60 125 L66 125 M60 116 L66 116 M60 107 L66 107 M60 98 L72 98 M60 89 L66 89 M60 80 L66 80 M60 71 L66 71 M60 62 L72 62 M60 53 L66 53 M60 44 L66 44 M60 35 L66 35 M69 206 L69 200 M78 206 L78 200 M87 206 L87 200 M96 206 L96 194 M105 206 L105 200 M114 206 L114 200 M123 206 L123 200 M132 206 L132 194 M141 206 L141 200 M150 206 L150 200 M159 206 L159 200 M168 206 L168 194 M177 206 L177 200 M186 206 L186 200 M195 206 L195 200 M204 206 L204 194 M213 206 L213 200 M222 206 L222 200 M231 206 L231 200 M240 206 L240 194 M249 206 L249 200 M258 206 L258 200 M267 206 L267 200 M276 206 L276 194 M285 206 L285 200 M294 206 L294 200 M303 206 L303 200 M312 206 L312 194\" stroke-width=\"1.25\"/></svg>",
    },
    question: "What is the flat steel tool shown mainly used for?",
    choices: ["Laying out and checking right (90-degree) angles", "Checking whether a surface is perfectly horizontal", "Measuring the inside diameter of a pipe", "Marking a circle of a given radius"],
    answer: 0,
    explanation:
      "This is a carpenter's (framing) square. Its two arms meet at exactly 90 degrees, so it is used to mark square cuts and to check that corners and joints are true right angles; the inch scales on its edges also let it serve as a ruler.",
  },
  {
    id: "as-068",
    subject: "as",
    topic: "Fasteners, Materials & Measuring",
    difficulty: 2,
    figure: {
      alt: "Four round screw heads seen from above, labeled A to D. Head A has a plus-shaped recess, head B has a six-sided recess, head C has a six-pointed star-shaped recess, and head D has a single straight slot across it.",
      svg: "<svg viewBox=\"0 0 360 140\" xmlns=\"http://www.w3.org/2000/svg\" fill=\"none\" stroke=\"currentColor\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><circle cx=\"52\" cy=\"58\" r=\"32\" fill=\"var(--sunken)\"/><circle cx=\"137\" cy=\"58\" r=\"32\" fill=\"var(--sunken)\"/><circle cx=\"223\" cy=\"58\" r=\"32\" fill=\"var(--sunken)\"/><circle cx=\"308\" cy=\"58\" r=\"32\" fill=\"var(--sunken)\"/><path d=\"M47 38 L57 38 L57 53 L72 53 L72 63 L57 63 L57 78 L47 78 L47 63 L32 63 L32 53 L47 53 Z\" fill=\"var(--surface)\"/><path d=\"M155 58 L146 73.6 L128 73.6 L119 58 L128 42.4 L146 42.4 Z\" fill=\"var(--surface)\"/><path d=\"M223 37 L228.5 48.5 L241.2 47.5 L234 58 L241.2 68.5 L228.5 67.5 L223 79 L217.5 67.5 L204.8 68.5 L212 58 L204.8 47.5 L217.5 48.5 Z\" fill=\"var(--surface)\"/><rect x=\"277\" y=\"53\" width=\"62\" height=\"10\" fill=\"var(--surface)\" stroke=\"none\"/><path d=\"M276.4 53 L339.6 53 M276.4 63 L339.6 63\"/><text x=\"52\" y=\"122\" text-anchor=\"middle\" fill=\"currentColor\" stroke=\"none\" font-size=\"14\" font-weight=\"bold\">A</text><text x=\"137\" y=\"122\" text-anchor=\"middle\" fill=\"currentColor\" stroke=\"none\" font-size=\"14\" font-weight=\"bold\">B</text><text x=\"223\" y=\"122\" text-anchor=\"middle\" fill=\"currentColor\" stroke=\"none\" font-size=\"14\" font-weight=\"bold\">C</text><text x=\"308\" y=\"122\" text-anchor=\"middle\" fill=\"currentColor\" stroke=\"none\" font-size=\"14\" font-weight=\"bold\">D</text></svg>",
    },
    question: "The four screw heads are shown from above. Which one has a Torx drive?",
    choices: ["Head A", "Head B", "Head C", "Head D"],
    answer: 2,
    explanation:
      "A Torx drive is a six-pointed star, as in head C. Head A (a plus-shaped cross) is Phillips, head B (a six-sided hole) is a hex socket for an Allen key, and head D (one straight slot) is slotted.",
  },
  {
    id: "as-069",
    subject: "as",
    topic: "Fasteners, Materials & Measuring",
    difficulty: 1,
    figure: {
      alt: "Side view of a nut threaded onto a bolt. The nut has a short round body with two flat, ear-shaped tabs sticking up and out from opposite sides.",
      svg: "<svg viewBox=\"0 0 360 200\" xmlns=\"http://www.w3.org/2000/svg\" fill=\"none\" stroke=\"currentColor\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><rect x=\"168\" y=\"38\" width=\"24\" height=\"70\" fill=\"var(--sunken)\"/><path d=\"M168 42 L192 45 M168 48 L192 51 M168 54 L192 57 M168 60 L192 63 M168 66 L192 69 M168 72 L192 75 M168 78 L192 81 M168 84 L192 87 M168 90 L192 93 M168 96 L192 99 M168 102 L192 105\" stroke-width=\"1.25\"/><rect x=\"168\" y=\"150\" width=\"24\" height=\"34\" fill=\"var(--sunken)\"/><path d=\"M168 154 L192 157 M168 160 L192 163 M168 166 L192 169 M168 172 L192 175 M168 178 L192 181\" stroke-width=\"1.25\"/><path d=\"M158 122 C128 112 96 84 84 54 C78 36 98 28 110 42 C124 60 140 80 166 102 Z\" fill=\"var(--sunken)\"/><path d=\"M202 122 C232 112 264 84 276 54 C282 36 262 28 250 42 C236 60 220 80 194 102 Z\" fill=\"var(--sunken)\"/><path d=\"M142 152 L218 152 L208 102 L152 102 Z\" fill=\"var(--sunken)\"/></svg>",
    },
    question: "What is the main advantage of the type of nut shown?",
    choices: ["It can be tightened and loosened by hand, without a wrench", "It locks itself in place so that vibration cannot loosen it", "It covers the end of the bolt to protect the exposed threads", "It can be held in place by a cotter pin through the bolt"],
    answer: 0,
    explanation:
      "This is a wing nut. Its two wings give the fingers enough leverage to turn it without tools, so it is used on parts that are taken off and put back often. A cap nut covers the bolt end, and a castle nut is the one secured with a cotter pin.",
  },
  {
    id: "as-070",
    subject: "as",
    topic: "Fasteners, Materials & Measuring",
    difficulty: 2,
    figure: {
      alt: "Two views of a washer. From above it is a ring with a narrow cut through one side. From the side, the two cut ends do not line up: one end sits higher than the other, like one turn of a coil spring.",
      svg: "<svg viewBox=\"0 0 360 180\" xmlns=\"http://www.w3.org/2000/svg\" fill=\"none\" stroke=\"currentColor\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><path d=\"M158.7 89.6 A54 54 0 1 1 158.7 78.4 L134.8 80.9 A30 30 0 1 0 134.8 87.1 Z\" fill=\"var(--sunken)\"/><path d=\"M206 82 L263 75 L269 88 L206 95 Z\" fill=\"var(--sunken)\"/><path d=\"M270 84 L332 82 L332 95 L276 97 Z\" fill=\"var(--sunken)\"/><text x=\"105\" y=\"166\" text-anchor=\"middle\" fill=\"var(--muted)\" stroke=\"none\" font-size=\"12\">top view</text><text x=\"269\" y=\"166\" text-anchor=\"middle\" fill=\"var(--muted)\" stroke=\"none\" font-size=\"12\">side view</text></svg>",
    },
    question: "What is the purpose of the type of washer shown?",
    choices: ["To spread the load of the nut over a wider area", "To seal the joint so that fluid cannot leak past the bolt", "To insulate the bolt electrically from the part it holds", "To help keep the nut from loosening under vibration"],
    answer: 3,
    explanation:
      "This is a split lock washer. The ring is cut and its ends are offset, so it acts like a spring: when the nut flattens it, it pushes back and its ends dig in, which resists loosening from vibration. Spreading the load is the job of a plain flat washer.",
  },
  {
    id: "as-071",
    subject: "as",
    topic: "Fasteners, Materials & Measuring",
    difficulty: 1,
    figure: {
      alt: "Four fasteners standing side by side, labeled A to D. A has a six-sided head, a straight shank threaded near its flat end. B has a cone-shaped head and a threaded shank that tapers to a sharp point. C has a thin flat head and a smooth shank ending in a point. D has a domed head and a short straight shank threaded along its whole length, with a flat end.",
      svg: "<svg viewBox=\"0 0 360 230\" xmlns=\"http://www.w3.org/2000/svg\" fill=\"none\" stroke=\"currentColor\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><rect x=\"38\" y=\"24\" width=\"44\" height=\"24\" rx=\"2\" fill=\"var(--sunken)\"/><path d=\"M49 24 L49 48 M71 24 L71 48\" stroke-width=\"1.25\"/><path d=\"M50 48 L70 48 L70 184 L66 188 L54 188 L50 184 Z\" fill=\"var(--sunken)\"/><path d=\"M50 118 L70 121 M50 124 L70 127 M50 130 L70 133 M50 136 L70 139 M50 142 L70 145 M50 148 L70 151 M50 154 L70 157 M50 160 L70 163 M50 166 L70 169 M50 172 L70 175 M50 178 L70 181\" stroke-width=\"1.25\"/><path d=\"M132 42 L135 86 L130 91 L135 96 L130 101 L135 106 L130 111 L135 116 L130 121 L135 126 L130 131 L135 136 L130.2 141 L135.6 146 L132.2 151 L136.6 156 L134.2 161 L137.6 166 L136.2 171 L138.6 176 L138.2 181 L140 190 L140.9 181 L142.8 176 L141.9 171 L144.8 166 L142.9 161 L146.8 156 L143.9 151 L148.8 146 L144.9 141 L150 136 L145 131 L150 126 L145 121 L150 116 L145 111 L150 106 L145 101 L150 96 L145 91 L150 86 L148 42 Z\" fill=\"var(--sunken)\"/><path d=\"M130 91 L150 96 M130 101 L150 106 M130 111 L150 116 M130 121 L150 126 M130 131 L150 136 M130.2 141 L148.8 146 M132.2 151 L146.8 156 M134.2 161 L144.8 166 M136.2 171 L142.8 176\" stroke-width=\"1.25\"/><path d=\"M116 24 L164 24 L148 42 L132 42 Z\" fill=\"var(--sunken)\"/><path d=\"M216 30 L224 30 L224 172 L220 190 L216 172 Z\" fill=\"var(--sunken)\"/><rect x=\"204\" y=\"24\" width=\"32\" height=\"6\" rx=\"1\" fill=\"var(--sunken)\"/><path d=\"M290 46 L310 46 L310 148 L307 152 L293 152 L290 148 Z\" fill=\"var(--sunken)\"/><path d=\"M290 50 L310 53 M290 56 L310 59 M290 62 L310 65 M290 68 L310 71 M290 74 L310 77 M290 80 L310 83 M290 86 L310 89 M290 92 L310 95 M290 98 L310 101 M290 104 L310 107 M290 110 L310 113 M290 116 L310 119 M290 122 L310 125 M290 128 L310 131 M290 134 L310 137 M290 140 L310 143\" stroke-width=\"1.25\"/><path d=\"M276 46 Q276 24 300 24 Q324 24 324 46 Z\" fill=\"var(--sunken)\"/><text x=\"60\" y=\"218\" text-anchor=\"middle\" fill=\"currentColor\" stroke=\"none\" font-size=\"14\" font-weight=\"bold\">A</text><text x=\"140\" y=\"218\" text-anchor=\"middle\" fill=\"currentColor\" stroke=\"none\" font-size=\"14\" font-weight=\"bold\">B</text><text x=\"220\" y=\"218\" text-anchor=\"middle\" fill=\"currentColor\" stroke=\"none\" font-size=\"14\" font-weight=\"bold\">C</text><text x=\"300\" y=\"218\" text-anchor=\"middle\" fill=\"currentColor\" stroke=\"none\" font-size=\"14\" font-weight=\"bold\">D</text></svg>",
    },
    question: "Which of the fasteners shown is a wood screw?",
    choices: ["Fastener A", "Fastener B", "Fastener C", "Fastener D"],
    answer: 1,
    explanation:
      "A wood screw (B) has coarse threads on a shank that tapers to a sharp point, so it can cut its own way into wood. A is a hex bolt and D is a machine screw; both have flat ends because they go into a nut or threaded hole. C is a nail, which has no threads at all.",
  },
  {
    id: "as-072",
    subject: "as",
    topic: "Fasteners, Materials & Measuring",
    difficulty: 2,
    figure: {
      alt: "A section of a ruler numbered 0 to 3 inches, with each inch divided into sixteen equal parts by marks of four different lengths. An arrow points to the sixth small mark to the right of the 1-inch mark.",
      svg: "<svg viewBox=\"0 0 400 140\" xmlns=\"http://www.w3.org/2000/svg\" fill=\"none\" stroke=\"currentColor\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><rect x=\"20\" y=\"62\" width=\"362\" height=\"58\" rx=\"2\" fill=\"var(--sunken)\"/><path d=\"M32 62 L32 92 M39 62 L39 69 M46 62 L46 74 M53 62 L53 69 M60 62 L60 79 M67 62 L67 69 M74 62 L74 74 M81 62 L81 69 M88 62 L88 85 M95 62 L95 69 M102 62 L102 74 M109 62 L109 69 M116 62 L116 79 M123 62 L123 69 M130 62 L130 74 M137 62 L137 69 M144 62 L144 92 M151 62 L151 69 M158 62 L158 74 M165 62 L165 69 M172 62 L172 79 M179 62 L179 69 M186 62 L186 74 M193 62 L193 69 M200 62 L200 85 M207 62 L207 69 M214 62 L214 74 M221 62 L221 69 M228 62 L228 79 M235 62 L235 69 M242 62 L242 74 M249 62 L249 69 M256 62 L256 92 M263 62 L263 69 M270 62 L270 74 M277 62 L277 69 M284 62 L284 79 M291 62 L291 69 M298 62 L298 74 M305 62 L305 69 M312 62 L312 85 M319 62 L319 69 M326 62 L326 74 M333 62 L333 69 M340 62 L340 79 M347 62 L347 69 M354 62 L354 74 M361 62 L361 69 M368 62 L368 92\" stroke-width=\"1.5\"/><text x=\"32\" y=\"108\" text-anchor=\"middle\" fill=\"currentColor\" stroke=\"none\" font-size=\"13\">0</text><text x=\"144\" y=\"108\" text-anchor=\"middle\" fill=\"currentColor\" stroke=\"none\" font-size=\"13\">1</text><text x=\"256\" y=\"108\" text-anchor=\"middle\" fill=\"currentColor\" stroke=\"none\" font-size=\"13\">2</text><text x=\"368\" y=\"108\" text-anchor=\"middle\" fill=\"currentColor\" stroke=\"none\" font-size=\"13\">3</text><text x=\"344\" y=\"114\" text-anchor=\"middle\" fill=\"var(--muted)\" stroke=\"none\" font-size=\"11\">in.</text><line x1=\"186\" y1=\"12\" x2=\"186\" y2=\"58\" stroke=\"var(--accent)\" stroke-width=\"2.5\"/><path d=\"M179.7 46.8 L186 58 L192.3 46.8\" stroke=\"var(--accent)\" stroke-width=\"2.5\"/></svg>",
    },
    question: "The ruler shown is marked in sixteenths of an inch. What is the reading at the arrow?",
    choices: ["1 1/4 inches", "1 5/16 inches", "1 3/8 inches", "1 7/16 inches"],
    answer: 2,
    explanation:
      "The arrow is 6 small marks past the 1-inch line. Each small mark is 1/16 inch, so the reading is 1 6/16, which reduces to 1 3/8 inches. It is also the mark halfway between 1 1/4 and 1 1/2.",
  },
  {
    id: "as-073",
    subject: "as",
    topic: "Fasteners, Materials & Measuring",
    difficulty: 3,
    figure: {
      alt: "A ruler numbered 0 to 3 inches and divided into sixteenths. A pin lies along its edge. The left end of the pin lines up with the long mark halfway between 0 and 1, and the right end lines up with the third small mark to the right of the 2-inch mark.",
      svg: "<svg viewBox=\"0 0 400 140\" xmlns=\"http://www.w3.org/2000/svg\" fill=\"none\" stroke=\"currentColor\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><rect x=\"20\" y=\"62\" width=\"362\" height=\"58\" rx=\"2\" fill=\"var(--sunken)\"/><path d=\"M32 62 L32 92 M39 62 L39 69 M46 62 L46 74 M53 62 L53 69 M60 62 L60 79 M67 62 L67 69 M74 62 L74 74 M81 62 L81 69 M88 62 L88 85 M95 62 L95 69 M102 62 L102 74 M109 62 L109 69 M116 62 L116 79 M123 62 L123 69 M130 62 L130 74 M137 62 L137 69 M144 62 L144 92 M151 62 L151 69 M158 62 L158 74 M165 62 L165 69 M172 62 L172 79 M179 62 L179 69 M186 62 L186 74 M193 62 L193 69 M200 62 L200 85 M207 62 L207 69 M214 62 L214 74 M221 62 L221 69 M228 62 L228 79 M235 62 L235 69 M242 62 L242 74 M249 62 L249 69 M256 62 L256 92 M263 62 L263 69 M270 62 L270 74 M277 62 L277 69 M284 62 L284 79 M291 62 L291 69 M298 62 L298 74 M305 62 L305 69 M312 62 L312 85 M319 62 L319 69 M326 62 L326 74 M333 62 L333 69 M340 62 L340 79 M347 62 L347 69 M354 62 L354 74 M361 62 L361 69 M368 62 L368 92\" stroke-width=\"1.5\"/><text x=\"32\" y=\"108\" text-anchor=\"middle\" fill=\"currentColor\" stroke=\"none\" font-size=\"13\">0</text><text x=\"144\" y=\"108\" text-anchor=\"middle\" fill=\"currentColor\" stroke=\"none\" font-size=\"13\">1</text><text x=\"256\" y=\"108\" text-anchor=\"middle\" fill=\"currentColor\" stroke=\"none\" font-size=\"13\">2</text><text x=\"368\" y=\"108\" text-anchor=\"middle\" fill=\"currentColor\" stroke=\"none\" font-size=\"13\">3</text><text x=\"344\" y=\"114\" text-anchor=\"middle\" fill=\"var(--muted)\" stroke=\"none\" font-size=\"11\">in.</text><rect x=\"88\" y=\"36\" width=\"189\" height=\"24\" rx=\"2\" fill=\"var(--surface)\"/><text x=\"182.5\" y=\"52.5\" text-anchor=\"middle\" fill=\"var(--muted)\" stroke=\"none\" font-size=\"12\">pin</text><path d=\"M88 14 L88 34 M277 14 L277 34\" stroke=\"var(--accent)\" stroke-width=\"1.5\"/></svg>",
    },
    question: "A pin is laid against a ruler marked in sixteenths of an inch, as shown. How long is the pin?",
    choices: ["2 3/16 inches", "1 9/16 inches", "1 13/16 inches", "1 11/16 inches"],
    answer: 3,
    explanation:
      "The pin does not start at zero, so subtract the two readings. Its right end is at 2 3/16 inches and its left end is at 1/2 inch (8/16): 2 3/16 minus 8/16 is 35/16 minus 8/16 = 27/16 = 1 11/16 inches.",
  },
  {
    id: "as-074",
    subject: "as",
    topic: "Fasteners, Materials & Measuring",
    difficulty: 3,
    figure: {
      alt: "Side view of a hex-head bolt lying on its side with four labeled dimensions. A spans the height of the head. B runs from the underside of the head to the end of the bolt. C runs from the top of the head to the end of the bolt. D spans the thickness of the shank.",
      svg: "<svg viewBox=\"0 0 360 215\" xmlns=\"http://www.w3.org/2000/svg\" fill=\"none\" stroke=\"currentColor\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><rect x=\"70\" y=\"40\" width=\"32\" height=\"76\" rx=\"2\" fill=\"var(--sunken)\"/><path d=\"M70 59 L102 59 M70 97 L102 97\" stroke-width=\"1.25\"/><path d=\"M102 62 L294 62 L300 68 L300 88 L294 94 L102 94 Z\" fill=\"var(--sunken)\"/><path d=\"M196 62 L200 94 M203 62 L207 94 M210 62 L214 94 M217 62 L221 94 M224 62 L228 94 M231 62 L235 94 M238 62 L242 94 M245 62 L249 94 M252 62 L256 94 M259 62 L263 94 M266 62 L270 94 M273 62 L277 94 M280 62 L284 94 M287 62 L291 94\" stroke-width=\"1.25\"/><g stroke=\"var(--muted)\" stroke-width=\"1.25\"><path d=\"M64 40 L38 40 M64 116 L38 116 M44 40 L44 116\"/><path d=\"M306 62 L332 62 M306 94 L332 94 M326 62 L326 94\"/><path d=\"M102 122 L102 152 M300 100 L300 192 M102 146 L300 146\"/><path d=\"M70 122 L70 192 M70 186 L300 186\"/></g><text x=\"30\" y=\"83\" text-anchor=\"middle\" fill=\"currentColor\" stroke=\"none\" font-size=\"14\" font-weight=\"bold\">A</text><text x=\"342\" y=\"83\" text-anchor=\"middle\" fill=\"currentColor\" stroke=\"none\" font-size=\"14\" font-weight=\"bold\">D</text><text x=\"201\" y=\"164\" text-anchor=\"middle\" fill=\"currentColor\" stroke=\"none\" font-size=\"14\" font-weight=\"bold\">B</text><text x=\"185\" y=\"204\" text-anchor=\"middle\" fill=\"currentColor\" stroke=\"none\" font-size=\"14\" font-weight=\"bold\">C</text></svg>",
    },
    question: "A hex-head bolt is sold as 1/2 inch by 3 inches. Which dimension in the figure is the 3 inches?",
    choices: ["Dimension A", "Dimension B", "Dimension C", "Dimension D"],
    answer: 1,
    explanation:
      "A bolt's size gives its shank diameter first (D, here 1/2 inch) and then its length. For a bolt with a hex head, length is measured from the underside of the head to the end of the threads (B), so the head is not counted.",
  },
  {
    id: "as-075",
    subject: "as",
    topic: "Engines & Fuel Systems",
    difficulty: 2,
    figure: {
      alt: "Cross-section of one engine cylinder. The intake valve on the left is pushed down off its seat so its port is open, the exhaust valve on the right is closed, and an arrow on the piston points down.",
      svg: "<svg viewBox=\"0 0 360 250\" xmlns=\"http://www.w3.org/2000/svg\" fill=\"none\" stroke=\"currentColor\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><path d=\"M88 44 L272 44 L272 226 L260 226 L260 80 L100 80 L100 226 L88 226 Z\" fill=\"var(--sunken)\"/><rect x=\"117\" y=\"42\" width=\"36\" height=\"40\" fill=\"var(--surface)\" stroke=\"none\"/><rect x=\"207\" y=\"42\" width=\"36\" height=\"40\" fill=\"var(--surface)\" stroke=\"none\"/><path d=\"M116 44 L116 80 M154 44 L154 80 M206 44 L206 80 M244 44 L244 80\"/><rect x=\"173\" y=\"26\" width=\"14\" height=\"18\" rx=\"2\" fill=\"var(--sunken)\"/><rect x=\"176\" y=\"80\" width=\"8\" height=\"7\" fill=\"var(--sunken)\"/><path d=\"M180 26 L180 18\"/><path d=\"M135 32 L135 96 M128 32 L142 32\"/><path d=\"M123 96 L147 96 L157 108 L113 108 Z\" fill=\"var(--sunken)\"/><path d=\"M225 32 L225 70 M218 32 L232 32\"/><path d=\"M213 70 L237 70 L247 82 L203 82 Z\" fill=\"var(--sunken)\"/><path d=\"M172 182 L188 182 L197 244 L181 244 Z\" fill=\"var(--sunken)\" stroke=\"none\"/><path d=\"M172 182 L181 244 M188 182 L197 244\"/><rect x=\"102\" y=\"122\" width=\"156\" height=\"64\" rx=\"3\" fill=\"var(--sunken)\"/><path d=\"M102 130 L258 130 M102 137 L258 137\" stroke-width=\"1.25\"/><line x1=\"180\" y1=\"146\" x2=\"180\" y2=\"180\" stroke=\"var(--accent)\" stroke-width=\"3\"/><path d=\"M173.7 168.8 L180 180 L186.3 168.8\" stroke=\"var(--accent)\" stroke-width=\"3\"/><text x=\"96\" y=\"22\" text-anchor=\"middle\" fill=\"var(--muted)\" stroke=\"none\" font-size=\"12\">intake valve</text><text x=\"264\" y=\"22\" text-anchor=\"middle\" fill=\"var(--muted)\" stroke=\"none\" font-size=\"12\">exhaust valve</text><text x=\"318\" y=\"158\" text-anchor=\"middle\" fill=\"var(--muted)\" stroke=\"none\" font-size=\"12\">piston</text><line x1=\"262\" y1=\"154\" x2=\"292\" y2=\"154\" stroke=\"var(--muted)\" stroke-width=\"1.25\"/></svg>",
    },
    question: "The arrow shows the direction the piston is moving. Which stroke of a four-stroke engine is shown?",
    choices: ["Intake stroke", "Compression stroke", "Power stroke", "Exhaust stroke"],
    answer: 0,
    explanation:
      "The intake valve is open and the piston is moving down, so the cylinder is drawing in the air-fuel mixture: the intake stroke. On the power stroke the piston also moves down, but both valves are closed.",
  },
  {
    id: "as-076",
    subject: "as",
    topic: "Engines & Fuel Systems",
    difficulty: 3,
    figure: {
      alt: "Cross-section of one engine cylinder. Both the intake valve and the exhaust valve are closed against their seats, and an arrow on the piston points up.",
      svg: "<svg viewBox=\"0 0 360 250\" xmlns=\"http://www.w3.org/2000/svg\" fill=\"none\" stroke=\"currentColor\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><path d=\"M88 44 L272 44 L272 226 L260 226 L260 80 L100 80 L100 226 L88 226 Z\" fill=\"var(--sunken)\"/><rect x=\"117\" y=\"42\" width=\"36\" height=\"40\" fill=\"var(--surface)\" stroke=\"none\"/><rect x=\"207\" y=\"42\" width=\"36\" height=\"40\" fill=\"var(--surface)\" stroke=\"none\"/><path d=\"M116 44 L116 80 M154 44 L154 80 M206 44 L206 80 M244 44 L244 80\"/><rect x=\"173\" y=\"26\" width=\"14\" height=\"18\" rx=\"2\" fill=\"var(--sunken)\"/><rect x=\"176\" y=\"80\" width=\"8\" height=\"7\" fill=\"var(--sunken)\"/><path d=\"M180 26 L180 18\"/><path d=\"M135 32 L135 70 M128 32 L142 32\"/><path d=\"M123 70 L147 70 L157 82 L113 82 Z\" fill=\"var(--sunken)\"/><path d=\"M225 32 L225 70 M218 32 L232 32\"/><path d=\"M213 70 L237 70 L247 82 L203 82 Z\" fill=\"var(--sunken)\"/><path d=\"M172 182 L188 182 L197 244 L181 244 Z\" fill=\"var(--sunken)\" stroke=\"none\"/><path d=\"M172 182 L181 244 M188 182 L197 244\"/><rect x=\"102\" y=\"122\" width=\"156\" height=\"64\" rx=\"3\" fill=\"var(--sunken)\"/><path d=\"M102 130 L258 130 M102 137 L258 137\" stroke-width=\"1.25\"/><line x1=\"180\" y1=\"180\" x2=\"180\" y2=\"146\" stroke=\"var(--accent)\" stroke-width=\"3\"/><path d=\"M186.3 157.3 L180 146 L173.7 157.3\" stroke=\"var(--accent)\" stroke-width=\"3\"/><text x=\"96\" y=\"22\" text-anchor=\"middle\" fill=\"var(--muted)\" stroke=\"none\" font-size=\"12\">intake valve</text><text x=\"264\" y=\"22\" text-anchor=\"middle\" fill=\"var(--muted)\" stroke=\"none\" font-size=\"12\">exhaust valve</text><text x=\"318\" y=\"158\" text-anchor=\"middle\" fill=\"var(--muted)\" stroke=\"none\" font-size=\"12\">piston</text><line x1=\"262\" y1=\"154\" x2=\"292\" y2=\"154\" stroke=\"var(--muted)\" stroke-width=\"1.25\"/></svg>",
    },
    question: "The arrow shows the direction the piston is moving. Which stroke of a four-stroke engine is shown?",
    choices: ["Exhaust stroke", "Intake stroke", "Compression stroke", "Power stroke"],
    answer: 2,
    explanation:
      "Both valves are closed and the piston is rising, so the trapped air-fuel mixture is being squeezed: the compression stroke. The piston also rises on the exhaust stroke, but then the exhaust valve is open to let the burned gases out.",
  },
  {
    id: "as-077",
    subject: "as",
    topic: "Engines & Fuel Systems",
    difficulty: 2,
    figure: {
      alt: "Cross-section of an engine cylinder with a piston inside it. A straight bar is pinned to the piston at its top end and to an offset arm of a rotating shaft at its bottom end. An arrow points to the middle of this bar.",
      svg: "<svg viewBox=\"0 0 360 260\" xmlns=\"http://www.w3.org/2000/svg\" fill=\"none\" stroke=\"currentColor\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><path d=\"M116 14 L244 14 L244 124 L230 124 L230 28 L130 28 L130 124 L116 124 Z\" fill=\"var(--sunken)\"/><rect x=\"132\" y=\"44\" width=\"96\" height=\"56\" rx=\"3\" fill=\"var(--sunken)\"/><path d=\"M132 52 L228 52 M132 59 L228 59\" stroke-width=\"1.25\"/><circle cx=\"180\" cy=\"206\" r=\"32\" stroke=\"var(--muted)\" stroke-width=\"1.25\" stroke-dasharray=\"4 5\"/><rect x=\"164\" y=\"158\" width=\"32\" height=\"64\" rx=\"16\" fill=\"var(--sunken)\" transform=\"rotate(35 180 206)\"/><circle cx=\"180\" cy=\"206\" r=\"8\" fill=\"var(--surface)\"/><path d=\"M184.9 73.1 L206.2 178.4 L190.5 181.2 L175.1 74.9 Z\" fill=\"var(--sunken)\"/><circle cx=\"180\" cy=\"74\" r=\"9\" fill=\"var(--sunken)\"/><circle cx=\"180\" cy=\"74\" r=\"4\" fill=\"var(--surface)\"/><circle cx=\"198.4\" cy=\"179.8\" r=\"13\" fill=\"var(--sunken)\"/><circle cx=\"198.4\" cy=\"179.8\" r=\"6\" fill=\"var(--surface)\"/><line x1=\"300\" y1=\"136\" x2=\"204\" y2=\"136\" stroke=\"var(--accent)\" stroke-width=\"2.5\"/><path d=\"M215.3 129.7 L204 136 L215.3 142.3\" stroke=\"var(--accent)\" stroke-width=\"2.5\"/></svg>",
    },
    question: "In the engine cross-section shown, what is the part marked by the arrow?",
    choices: ["Connecting rod", "Crankshaft", "Camshaft", "Push rod"],
    answer: 0,
    explanation:
      "The connecting rod joins the piston to the offset crankpin of the crankshaft. As the piston is driven up and down, the rod pushes the crank around, turning straight-line motion into rotation.",
  },
  {
    id: "as-078",
    subject: "as",
    topic: "Drivetrain, Brakes & Chassis",
    difficulty: 2,
    figure: {
      alt: "Front view of a brake: a large flat metal disc with a raised center hub and five bolt holes. A thick, curved clamp-like part wraps over one section of the disc's outer edge, with a hose leading away from it. An arrow points to this clamp-like part.",
      svg: "<svg viewBox=\"0 0 360 240\" xmlns=\"http://www.w3.org/2000/svg\" fill=\"none\" stroke=\"currentColor\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><circle cx=\"150\" cy=\"120\" r=\"90\" fill=\"var(--sunken)\"/><circle cx=\"150\" cy=\"120\" r=\"46\" fill=\"var(--surface)\"/><circle cx=\"150\" cy=\"120\" r=\"11\" fill=\"var(--sunken)\"/><circle cx=\"150\" cy=\"93\" r=\"5.5\" fill=\"var(--surface)\"/><circle cx=\"175.7\" cy=\"111.7\" r=\"5.5\" fill=\"var(--surface)\"/><circle cx=\"165.9\" cy=\"141.8\" r=\"5.5\" fill=\"var(--surface)\"/><circle cx=\"134.1\" cy=\"141.8\" r=\"5.5\" fill=\"var(--surface)\"/><circle cx=\"124.3\" cy=\"111.7\" r=\"5.5\" fill=\"var(--surface)\"/><path d=\"M244 84 Q282 70 292 22\" stroke-width=\"3\"/><path d=\"M198 91.2 L237.4 67.5 A102 102 0 0 1 237.4 172.5 L198 148.8 A56 56 0 0 0 198 91.2 Z\" fill=\"var(--surface)\"/><circle cx=\"227.9\" cy=\"88.5\" r=\"6\"/><circle cx=\"227.9\" cy=\"151.5\" r=\"6\"/><rect x=\"216\" y=\"102\" width=\"24\" height=\"36\" rx=\"3\"/><line x1=\"344\" y1=\"120\" x2=\"262\" y2=\"120\" stroke=\"var(--accent)\" stroke-width=\"2.5\"/><path d=\"M273.3 113.7 L262 120 L273.3 126.3\" stroke=\"var(--accent)\" stroke-width=\"2.5\"/></svg>",
    },
    question: "In the brake assembly shown, what is the part marked by the arrow?",
    choices: ["Brake drum", "Wheel cylinder", "Brake shoe", "Caliper"],
    answer: 3,
    explanation:
      "This is a disc brake. The caliper straddles the edge of the spinning disc (rotor) and, when the pedal is pressed, squeezes a brake pad against each side of it. Drums, shoes and wheel cylinders are the parts of a drum brake.",
  },
  {
    id: "as-079",
    subject: "as",
    topic: "Drivetrain, Brakes & Chassis",
    difficulty: 2,
    figure: {
      alt: "Cross-section of a tire on a wheel, cut across the tread. A dashed line shows the height of the tread when new. The tread blocks at the two outer edges still reach the dashed line, but the blocks toward the middle are much shorter and the center one is almost gone.",
      svg: "<svg viewBox=\"0 0 360 225\" xmlns=\"http://www.w3.org/2000/svg\" fill=\"none\" stroke=\"currentColor\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><rect x=\"50\" y=\"198\" width=\"260\" height=\"12\" rx=\"3\" fill=\"var(--sunken)\"/><path d=\"M64 198 L64 106 Q64 64 110 60 L250 60 Q296 64 296 106 L296 198 L274 198 L274 112 Q274 84 246 82 L114 82 Q86 84 86 112 L86 198 Z\" fill=\"var(--sunken)\"/><rect x=\"104\" y=\"40\" width=\"24\" height=\"20\" fill=\"var(--sunken)\"/><rect x=\"136\" y=\"50\" width=\"24\" height=\"10\" fill=\"var(--sunken)\"/><rect x=\"168\" y=\"57\" width=\"24\" height=\"3\" fill=\"var(--sunken)\"/><rect x=\"200\" y=\"50\" width=\"24\" height=\"10\" fill=\"var(--sunken)\"/><rect x=\"232\" y=\"40\" width=\"24\" height=\"20\" fill=\"var(--sunken)\"/><line x1=\"84\" y1=\"40\" x2=\"276\" y2=\"40\" stroke=\"var(--accent)\" stroke-width=\"1.5\" stroke-dasharray=\"5 5\"/><text x=\"180\" y=\"26\" text-anchor=\"middle\" fill=\"var(--accent)\" stroke=\"none\" font-size=\"12\">tread height when new</text><text x=\"180\" y=\"146\" text-anchor=\"middle\" fill=\"var(--muted)\" stroke=\"none\" font-size=\"12\">air</text><text x=\"180\" y=\"222\" text-anchor=\"middle\" fill=\"var(--muted)\" stroke=\"none\" font-size=\"11\">wheel rim</text></svg>",
    },
    question: "The figure shows a cut through a tire's tread. What most likely caused the wear pattern shown?",
    choices: ["The tire has been run with too little air pressure", "The tire has been run with too much air pressure", "The wheel has been out of balance", "The parking brake has been dragging"],
    answer: 1,
    explanation:
      "The tread is worn away in the center while both edges still have their full height. Too much air makes the tread bulge so the center carries the load and wears first. Too little air does the opposite and wears both outer edges.",
  },
  {
    id: "as-080",
    subject: "as",
    topic: "Electrical & Cooling Systems",
    difficulty: 2,
    figure: {
      alt: "Side view of a small engine part lying on its side: a metal terminal, a ribbed ceramic body, a six-sided metal section, and a threaded end. At the threaded end a thin center rod faces a small hooked metal strip across a narrow gap, and an arrow points to that gap.",
      svg: "<svg viewBox=\"0 0 360 190\" xmlns=\"http://www.w3.org/2000/svg\" fill=\"none\" stroke=\"currentColor\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><rect x=\"52\" y=\"74\" width=\"100\" height=\"20\" fill=\"var(--surface)\"/><rect x=\"58\" y=\"69\" width=\"12\" height=\"30\" rx=\"4\" fill=\"var(--surface)\"/><rect x=\"74\" y=\"69\" width=\"12\" height=\"30\" rx=\"4\" fill=\"var(--surface)\"/><rect x=\"90\" y=\"69\" width=\"12\" height=\"30\" rx=\"4\" fill=\"var(--surface)\"/><rect x=\"106\" y=\"69\" width=\"12\" height=\"30\" rx=\"4\" fill=\"var(--surface)\"/><rect x=\"122\" y=\"69\" width=\"12\" height=\"30\" rx=\"4\" fill=\"var(--surface)\"/><rect x=\"34\" y=\"78\" width=\"18\" height=\"12\" rx=\"3\" fill=\"var(--sunken)\"/><rect x=\"198\" y=\"67\" width=\"70\" height=\"34\" fill=\"var(--sunken)\"/><path d=\"M200 67 L203 101 M206 67 L209 101 M212 67 L215 101 M218 67 L221 101 M224 67 L227 101 M230 67 L233 101 M236 67 L239 101 M242 67 L245 101 M248 67 L251 101 M254 67 L257 101 M260 67 L263 101\" stroke-width=\"1.25\"/><rect x=\"150\" y=\"58\" width=\"40\" height=\"52\" rx=\"2\" fill=\"var(--sunken)\"/><path d=\"M150 75 L190 75 M150 93 L190 93\" stroke-width=\"1.25\"/><rect x=\"190\" y=\"56\" width=\"8\" height=\"56\" rx=\"1\" fill=\"var(--sunken)\"/><path d=\"M268 76 L280 79 L280 89 L268 92 Z\" fill=\"var(--surface)\"/><rect x=\"280\" y=\"81\" width=\"12\" height=\"6\" fill=\"var(--sunken)\"/><path d=\"M268 67 L298 67 Q306 67 306 75 L306 93 L299 93 L299 76 Q299 73 296 73 L268 73 Z\" fill=\"var(--sunken)\"/><line x1=\"318\" y1=\"148\" x2=\"297\" y2=\"100\" stroke=\"var(--accent)\" stroke-width=\"2.5\"/><path d=\"M307.3 107.8 L297 100 L295.7 112.8\" stroke=\"var(--accent)\" stroke-width=\"2.5\"/><text x=\"318\" y=\"166\" text-anchor=\"middle\" fill=\"var(--accent)\" stroke=\"none\">gap</text></svg>",
    },
    question: "The arrow points to a small gap at the tip of the engine part shown. What happens at this gap while the engine is running?",
    choices: ["Fuel is sprayed through it into the cylinder as a fine mist", "A heating element glows there to warm a cold cylinder", "A high-voltage spark jumps across it to ignite the air-fuel mixture", "Oxygen in the exhaust is measured there to adjust the fuel mixture"],
    answer: 2,
    explanation:
      "This is a spark plug: a ribbed ceramic insulator, a hex for the wrench, threads that screw into the cylinder head, and two electrodes at the tip. High voltage from the ignition coil jumps the gap between the electrodes as a spark, which lights the air-fuel mixture.",
  },
];
