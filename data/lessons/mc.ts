import type { Lesson } from "@/lib/types";

export const lessons: Lesson[] = [
  // ───────────────────────── Forces & Motion ─────────────────────────
  {
    id: "mc-forces-motion",
    subject: "mc",
    topic: "Forces & Motion",
    title: "Forces and Motion",
    summary:
      "How pushes and pulls change the way things move: Newton's three laws, mass and weight, friction, momentum, circular motion, torque and balance.",
    minutes: 6,
    sections: [
      {
        heading: "Forces and net force",
        blocks: [
          {
            type: "p",
            text: "A force is a push or a pull, measured in pounds or in newtons. Most objects have several forces acting on them at once. What matters is the net force: whatever is left over after forces in opposite directions cancel.",
          },
          {
            type: "list",
            items: [
              "Balanced forces (net force is zero): the object stays at rest, or keeps moving in a straight line at a steady speed.",
              "Unbalanced forces (net force is not zero): the object speeds up, slows down or changes direction.",
            ],
          },
          {
            type: "p",
            text: "A common trap: a crate that is already sliding, with a push that exactly equals friction, does not stop. The forces are balanced, so it keeps sliding at the same speed.",
          },
        ],
      },
      {
        heading: "Newton's three laws",
        blocks: [
          {
            type: "list",
            items: [
              "First law (inertia): an object keeps doing what it is already doing unless a net force acts on it. When a bus brakes, your body carries on forward.",
              "Second law: a net force makes an object accelerate. More force means more acceleration; more mass means less.",
              "Third law: forces come in equal and opposite pairs. Push on a wall with 200 newtons and the wall pushes back on you with 200 newtons.",
            ],
          },
          {
            type: "formula",
            label: "Newton's second law",
            formula: "force = mass × acceleration",
            note: "Force in newtons, mass in kilograms, acceleration in m/s². Acceleration = change in speed ÷ time taken.",
          },
          {
            type: "example",
            title: "Force on a car",
            problem:
              "A 1,000 kg car goes from rest to 15 m/s in 5 seconds. What net force acts on it?",
            steps: [
              "Acceleration = change in speed ÷ time = 15 ÷ 5 = 3 m/s².",
              "Force = mass × acceleration = 1,000 × 3.",
            ],
            answer: "3,000 newtons",
          },
        ],
      },
      {
        heading: "Mass, weight, gravity and friction",
        blocks: [
          {
            type: "p",
            text: "Mass is the amount of matter in an object, and it is the same everywhere. Weight is the pull of gravity on that mass, so it changes with location. On the Moon, where gravity is about one-sixth as strong, you would have the same mass but about one-sixth of your Earth weight.",
          },
          {
            type: "p",
            text: "Near the Earth's surface, gravity makes every falling object gain speed at the same rate: about 9.8 m/s (32 ft/s) faster each second. If air resistance is ignored, a heavy ball and a light ball dropped together land together.",
          },
          {
            type: "p",
            text: "Friction is a force that resists sliding. It grows with the weight pressing the surfaces together and with how rough or grippy they are, but it hardly depends on the area in contact. Rolling friction is much smaller than sliding friction, which is why wheels and rollers make heavy loads easy to move.",
          },
        ],
      },
      {
        heading: "Momentum and moving in a circle",
        blocks: [
          {
            type: "formula",
            label: "Momentum",
            formula: "momentum = mass × velocity",
            note: "A slow, heavy truck can have more momentum than a fast, light motorcycle. Multiply to compare.",
          },
          {
            type: "p",
            text: "An object moving in a circle is constantly being pulled toward the center. This inward pull is called centripetal force; a string, the grip of a road or gravity can supply it. Take the force away and the object does not fly straight outward. It carries on in a straight line in the direction it was heading at that instant, along a tangent to the circle.",
          },
        ],
      },
      {
        heading: "Torque, balance and springs",
        blocks: [
          {
            type: "formula",
            label: "Torque (turning effect)",
            formula: "torque = force × distance from the pivot",
            note: "A seesaw balances when the two torques match: weight 1 × distance 1 = weight 2 × distance 2.",
          },
          {
            type: "example",
            title: "Balancing a seesaw",
            problem:
              "An 80-pound child sits 5 feet from the pivot. Where must a 100-pound child sit on the other side to balance?",
            steps: [
              "Torque on the first side = 80 × 5 = 400.",
              "The other side must match: 100 × distance = 400.",
              "Distance = 400 ÷ 100.",
            ],
            answer: "4 feet from the pivot",
          },
          {
            type: "p",
            text: "The center of gravity is the point where all of an object's weight seems to act. A tilted object falls over once its center of gravity moves past the edge it is resting on. A low center of gravity and a wide base make things stable, which is why heavy cargo is loaded low.",
          },
          {
            type: "p",
            text: "A spring stretches in proportion to its load: double the load, double the stretch. If two identical springs share one load side by side, each carries half and stretches half as far.",
          },
          {
            type: "example",
            title: "Spring stretch",
            problem:
              "A spring stretches 3 inches under a 12-pound load. How far does it stretch under 20 pounds?",
            steps: [
              "Stretch per pound = 3 ÷ 12 = 0.25 inch.",
              "Stretch = 20 × 0.25.",
            ],
            answer: "5 inches",
          },
          {
            type: "tip",
            text: "On balance questions, the heavier object always ends up closer to the pivot. If your answer puts it farther away, you have flipped the ratio.",
          },
        ],
      },
    ],
    keyPoints: [
      "Zero net force means no change in motion: at rest stays at rest, moving stays moving at the same speed.",
      "Force = mass × acceleration, and acceleration = change in speed ÷ time.",
      "Every force has an equal and opposite partner acting on the other object.",
      "Mass never changes with location; weight depends on gravity.",
      "Momentum = mass × velocity. An object released from circular motion travels along a tangent.",
      "A seesaw balances when weight × distance is equal on both sides.",
    ],
  },

  // ───────────────────────── Simple Machines ─────────────────────────
  {
    id: "mc-simple-machines",
    subject: "mc",
    topic: "Simple Machines",
    title: "Simple Machines",
    summary:
      "Levers, ramps, wedges, screws and the wheel and axle: how each one trades distance for force, and how to calculate its mechanical advantage.",
    minutes: 6,
    sections: [
      {
        heading: "What a machine really does",
        blocks: [
          {
            type: "p",
            text: "A simple machine does not give you free work. It lets you use a smaller force, but you have to apply that force over a longer distance. This force-distance trade-off is behind almost every question in this topic.",
          },
          {
            type: "formula",
            label: "Mechanical advantage (MA)",
            formula: "MA = load ÷ effort",
            note: "The load is the force the machine puts out; the effort is the force you put in. An MA of 4 means 50 pounds of effort moves a 200-pound load.",
          },
          {
            type: "formula",
            label: "The trade-off",
            formula: "effort distance = MA × load distance",
            note: "With an MA of 4, the effort moves 4 inches for every 1 inch the load moves.",
          },
          {
            type: "p",
            text: "Real machines have friction, so the real effort is always a little more than the ideal answer. Unless a question mentions friction, ignore it.",
          },
        ],
      },
      {
        heading: "Levers",
        blocks: [
          {
            type: "p",
            text: "A lever is a rigid bar that turns on a pivot called the fulcrum. The effort arm is the distance from the fulcrum to where you push. The load arm is the distance from the fulcrum to the load.",
          },
          {
            type: "formula",
            label: "Lever law",
            formula: "effort × effort arm = load × load arm",
            note: "MA = effort arm ÷ load arm. A long effort arm and a short load arm give a big mechanical advantage.",
          },
          {
            type: "table",
            headers: ["Class", "In the middle", "Effect", "Examples"],
            rows: [
              [
                "First",
                "Fulcrum",
                "Can multiply force; reverses its direction",
                "Crowbar, seesaw, scissors",
              ],
              ["Second", "Load", "Always multiplies force", "Wheelbarrow, nutcracker"],
              [
                "Third",
                "Effort",
                "Needs more effort than the load, but the load moves farther and faster",
                "Tweezers, fishing rod, broom",
              ],
            ],
          },
          {
            type: "example",
            title: "Prying up a stone",
            problem:
              "A 6-foot bar is used to lift a 300-pound stone resting on one end. The fulcrum is 1 foot from the stone. Ignoring the weight of the bar, what effort is needed at the far end?",
            steps: [
              "Load arm = 1 foot. Effort arm = 6 − 1 = 5 feet.",
              "Effort × 5 = 300 × 1.",
              "Effort = 300 ÷ 5.",
            ],
            answer: "60 pounds",
          },
          {
            type: "tip",
            text: "Always measure both arms from the fulcrum, not from the ends of the bar or from each other. On a wheelbarrow, the load and the handles are both measured from the wheel axle.",
          },
        ],
      },
      {
        heading: "Inclined planes, wedges and screws",
        blocks: [
          {
            type: "p",
            text: "An inclined plane is a ramp. Pushing a load up a long ramp takes less force than lifting it straight up, but the load travels farther.",
          },
          {
            type: "formula",
            label: "Inclined plane",
            formula: "MA = length of ramp ÷ height of ramp",
            note: "Effort = weight × height ÷ length. Use the sloping length of the ramp.",
          },
          {
            type: "example",
            title: "Loading ramp",
            problem:
              "A ramp 10 feet long rises 2 feet. Ignoring friction, what push moves a 150-pound barrel up it?",
            steps: ["MA = 10 ÷ 2 = 5.", "Effort = 150 ÷ 5."],
            answer:
              "30 pounds. If the real push turns out to be 40 pounds, the extra 10 pounds is overcoming friction.",
          },
          {
            type: "p",
            text: "A wedge is a moving inclined plane: an axe, chisel or knife turns a push along its length into a much larger sideways splitting force. A long, thin wedge multiplies force more than a short, fat one.",
          },
          {
            type: "p",
            text: "A screw is an inclined plane wrapped around a rod. The closer together the threads, the less turning force it needs, but the more turns it takes to go in.",
          },
        ],
      },
      {
        heading: "Wheel and axle",
        blocks: [
          {
            type: "p",
            text: "A wheel and axle is a large wheel, or a crank handle, fixed to a smaller axle so that the two turn together. Doorknobs, screwdrivers, steering wheels and winches all work this way: a small force at the rim of the wheel becomes a large force at the axle.",
          },
          {
            type: "formula",
            label: "Wheel and axle",
            formula: "MA = wheel radius ÷ axle radius",
            note: "For a crank, the wheel radius is the length of the crank arm.",
          },
          {
            type: "example",
            title: "Hand winch",
            problem:
              "A crank handle sweeps a circle of radius 10 inches and winds rope onto a drum of radius 2 inches. Ignoring friction, what force on the handle lifts an 80-pound load?",
            steps: ["MA = 10 ÷ 2 = 5.", "Effort = 80 ÷ 5."],
            answer: "16 pounds",
          },
        ],
      },
      {
        heading: "Quick reference",
        blocks: [
          {
            type: "table",
            headers: ["Machine", "Mechanical advantage (no friction)"],
            rows: [
              ["Lever", "effort arm ÷ load arm"],
              ["Inclined plane", "ramp length ÷ ramp height"],
              ["Wheel and axle", "wheel radius ÷ axle radius"],
              ["Screw", "greater when the threads are closer together"],
              ["Wedge", "greater when the wedge is long and thin"],
            ],
          },
          {
            type: "tip",
            text: "Check every answer against common sense. If the mechanical advantage is greater than 1, the effort must be smaller than the load and must move farther than the load. If your answer says otherwise, you multiplied when you should have divided.",
          },
        ],
      },
    ],
    keyPoints: [
      "Machines trade distance for force: less effort, applied over a longer distance.",
      "Mechanical advantage = load ÷ effort.",
      "Levers: effort × effort arm = load × load arm, with both arms measured from the fulcrum.",
      "Lever classes are named by what is in the middle: fulcrum (first), load (second), effort (third).",
      "Ramp MA = length ÷ height. Wheel and axle MA = wheel radius ÷ axle radius.",
      "Friction always adds to the effort a real machine needs.",
    ],
  },

  // ───────────────────── Gears, Pulleys & Belts ──────────────────────
  {
    id: "mc-gears-pulleys-belts",
    subject: "mc",
    topic: "Gears, Pulleys & Belts",
    title: "Gears, Pulleys and Belts",
    summary:
      "Which way gears and belt-driven pulleys turn, how fast they turn, and how to work out the effort and rope needed for a pulley system.",
    minutes: 6,
    sections: [
      {
        heading: "Which way do gears turn?",
        blocks: [
          {
            type: "p",
            text: "Gears are toothed wheels that mesh, so one drives the next without slipping. Two gears that mesh directly always turn in opposite directions: if one turns clockwise, the other turns counterclockwise.",
          },
          {
            type: "p",
            text: "In a row of gears, the direction flips at every mesh. The first, third and fifth gears turn one way; the second and fourth turn the other way.",
          },
          {
            type: "p",
            text: "An idler gear sits between the driving gear and the driven gear. It makes the driven gear turn the same way as the driver, but it does not change the driven gear's speed.",
          },
          {
            type: "tip",
            text: "For direction questions, go one gear at a time and label each one clockwise or counterclockwise in order. Do not try to jump straight to the last gear.",
          },
        ],
      },
      {
        heading: "Gear speed",
        blocks: [
          {
            type: "p",
            text: "When a small gear drives a big gear, the big gear turns more slowly but with more turning force. When a big gear drives a small one, the small gear spins faster with less force. A bike's low gear works the same way: the pedals turn easily, but the wheel turns slowly.",
          },
          {
            type: "formula",
            label: "Gear speed",
            formula: "driver teeth × driver rpm = driven teeth × driven rpm",
            note: "More teeth means slower. A gear with three times as many teeth turns at one-third of the speed.",
          },
          {
            type: "example",
            title: "Two gears",
            problem:
              "A 15-tooth gear turning at 120 rpm drives a 45-tooth gear. How fast does the larger gear turn?",
            steps: ["15 × 120 = 45 × driven rpm.", "Driven rpm = 1,800 ÷ 45."],
            answer: "40 rpm, in the opposite direction",
          },
          {
            type: "p",
            text: "In a simple row of gears, only the first and last gears set the overall speed ratio; the ones in between cancel out. Two gears fixed to the same shaft are different: they turn together at the same rpm, so work through that kind of gear train one pair at a time.",
          },
          {
            type: "example",
            title: "Gears sharing a shaft",
            problem:
              "Gear A (10 teeth, 300 rpm) drives gear B (20 teeth). Gear C (10 teeth) is on the same shaft as B and drives gear D (50 teeth). How fast does D turn?",
            steps: [
              "B turns at 300 × 10 ÷ 20 = 150 rpm.",
              "C is on B's shaft, so it also turns at 150 rpm.",
              "D turns at 150 × 10 ÷ 50.",
            ],
            answer: "30 rpm",
          },
        ],
      },
      {
        heading: "Belt drives",
        blocks: [
          {
            type: "p",
            text: "A belt joins two pulleys that are some distance apart. With an ordinary open belt, both pulleys turn in the same direction. If the belt is crossed in a figure-eight, the driven pulley turns the opposite way. A chain and sprockets, as on a bike, behave like an open belt.",
          },
          {
            type: "formula",
            label: "Belt speed",
            formula: "driver diameter × driver rpm = driven diameter × driven rpm",
            note: "The smaller pulley always turns faster.",
          },
          {
            type: "example",
            title: "Motor and fan",
            problem:
              "A 3-inch motor pulley turning at 1,200 rpm drives a 9-inch fan pulley through an open belt. How does the fan pulley turn?",
            steps: ["3 × 1,200 = 9 × driven rpm.", "Driven rpm = 3,600 ÷ 9."],
            answer: "400 rpm, in the same direction as the motor pulley",
          },
        ],
      },
      {
        heading: "Pulleys for lifting",
        blocks: [
          {
            type: "table",
            headers: ["Arrangement", "Mechanical advantage", "What it does"],
            rows: [
              [
                "Single fixed pulley (attached to a beam)",
                "1",
                "Only changes the direction of the pull; effort equals load",
              ],
              [
                "Single movable pulley (attached to the load)",
                "2",
                "Halves the effort; you pull twice as much rope",
              ],
              [
                "Block and tackle (several pulleys)",
                "Number of rope segments supporting the load",
                "Shares the load among those segments",
              ],
            ],
          },
          {
            type: "formula",
            label: "Pulley systems",
            formula: "effort = load ÷ number of supporting rope segments",
            note: "Count only the segments that hold up the load. Rope pulled = number of supporting segments × height the load rises.",
          },
          {
            type: "example",
            title: "Block and tackle",
            problem:
              "A block and tackle supports a 450-pound engine with 3 rope segments. Ignoring friction, what pull is needed, and how much rope is pulled to raise the engine 2 feet?",
            steps: ["Effort = 450 ÷ 3 = 150 pounds.", "Rope pulled = 3 × 2 = 6 feet."],
            answer: "A 150-pound pull, over 6 feet of rope",
          },
          {
            type: "tip",
            text: "If a question gives both the load and the effort, divide them to find the mechanical advantage, then use it for distance. A 40-pound pull that lifts 120 pounds has an MA of 3, so pulling 12 feet of rope raises the load 4 feet.",
          },
        ],
      },
    ],
    keyPoints: [
      "Meshed gears turn in opposite directions; the direction flips at every mesh.",
      "An idler gear changes direction only, never the speed ratio.",
      "Teeth × rpm is the same for two meshed gears; diameter × rpm is the same for two belted pulleys.",
      "Open belt: same direction. Crossed belt: opposite direction.",
      "A fixed pulley has an MA of 1, a movable pulley 2, and a block and tackle the number of supporting rope segments.",
      "Rope pulled = MA × height the load rises.",
    ],
  },

  // ──────────────────────── Fluids & Pressure ────────────────────────
  {
    id: "mc-fluids-pressure",
    subject: "mc",
    topic: "Fluids & Pressure",
    title: "Fluids and Pressure",
    summary:
      "Pressure, hydraulic jacks, why things float, how moving fluids behave, and how the pressure, volume and temperature of a gas are linked.",
    minutes: 6,
    sections: [
      {
        heading: "Pressure",
        blocks: [
          {
            type: "p",
            text: "Pressure is how concentrated a force is. The same force spread over a big area gives low pressure; squeezed onto a small area it gives high pressure. That is why a sharp knife cuts and snowshoes stop you sinking.",
          },
          {
            type: "formula",
            label: "Pressure",
            formula: "pressure = force ÷ area",
            note: "Pounds ÷ square inches gives pounds per square inch (psi). Rearranged: force = pressure × area.",
          },
          {
            type: "example",
            title: "Pressure under a crate",
            problem:
              "A 600-pound crate rests on a base with an area of 40 square inches. What pressure does it put on the floor?",
            steps: ["Pressure = force ÷ area = 600 ÷ 40."],
            answer: "15 psi",
          },
        ],
      },
      {
        heading: "Hydraulics",
        blocks: [
          {
            type: "p",
            text: "Liquids can hardly be squeezed into a smaller space. Pascal's principle says that pressure applied to a trapped liquid is passed on equally to every part of it. A hydraulic jack uses this: a small force on a small piston creates a pressure, and the same pressure acting on a large piston creates a large force.",
          },
          {
            type: "formula",
            label: "Hydraulic pistons",
            formula: "force 1 ÷ area 1 = force 2 ÷ area 2",
            note: "Force is multiplied by the ratio of the areas. Area depends on diameter squared, so a piston with 3 times the diameter has 9 times the area.",
          },
          {
            type: "example",
            title: "Hydraulic jack",
            problem:
              "A 30-pound force pushes on a piston with an area of 3 square inches. The output piston has an area of 60 square inches. What force does it produce?",
            steps: ["Pressure = 30 ÷ 3 = 10 psi.", "Output force = 10 × 60."],
            answer: "600 pounds",
          },
          {
            type: "p",
            text: "The usual trade-off applies. The liquid pushed out of the small cylinder has to fit into the large one, so the large piston moves a much shorter distance. With a 20-to-1 area ratio, pushing the small piston 20 inches raises the large piston just 1 inch.",
          },
        ],
      },
      {
        heading: "Depth, buoyancy and floating",
        blocks: [
          {
            type: "p",
            text: "In a liquid, pressure increases with depth because more liquid is pressing down from above. It depends on the depth and the kind of liquid, not on the shape or width of the container. Water squirts fastest from a hole near the bottom of a tank.",
          },
          {
            type: "p",
            text: "Archimedes' principle: anything in a fluid is pushed up by a buoyant force equal to the weight of the fluid it pushes aside (displaces).",
          },
          {
            type: "list",
            items: [
              "An object denser than the liquid sinks; an object less dense than the liquid floats.",
              "A floating object displaces a weight of liquid exactly equal to its own weight.",
              "A sunken object seems lighter by the weight of the liquid it displaces.",
            ],
          },
          {
            type: "example",
            title: "Weight under water",
            problem:
              "A rock weighs 80 pounds in air and displaces 30 pounds of water when submerged. What does it seem to weigh under water?",
            steps: [
              "Buoyant force = weight of water displaced = 30 pounds.",
              "Apparent weight = 80 − 30.",
            ],
            answer: "50 pounds",
          },
        ],
      },
      {
        heading: "Moving fluids",
        blocks: [
          {
            type: "p",
            text: "When a steady flow enters a narrower section of pipe it must speed up, because the same amount of fluid has to pass every point each second. Put your thumb over part of a hose opening and the water shoots out faster.",
          },
          {
            type: "p",
            text: "Bernoulli's principle says that where a fluid moves faster, its pressure is lower. So the narrow part of a pipe has fast flow and low pressure.",
          },
          {
            type: "p",
            text: "A siphon is a hose full of liquid that carries it up over the edge of a container and down to a lower level. It keeps flowing only while the outlet is lower than the liquid surface in the container being drained. Pumps work by creating a pressure difference: a suction pump lowers the pressure in its inlet, and atmospheric pressure pushes the water up.",
          },
        ],
      },
      {
        heading: "Gases under pressure",
        blocks: [
          {
            type: "p",
            text: "Unlike liquids, gases are easy to compress. Pressure, volume and temperature are linked.",
          },
          {
            type: "table",
            headers: ["Held constant", "What happens", "Everyday example"],
            rows: [
              [
                "Temperature",
                "Halve the volume and the pressure doubles",
                "Pushing in a bicycle pump with the outlet blocked",
              ],
              [
                "Volume",
                "Heat the gas and the pressure rises",
                "A sealed steel tank left in the sun",
              ],
              [
                "Pressure",
                "Heat the gas and its volume grows",
                "A hot-air balloon swelling as the air is heated",
              ],
            ],
          },
          {
            type: "formula",
            label: "Boyle's law (constant temperature)",
            formula: "pressure 1 × volume 1 = pressure 2 × volume 2",
            note: "Squeeze a gas to one-third of its volume and its pressure triples.",
          },
          {
            type: "example",
            title: "Compressing air",
            problem:
              "Air at an absolute pressure of 20 psi fills 30 cubic inches. It is squeezed to 12 cubic inches at the same temperature. What is the new pressure?",
            steps: ["20 × 30 = 600.", "New pressure = 600 ÷ 12."],
            answer: "50 psi",
          },
          {
            type: "tip",
            text: "Before calculating, decide which way the answer should go: a bigger piston gives a bigger force, a smaller volume gives a higher pressure, a narrower pipe gives a faster flow.",
          },
        ],
      },
    ],
    keyPoints: [
      "Pressure = force ÷ area.",
      "Hydraulics: the pressure is the same on both pistons, so force is multiplied by the area ratio while distance is divided by it.",
      "Liquid pressure increases with depth and does not depend on the shape of the container.",
      "Buoyant force = weight of fluid displaced. A floating object displaces its own weight.",
      "A narrower pipe means faster flow and lower pressure.",
      "For a gas at constant temperature, pressure × volume stays the same; heating a sealed gas raises its pressure.",
    ],
  },

  // ────────────────────── Work, Energy & Power ───────────────────────
  {
    id: "mc-work-energy-power",
    subject: "mc",
    topic: "Work, Energy & Power",
    title: "Work, Energy and Power",
    summary:
      "What work and power mean in physics, how kinetic and potential energy swap back and forth, why no machine is 100% efficient, and how heat moves.",
    minutes: 6,
    sections: [
      {
        heading: "Work",
        blocks: [
          {
            type: "p",
            text: "In physics, work is done only when a force moves something. Push on a wall all day and you do no work on the wall, because it does not move. Hold a heavy box still and you get tired, but you do no work on the box.",
          },
          {
            type: "formula",
            label: "Work",
            formula: "work = force × distance",
            note: "Pounds × feet gives foot-pounds. Newtons × meters gives joules. The distance is measured in the direction of the force.",
          },
          {
            type: "example",
            title: "Lifting a box",
            problem: "How much work is done lifting a 60-pound box onto a shelf 4 feet high?",
            steps: ["The lifting force equals the weight, 60 pounds.", "Work = 60 × 4."],
            answer: "240 foot-pounds",
          },
        ],
      },
      {
        heading: "Power",
        blocks: [
          {
            type: "p",
            text: "Power is how fast work is done. Two people who carry the same load up the same stairs do the same work, but the one who gets there sooner is more powerful.",
          },
          {
            type: "formula",
            label: "Power",
            formula: "power = work ÷ time",
            note: "Joules ÷ seconds gives watts. Foot-pounds ÷ seconds gives foot-pounds per second, and 550 of those make 1 horsepower.",
          },
          {
            type: "example",
            title: "Hoist power",
            problem:
              "A hoist lifts a 400-newton load 5 meters in 8 seconds. What is its power output?",
            steps: ["Work = 400 × 5 = 2,000 joules.", "Power = 2,000 ÷ 8."],
            answer: "250 watts",
          },
        ],
      },
      {
        heading: "Kinetic and potential energy",
        blocks: [
          {
            type: "p",
            text: "Energy is the ability to do work, and it is measured in the same units as work. Kinetic energy is the energy of motion. Potential energy is stored energy: a raised weight has gravitational potential energy, and a stretched spring has elastic potential energy.",
          },
          {
            type: "formula",
            label: "Gravitational potential energy",
            formula: "PE = mass × g × height",
            note: "With mass in kilograms, g about 10 m/s² and height in meters, the answer is in joules. In pounds and feet it is simply weight × height.",
          },
          {
            type: "formula",
            label: "Kinetic energy",
            formula: "KE = ½ × mass × speed²",
            note: "Speed is squared, so doubling the speed gives 4 times the kinetic energy and tripling it gives 9 times.",
          },
          {
            type: "p",
            text: "Conservation of energy: energy is never created or destroyed, only changed from one form to another. A pendulum or a roller coaster swaps potential and kinetic energy back and forth. At the highest point, potential energy is greatest and speed is least. At the lowest point, kinetic energy and speed are greatest. Without friction, a coaster car could climb back to its starting height, but never higher.",
          },
          {
            type: "example",
            title: "Speed at the bottom of a hill",
            problem:
              "A cart rolls from rest down a hill 20 meters high. Ignoring friction and taking g as 10 m/s², how fast is it going at the bottom?",
            steps: [
              "Potential energy lost = kinetic energy gained: mass × g × height = ½ × mass × speed².",
              "The mass cancels: speed² = 2 × g × height = 2 × 10 × 20 = 400.",
              "Speed = the square root of 400.",
            ],
            answer: "20 m/s",
          },
        ],
      },
      {
        heading: "Efficiency",
        blocks: [
          {
            type: "p",
            text: "No real machine gives back all the work put into it, because friction turns some of it into heat. Efficiency is the share that comes out as useful work, and it is always less than 100%.",
          },
          {
            type: "formula",
            label: "Efficiency",
            formula: "efficiency = useful work out ÷ work in × 100%",
            note: "Rearranged: work in = useful work out ÷ efficiency, with the efficiency written as a decimal.",
          },
          {
            type: "example",
            title: "Work needed",
            problem:
              "A winch is 80% efficient. How much work must go in for it to do 400 foot-pounds of useful work?",
            steps: ["Write 80% as 0.8.", "Work in = 400 ÷ 0.8."],
            answer: "500 foot-pounds",
          },
        ],
      },
      {
        heading: "Heat",
        blocks: [
          {
            type: "table",
            headers: ["Method", "How the heat travels", "Example"],
            rows: [
              [
                "Conduction",
                "Through direct contact, passed from particle to particle",
                "A metal spoon handle getting hot in soup",
              ],
              [
                "Convection",
                "Carried by a moving liquid or gas; warm fluid rises and cool fluid sinks",
                "Warm air from a heater circulating around a room",
              ],
              [
                "Radiation",
                "As rays that need no material to travel through",
                "Sunlight warming your skin",
              ],
            ],
          },
          {
            type: "p",
            text: "Most materials expand when heated and shrink when cooled. Bridges have expansion gaps for this reason, and running hot water over a stuck metal jar lid loosens it. Different metals expand by different amounts. A bimetallic strip is two metals bonded together; when heated it bends, with the metal that expands more on the outside of the curve. Thermostats use this to switch circuits on and off.",
          },
          {
            type: "tip",
            text: "Check what the question is asking for before you calculate. Work needs a force and a distance; power needs a time as well. If the choices are in watts or horsepower, you are not finished until you have divided by time.",
          },
        ],
      },
    ],
    keyPoints: [
      "Work = force × distance. No movement means no work.",
      "Power = work ÷ time. 1 horsepower = 550 foot-pounds per second.",
      "Potential energy = mass × g × height; kinetic energy = ½ × mass × speed².",
      "Energy is conserved: potential energy lost on the way down becomes kinetic energy.",
      "Efficiency = useful work out ÷ work in, and it is always below 100%.",
      "Heat moves by conduction (contact), convection (moving fluid) and radiation (rays).",
    ],
  },
];
