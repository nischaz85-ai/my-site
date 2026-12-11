import type { Question } from "@/lib/types";

export const questions: Question[] = [
  // ───────────────────────── Forces & Motion ─────────────────────────
  {
    id: "mc-001",
    subject: "mc",
    topic: "Forces & Motion",
    difficulty: 1,
    question:
      "A passenger is standing in the aisle of a bus that is moving forward at a steady speed. When the driver brakes hard, the passenger lurches toward the front of the bus. What best explains this?",
    choices: [
      "The brakes create a force that pushes the passenger forward",
      "The passenger's body tends to keep moving at its original speed",
      "Gravity pulls harder on the passenger while the bus slows down",
      "The bus floor pushes the passenger's feet toward the front",
    ],
    answer: 1,
    explanation:
      "This is Newton's first law (inertia): a moving object keeps moving at the same speed in the same direction unless a force acts on it. The brakes slow the bus, but nothing slows the passenger's body straight away, so it carries on forward.",
  },
  {
    id: "mc-002",
    subject: "mc",
    topic: "Forces & Motion",
    difficulty: 1,
    question:
      "An astronaut has a mass of 90 kg on Earth. On the Moon, gravity is about one-sixth as strong as on Earth. What is true of the astronaut on the Moon?",
    choices: [
      "Mass is still 90 kg, but weight is about one-sixth as much",
      "Mass and weight are both about one-sixth as much",
      "Mass is about one-sixth as much, but weight is unchanged",
      "Mass and weight are both the same as they were on Earth",
    ],
    answer: 0,
    explanation:
      "Mass is the amount of matter in an object and does not change with location. Weight is the pull of gravity on that mass, so with one-sixth of the gravity the astronaut weighs about one-sixth as much.",
  },
  {
    id: "mc-003",
    subject: "mc",
    topic: "Forces & Motion",
    difficulty: 3,
    question:
      "A 1,200 kg car speeds up at a steady rate from rest to 20 m/s in 8 seconds. What net force acts on the car while it speeds up?",
    choices: ["480 newtons", "9,600 newtons", "3,000 newtons", "24,000 newtons"],
    answer: 2,
    explanation:
      "First find the acceleration: change in speed ÷ time = 20 ÷ 8 = 2.5 m/s². Then force = mass × acceleration = 1,200 × 2.5 = 3,000 newtons.",
  },
  {
    id: "mc-004",
    subject: "mc",
    topic: "Forces & Motion",
    difficulty: 1,
    question:
      "A swimmer pushes off from the end of a pool, pressing against the wall with a force of 200 newtons. How hard does the wall push on the swimmer?",
    choices: [
      "Not at all, because a solid wall cannot exert a force",
      "With less than 200 newtons, because the wall does not move",
      "With more than 200 newtons, because the wall is much heavier",
      "With 200 newtons, in the opposite direction to the swimmer's push",
    ],
    answer: 3,
    explanation:
      "Newton's third law says forces come in equal and opposite pairs. The swimmer pushes on the wall with 200 newtons, so the wall pushes on the swimmer with 200 newtons the other way, which is what sends the swimmer down the pool.",
  },
  {
    id: "mc-005",
    subject: "mc",
    topic: "Forces & Motion",
    difficulty: 2,
    question:
      "A crate is sliding to the right across a level floor. A worker pushes it to the right with 300 newtons, and friction acts on it to the left with 300 newtons. What does the crate do?",
    choices: [
      "It stops almost at once, because the two forces cancel out",
      "It keeps sliding to the right at a constant speed",
      "It keeps sliding to the right but gradually slows down",
      "It speeds up steadily for as long as the worker pushes",
    ],
    answer: 1,
    explanation:
      "The forces are balanced, so the net force is zero. With zero net force an object does not change its motion: a crate that is already sliding keeps sliding at the same speed in the same direction.",
  },
  {
    id: "mc-006",
    subject: "mc",
    topic: "Forces & Motion",
    difficulty: 2,
    question:
      "A worker has to move a heavy wooden crate across a rough concrete floor. Which change would make the crate easiest to move?",
    choices: [
      "Laying round steel pipes under it so that it rolls",
      "Turning it so that a smaller face rests on the floor",
      "Stacking a second crate on top of it before pushing",
      "Fixing rubber strips to the bottom of the crate",
    ],
    answer: 0,
    explanation:
      "Rolling friction is far smaller than sliding friction, so rollers make the biggest difference. The area in contact has almost no effect on sliding friction, while extra weight or a grippier surface such as rubber increases it.",
  },
  {
    id: "mc-007",
    subject: "mc",
    topic: "Forces & Motion",
    difficulty: 2,
    question:
      "A 60-pound child sits 6 feet from the pivot of a seesaw. How far from the pivot, on the other side, must a 90-pound child sit to balance it? Ignore the weight of the board.",
    choices: ["9 feet", "6 feet", "3 feet", "4 feet"],
    answer: 3,
    explanation:
      "A seesaw balances when weight × distance is the same on both sides. 60 × 6 = 360, so the 90-pound child must sit at 360 ÷ 90 = 4 feet. The heavier child always sits closer to the pivot.",
  },
  {
    id: "mc-008",
    subject: "mc",
    topic: "Forces & Motion",
    difficulty: 2,
    question:
      "Momentum is mass multiplied by velocity. Which of these has the greatest momentum?",
    choices: [
      "A 1,000 kg car moving at 10 m/s",
      "A 200 kg motorcycle moving at 30 m/s",
      "A 2,000 kg truck moving at 6 m/s",
      "A 0.05 kg bullet moving at 400 m/s",
    ],
    answer: 2,
    explanation:
      "Multiply mass by velocity for each: the truck has 2,000 × 6 = 12,000 kg·m/s, the car 10,000, the motorcycle 6,000 and the bullet only 20. The slow, heavy truck has the most momentum.",
  },
  {
    id: "mc-009",
    subject: "mc",
    topic: "Forces & Motion",
    difficulty: 1,
    question:
      "A bowling ball and a golf ball are dropped at the same moment from the same height. If air resistance is ignored, which one reaches the ground first?",
    choices: [
      "The bowling ball, because it is heavier",
      "The golf ball, because it is lighter",
      "Neither; they land at the same time",
      "The golf ball, because it has less inertia",
    ],
    answer: 2,
    explanation:
      "Without air resistance, gravity gives every falling object the same acceleration (about 9.8 m/s²) whatever its mass. The heavier ball is pulled harder, but it also has more mass to speed up, and the two effects cancel exactly.",
  },
  {
    id: "mc-010",
    subject: "mc",
    topic: "Forces & Motion",
    difficulty: 2,
    question:
      "A ball on a string is whirled in a horizontal circle. Seen from directly above, what path does the ball follow just after the string breaks?",
    choices: [
      "A straight line along a tangent to the circle",
      "A straight line directly away from the center",
      "The same circle for roughly one more turn",
      "A curve that spirals in toward the center",
    ],
    answer: 0,
    explanation:
      "The string supplied the inward (centripetal) force that kept bending the ball's path into a circle. Once that force is gone, the ball obeys Newton's first law and continues in a straight line in the direction it was moving at that instant, which is along a tangent.",
  },
  {
    id: "mc-011",
    subject: "mc",
    topic: "Forces & Motion",
    difficulty: 3,
    question:
      "A single spring stretches 4 inches when a 20-pound weight hangs from it. Two of these identical springs are hung side by side and joined at the bottom so that they share one 20-pound weight equally. How far does each spring stretch?",
    choices: ["4 inches", "2 inches", "8 inches", "1 inch"],
    answer: 1,
    explanation:
      "Each spring now carries half the load, 10 pounds. A spring stretches in proportion to its load, so half of 20 pounds gives half of 4 inches: 2 inches.",
  },
  {
    id: "mc-012",
    subject: "mc",
    topic: "Forces & Motion",
    difficulty: 2,
    question:
      "A tall, narrow cabinet is slowly tilted up on one of its bottom edges. At what point will it fall over by itself if it is let go?",
    choices: [
      "When it has been tilted to an angle of exactly 45 degrees",
      "As soon as any part of its base has lifted off the floor",
      "When its weight becomes greater than the friction at that edge",
      "When its center of gravity moves past the point directly above that edge",
    ],
    answer: 3,
    explanation:
      "An object's weight acts through its center of gravity. While the center of gravity is still on the base side of the supporting edge, the weight pulls the cabinet back down flat; once it moves past the point above the edge, the weight pulls the cabinet over.",
  },

  // ───────────────────────── Simple Machines ─────────────────────────
  {
    id: "mc-013",
    subject: "mc",
    topic: "Simple Machines",
    difficulty: 1,
    question:
      "On a wheelbarrow, the wheel at the front acts as the fulcrum, the load sits in the tray in the middle, and the worker lifts the handles at the back. What type of simple machine is this arrangement?",
    choices: [
      "A first-class lever",
      "A third-class lever",
      "A second-class lever",
      "An inclined plane",
    ],
    answer: 2,
    explanation:
      "A lever with the load between the fulcrum and the effort is a second-class lever. Because the effort is farther from the fulcrum than the load, a second-class lever always multiplies force.",
  },
  {
    id: "mc-014",
    subject: "mc",
    topic: "Simple Machines",
    difficulty: 2,
    question:
      "A lever has a mechanical advantage of 5. Ignoring friction, how far must the effort end be pushed down to raise the load 2 inches?",
    choices: ["10 inches", "2.5 inches", "0.4 inch", "7 inches"],
    answer: 0,
    explanation:
      "A machine that multiplies force by 5 makes the effort travel 5 times as far as the load: 5 × 2 = 10 inches. You gain force but pay for it in distance.",
  },
  {
    id: "mc-015",
    subject: "mc",
    topic: "Simple Machines",
    difficulty: 1,
    question:
      "A worker rolls a barrel up a long ramp onto a truck bed instead of lifting it straight up. Ignoring friction, how does using the ramp compare with lifting the barrel straight up?",
    choices: [
      "Less force is needed, and the barrel travels a shorter distance",
      "More force is needed, but the barrel travels a shorter distance",
      "The same force is needed, but the barrel travels a longer distance",
      "Less force is needed, but the barrel travels a longer distance",
    ],
    answer: 3,
    explanation:
      "An inclined plane trades distance for force. The barrel ends up at the same height, so the same work is done, but spreading that work over the longer ramp means a smaller push is enough.",
  },
  {
    id: "mc-016",
    subject: "mc",
    topic: "Simple Machines",
    difficulty: 2,
    question:
      "A ramp is 12 feet long and rises 3 feet. Ignoring friction, how much force is needed to push a 200-pound cart up the ramp?",
    choices: ["25 pounds", "50 pounds", "150 pounds", "800 pounds"],
    answer: 1,
    explanation:
      "Mechanical advantage of a ramp = length ÷ height = 12 ÷ 3 = 4. Effort = load ÷ mechanical advantage = 200 ÷ 4 = 50 pounds.",
  },
  {
    id: "mc-017",
    subject: "mc",
    topic: "Simple Machines",
    difficulty: 2,
    question:
      "A well is fitted with a crank. The handle moves in a circle with a radius of 12 inches and winds the rope onto an axle with a radius of 3 inches. Ignoring friction, what force on the handle will raise a 60-pound bucket?",
    choices: ["5 pounds", "15 pounds", "20 pounds", "240 pounds"],
    answer: 1,
    explanation:
      "A crank is a wheel and axle. Mechanical advantage = wheel radius ÷ axle radius = 12 ÷ 3 = 4, so the effort is 60 ÷ 4 = 15 pounds.",
  },
  {
    id: "mc-018",
    subject: "mc",
    topic: "Simple Machines",
    difficulty: 2,
    question:
      "Two wood screws have the same length and diameter, but the threads on screw A are much closer together than the threads on screw B. Compared with screw B, what does it take to drive screw A fully into the same piece of wood?",
    choices: [
      "More turning force and more turns",
      "More turning force but fewer turns",
      "Less turning force but more turns",
      "Less turning force and fewer turns",
    ],
    answer: 2,
    explanation:
      "A screw is an inclined plane wrapped around a rod. Closer threads are like a gentler ramp: each turn advances the screw a shorter distance, so less turning force is needed, but it takes more turns to go the full depth.",
  },
  {
    id: "mc-019",
    subject: "mc",
    topic: "Simple Machines",
    difficulty: 1,
    question: "Which of these tools does its job mainly by acting as a wedge?",
    choices: [
      "An axe splitting a log",
      "A wrench turning a nut",
      "A crowbar lifting a lid",
      "A crank winding a rope",
    ],
    answer: 0,
    explanation:
      "A wedge is a moving inclined plane that turns a force along its length into a much larger sideways force, which is how an axe splits wood. A wrench and a crowbar act as levers, and a crank is a wheel and axle.",
  },
  {
    id: "mc-020",
    subject: "mc",
    topic: "Simple Machines",
    difficulty: 2,
    question:
      "Tweezers and fishing rods are third-class levers: the effort is applied between the fulcrum and the load. What does this arrangement do?",
    choices: [
      "It multiplies force, and the load moves a shorter distance than the effort",
      "It changes the direction of the force without changing its size",
      "It makes the effort force exactly equal to the load force",
      "It needs an effort larger than the load, but the load moves farther",
    ],
    answer: 3,
    explanation:
      "In a third-class lever the effort arm is shorter than the load arm, so the mechanical advantage is less than 1 and the effort must be bigger than the load. In exchange, a small movement of the hand gives a larger, faster movement at the load end.",
  },
  {
    id: "mc-021",
    subject: "mc",
    topic: "Simple Machines",
    difficulty: 1,
    question:
      "A machine allows a worker to lift a 300-pound load by applying an effort of 60 pounds. What is the mechanical advantage of the machine?",
    choices: ["0.2", "240", "5", "360"],
    answer: 2,
    explanation:
      "Mechanical advantage = load ÷ effort = 300 ÷ 60 = 5. The machine multiplies the worker's force by 5.",
  },
  {
    id: "mc-022",
    subject: "mc",
    topic: "Simple Machines",
    difficulty: 3,
    question:
      "A 10-foot steel bar is used as a first-class lever to raise a 240-pound rock. The rock rests on one end of the bar and the fulcrum is placed 2 feet from that end. Ignoring the weight of the bar, how much downward force at the other end will lift the rock?",
    choices: ["48 pounds", "60 pounds", "120 pounds", "960 pounds"],
    answer: 1,
    explanation:
      "The load arm is 2 feet, so the effort arm is 10 − 2 = 8 feet. Effort × 8 = 240 × 2 = 480, so effort = 480 ÷ 8 = 60 pounds.",
  },
  {
    id: "mc-023",
    subject: "mc",
    topic: "Simple Machines",
    difficulty: 2,
    question:
      "The load in a wheelbarrow weighs 150 pounds and its center is 2 feet behind the wheel axle. The worker lifts on the handles 6 feet behind the axle. Ignoring the weight of the wheelbarrow itself, how much upward force must the worker apply to hold the handles up?",
    choices: ["50 pounds", "75 pounds", "100 pounds", "450 pounds"],
    answer: 0,
    explanation:
      "Both arms are measured from the fulcrum (the axle): effort × 6 = 150 × 2 = 300, so effort = 300 ÷ 6 = 50 pounds.",
  },
  {
    id: "mc-024",
    subject: "mc",
    topic: "Simple Machines",
    difficulty: 3,
    question:
      "A ramp 20 feet long is used to raise a 400-pound crate 5 feet. The worker finds that a push of 125 pounds along the ramp is needed to keep the crate moving up at a steady speed. How much of that push is being used to overcome friction?",
    choices: ["100 pounds", "45 pounds", "75 pounds", "25 pounds"],
    answer: 3,
    explanation:
      "Without friction the push would be 400 × 5 ÷ 20 = 100 pounds (the ramp's mechanical advantage is 20 ÷ 5 = 4). The actual push is 125 pounds, so 125 − 100 = 25 pounds goes into overcoming friction.",
  },

  // ───────────────────── Gears, Pulleys & Belts ──────────────────────
  {
    id: "mc-025",
    subject: "mc",
    topic: "Gears, Pulleys & Belts",
    difficulty: 1,
    question:
      "Two ordinary spur gears, A and B, mesh directly with each other. Gear A turns clockwise. Which way does gear B turn?",
    choices: [
      "Counterclockwise, whatever its size",
      "Clockwise, whatever its size",
      "Clockwise, but only if it is larger than gear A",
      "Clockwise, but only if it is smaller than gear A",
    ],
    answer: 0,
    explanation:
      "Where the teeth of two meshed gears meet, both sets of teeth move the same way, which forces the gears to spin in opposite directions. Size affects speed, not direction.",
  },
  {
    id: "mc-026",
    subject: "mc",
    topic: "Gears, Pulleys & Belts",
    difficulty: 2,
    question:
      "Gear A has 12 teeth and drives gear B, which has 36 teeth. If gear A turns at 90 rpm, how fast does gear B turn?",
    choices: ["270 rpm", "45 rpm", "30 rpm", "90 rpm"],
    answer: 2,
    explanation:
      "Driver teeth × driver rpm = driven teeth × driven rpm, so 12 × 90 = 36 × B. B = 1,080 ÷ 36 = 30 rpm. The gear with three times as many teeth turns at one-third of the speed.",
  },
  {
    id: "mc-027",
    subject: "mc",
    topic: "Gears, Pulleys & Belts",
    difficulty: 2,
    question:
      "An idler gear is placed between a driving gear and a driven gear so that it meshes with both. Compared with having the driving gear mesh directly with the driven gear, what does the idler change?",
    choices: [
      "The speed of the driven gear, but not its direction",
      "The direction of the driven gear, but not its speed",
      "Both the speed and the direction of the driven gear",
      "Neither the speed nor the direction of the driven gear",
    ],
    answer: 1,
    explanation:
      "Each mesh reverses the rotation, so adding an idler adds one more reversal and the driven gear ends up turning the same way as the driver. The idler passes teeth along one for one, so the speed ratio still depends only on the driving and driven gears.",
  },
  {
    id: "mc-028",
    subject: "mc",
    topic: "Gears, Pulleys & Belts",
    difficulty: 3,
    question:
      "Three gears are mounted in a row. Gear A has 20 teeth and meshes with gear B, which has 10 teeth. Gear B also meshes with gear C, which has 40 teeth. If gear A turns clockwise at 100 rpm, how does gear C turn?",
    choices: [
      "Counterclockwise at 50 rpm",
      "Clockwise at 200 rpm",
      "Counterclockwise at 200 rpm",
      "Clockwise at 50 rpm",
    ],
    answer: 3,
    explanation:
      "Direction: A is clockwise, B is counterclockwise, so C is clockwise. Speed: B turns at 100 × 20 ÷ 10 = 200 rpm and C at 200 × 10 ÷ 40 = 50 rpm (the same as 100 × 20 ÷ 40, because the middle gear does not change the overall ratio).",
  },
  {
    id: "mc-029",
    subject: "mc",
    topic: "Gears, Pulleys & Belts",
    difficulty: 1,
    question:
      "Two pulleys are joined by an ordinary open belt, one that runs straight from pulley to pulley without crossing over itself. If the driving pulley turns clockwise, which way does the driven pulley turn?",
    choices: [
      "Counterclockwise, the same as two meshed gears would",
      "Counterclockwise, but only if it is the smaller pulley",
      "Clockwise, but only if both pulleys are the same size",
      "Clockwise, the same direction as the driving pulley",
    ],
    answer: 3,
    explanation:
      "An open belt wraps around both pulleys the same way, so it drags the driven pulley around in the same direction as the driver. Only a crossed belt reverses the direction.",
  },
  {
    id: "mc-030",
    subject: "mc",
    topic: "Gears, Pulleys & Belts",
    difficulty: 2,
    question:
      "A motor pulley 4 inches in diameter drives a 12-inch pulley through a belt that does not slip. If the motor pulley turns at 1,800 rpm, how fast does the 12-inch pulley turn?",
    choices: ["5,400 rpm", "600 rpm", "450 rpm", "1,800 rpm"],
    answer: 1,
    explanation:
      "Driver diameter × driver rpm = driven diameter × driven rpm, so 4 × 1,800 = 12 × driven rpm. Driven rpm = 7,200 ÷ 12 = 600 rpm. The larger pulley always turns more slowly.",
  },
  {
    id: "mc-031",
    subject: "mc",
    topic: "Gears, Pulleys & Belts",
    difficulty: 2,
    question:
      "Pulley A, 10 inches in diameter, drives pulley B, 5 inches in diameter, through a belt that is crossed in a figure-eight between them. If pulley A turns clockwise at 60 rpm, how does pulley B turn?",
    choices: [
      "Counterclockwise at 120 rpm",
      "Clockwise at 120 rpm",
      "Counterclockwise at 30 rpm",
      "Clockwise at 30 rpm",
    ],
    answer: 0,
    explanation:
      "A crossed belt reverses the direction, so B turns counterclockwise. Speed: 10 × 60 = 5 × B, so B = 600 ÷ 5 = 120 rpm; the smaller pulley turns faster.",
  },
  {
    id: "mc-032",
    subject: "mc",
    topic: "Gears, Pulleys & Belts",
    difficulty: 1,
    question:
      "A rope passes over a single pulley fixed to a ceiling beam. One end is tied to a 50-pound load and a worker pulls down on the other end. Ignoring friction, how hard must the worker pull to lift the load at a steady speed?",
    choices: ["25 pounds", "100 pounds", "50 pounds", "12.5 pounds"],
    answer: 2,
    explanation:
      "A single fixed pulley has a mechanical advantage of 1. It only changes the direction of the pull, so the effort equals the load: 50 pounds.",
  },
  {
    id: "mc-033",
    subject: "mc",
    topic: "Gears, Pulleys & Belts",
    difficulty: 2,
    question:
      "One end of a rope is tied to a ceiling hook. The rope runs down, under a single pulley that is attached to a 120-pound load, and back up to a worker who pulls straight up on the free end. Ignoring friction and the weight of the pulley, what pull is needed to raise the load?",
    choices: ["120 pounds", "60 pounds", "40 pounds", "240 pounds"],
    answer: 1,
    explanation:
      "This is a single movable pulley. Two rope segments hold up the load (one going to the hook, one going to the worker), so each carries half: 120 ÷ 2 = 60 pounds.",
  },
  {
    id: "mc-034",
    subject: "mc",
    topic: "Gears, Pulleys & Belts",
    difficulty: 2,
    question:
      "A block and tackle is rigged so that 4 rope segments support the load. Ignoring friction and the weight of the pulleys, what pull on the rope will lift a 600-pound engine?",
    choices: ["200 pounds", "300 pounds", "150 pounds", "2,400 pounds"],
    answer: 2,
    explanation:
      "The mechanical advantage of a block and tackle equals the number of rope segments supporting the load. Effort = 600 ÷ 4 = 150 pounds.",
  },
  {
    id: "mc-035",
    subject: "mc",
    topic: "Gears, Pulleys & Belts",
    difficulty: 3,
    question:
      "Using a block and tackle, a worker raises a 200-pound load by pulling on the rope with a steady force of 50 pounds. Ignoring friction and the weight of the pulleys, how high does the load rise when the worker pulls in 20 feet of rope?",
    choices: ["5 feet", "4 feet", "10 feet", "80 feet"],
    answer: 0,
    explanation:
      "Mechanical advantage = load ÷ effort = 200 ÷ 50 = 4. The rope must be pulled 4 times as far as the load rises, so the load rises 20 ÷ 4 = 5 feet.",
  },
  {
    id: "mc-036",
    subject: "mc",
    topic: "Gears, Pulleys & Belts",
    difficulty: 3,
    question:
      "Gear A has 10 teeth and drives gear B, which has 30 teeth. Gear C has 12 teeth and is fixed to the same shaft as gear B, so the two turn together. Gear C drives gear D, which has 48 teeth. If gear A turns at 360 rpm, how fast does gear D turn?",
    choices: ["120 rpm", "75 rpm", "90 rpm", "30 rpm"],
    answer: 3,
    explanation:
      "Work through one pair at a time: B turns at 360 × 10 ÷ 30 = 120 rpm. C is on the same shaft as B, so it also turns at 120 rpm, and D turns at 120 × 12 ÷ 48 = 30 rpm.",
  },

  // ──────────────────────── Fluids & Pressure ────────────────────────
  {
    id: "mc-037",
    subject: "mc",
    topic: "Fluids & Pressure",
    difficulty: 1,
    question:
      "A force of 200 pounds presses evenly on a flat plate with an area of 50 square inches. What pressure does it put on the plate?",
    choices: [
      "0.25 pounds per square inch",
      "4 pounds per square inch",
      "150 pounds per square inch",
      "10,000 pounds per square inch",
    ],
    answer: 1,
    explanation:
      "Pressure = force ÷ area = 200 ÷ 50 = 4 pounds per square inch.",
  },
  {
    id: "mc-038",
    subject: "mc",
    topic: "Fluids & Pressure",
    difficulty: 2,
    question:
      "In a hydraulic jack, a force of 20 pounds is applied to a small piston with an area of 2 square inches. The fluid connects to a large piston with an area of 50 square inches. Ignoring friction, how much force does the large piston exert?",
    choices: ["100 pounds", "250 pounds", "1,000 pounds", "500 pounds"],
    answer: 3,
    explanation:
      "The small piston creates a pressure of 20 ÷ 2 = 10 pounds per square inch. By Pascal's principle the same pressure acts on the large piston, so its force is 10 × 50 = 500 pounds.",
  },
  {
    id: "mc-039",
    subject: "mc",
    topic: "Fluids & Pressure",
    difficulty: 3,
    question:
      "A hydraulic press has a small piston with an area of 1 square inch and a large piston with an area of 20 square inches. If the small piston is pushed down 10 inches, how far does the large piston rise?",
    choices: ["0.5 inch", "2 inches", "10 inches", "200 inches"],
    answer: 0,
    explanation:
      "The fluid pushed out of the small cylinder must fit into the large one: 1 × 10 = 10 cubic inches. Spread over 20 square inches, that raises the large piston 10 ÷ 20 = 0.5 inch. The force is multiplied by 20, so the distance is divided by 20.",
  },
  {
    id: "mc-040",
    subject: "mc",
    topic: "Fluids & Pressure",
    difficulty: 1,
    question:
      "A tall tank is full of water and has three small holes of the same size drilled in its side: one near the top, one in the middle and one near the bottom. From which hole does the water come out fastest?",
    choices: [
      "The top hole, because it is closest to the surface",
      "The middle hole, because the pressure is balanced there",
      "The bottom hole, because pressure increases with depth",
      "All three equally, because the holes are the same size",
    ],
    answer: 2,
    explanation:
      "Pressure in a liquid increases with depth because of the weight of the liquid above. The bottom hole has the most water above it, so the pressure there is greatest and pushes the water out fastest.",
  },
  {
    id: "mc-041",
    subject: "mc",
    topic: "Fluids & Pressure",
    difficulty: 1,
    question:
      "A solid cube is placed in a tank of fresh water and sinks to the bottom. What does this tell you about the cube?",
    choices: [
      "It weighs more than all the water in the tank",
      "It is larger than the volume of water it displaces",
      "Its density is greater than the density of water",
      "It has no buoyant force acting on it at all",
    ],
    answer: 2,
    explanation:
      "A solid object sinks when it is denser than the liquid, because its weight is then greater than the weight of the liquid it displaces. A buoyant force still acts on it; it is just too small to hold the cube up.",
  },
  {
    id: "mc-042",
    subject: "mc",
    topic: "Fluids & Pressure",
    difficulty: 2,
    question:
      "A metal block weighs 50 pounds in air. When it is lowered completely under water, it displaces 20 pounds of water. What does a scale supporting the block read while the block is under water?",
    choices: ["30 pounds", "20 pounds", "50 pounds", "70 pounds"],
    answer: 0,
    explanation:
      "By Archimedes' principle the buoyant force equals the weight of water displaced, 20 pounds. The scale only has to supply the rest: 50 − 20 = 30 pounds.",
  },
  {
    id: "mc-043",
    subject: "mc",
    topic: "Fluids & Pressure",
    difficulty: 2,
    question:
      "A rowing boat and its passenger weigh 600 pounds in total and float at rest on a calm lake. What weight of water does the boat displace?",
    choices: [
      "Less than 600 pounds, because the boat is floating",
      "More than 600 pounds, or else the boat would sink",
      "An amount that depends on the depth of the lake",
      "Exactly 600 pounds, the same as the total weight",
    ],
    answer: 3,
    explanation:
      "A floating object is at rest, so the buoyant force must exactly balance its weight. Since the buoyant force equals the weight of water displaced, the boat displaces exactly 600 pounds of water.",
  },
  {
    id: "mc-044",
    subject: "mc",
    topic: "Fluids & Pressure",
    difficulty: 2,
    question:
      "Water flows steadily through a horizontal pipe that narrows from a wide section into a narrow section. Compared with the wide section, what is the water like in the narrow section?",
    choices: [
      "It moves faster and its pressure is higher",
      "It moves faster and its pressure is lower",
      "It moves slower and its pressure is higher",
      "It moves slower and its pressure is lower",
    ],
    answer: 1,
    explanation:
      "The same amount of water must pass every point each second, so it has to speed up where the pipe is narrow. By Bernoulli's principle, faster-moving fluid has lower pressure.",
  },
  {
    id: "mc-045",
    subject: "mc",
    topic: "Fluids & Pressure",
    difficulty: 2,
    question:
      "Air is trapped in a cylinder by a piston. The air has a volume of 40 cubic inches at an absolute pressure of 15 pounds per square inch. The piston is pushed in slowly, so the temperature stays the same, until the volume is 10 cubic inches. What is the new absolute pressure?",
    choices: [
      "3.75 pounds per square inch",
      "60 pounds per square inch",
      "45 pounds per square inch",
      "30 pounds per square inch",
    ],
    answer: 1,
    explanation:
      "At constant temperature, pressure × volume stays the same (Boyle's law): 15 × 40 = 600, so the new pressure is 600 ÷ 10 = 60 pounds per square inch. One-quarter of the volume means four times the pressure.",
  },
  {
    id: "mc-046",
    subject: "mc",
    topic: "Fluids & Pressure",
    difficulty: 1,
    question:
      "A sealed, rigid steel tank of air is left out in the hot sun. What happens to the air pressure inside the tank as the air warms up?",
    choices: [
      "It falls, because warm air is less dense than cool air",
      "It stays the same, because no air can get in or out",
      "It rises, because the air molecules move faster",
      "It stays the same, because the tank cannot change size",
    ],
    answer: 2,
    explanation:
      "Heating a gas makes its molecules move faster, so they hit the tank walls harder and more often. With the volume fixed, the result is higher pressure.",
  },
  {
    id: "mc-047",
    subject: "mc",
    topic: "Fluids & Pressure",
    difficulty: 3,
    question:
      "In a hydraulic system, the small input piston is 1 inch in diameter and the large output piston is 4 inches in diameter. Ignoring friction, the force on the output piston is how many times the force applied to the input piston?",
    choices: ["4 times", "8 times", "2 times", "16 times"],
    answer: 3,
    explanation:
      "Hydraulic force is multiplied by the ratio of the piston areas, and the area of a circle depends on the diameter squared. A piston with 4 times the diameter has 4 × 4 = 16 times the area, so the force is 16 times as great.",
  },
  {
    id: "mc-048",
    subject: "mc",
    topic: "Fluids & Pressure",
    difficulty: 2,
    question:
      "A hose full of water is used as a siphon to drain an aquarium. One end is under the water in the aquarium, the hose loops up over the rim, and the other end hangs open in the air outside the tank. What is needed to keep the water flowing?",
    choices: [
      "The open end must be lower than the water surface in the aquarium",
      "The open end must be higher than the end inside the aquarium",
      "The aquarium must be sealed so that no air can reach the water",
      "The hose must be narrower at the open end than at the other end",
    ],
    answer: 0,
    explanation:
      "A siphon runs only downhill overall: the water leaving the hose must end up lower than the surface of the water it came from. If the open end is raised to the level of the aquarium's water surface, the flow stops.",
  },

  // ────────────────────── Work, Energy & Power ───────────────────────
  {
    id: "mc-049",
    subject: "mc",
    topic: "Work, Energy & Power",
    difficulty: 1,
    question:
      "A worker pushes a crate 15 feet across a level floor with a steady horizontal force of 40 pounds. How much work does the worker do on the crate?",
    choices: ["55 foot-pounds", "25 foot-pounds", "6,000 foot-pounds", "600 foot-pounds"],
    answer: 3,
    explanation:
      "Work = force × distance moved in the direction of the force = 40 × 15 = 600 foot-pounds.",
  },
  {
    id: "mc-050",
    subject: "mc",
    topic: "Work, Energy & Power",
    difficulty: 1,
    question:
      "A weightlifter holds a 200-pound barbell motionless above her head for 5 seconds. In the physics sense, how much work does she do on the barbell during those 5 seconds?",
    choices: [
      "None, because the barbell does not move",
      "1,000 foot-pounds, from 200 pounds × 5 seconds",
      "40 foot-pounds, from 200 pounds ÷ 5 seconds",
      "200 foot-pounds, because that is the weight held",
    ],
    answer: 0,
    explanation:
      "Work = force × distance. The barbell does not move, so the distance is zero and no work is done on it, however tiring it feels. Time does not come into the formula for work at all.",
  },
  {
    id: "mc-051",
    subject: "mc",
    topic: "Work, Energy & Power",
    difficulty: 2,
    question:
      "An electric hoist lifts a 500-newton load straight up through 6 meters in 10 seconds at a steady speed. What power does the hoist deliver to the load?",
    choices: ["3,000 watts", "30,000 watts", "300 watts", "30 watts"],
    answer: 2,
    explanation:
      "Work = force × distance = 500 × 6 = 3,000 joules. Power = work ÷ time = 3,000 ÷ 10 = 300 watts.",
  },
  {
    id: "mc-052",
    subject: "mc",
    topic: "Work, Energy & Power",
    difficulty: 3,
    question:
      "One horsepower equals 550 foot-pounds of work per second. A winch raises a 1,100-pound load 10 feet in 4 seconds. What power, in horsepower, does the winch deliver to the load?",
    choices: ["2 horsepower", "5 horsepower", "20 horsepower", "80 horsepower"],
    answer: 1,
    explanation:
      "Work = 1,100 × 10 = 11,000 foot-pounds. Power = 11,000 ÷ 4 = 2,750 foot-pounds per second. In horsepower that is 2,750 ÷ 550 = 5.",
  },
  {
    id: "mc-053",
    subject: "mc",
    topic: "Work, Energy & Power",
    difficulty: 1,
    question:
      "A boulder rests at the edge of a high cliff. Because of its position, what kind of energy does the boulder mainly have?",
    choices: [
      "Gravitational potential energy",
      "Kinetic energy",
      "Elastic potential energy",
      "Thermal energy",
    ],
    answer: 0,
    explanation:
      "Energy stored because of an object's height is gravitational potential energy. The boulder is not moving, so it has no kinetic energy until it starts to fall.",
  },
  {
    id: "mc-054",
    subject: "mc",
    topic: "Work, Energy & Power",
    difficulty: 2,
    question:
      "A pendulum swings freely back and forth. Ignoring air resistance, where in the swing is its kinetic energy greatest?",
    choices: [
      "At the highest point on either side",
      "At the lowest point of the swing",
      "Halfway between the lowest and highest points",
      "Nowhere; it is the same at every point",
    ],
    answer: 1,
    explanation:
      "As the pendulum falls, potential energy changes into kinetic energy. At the lowest point its height, and so its potential energy, is least, which means its kinetic energy and speed are greatest there.",
  },
  {
    id: "mc-055",
    subject: "mc",
    topic: "Work, Energy & Power",
    difficulty: 2,
    question:
      "A car speeds up from 30 mph to 60 mph. How does its kinetic energy at 60 mph compare with its kinetic energy at 30 mph?",
    choices: [
      "It is 2 times as great",
      "It is 3 times as great",
      "It is 8 times as great",
      "It is 4 times as great",
    ],
    answer: 3,
    explanation:
      "Kinetic energy = ½ × mass × speed², so it depends on the square of the speed. Doubling the speed multiplies the kinetic energy by 2 × 2 = 4.",
  },
  {
    id: "mc-056",
    subject: "mc",
    topic: "Work, Energy & Power",
    difficulty: 2,
    question:
      "A 5 kg toolbox is lifted from the floor onto a shelf 4 meters high. Taking g as 10 m/s², how much gravitational potential energy does the toolbox gain?",
    choices: ["20 joules", "50 joules", "200 joules", "2,000 joules"],
    answer: 2,
    explanation:
      "Potential energy = mass × g × height = 5 × 10 × 4 = 200 joules.",
  },
  {
    id: "mc-057",
    subject: "mc",
    topic: "Work, Energy & Power",
    difficulty: 3,
    question:
      "A roller-coaster car starts from rest at the top of a hill and rolls down to a point 45 meters lower. Ignoring friction and air resistance, and taking g as 10 m/s², how fast is the car moving at that lower point?",
    choices: ["450 m/s", "90 m/s", "30 m/s", "15 m/s"],
    answer: 2,
    explanation:
      "The potential energy lost becomes kinetic energy: mass × g × height = ½ × mass × speed². The mass cancels, leaving speed² = 2 × 10 × 45 = 900, so speed = 30 m/s.",
  },
  {
    id: "mc-058",
    subject: "mc",
    topic: "Work, Energy & Power",
    difficulty: 3,
    question:
      "A pulley system is 75% efficient. How much work must be put into the system for it to do 600 foot-pounds of useful work on the load?",
    choices: ["450 foot-pounds", "675 foot-pounds", "750 foot-pounds", "800 foot-pounds"],
    answer: 3,
    explanation:
      "Efficiency = useful work out ÷ work in, so work in = useful work out ÷ efficiency = 600 ÷ 0.75 = 800 foot-pounds. The other 200 foot-pounds is lost, mostly as heat from friction.",
  },
  {
    id: "mc-059",
    subject: "mc",
    topic: "Work, Energy & Power",
    difficulty: 2,
    question:
      "Which of these is an example of heat being transferred mainly by convection?",
    choices: [
      "Warm air rising from a heater and circulating around a room",
      "The handle of a metal spoon getting hot in a cup of coffee",
      "Sunlight warming the dashboard of a parked car",
      "A soldering iron heating the wire that it touches",
    ],
    answer: 0,
    explanation:
      "Convection is heat carried along by a moving liquid or gas, such as warm air rising and cooler air sinking to take its place. The spoon and the soldering iron show conduction (direct contact), and sunlight is radiation.",
  },
  {
    id: "mc-060",
    subject: "mc",
    topic: "Work, Energy & Power",
    difficulty: 2,
    question:
      "A bimetallic strip is made of a strip of brass bonded along its length to a strip of steel. Brass expands more than steel for the same rise in temperature. What happens when the straight strip is heated?",
    choices: [
      "It bends, with the steel on the outside of the curve",
      "It bends, with the brass on the outside of the curve",
      "It stays straight, and both metals lengthen equally",
      "It stays straight, and the whole strip gets shorter",
    ],
    answer: 1,
    explanation:
      "The brass grows longer than the steel, but the two are bonded together, so the strip has to curve. The outside of a curve is the longer path, so the brass ends up on the outside.",
  },
];
