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
];
