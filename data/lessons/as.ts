import type { Lesson } from "@/lib/types";

export const lessons: Lesson[] = [
  // ---------------------------------------------------------------
  // Engines & Fuel Systems
  // ---------------------------------------------------------------
  {
    id: "as-engines-fuel-systems",
    subject: "as",
    topic: "Engines & Fuel Systems",
    title: "How an Engine Makes Power",
    summary:
      "How a four-stroke engine turns burning fuel into motion, how fuel, air, oil and exhaust are handled, and what the color of exhaust smoke tells you.",
    minutes: 6,
    sections: [
      {
        heading: "What happens inside an engine",
        blocks: [
          {
            type: "p",
            text: "A car engine makes power by burning a mixture of air and fuel inside sealed tubes called cylinders. Each small burn pushes a piston down, and the engine turns that push into spinning motion. Most engine questions describe a job and ask you to name the part, so learn this table first.",
          },
          {
            type: "table",
            headers: ["Part", "Job"],
            rows: [
              ["Piston", "Slides up and down in the cylinder; the burning mixture pushes it down"],
              ["Piston rings", "Seal the gap between piston and cylinder wall and keep oil out of the burning mixture"],
              ["Connecting rod", "Links the piston to the crankshaft"],
              ["Crankshaft", "Changes the up-and-down motion of the pistons into rotation"],
              ["Camshaft", "Has egg-shaped lobes that push the intake and exhaust valves open"],
              ["Valves", "Intake valves let the air-fuel mixture in; exhaust valves let burned gas out"],
              ["Spark plug", "Makes the spark that lights the mixture in a gasoline engine"],
              ["Timing belt or chain", "Links the crankshaft to the camshaft so the valves open in step with the pistons"],
              ["Head gasket", "Seals the joint between the cylinder head and the engine block"],
            ],
          },
          {
            type: "p",
            text: "If the timing belt breaks, the camshaft stops turning, the valves stop working and the engine quits at once. Accessories such as the alternator and the air conditioning compressor are driven by a separate belt on the outside of the engine.",
          },
        ],
      },
      {
        heading: "The four-stroke cycle",
        blocks: [
          {
            type: "table",
            headers: ["Stroke", "Piston moves", "Valves", "What happens"],
            rows: [
              ["1. Intake", "Down", "Intake open, exhaust closed", "Air-fuel mixture is drawn into the cylinder"],
              ["2. Compression", "Up", "Both closed", "The mixture is squeezed into a small space; the spark plug fires near the top"],
              ["3. Power", "Down", "Both closed", "The burning mixture expands and drives the piston down"],
              ["4. Exhaust", "Up", "Exhaust open, intake closed", "Burned gases are pushed out of the cylinder"],
            ],
          },
          {
            type: "p",
            text: "One complete cycle takes two full turns of the crankshaft, and only the power stroke produces power. A heavy flywheel bolted to the crankshaft keeps everything turning smoothly between power strokes.",
          },
          {
            type: "tip",
            text: "Memorize the order: intake, compression, power, exhaust. Many questions simply describe one stroke (for example, both valves closed and the piston rising) and ask you to name it.",
          },
        ],
      },
      {
        heading: "Fuel, air and ignition",
        blocks: [
          {
            type: "p",
            text: "Fuel must be mixed with air before it will burn. Older engines use a carburetor, which mixes fuel into the air stream in the correct proportion on its way to the cylinders. Modern engines use fuel injection: a pump sends fuel under pressure to injectors, and a computer decides how much each one sprays. An air filter traps dust and dirt before the air enters the engine, and a fuel filter does the same for the fuel.",
          },
          {
            type: "p",
            text: "Gasoline and diesel engines differ in how the fuel is lit. A gasoline engine uses a spark plug. A diesel engine has no spark plugs: it squeezes air so hard that the air becomes hot enough to ignite the fuel the moment it is injected. This is called compression ignition.",
          },
        ],
      },
      {
        heading: "Exhaust and oil",
        blocks: [
          {
            type: "list",
            items: [
              "Exhaust manifold: collects the burned gases from all the cylinders.",
              "Catalytic converter: uses a chemical reaction to change harmful gases such as carbon monoxide into less harmful ones.",
              "Muffler: quiets the noise of the exhaust before it leaves through the tailpipe.",
              "Oil pump and oil filter: send clean oil to the moving parts. Oil reduces friction, carries away heat and helps the piston rings seal.",
            ],
          },
          {
            type: "p",
            text: "Oil grades such as 10W-30 describe thickness. The first number, with the W for winter, tells how easily the oil flows when the engine is cold (a lower number flows more easily). The second number tells how thick the oil stays at normal engine temperature.",
          },
        ],
      },
      {
        heading: "What the smoke is telling you",
        blocks: [
          {
            type: "table",
            headers: ["Symptom", "Likely cause"],
            rows: [
              ["Blue-gray smoke, oil level dropping", "Oil is being burned, usually getting past worn piston rings or valve seals"],
              ["Thick white smoke with a sweet smell, coolant level dropping", "Coolant is entering the cylinders, usually through a leaking head gasket"],
              ["Black smoke, poor fuel mileage", "Too much fuel for the amount of air (a rich mixture), for example from a leaking injector"],
            ],
          },
          {
            type: "example",
            title: "Diagnosing by smoke color",
            problem:
              "A car leaves a puff of blue-gray smoke and needs a quart of oil added every few weeks, but its coolant level never changes. What is wrong?",
            steps: [
              "Match the color: blue-gray smoke means oil is burning.",
              "Check the fluids: oil is disappearing and coolant is not, so a coolant leak is ruled out.",
              "Ask how oil reaches the cylinders: past worn piston rings or valve seals.",
            ],
            answer: "The engine is burning oil because of worn piston rings or valve seals.",
          },
        ],
      },
    ],
    keyPoints: [
      "The four strokes in order are intake, compression, power, exhaust; only the power stroke makes power.",
      "Both valves are closed during the compression and power strokes.",
      "The crankshaft turns piston motion into rotation, the camshaft opens the valves, and the timing belt keeps the two in step.",
      "Gasoline engines use spark plugs; diesel engines ignite fuel with the heat of compressed air.",
      "The catalytic converter cleans the exhaust; the muffler quiets it.",
      "Blue smoke means oil, white smoke means coolant, black smoke means too much fuel.",
    ],
  },

  // ---------------------------------------------------------------
  // Drivetrain, Brakes & Chassis
  // ---------------------------------------------------------------
  {
    id: "as-drivetrain-brakes-chassis",
    subject: "as",
    topic: "Drivetrain, Brakes & Chassis",
    title: "Getting Power to the Road and Stopping It",
    summary:
      "The parts that carry engine power to the wheels, plus brakes, suspension, steering, wheel alignment and what tire wear patterns mean.",
    minutes: 6,
    sections: [
      {
        heading: "The drivetrain: engine to wheels",
        blocks: [
          {
            type: "p",
            text: "The drivetrain is the chain of parts that carries power from the engine to the drive wheels. Questions usually describe a job and ask for the part.",
          },
          {
            type: "table",
            headers: ["Part", "Job"],
            rows: [
              ["Clutch", "Connects and disconnects the engine from a manual transmission so the driver can change gears or stop"],
              ["Transmission", "Uses gears to trade speed for turning force: low gears give more force for starting off, high gears give more speed"],
              ["Torque converter", "Takes the place of the clutch in an automatic; uses fluid to pass engine power to the transmission, so the engine can idle while the car is stopped in gear"],
              ["Driveshaft", "Carries power from the transmission to the differential on rear-wheel-drive vehicles"],
              ["Differential", "Sends power to both drive wheels while letting the outside wheel turn faster than the inside wheel in a corner"],
              ["CV joints", "Flexible joints on the axle shafts of front-wheel-drive cars; they deliver power while the wheels steer and move up and down"],
            ],
          },
          {
            type: "p",
            text: "A worn CV joint makes a clicking noise in sharp turns, often after its rubber boot tears and the grease leaks out.",
          },
        ],
      },
      {
        heading: "Brakes",
        blocks: [
          {
            type: "p",
            text: "Car brakes are hydraulic. Pressing the pedal moves pistons in the master cylinder, which pushes brake fluid through the brake lines to each wheel. Because a liquid cannot be squeezed smaller, the pressure reaches the wheels at once.",
          },
          {
            type: "list",
            items: [
              "Disc brake: a caliper squeezes two flat pads against both sides of a spinning disc called the rotor.",
              "Drum brake: a wheel cylinder pushes two curved shoes outward against the inside of a spinning drum.",
              "Anti-lock brakes (ABS): sensors watch each wheel, and if one is about to lock and skid, the system rapidly pulses the brake pressure so the tire keeps gripping and the driver can still steer.",
            ],
          },
          {
            type: "table",
            headers: ["Symptom", "Likely cause"],
            rows: [
              ["Soft, spongy pedal that sinks too far", "Air in the brake lines (air can be compressed; the cure is bleeding the brakes)"],
              ["Pedal pulses up and down during a gentle stop", "Warped rotor"],
              ["Squealing or grinding when braking", "Worn-out pads or shoes"],
            ],
          },
        ],
      },
      {
        heading: "Suspension and steering",
        blocks: [
          {
            type: "p",
            text: "Springs (coil springs or leaf springs) hold up the weight of the car and soak up bumps. Shock absorbers do not hold the car up; they stop the springs from bouncing over and over. A strut is a shock absorber and spring built into one unit that is also part of the suspension structure. If a car keeps bouncing several times after a bump, the shocks or struts are worn.",
          },
          {
            type: "p",
            text: "In the steering system, turning the steering wheel moves a rack-and-pinion gear, which pushes tie rods that swivel the front wheels. Power steering uses hydraulic pressure or an electric motor to reduce the effort.",
          },
        ],
      },
      {
        heading: "Wheel alignment",
        blocks: [
          {
            type: "table",
            headers: ["Angle", "What it is"],
            rows: [
              ["Camber", "Inward or outward tilt of the top of the tire, seen from the front of the car"],
              ["Toe", "Whether the fronts of the tires point slightly toward each other (toe-in) or apart (toe-out), seen from above"],
              ["Caster", "Forward or backward tilt of the steering pivot, seen from the side; it helps the wheels return to straight ahead"],
            ],
          },
          {
            type: "tip",
            text: "Tie each angle to a viewing direction: camber from the front, toe from above, caster from the side.",
          },
        ],
      },
      {
        heading: "Reading tire wear",
        blocks: [
          {
            type: "table",
            headers: ["Wear pattern", "Likely cause"],
            rows: [
              ["Both outer edges worn, center good", "Underinflation (too little air)"],
              ["Center worn, edges good", "Overinflation (too much air)"],
              ["Only one edge worn", "Alignment problem, such as too much camber or incorrect toe"],
              ["Scooped or cupped patches around the tread", "Worn shock absorbers or an out-of-balance wheel"],
            ],
          },
          {
            type: "example",
            title: "Matching a wear pattern to its cause",
            problem:
              "A tire is worn smooth along both shoulders, but the middle of the tread still has plenty of depth. What caused it?",
            steps: [
              "Both edges worn with a good center matches underinflation.",
              "Check that it makes sense: a soft tire sags in the middle, so the edges carry the load.",
              "Rule out alignment: an alignment fault normally wears only one edge.",
            ],
            answer:
              "The tire has been run with too little air. Inflate the tires to the recommended pressure and check them regularly.",
          },
        ],
      },
    ],
    keyPoints: [
      "The clutch (manual) or torque converter (automatic) sits between the engine and the transmission.",
      "The differential lets the two drive wheels turn at different speeds in a corner.",
      "The master cylinder creates hydraulic pressure; disc brakes use pads on a rotor, drum brakes use shoes inside a drum.",
      "ABS keeps the wheels from locking so the driver can steer; a spongy pedal means air in the lines.",
      "Springs carry the weight; shock absorbers stop the bouncing.",
      "Worn edges mean underinflation, a worn center means overinflation, and one worn edge means alignment.",
    ],
  },

  // ---------------------------------------------------------------
  // Electrical & Cooling Systems
  // ---------------------------------------------------------------
  {
    id: "as-electrical-cooling-systems",
    subject: "as",
    topic: "Electrical & Cooling Systems",
    title: "Electricity and Cooling Under the Hood",
    summary:
      "How the battery, starter, alternator and ignition coil work together, how the cooling system controls engine heat, and how to reason through no-start and overheating questions.",
    minutes: 6,
    sections: [
      {
        heading: "Starting, charging and ignition",
        blocks: [
          {
            type: "p",
            text: "A car's electrical system runs on about 12 volts. A handful of parts handle starting, charging and spark, and the test likes to swap them around in the answer choices.",
          },
          {
            type: "table",
            headers: ["Part", "Job"],
            rows: [
              ["Battery", "Stores electrical energy and supplies the power to start the engine"],
              ["Starter motor", "A strong electric motor that cranks the engine; a solenoid mounted on it switches on the heavy current when the key is turned"],
              ["Alternator", "Driven by a belt from the engine; makes electricity to recharge the battery and run everything while the engine is running"],
              ["Voltage regulator", "Keeps the alternator's output at a safe level"],
              ["Ignition coil", "Steps the battery's 12 volts up to the thousands of volts needed to jump the gap of a spark plug"],
              ["Fuse", "A thin metal strip that melts and breaks the circuit if too much current flows, protecting the wiring"],
            ],
          },
          {
            type: "tip",
            text: "Starter and alternator are the classic mix-up. The starter uses battery power for a few seconds to get the engine turning; the alternator makes power the whole time the engine runs. Always replace a blown fuse with one of the same amp rating.",
          },
        ],
      },
      {
        heading: "Diagnosing a car that will not start",
        blocks: [
          {
            type: "table",
            headers: ["Symptom", "Likely cause"],
            rows: [
              ["Engine cranks slowly and the lights go dim", "Weak or discharged battery, or dirty battery terminals"],
              ["Lights stay bright, one loud click, no cranking", "Faulty starter motor or solenoid"],
              ["Engine cranks at normal speed but never fires", "A fuel or ignition problem, such as no fuel or no spark"],
              ["Battery warning light on while driving, battery keeps going dead", "Alternator not charging, or its drive belt is broken"],
            ],
          },
          {
            type: "example",
            title: "Slow crank, dim lights",
            problem:
              "When the key is turned, the engine turns over much more slowly than usual and the dashboard lights fade. What should be checked first?",
            steps: [
              "Slow cranking means the starter is working but is not getting enough power.",
              "The dimming lights show the whole electrical supply is weak, not just one circuit.",
              "An ignition coil or fuel fault would still let the engine crank at normal speed, so those are ruled out.",
            ],
            answer: "Check the battery: it is weak or discharged, or its terminals are dirty.",
          },
        ],
      },
      {
        heading: "The cooling system",
        blocks: [
          {
            type: "p",
            text: "Burning fuel makes far more heat than the engine can stand, so liquid coolant is pumped through passages in the engine to carry the heat away.",
          },
          {
            type: "table",
            headers: ["Part", "Job"],
            rows: [
              ["Water pump", "Pushes coolant through the engine and the radiator"],
              ["Radiator", "Passes hot coolant through thin tubes and fins so that air can carry the heat away"],
              ["Thermostat", "A heat-operated valve: closed while the engine is cold so it warms up quickly, then opens to send coolant to the radiator"],
              ["Cooling fan", "Pulls air through the radiator when the car is stopped or moving slowly"],
              ["Radiator cap", "Holds the system under pressure, which raises the boiling point of the coolant"],
              ["Coolant", "A mix of antifreeze and water, usually about half and half; it freezes at a lower temperature and boils at a higher temperature than plain water"],
            ],
          },
          {
            type: "tip",
            text: "Safety questions: never remove the radiator cap from a hot engine. The pressurized coolant can spray out and cause serious burns.",
          },
        ],
      },
      {
        heading: "Why engines overheat",
        blocks: [
          {
            type: "list",
            items: [
              "Low coolant, from a leaking hose, radiator or water pump.",
              "Thermostat stuck closed: coolant cannot reach the radiator, so the engine overheats at any speed. (Stuck open, the engine runs too cool instead.)",
              "Failed water pump or broken drive belt: the coolant stops circulating.",
              "Cooling fan not working: the engine overheats in traffic but is fine on the highway, where the car's own speed forces air through the radiator.",
              "Radiator clogged inside, or blocked on the outside by dirt and leaves.",
            ],
          },
        ],
      },
      {
        heading: "Sensors and the engine computer",
        blocks: [
          {
            type: "p",
            text: "Modern engines are run by a computer, often called the ECU or ECM. Sensors report conditions to it, and it adjusts fuel and spark to match. The oxygen sensor in the exhaust tells the computer whether the engine is burning too much or too little fuel, so it can correct the air-fuel mixture. A coolant temperature sensor tells it how warm the engine is.",
          },
          {
            type: "p",
            text: "When a sensor reading falls outside the normal range, the computer stores a trouble code and turns on the check engine light. A mechanic reads the code with a scan tool to find out where to look.",
          },
        ],
      },
    ],
    keyPoints: [
      "The battery stores power, the starter cranks the engine, and the alternator recharges the battery while the engine runs.",
      "The ignition coil raises 12 volts to the thousands of volts a spark plug needs; a fuse protects a circuit by melting.",
      "Slow cranking with dim lights points to the battery; a single click with bright lights points to the starter.",
      "The water pump moves coolant, the thermostat controls when it flows, the radiator gets rid of heat, and the fan moves air at low speed.",
      "Antifreeze lowers the freezing point and raises the boiling point; pressure from the radiator cap raises the boiling point further.",
      "The check engine light means the engine computer has detected a fault and stored a trouble code.",
    ],
  },

  // ---------------------------------------------------------------
  // Hand & Power Tools
  // ---------------------------------------------------------------
  {
    id: "as-hand-power-tools",
    subject: "as",
    topic: "Hand & Power Tools",
    title: "Hand and Power Tools",
    summary:
      "The common shop tools the test expects you to recognize by shape or by job: hammers, screwdrivers, wrenches, pliers, saws, drills, layout tools and power tools, plus basic tool safety.",
    minutes: 7,
    sections: [
      {
        heading: "Hammers and screwdrivers",
        blocks: [
          {
            type: "p",
            text: "Shop questions describe a job or the shape of a tool and ask you to name it. No pictures are needed if you link each tool to its shape and its one main use.",
          },
          {
            type: "list",
            items: [
              "Claw hammer: flat face for driving nails; curved, forked claw for pulling them out.",
              "Ball-peen hammer: one flat face and one rounded face; used on metal and for striking punches and cold chisels.",
              "Mallet: rubber or wooden head that strikes without denting the work.",
              "Nail set: a small punch that drives a nail head just below the surface of the wood.",
            ],
          },
          {
            type: "table",
            headers: ["Driver", "Fits a screw head with"],
            rows: [
              ["Slotted (flat) screwdriver", "A single straight slot"],
              ["Phillips screwdriver", "A cross-shaped recess; the tip looks like a plus sign"],
              ["Torx driver", "A six-pointed star"],
              ["Allen wrench (hex key)", "A six-sided (hexagonal) recess; the tool is an L-shaped bar of six-sided steel"],
            ],
          },
        ],
      },
      {
        heading: "Wrenches and pliers",
        blocks: [
          {
            type: "table",
            headers: ["Tool", "Use"],
            rows: [
              ["Open-end wrench", "U-shaped jaws slide onto a nut from the side; quick, but it grips only two flats and can slip"],
              ["Box-end wrench", "A closed ring surrounds the nut completely; least likely to slip and round off the corners"],
              ["Adjustable wrench", "One movable jaw fits many sizes; handy but a looser fit"],
              ["Socket and ratchet", "The socket fits over the nut; the ratchet handle turns it without being lifted off"],
              ["Torque wrench", "Measures how tight a fastener is, in foot-pounds, so it can be tightened to an exact figure"],
              ["Pipe wrench", "Toothed jaws bite into round pipe"],
              ["Needle-nose pliers", "Long, thin, tapered jaws for small parts and bending wire in tight spaces"],
              ["Slip-joint and groove-joint pliers", "The pivot moves so the jaws open wider for larger objects"],
              ["Locking pliers", "Clamp shut and stay locked on the work"],
            ],
          },
        ],
      },
      {
        heading: "Saws, chisels, files and planes",
        blocks: [
          {
            type: "table",
            headers: ["Saw", "Use"],
            rows: [
              ["Crosscut saw", "Cuts wood across the grain; small, knife-like teeth"],
              ["Ripsaw", "Cuts wood along the grain; larger, chisel-like teeth"],
              ["Coping saw", "Thin blade in a U-shaped frame; cuts tight curves in wood"],
              ["Keyhole saw", "Narrow, pointed blade; cuts holes in the middle of a panel"],
              ["Hacksaw", "Fine-toothed blade stretched in a metal frame; cuts metal"],
            ],
          },
          {
            type: "p",
            text: "A hacksaw blade is installed with its teeth pointing away from the handle, so it cuts on the forward (push) stroke. Press down on the push stroke and ease off on the way back.",
          },
          {
            type: "p",
            text: "A wood chisel pares wood. A cold chisel is hardened steel for cutting metal, such as shearing off a rusted bolt. A file has fine teeth for smoothing, while a rasp has coarse, separate teeth that remove wood quickly and leave a rough surface. A plane has a flat sole and an adjustable blade that shaves thin curls of wood to flatten and smooth a board.",
          },
        ],
      },
      {
        heading: "Drilling, holding and layout",
        blocks: [
          {
            type: "p",
            text: "A drill's chuck has jaws that tighten around the bit. The smooth end of the bit that the chuck grips is the shank, and the spiral grooves that carry chips out of the hole are the flutes. An arbor is the shaft that a saw blade or grinding wheel mounts on.",
          },
          {
            type: "list",
            items: [
              "C-clamps and bar clamps hold pieces together; a bench vise holds work still while you cut or file it.",
              "Level: a bubble in a liquid-filled tube shows when a surface is perfectly horizontal.",
              "Plumb bob: a pointed weight on a string that hangs straight down to mark a true vertical line.",
              "Try square and framing square: check and mark 90-degree angles.",
              "Chalk line: a chalked string snapped against a surface to mark a long straight line.",
            ],
          },
        ],
      },
      {
        heading: "Power tools",
        blocks: [
          {
            type: "table",
            headers: ["Tool", "Use"],
            rows: [
              ["Circular saw", "Hand-held saw with a spinning round blade; fast straight cuts in lumber and plywood"],
              ["Jigsaw", "A short, narrow blade moves rapidly up and down; cuts curves"],
              ["Table saw", "A round blade rises through a flat table; long, accurate straight cuts"],
              ["Miter saw", "A round blade on a pivoting arm; crosscuts and angle cuts"],
              ["Belt sander and orbital sander", "A belt sander removes material fast; an orbital sander leaves a smooth finish"],
              ["Bench grinder", "Spinning abrasive wheels sharpen and reshape metal tools"],
            ],
          },
        ],
      },
      {
        heading: "Tool safety",
        blocks: [
          {
            type: "list",
            items: [
              "Wear eye protection whenever you cut, grind, drill or strike.",
              "Unplug a power tool, or remove its battery, before changing a blade or bit.",
              "Keep loose clothing, long hair and jewelry away from moving parts.",
              "Grind away a mushroomed head on a chisel or punch: the spread metal can break off and fly when struck.",
              "Use the right tool: a screwdriver is not a chisel or a pry bar, and pliers are not for turning nuts.",
            ],
          },
          {
            type: "tip",
            text: "When two tools seem to fit, choose the one made specifically for the job described: a torque wrench for an exact tightness, a box-end wrench for a stubborn nut, a ripsaw for cutting with the grain.",
          },
        ],
      },
    ],
    keyPoints: [
      "Claw hammers drive and pull nails; ball-peen hammers are for metalwork.",
      "Phillips is a plus-shaped cross, Torx is a star, and an Allen wrench fits a hexagonal recess.",
      "A box-end wrench surrounds the nut and slips least; a torque wrench tightens to an exact figure.",
      "A ripsaw cuts with the grain, a crosscut saw across it, a coping saw cuts curves, and a hacksaw cuts metal on the push stroke.",
      "The chuck grips the drill bit; a level shows horizontal and a plumb bob shows vertical.",
      "Wear eye protection, unplug before changing blades, and grind off mushroomed chisel heads.",
    ],
  },

  // ---------------------------------------------------------------
  // Fasteners, Materials & Measuring
  // ---------------------------------------------------------------
  {
    id: "as-fasteners-materials-measuring",
    subject: "as",
    topic: "Fasteners, Materials & Measuring",
    title: "Fasteners, Materials and Measuring",
    summary:
      "How to tell nails, screws, bolts and rivets apart, the basics of glue, solder, wood, metal and concrete, and how to read fractions of an inch and a micrometer.",
    minutes: 7,
    sections: [
      {
        heading: "Nails and screws",
        blocks: [
          {
            type: "p",
            text: "Fasteners hold things together. Nails are driven in; screws are turned in and hold better because of their threads. Questions usually describe a fastener and ask for its name.",
          },
          {
            type: "table",
            headers: ["Fastener", "How to recognize it"],
            rows: [
              ["Common nail", "Thick shank and wide flat head; general framing"],
              ["Finishing nail", "Very small head that is driven below the surface with a nail set and hidden with putty"],
              ["Roofing nail", "Short, with an extra-wide head to hold shingles"],
              ["Duplex nail", "Two heads, one above the other, so it is easy to pull out of temporary work"],
              ["Wood screw", "Pointed tip and coarse threads that cut their own grip in wood"],
              ["Machine screw", "Straight shank with uniform threads; goes into a nut or a threaded hole in metal"],
              ["Lag screw", "A large wood screw with a hex head, turned with a wrench"],
            ],
          },
          {
            type: "p",
            text: "Nail length is given in penny sizes, written with the letter d: the bigger the number, the longer the nail.",
          },
        ],
      },
      {
        heading: "Bolts, nuts, washers and rivets",
        blocks: [
          {
            type: "p",
            text: "A bolt passes through a hole and is held by a nut. Inch-size bolts are labeled by diameter and threads per inch: a 1/4-20 bolt is 1/4 inch in diameter and has 20 threads per inch. Fewer threads per inch is a coarse thread; more threads per inch (such as 1/4-28) is a fine thread.",
          },
          {
            type: "list",
            items: [
              "Flat washer: spreads the clamping force over a wider area and protects the surface.",
              "Lock washer: a split or toothed ring of spring steel that keeps a nut from loosening under vibration.",
              "Wing nut: has two wings so it can be tightened and loosened by hand.",
              "Cotter pin: a split wire pin pushed through a hole in a bolt and bent over to keep a slotted nut from backing off.",
              "Rivet: a permanent fastener for sheet metal. It is pushed through a drilled hole and its plain end is flattened so it cannot pull back out.",
            ],
          },
        ],
      },
      {
        heading: "Glue, solder and welds",
        blocks: [
          {
            type: "table",
            headers: ["Method", "How it joins"],
            rows: [
              ["Wood glue", "Soaks into the wood fibers; the pieces are clamped until it dries"],
              ["Epoxy", "Two parts, resin and hardener, are mixed together; bonds metal, plastic and more"],
              ["Soldering", "A soft filler metal (solder) with a low melting point is melted into the joint; the pieces themselves do not melt. Flux cleans the metal so the solder sticks. Used for wiring and copper pipe"],
              ["Welding", "Very high heat melts the edges of the base metals so they fuse into one piece; the strongest joint"],
            ],
          },
          {
            type: "tip",
            text: "The key difference to remember: welding melts the base metals, soldering melts only the filler.",
          },
        ],
      },
      {
        heading: "Wood, metal and concrete",
        blocks: [
          {
            type: "list",
            items: [
              "Hardwood comes from broad-leaved trees that drop their leaves: oak, maple, walnut, cherry. Softwood comes from cone-bearing evergreens: pine, fir, spruce, cedar.",
              "Grain is the direction of the wood fibers. Wood is strong along the grain but splits easily along it too.",
              "Plywood is made of thin layers glued with the grain of each layer at a right angle to the next. That makes the sheet strong in both directions and helps it resist splitting and warping.",
              "Steel is mostly iron, so it rusts. Aluminum, copper and brass (copper plus zinc) contain no iron and do not rust. Galvanized steel is coated with zinc to protect it.",
              "Concrete is cement, sand, gravel and water. It is very strong when squeezed but weak when stretched or bent, so steel bars called rebar are cast inside it to add that strength.",
            ],
          },
        ],
      },
      {
        heading: "Measuring",
        blocks: [
          {
            type: "p",
            text: "A tape measure or steel rule divides each inch into halves, quarters, eighths and sixteenths. To compare fractions, change them to the same denominator. Calipers measure inside and outside diameters. A micrometer measures small thicknesses and diameters to one thousandth of an inch (0.001).",
          },
          {
            type: "example",
            title: "Fractions of an inch",
            problem: "Which mark on a ruler is halfway between 5/8 inch and 3/4 inch?",
            steps: [
              "Change both to sixteenths: 5/8 = 10/16 and 3/4 = 12/16.",
              "The mark halfway between 10/16 and 12/16 is 11/16.",
            ],
            answer: "11/16 inch",
          },
          {
            type: "example",
            title: "Reading a micrometer",
            problem:
              "The sleeve of an inch micrometer shows 3 numbered lines plus 2 small lines, and the thimble mark lined up with the sleeve's center line is 8. What is the reading?",
            steps: [
              "Read the sleeve: each numbered line is 0.100 inch and each small line is 0.025 inch, so 0.300 + 0.050 = 0.350.",
              "Read the thimble: each mark is 0.001 inch, so 8 marks is 0.008.",
              "Add them: 0.350 + 0.008 = 0.358.",
            ],
            answer: "0.358 inch",
          },
          {
            type: "tip",
            text: "On drill bit or wrench size questions, convert every fraction to sixteenths before comparing. For example, 3/8 is 6/16 and 1/2 is 8/16, so a 7/16 bit is between them and a 9/16 bit is larger than both.",
          },
        ],
      },
    ],
    keyPoints: [
      "Wood screws are pointed and cut their own threads; machine screws have uniform threads and need a nut or threaded hole.",
      "A finishing nail has a tiny head that is sunk and hidden; a rivet is a permanent fastener for sheet metal.",
      "A flat washer spreads the load; a lock washer keeps a nut from loosening.",
      "In a bolt size such as 1/4-20, the first number is the diameter and the second is threads per inch.",
      "Hardwoods (oak, maple) come from leaf-dropping trees; softwoods (pine, cedar) come from evergreens; plywood crosses its grain for strength.",
      "Convert fractions to sixteenths to compare them; each thimble mark on a micrometer is 0.001 inch.",
    ],
  },
];
