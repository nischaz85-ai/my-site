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
  // ───────────────────────── Diagram questions ─────────────────────────
  {
    id: "mc-061",
    subject: "mc",
    topic: "Forces & Motion",
    difficulty: 1,
    figure: {
      alt: "A wrench fitted on a nut at its left end. Three equal downward force arrows are drawn on the handle: A closest to the nut, B at the middle of the handle, and C at the far end of the handle.",
      svg: "<svg viewBox=\"0 0 360 160\" xmlns=\"http://www.w3.org/2000/svg\" fill=\"none\" stroke=\"currentColor\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><rect x=\"78\" y=\"84\" width=\"256\" height=\"16\" rx=\"8\" fill=\"var(--sunken)\"/><circle cx=\"62\" cy=\"92\" r=\"25\" fill=\"var(--sunken)\"/><path d=\"M74 92 L68 102.4 L56 102.4 L50 92 L56 81.6 L68 81.6 Z\" fill=\"var(--surface)\"/><line x1=\"150\" y1=\"40\" x2=\"150\" y2=\"80\" stroke=\"var(--accent)\"/><path d=\"M144.5 70 L150 80 L155.5 70\" stroke=\"var(--accent)\"/><text x=\"150\" y=\"30\" text-anchor=\"middle\" fill=\"currentColor\" stroke=\"none\">A</text><line x1=\"230\" y1=\"40\" x2=\"230\" y2=\"80\" stroke=\"var(--accent)\"/><path d=\"M224.5 70 L230 80 L235.5 70\" stroke=\"var(--accent)\"/><text x=\"230\" y=\"30\" text-anchor=\"middle\" fill=\"currentColor\" stroke=\"none\">B</text><line x1=\"310\" y1=\"40\" x2=\"310\" y2=\"80\" stroke=\"var(--accent)\"/><path d=\"M304.5 70 L310 80 L315.5 70\" stroke=\"var(--accent)\"/><text x=\"310\" y=\"30\" text-anchor=\"middle\" fill=\"currentColor\" stroke=\"none\">C</text><text x=\"62\" y=\"140\" text-anchor=\"middle\" fill=\"var(--muted)\" stroke=\"none\" font-size=\"12\">nut</text></svg>",
    },
    question: "The same force can be applied to the wrench handle at point A, B or C, as shown. At which point does the force produce the greatest turning effect (torque) on the nut?",
    choices: ["Point A", "Point B", "Point C", "The torque is the same at all three points"],
    answer: 2,
    explanation:
      "Torque = force × distance from the pivot. Point C is farthest from the center of the nut, so the same force produces the most torque there.",
  },
  {
    id: "mc-062",
    subject: "mc",
    topic: "Forces & Motion",
    difficulty: 1,
    figure: {
      alt: "Four objects resting on the ground, each with a dot at its center of gravity. Object A is a tall, narrow block. Object B is a low, wide block. Object C is wide at the top and narrow at its base. Object D is a medium-size square block.",
      svg: "<svg viewBox=\"0 0 360 190\" xmlns=\"http://www.w3.org/2000/svg\" fill=\"none\" stroke=\"currentColor\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><line x1=\"15\" y1=\"150\" x2=\"345\" y2=\"150\" stroke=\"var(--line)\"/><rect x=\"30\" y=\"50\" width=\"30\" height=\"100\" fill=\"var(--sunken)\"/><circle cx=\"45\" cy=\"100\" r=\"3.5\" fill=\"var(--accent)\" stroke=\"none\"/><rect x=\"95\" y=\"114\" width=\"90\" height=\"36\" fill=\"var(--sunken)\"/><circle cx=\"140\" cy=\"132\" r=\"3.5\" fill=\"var(--accent)\" stroke=\"none\"/><path d=\"M215 150 L245 150 L260 70 L200 70 Z\" fill=\"var(--sunken)\"/><circle cx=\"230\" cy=\"105.5\" r=\"3.5\" fill=\"var(--accent)\" stroke=\"none\"/><rect x=\"285\" y=\"100\" width=\"50\" height=\"50\" fill=\"var(--sunken)\"/><circle cx=\"310\" cy=\"125\" r=\"3.5\" fill=\"var(--accent)\" stroke=\"none\"/><text x=\"45\" y=\"174\" text-anchor=\"middle\" fill=\"currentColor\" stroke=\"none\">A</text><text x=\"140\" y=\"174\" text-anchor=\"middle\" fill=\"currentColor\" stroke=\"none\">B</text><text x=\"230\" y=\"174\" text-anchor=\"middle\" fill=\"currentColor\" stroke=\"none\">C</text><text x=\"310\" y=\"174\" text-anchor=\"middle\" fill=\"currentColor\" stroke=\"none\">D</text><circle cx=\"112\" cy=\"22\" r=\"3.5\" fill=\"var(--accent)\" stroke=\"none\"/><text x=\"122\" y=\"26\" text-anchor=\"start\" fill=\"var(--muted)\" stroke=\"none\" font-size=\"12\">= center of gravity</text></svg>",
    },
    question: "The four solid objects in the figure weigh the same, and the dot marks each one's center of gravity. Which object is the hardest to tip over?",
    choices: ["Object A", "Object B", "Object C", "Object D"],
    answer: 1,
    explanation:
      "An object is most stable when its base is wide and its center of gravity is low, because it must be tilted farther before the center of gravity passes over the edge of the base. Object B has the widest base and the lowest center of gravity.",
  },
  {
    id: "mc-063",
    subject: "mc",
    topic: "Forces & Motion",
    difficulty: 2,
    figure: {
      alt: "A 10 kg box on a level surface. A 50 N force arrow points to the right and a 30 N force arrow points to the left.",
      svg: "<svg viewBox=\"0 0 360 160\" xmlns=\"http://www.w3.org/2000/svg\" fill=\"none\" stroke=\"currentColor\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><line x1=\"40\" y1=\"126\" x2=\"320\" y2=\"126\" stroke=\"var(--line)\"/><rect x=\"150\" y=\"76\" width=\"60\" height=\"50\" fill=\"var(--sunken)\"/><text x=\"180\" y=\"106\" text-anchor=\"middle\" fill=\"currentColor\" stroke=\"none\">10 kg</text><line x1=\"210\" y1=\"101\" x2=\"310\" y2=\"101\" stroke=\"var(--accent)\"/><path d=\"M300 106.5 L310 101 L300 95.5\" stroke=\"var(--accent)\"/><text x=\"262\" y=\"88\" text-anchor=\"middle\" fill=\"var(--accent)\" stroke=\"none\">50 N</text><line x1=\"150\" y1=\"101\" x2=\"90\" y2=\"101\" stroke=\"var(--accent)\"/><path d=\"M100 95.5 L90 101 L100 106.5\" stroke=\"var(--accent)\"/><text x=\"118\" y=\"88\" text-anchor=\"middle\" fill=\"var(--accent)\" stroke=\"none\">30 N</text></svg>",
    },
    question: "The box in the figure rests on a frictionless surface, and the two horizontal forces shown are the only forces acting along the surface. What is the acceleration of the box?",
    choices: ["2 m/s² to the right", "5 m/s² to the right", "8 m/s² to the right", "3 m/s² to the left"],
    answer: 0,
    explanation:
      "Net force = 50 − 30 = 20 N to the right. Acceleration = net force ÷ mass = 20 ÷ 10 = 2 m/s², in the direction of the larger force.",
  },
  {
    id: "mc-064",
    subject: "mc",
    topic: "Forces & Motion",
    difficulty: 2,
    figure: {
      alt: "Left: one spring hanging from a ceiling with a 10 lb weight on it, labeled as stretching 2 in. Right: two of the same springs joined end to end, hanging from the ceiling with a 10 lb weight at the bottom; the total stretch is marked as unknown.",
      svg: "<svg viewBox=\"0 0 360 215\" xmlns=\"http://www.w3.org/2000/svg\" fill=\"none\" stroke=\"currentColor\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><g stroke=\"var(--muted)\" stroke-width=\"1.25\"><line x1=\"54\" y1=\"18\" x2=\"61\" y2=\"11\"/><line x1=\"66\" y1=\"18\" x2=\"73\" y2=\"11\"/><line x1=\"78\" y1=\"18\" x2=\"85\" y2=\"11\"/><line x1=\"90\" y1=\"18\" x2=\"97\" y2=\"11\"/><line x1=\"102\" y1=\"18\" x2=\"109\" y2=\"11\"/><line x1=\"114\" y1=\"18\" x2=\"121\" y2=\"11\"/><line x1=\"126\" y1=\"18\" x2=\"133\" y2=\"11\"/><line x1=\"138\" y1=\"18\" x2=\"145\" y2=\"11\"/><line x1=\"150\" y1=\"18\" x2=\"157\" y2=\"11\"/><line x1=\"162\" y1=\"18\" x2=\"169\" y2=\"11\"/><line x1=\"174\" y1=\"18\" x2=\"181\" y2=\"11\"/><line x1=\"186\" y1=\"18\" x2=\"193\" y2=\"11\"/><line x1=\"198\" y1=\"18\" x2=\"205\" y2=\"11\"/><line x1=\"210\" y1=\"18\" x2=\"217\" y2=\"11\"/><line x1=\"222\" y1=\"18\" x2=\"229\" y2=\"11\"/><line x1=\"234\" y1=\"18\" x2=\"241\" y2=\"11\"/><line x1=\"246\" y1=\"18\" x2=\"253\" y2=\"11\"/><line x1=\"258\" y1=\"18\" x2=\"265\" y2=\"11\"/><line x1=\"270\" y1=\"18\" x2=\"277\" y2=\"11\"/><line x1=\"282\" y1=\"18\" x2=\"289\" y2=\"11\"/><line x1=\"294\" y1=\"18\" x2=\"301\" y2=\"11\"/></g><line x1=\"50\" y1=\"20\" x2=\"310\" y2=\"20\" stroke-width=\"3\"/><path d=\"M105 20 L105 26 L114 30.3 L96 38.9 L114 47.4 L96 56 L114 64.6 L96 73.1 L114 81.7 L105 86 L105 92\"/><rect x=\"81\" y=\"92\" width=\"48\" height=\"30\" fill=\"var(--sunken)\"/><text x=\"105\" y=\"112\" text-anchor=\"middle\" fill=\"currentColor\" stroke=\"none\">10 lb</text><text x=\"105\" y=\"146\" text-anchor=\"middle\" fill=\"var(--muted)\" stroke=\"none\" font-size=\"12\">stretch = 2 in</text><path d=\"M255 20 L255 26 L264 29.6 L246 36.7 L264 43.9 L246 51 L264 58.1 L246 65.3 L264 72.4 L255 76 L255 82\"/><path d=\"M255 82 L255 88 L264 91.6 L246 98.7 L264 105.9 L246 113 L264 120.1 L246 127.3 L264 134.4 L255 138 L255 144\"/><circle cx=\"255\" cy=\"82\" r=\"3\" fill=\"currentColor\" stroke=\"none\"/><rect x=\"231\" y=\"144\" width=\"48\" height=\"30\" fill=\"var(--sunken)\"/><text x=\"255\" y=\"164\" text-anchor=\"middle\" fill=\"currentColor\" stroke=\"none\">10 lb</text><text x=\"255\" y=\"198\" text-anchor=\"middle\" fill=\"var(--accent)\" stroke=\"none\" font-size=\"12\">stretch = ?</text></svg>",
    },
    question: "All three springs in the figure are identical, and their own weight can be ignored. How far in total does the pair of springs joined end to end stretch under the weight hanging from it?",
    choices: ["1 in", "2 in", "8 in", "4 in"],
    answer: 3,
    explanation:
      "Springs joined end to end each carry the full 10 lb, so each one stretches 2 in, just as the single spring does. The total stretch is 2 + 2 = 4 in.",
  },
  {
    id: "mc-065",
    subject: "mc",
    topic: "Forces & Motion",
    difficulty: 2,
    figure: {
      alt: "A seesaw balanced on a central fulcrum. On the left side are a 20 lb box 6 ft from the fulcrum and a 30 lb box 2 ft from the fulcrum. On the right side is a box of unknown weight 4 ft from the fulcrum.",
      svg: "<svg viewBox=\"0 0 360 226\" xmlns=\"http://www.w3.org/2000/svg\" fill=\"none\" stroke=\"currentColor\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><line x1=\"20\" y1=\"150\" x2=\"340\" y2=\"150\" stroke=\"var(--line)\"/><path d=\"M180 113 L164 150 L196 150 Z\" fill=\"var(--sunken)\"/><line x1=\"10\" y1=\"110\" x2=\"350\" y2=\"110\" stroke-width=\"5\"/><rect x=\"13\" y=\"71\" width=\"46\" height=\"36\" fill=\"var(--sunken)\"/><text x=\"36\" y=\"94\" text-anchor=\"middle\" fill=\"currentColor\" stroke=\"none\">20 lb</text><rect x=\"109\" y=\"71\" width=\"46\" height=\"36\" fill=\"var(--sunken)\"/><text x=\"132\" y=\"94\" text-anchor=\"middle\" fill=\"currentColor\" stroke=\"none\">30 lb</text><rect x=\"253\" y=\"71\" width=\"46\" height=\"36\" fill=\"var(--sunken)\" stroke=\"var(--accent)\"/><text x=\"276\" y=\"94\" text-anchor=\"middle\" fill=\"var(--accent)\" stroke=\"none\">?</text><g stroke=\"var(--muted)\" stroke-width=\"1.25\"><line x1=\"132\" y1=\"166\" x2=\"180\" y2=\"166\"/><line x1=\"132\" y1=\"160\" x2=\"132\" y2=\"172\"/><line x1=\"180\" y1=\"160\" x2=\"180\" y2=\"172\"/></g><text x=\"156\" y=\"184\" text-anchor=\"middle\" fill=\"var(--muted)\" stroke=\"none\" font-size=\"12\">2 ft</text><g stroke=\"var(--muted)\" stroke-width=\"1.25\"><line x1=\"180\" y1=\"166\" x2=\"276\" y2=\"166\"/><line x1=\"180\" y1=\"160\" x2=\"180\" y2=\"172\"/><line x1=\"276\" y1=\"160\" x2=\"276\" y2=\"172\"/></g><text x=\"228\" y=\"184\" text-anchor=\"middle\" fill=\"var(--muted)\" stroke=\"none\" font-size=\"12\">4 ft</text><g stroke=\"var(--muted)\" stroke-width=\"1.25\"><line x1=\"36\" y1=\"198\" x2=\"180\" y2=\"198\"/><line x1=\"36\" y1=\"192\" x2=\"36\" y2=\"204\"/><line x1=\"180\" y1=\"192\" x2=\"180\" y2=\"204\"/></g><text x=\"108\" y=\"216\" text-anchor=\"middle\" fill=\"var(--muted)\" stroke=\"none\" font-size=\"12\">6 ft</text></svg>",
    },
    question: "The seesaw in the figure is balanced. Ignoring the weight of the board, how heavy is the box marked with a question mark?",
    choices: ["30 lb", "45 lb", "50 lb", "75 lb"],
    answer: 1,
    explanation:
      "The turning effects on the two sides must be equal. Left side: 20 × 6 + 30 × 2 = 120 + 60 = 180. Right side: weight × 4 = 180, so the weight is 180 ÷ 4 = 45 lb.",
  },
  {
    id: "mc-066",
    subject: "mc",
    topic: "Forces & Motion",
    difficulty: 3,
    figure: {
      alt: "A horizontal beam resting on two supports, A under its left end and B under its right end. A 100 lb load sits on the beam 3 ft from support A and 7 ft from support B.",
      svg: "<svg viewBox=\"0 0 360 200\" xmlns=\"http://www.w3.org/2000/svg\" fill=\"none\" stroke=\"currentColor\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><line x1=\"20\" y1=\"135\" x2=\"340\" y2=\"135\" stroke=\"var(--line)\"/><path d=\"M50 93 L34 135 L66 135 Z\" fill=\"var(--sunken)\"/><path d=\"M310 93 L294 135 L326 135 Z\" fill=\"var(--sunken)\"/><line x1=\"40\" y1=\"90\" x2=\"320\" y2=\"90\" stroke-width=\"5\"/><rect x=\"100\" y=\"48\" width=\"56\" height=\"39\" fill=\"var(--sunken)\"/><text x=\"128\" y=\"72\" text-anchor=\"middle\" fill=\"currentColor\" stroke=\"none\">100 lb</text><text x=\"50\" y=\"154\" text-anchor=\"middle\" fill=\"currentColor\" stroke=\"none\">A</text><text x=\"310\" y=\"154\" text-anchor=\"middle\" fill=\"currentColor\" stroke=\"none\">B</text><g stroke=\"var(--muted)\" stroke-width=\"1.25\"><line x1=\"50\" y1=\"172\" x2=\"128\" y2=\"172\"/><line x1=\"50\" y1=\"166\" x2=\"50\" y2=\"178\"/><line x1=\"128\" y1=\"166\" x2=\"128\" y2=\"178\"/></g><text x=\"89\" y=\"190\" text-anchor=\"middle\" fill=\"var(--muted)\" stroke=\"none\" font-size=\"12\">3 ft</text><g stroke=\"var(--muted)\" stroke-width=\"1.25\"><line x1=\"128\" y1=\"172\" x2=\"310\" y2=\"172\"/><line x1=\"128\" y1=\"166\" x2=\"128\" y2=\"178\"/><line x1=\"310\" y1=\"166\" x2=\"310\" y2=\"178\"/></g><text x=\"219\" y=\"190\" text-anchor=\"middle\" fill=\"var(--muted)\" stroke=\"none\" font-size=\"12\">7 ft</text></svg>",
    },
    question: "A beam rests on supports A and B and carries the load shown. Ignoring the weight of the beam, how much of the load is carried by support B?",
    choices: ["30 lb", "50 lb", "70 lb", "100 lb"],
    answer: 0,
    explanation:
      "Take turning effects about support A: B × 10 = 100 × 3, so B carries 30 lb and A carries the other 70 lb. The support nearer the load always carries the larger share.",
  },
  {
    id: "mc-067",
    subject: "mc",
    topic: "Simple Machines",
    difficulty: 1,
    figure: {
      alt: "A horizontal bar with a fulcrum under its left end and a load resting on its right end. An upward effort arrow acts on the bar between the two, nearer the fulcrum.",
      svg: "<svg viewBox=\"0 0 360 185\" xmlns=\"http://www.w3.org/2000/svg\" fill=\"none\" stroke=\"currentColor\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><line x1=\"28\" y1=\"150\" x2=\"112\" y2=\"150\" stroke=\"var(--line)\"/><path d=\"M60 113 L44 150 L76 150 Z\" fill=\"var(--sunken)\"/><line x1=\"50\" y1=\"110\" x2=\"322\" y2=\"110\" stroke-width=\"5\"/><text x=\"60\" y=\"170\" text-anchor=\"middle\" fill=\"var(--muted)\" stroke=\"none\" font-size=\"12\">fulcrum</text><line x1=\"140\" y1=\"170\" x2=\"140\" y2=\"117\" stroke=\"var(--accent)\"/><path d=\"M145.5 127 L140 117 L134.5 127\" stroke=\"var(--accent)\"/><text x=\"151\" y=\"162\" text-anchor=\"start\" fill=\"var(--accent)\" stroke=\"none\">effort</text><rect x=\"272\" y=\"70\" width=\"48\" height=\"37\" fill=\"var(--sunken)\"/><text x=\"296\" y=\"93\" text-anchor=\"middle\" fill=\"currentColor\" stroke=\"none\">load</text></svg>",
    },
    question: "What class of lever is shown in the figure?",
    choices: ["First-class lever", "Second-class lever", "Third-class lever", "It is not a lever, because the fulcrum is at one end"],
    answer: 2,
    explanation:
      "When the effort is applied between the fulcrum and the load, the lever is third class. Tweezers and fishing rods work this way: the effort is larger than the load, but the load end moves farther and faster.",
  },
  {
    id: "mc-068",
    subject: "mc",
    topic: "Simple Machines",
    difficulty: 1,
    figure: {
      alt: "A long bar with a rock resting on its left end and a downward push arrow at its right end. Three possible fulcrum positions are marked under the bar: A near the rock, B at the middle of the bar, and C near the end that is pushed.",
      svg: "<svg viewBox=\"0 0 360 175\" xmlns=\"http://www.w3.org/2000/svg\" fill=\"none\" stroke=\"currentColor\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><line x1=\"20\" y1=\"140\" x2=\"340\" y2=\"140\" stroke=\"var(--line)\"/><path d=\"M115 103 L99 140 L131 140 Z\" fill=\"var(--sunken)\"/><path d=\"M185 103 L169 140 L201 140 Z\" fill=\"var(--sunken)\"/><path d=\"M255 103 L239 140 L271 140 Z\" fill=\"var(--sunken)\"/><line x1=\"28\" y1=\"100\" x2=\"334\" y2=\"100\" stroke-width=\"5\"/><rect x=\"30\" y=\"60\" width=\"50\" height=\"37\" fill=\"var(--sunken)\"/><text x=\"55\" y=\"83\" text-anchor=\"middle\" fill=\"currentColor\" stroke=\"none\">rock</text><line x1=\"320\" y1=\"42\" x2=\"320\" y2=\"92\" stroke=\"var(--accent)\"/><path d=\"M314.5 82 L320 92 L325.5 82\" stroke=\"var(--accent)\"/><text x=\"320\" y=\"32\" text-anchor=\"middle\" fill=\"var(--accent)\" stroke=\"none\">push</text><text x=\"115\" y=\"160\" text-anchor=\"middle\" fill=\"currentColor\" stroke=\"none\">A</text><text x=\"185\" y=\"160\" text-anchor=\"middle\" fill=\"currentColor\" stroke=\"none\">B</text><text x=\"255\" y=\"160\" text-anchor=\"middle\" fill=\"currentColor\" stroke=\"none\">C</text></svg>",
    },
    question: "A worker will push down on the right end of the bar to lift the rock. A single fulcrum will be placed under the bar at position A, B or C. Which position lets the worker lift the rock with the least force?",
    choices: ["Position A", "Position B", "Position C", "The force needed is the same at all three positions"],
    answer: 0,
    explanation:
      "Putting the fulcrum close to the load makes the load arm short and the effort arm long, which gives the greatest mechanical advantage. Position A is nearest the rock, so it needs the least force.",
  },
  {
    id: "mc-069",
    subject: "mc",
    topic: "Simple Machines",
    difficulty: 2,
    figure: {
      alt: "A 300 lb crate on a ramp that is 10 ft long and rises 2 ft. An arrow pushes the crate up along the ramp.",
      svg: "<svg viewBox=\"0 0 360 185\" xmlns=\"http://www.w3.org/2000/svg\" fill=\"none\" stroke=\"currentColor\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><line x1=\"15\" y1=\"165\" x2=\"345\" y2=\"165\" stroke=\"var(--line)\"/><path d=\"M30 165 L299.6 165 L299.6 111 Z\" fill=\"var(--sunken)\"/><path d=\"M150.9 140.8 L205.8 129.8 L199.9 100.4 L145 111.4 Z\" fill=\"var(--surface)\"/><text x=\"176.1\" y=\"124.5\" text-anchor=\"middle\" fill=\"currentColor\" stroke=\"none\" font-size=\"12\" transform=\"rotate(-11.3 176.1 124.5)\">300 lb</text><line x1=\"81\" y1=\"139.5\" x2=\"144.4\" y2=\"126.8\" stroke=\"var(--accent)\"/><path d=\"M135.6 134.2 L144.4 126.8 L133.5 123.4\" stroke=\"var(--accent)\"/><g stroke=\"var(--muted)\" stroke-width=\"1.25\"><line x1=\"21\" y1=\"119.9\" x2=\"290.6\" y2=\"65.9\"/><line x1=\"22.1\" y1=\"125.8\" x2=\"19.8\" y2=\"114\"/><line x1=\"291.8\" y1=\"71.8\" x2=\"289.4\" y2=\"60\"/></g><text x=\"154.2\" y=\"85.1\" text-anchor=\"middle\" fill=\"var(--muted)\" stroke=\"none\" font-size=\"12\" transform=\"rotate(-11.3 154.2 85.1)\">10 ft</text><g stroke=\"var(--muted)\" stroke-width=\"1.25\"><line x1=\"313.6\" y1=\"111\" x2=\"313.6\" y2=\"165\"/><line x1=\"307.6\" y1=\"111\" x2=\"319.6\" y2=\"111\"/><line x1=\"307.6\" y1=\"165\" x2=\"319.6\" y2=\"165\"/></g><text x=\"322.6\" y=\"142\" text-anchor=\"start\" fill=\"var(--muted)\" stroke=\"none\" font-size=\"12\">2 ft</text></svg>",
    },
    question: "Ignoring friction, how much force along the ramp is needed to push the crate up the ramp shown?",
    choices: ["30 lb", "60 lb", "150 lb", "600 lb"],
    answer: 1,
    explanation:
      "Mechanical advantage of a ramp = length ÷ height = 10 ÷ 2 = 5. Effort = load ÷ mechanical advantage = 300 ÷ 5 = 60 lb.",
  },
  {
    id: "mc-070",
    subject: "mc",
    topic: "Simple Machines",
    difficulty: 2,
    figure: {
      alt: "A wheel of radius 10 in fixed to an axle of radius 2 in. A 150 lb load hangs from a rope wound on the axle, and an effort arrow pulls down on a rope at the rim of the wheel on the opposite side.",
      svg: "<svg viewBox=\"0 0 360 215\" xmlns=\"http://www.w3.org/2000/svg\" fill=\"none\" stroke=\"currentColor\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><circle cx=\"130\" cy=\"92\" r=\"60\" fill=\"var(--sunken)\"/><circle cx=\"130\" cy=\"92\" r=\"12\" fill=\"var(--surface)\"/><circle cx=\"130\" cy=\"92\" r=\"2.5\" fill=\"currentColor\" stroke=\"none\"/><g stroke=\"var(--muted)\" stroke-width=\"1.25\"><line x1=\"130\" y1=\"92\" x2=\"179.1\" y2=\"57.6\"/><line x1=\"139.2\" y1=\"84.3\" x2=\"196\" y2=\"98\"/></g><text x=\"190\" y=\"52\" text-anchor=\"start\" fill=\"var(--muted)\" stroke=\"none\" font-size=\"12\">wheel radius 10 in</text><text x=\"201\" y=\"103\" text-anchor=\"start\" fill=\"var(--muted)\" stroke=\"none\" font-size=\"12\">axle radius 2 in</text><line x1=\"70\" y1=\"92\" x2=\"70\" y2=\"150\"/><line x1=\"70\" y1=\"150\" x2=\"70\" y2=\"186\" stroke=\"var(--accent)\"/><path d=\"M64.5 176 L70 186 L75.5 176\" stroke=\"var(--accent)\"/><text x=\"70\" y=\"205\" text-anchor=\"middle\" fill=\"var(--accent)\" stroke=\"none\">effort = ?</text><line x1=\"142\" y1=\"92\" x2=\"142\" y2=\"165\"/><rect x=\"115\" y=\"165\" width=\"54\" height=\"30\" fill=\"var(--surface)\"/><text x=\"142\" y=\"185\" text-anchor=\"middle\" fill=\"currentColor\" stroke=\"none\" font-size=\"12\">150 lb</text></svg>",
    },
    question: "The load hangs from a rope wound around the axle, and it is raised by pulling down on a rope wound around the wheel. Ignoring friction, what effort will hold the load steady?",
    choices: ["15 lb", "75 lb", "750 lb", "30 lb"],
    answer: 3,
    explanation:
      "Effort × wheel radius = load × axle radius: effort × 10 = 150 × 2 = 300, so effort = 30 lb. The mechanical advantage is 10 ÷ 2 = 5.",
  },
  {
    id: "mc-071",
    subject: "mc",
    topic: "Simple Machines",
    difficulty: 2,
    figure: {
      alt: "A lever on a fulcrum. The load sits 1 ft to the left of the fulcrum. The effort end, 5 ft to the right of the fulcrum, is pushed down 10 in.",
      svg: "<svg viewBox=\"0 0 360 198\" xmlns=\"http://www.w3.org/2000/svg\" fill=\"none\" stroke=\"currentColor\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><line x1=\"15\" y1=\"152\" x2=\"345\" y2=\"152\" stroke=\"var(--line)\"/><path d=\"M90 115 L74 152 L106 152 Z\" fill=\"var(--sunken)\"/><line x1=\"14\" y1=\"112\" x2=\"346\" y2=\"112\" stroke-width=\"5\"/><rect x=\"19\" y=\"75\" width=\"46\" height=\"34\" fill=\"var(--sunken)\"/><text x=\"42\" y=\"97\" text-anchor=\"middle\" fill=\"currentColor\" stroke=\"none\">load</text><line x1=\"330\" y1=\"50\" x2=\"330\" y2=\"104\" stroke=\"var(--accent)\"/><path d=\"M324.5 94 L330 104 L335.5 94\" stroke=\"var(--accent)\"/><text x=\"346\" y=\"38\" text-anchor=\"end\" fill=\"var(--accent)\" stroke=\"none\">pushed down 10 in</text><g stroke=\"var(--muted)\" stroke-width=\"1.25\"><line x1=\"42\" y1=\"170\" x2=\"90\" y2=\"170\"/><line x1=\"42\" y1=\"164\" x2=\"42\" y2=\"176\"/><line x1=\"90\" y1=\"164\" x2=\"90\" y2=\"176\"/></g><text x=\"66\" y=\"188\" text-anchor=\"middle\" fill=\"var(--muted)\" stroke=\"none\" font-size=\"12\">1 ft</text><g stroke=\"var(--muted)\" stroke-width=\"1.25\"><line x1=\"90\" y1=\"170\" x2=\"330\" y2=\"170\"/><line x1=\"90\" y1=\"164\" x2=\"90\" y2=\"176\"/><line x1=\"330\" y1=\"164\" x2=\"330\" y2=\"176\"/></g><text x=\"210\" y=\"188\" text-anchor=\"middle\" fill=\"var(--muted)\" stroke=\"none\" font-size=\"12\">5 ft</text></svg>",
    },
    question: "When the effort end of the lever in the figure is pushed down as shown, how far does the load rise?",
    choices: ["2 in", "5 in", "10 in", "50 in"],
    answer: 0,
    explanation:
      "The two ends of a lever move in proportion to their distances from the fulcrum. The load arm is 1 ft and the effort arm is 5 ft, so the load moves one-fifth as far as the effort: 10 ÷ 5 = 2 in.",
  },
  {
    id: "mc-072",
    subject: "mc",
    topic: "Simple Machines",
    difficulty: 3,
    figure: {
      alt: "A wheelbarrow with its wheel at the left. The center of the 120 lb load is 1 ft behind the wheel axle, and the handles, where the upward lifting force acts, are 3 ft farther back from the center of the load.",
      svg: "<svg viewBox=\"0 0 360 218\" xmlns=\"http://www.w3.org/2000/svg\" fill=\"none\" stroke=\"currentColor\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><line x1=\"15\" y1=\"172\" x2=\"345\" y2=\"172\" stroke=\"var(--line)\"/><g stroke=\"var(--line)\" stroke-width=\"1.25\" stroke-dasharray=\"4 4\"><line x1=\"125\" y1=\"142\" x2=\"125\" y2=\"184\"/><line x1=\"320\" y1=\"110\" x2=\"320\" y2=\"184\"/></g><circle cx=\"60\" cy=\"150\" r=\"22\" fill=\"var(--sunken)\"/><line x1=\"60\" y1=\"150\" x2=\"320\" y2=\"104\" stroke-width=\"3\"/><line x1=\"296\" y1=\"108.2\" x2=\"320\" y2=\"104\" stroke-width=\"6\"/><line x1=\"196\" y1=\"125.9\" x2=\"204\" y2=\"172\"/><path d=\"M70 100 L180 100 L158 132.7 L92 144.3 Z\" fill=\"var(--sunken)\"/><circle cx=\"60\" cy=\"150\" r=\"3\" fill=\"currentColor\" stroke=\"none\"/><text x=\"125\" y=\"124\" text-anchor=\"middle\" fill=\"currentColor\" stroke=\"none\">120 lb</text><line x1=\"320\" y1=\"96\" x2=\"320\" y2=\"52\" stroke=\"var(--accent)\"/><path d=\"M325.5 62 L320 52 L314.5 62\" stroke=\"var(--accent)\"/><text x=\"320\" y=\"40\" text-anchor=\"middle\" fill=\"var(--accent)\" stroke=\"none\">lift = ?</text><g stroke=\"var(--muted)\" stroke-width=\"1.25\"><line x1=\"60\" y1=\"190\" x2=\"125\" y2=\"190\"/><line x1=\"60\" y1=\"184\" x2=\"60\" y2=\"196\"/><line x1=\"125\" y1=\"184\" x2=\"125\" y2=\"196\"/></g><text x=\"92.5\" y=\"208\" text-anchor=\"middle\" fill=\"var(--muted)\" stroke=\"none\" font-size=\"12\">1 ft</text><g stroke=\"var(--muted)\" stroke-width=\"1.25\"><line x1=\"125\" y1=\"190\" x2=\"320\" y2=\"190\"/><line x1=\"125\" y1=\"184\" x2=\"125\" y2=\"196\"/><line x1=\"320\" y1=\"184\" x2=\"320\" y2=\"196\"/></g><text x=\"222.5\" y=\"208\" text-anchor=\"middle\" fill=\"var(--muted)\" stroke=\"none\" font-size=\"12\">3 ft</text></svg>",
    },
    question: "Ignoring the weight of the wheelbarrow itself, how much upward force on the handles is needed to hold up the load shown?",
    choices: ["40 lb", "90 lb", "30 lb", "480 lb"],
    answer: 2,
    explanation:
      "Both arms are measured from the fulcrum, which is the wheel axle. The load arm is 1 ft and the effort arm is 1 + 3 = 4 ft, so lift × 4 = 120 × 1 and the lift is 30 lb.",
  },
  {
    id: "mc-073",
    subject: "mc",
    topic: "Gears, Pulleys & Belts",
    difficulty: 2,
    figure: {
      alt: "Four meshed gears in a row, labeled A, B, C and D from left to right. A curved arrow shows gear A turning clockwise.",
      svg: "<svg viewBox=\"0 0 360 175\" xmlns=\"http://www.w3.org/2000/svg\" fill=\"none\" stroke=\"currentColor\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><path d=\"M90.7 95.9 L97.9 97.4 L97.9 102.6 L90.7 104.1 L89.3 109.3 L94.8 114.2 L92.2 118.7 L85.2 116.4 L81.4 120.2 L83.7 127.2 L79.2 129.8 L74.3 124.3 L69.1 125.7 L67.6 132.9 L62.4 132.9 L60.9 125.7 L55.7 124.3 L50.8 129.8 L46.3 127.2 L48.6 120.2 L44.8 116.4 L37.8 118.7 L35.2 114.2 L40.7 109.3 L39.3 104.1 L32.1 102.6 L32.1 97.4 L39.3 95.9 L40.7 90.7 L35.2 85.8 L37.8 81.3 L44.8 83.6 L48.6 79.8 L46.3 72.8 L50.8 70.2 L55.7 75.7 L60.9 74.3 L62.4 67.1 L67.6 67.1 L69.1 74.3 L74.3 75.7 L79.2 70.2 L83.7 72.8 L81.4 79.8 L85.2 83.6 L92.2 81.3 L94.8 85.8 L89.3 90.7 Z\" fill=\"var(--sunken)\"/><text x=\"65\" y=\"104.5\" text-anchor=\"middle\" fill=\"currentColor\" stroke=\"none\">A</text><path d=\"M100.4 111.4 L93.1 110.7 L92.3 105.8 L99.1 102.9 L99.1 97.1 L92.3 94.2 L93.1 89.3 L100.4 88.6 L102.2 83.1 L96.7 78.2 L99 73.7 L106.2 75.4 L109.6 70.7 L105.8 64.3 L109.3 60.8 L115.7 64.6 L120.4 61.2 L118.7 54 L123.2 51.7 L128.1 57.2 L133.6 55.4 L134.3 48.1 L139.2 47.3 L142.1 54.1 L147.9 54.1 L150.8 47.3 L155.7 48.1 L156.4 55.4 L161.9 57.2 L166.8 51.7 L171.3 54 L169.6 61.2 L174.3 64.6 L180.7 60.8 L184.2 64.3 L180.4 70.7 L183.8 75.4 L191 73.7 L193.3 78.2 L187.8 83.1 L189.6 88.6 L196.9 89.3 L197.7 94.2 L190.9 97.1 L190.9 102.9 L197.7 105.8 L196.9 110.7 L189.6 111.4 L187.8 116.9 L193.3 121.8 L191 126.3 L183.8 124.6 L180.4 129.3 L184.2 135.7 L180.7 139.2 L174.3 135.4 L169.6 138.8 L171.3 146 L166.8 148.3 L161.9 142.8 L156.4 144.6 L155.7 151.9 L150.8 152.7 L147.9 145.9 L142.1 145.9 L139.2 152.7 L134.3 151.9 L133.6 144.6 L128.1 142.8 L123.2 148.3 L118.7 146 L120.4 138.8 L115.7 135.4 L109.3 139.2 L105.8 135.7 L109.6 129.3 L106.2 124.6 L99 126.3 L96.7 121.8 L102.2 116.9 Z\" fill=\"var(--sunken)\"/><text x=\"145\" y=\"104.5\" text-anchor=\"middle\" fill=\"currentColor\" stroke=\"none\">B</text><path d=\"M199.4 103.9 L192.1 102.6 L192.1 97.4 L199.4 96.1 L201 91.1 L195.9 85.7 L199 81.5 L205.6 84.7 L209.9 81.6 L208.9 74.3 L213.9 72.7 L217.4 79.2 L222.6 79.2 L226.1 72.7 L231.1 74.3 L230.1 81.6 L234.4 84.7 L241 81.5 L244.1 85.7 L239 91.1 L240.6 96.1 L247.9 97.4 L247.9 102.6 L240.6 103.9 L239 108.9 L244.1 114.3 L241 118.5 L234.4 115.3 L230.1 118.4 L231.1 125.7 L226.1 127.3 L222.6 120.8 L217.4 120.8 L213.9 127.3 L208.9 125.7 L209.9 118.4 L205.6 115.3 L199 118.5 L195.9 114.3 L201 108.9 Z\" fill=\"var(--sunken)\"/><text x=\"220\" y=\"104.5\" text-anchor=\"middle\" fill=\"currentColor\" stroke=\"none\">C</text><path d=\"M250.8 111.1 L243.4 110.9 L242.4 105.9 L249.1 102.8 L249.1 97.2 L242.4 94.1 L243.4 89.1 L250.8 88.9 L252.9 83.7 L247.9 78.3 L250.7 74 L257.6 76.6 L261.6 72.6 L259 65.7 L263.3 62.9 L268.7 67.9 L273.9 65.8 L274.1 58.4 L279.1 57.4 L282.2 64.1 L287.8 64.1 L290.9 57.4 L295.9 58.4 L296.1 65.8 L301.3 67.9 L306.7 62.9 L311 65.7 L308.4 72.6 L312.4 76.6 L319.3 74 L322.1 78.3 L317.1 83.7 L319.2 88.9 L326.6 89.1 L327.6 94.1 L320.9 97.2 L320.9 102.8 L327.6 105.9 L326.6 110.9 L319.2 111.1 L317.1 116.3 L322.1 121.7 L319.3 126 L312.4 123.4 L308.4 127.4 L311 134.3 L306.7 137.1 L301.3 132.1 L296.1 134.2 L295.9 141.6 L290.9 142.6 L287.8 135.9 L282.2 135.9 L279.1 142.6 L274.1 141.6 L273.9 134.2 L268.7 132.1 L263.3 137.1 L259 134.3 L261.6 127.4 L257.6 123.4 L250.7 126 L247.9 121.7 L252.9 116.3 Z\" fill=\"var(--sunken)\"/><text x=\"285\" y=\"104.5\" text-anchor=\"middle\" fill=\"currentColor\" stroke=\"none\">D</text><path d=\"M28.6 79 A42 42 0 0 1 84.7 62.9\" stroke=\"var(--accent)\"/><path d=\"M76.8 54 L84.7 62.9 L74.1 64.6\" stroke=\"var(--accent)\"/></svg>",
    },
    question: "Gear A turns clockwise, as the arrow shows. Which of the other gears turn counterclockwise?",
    choices: ["Gear B only", "Gear C only", "Gears B, C and D", "Gears B and D"],
    answer: 3,
    explanation:
      "Each gear turns the opposite way to the gear it meshes with. A is clockwise, so B is counterclockwise, C is clockwise and D is counterclockwise.",
  },
  {
    id: "mc-074",
    subject: "mc",
    topic: "Gears, Pulleys & Belts",
    difficulty: 2,
    figure: {
      alt: "A large gear A with 24 teeth meshed with a small gear B with 8 teeth. A curved arrow shows gear A turning clockwise.",
      svg: "<svg viewBox=\"0 0 360 180\" xmlns=\"http://www.w3.org/2000/svg\" fill=\"none\" stroke=\"currentColor\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><path d=\"M173.8 97.6 L181 99.5 L181 104.5 L173.8 106.4 L173.1 112.2 L179.4 115.9 L178.2 120.7 L170.8 120.7 L168.5 126.1 L173.8 131.3 L171.3 135.6 L164.2 133.7 L160.6 138.4 L164.3 144.8 L160.8 148.3 L154.4 144.6 L149.7 148.2 L151.6 155.3 L147.3 157.8 L142.1 152.5 L136.7 154.8 L136.7 162.2 L131.9 163.4 L128.2 157.1 L122.4 157.8 L120.5 165 L115.5 165 L113.6 157.8 L107.8 157.1 L104.1 163.4 L99.3 162.2 L99.3 154.8 L93.9 152.5 L88.7 157.8 L84.4 155.3 L86.3 148.2 L81.6 144.6 L75.2 148.3 L71.7 144.8 L75.4 138.4 L71.8 133.7 L64.7 135.6 L62.2 131.3 L67.5 126.1 L65.2 120.7 L57.8 120.7 L56.6 115.9 L62.9 112.2 L62.2 106.4 L55 104.5 L55 99.5 L62.2 97.6 L62.9 91.8 L56.6 88.1 L57.8 83.3 L65.2 83.3 L67.5 77.9 L62.2 72.7 L64.7 68.4 L71.8 70.3 L75.4 65.6 L71.7 59.2 L75.2 55.7 L81.6 59.4 L86.3 55.8 L84.4 48.7 L88.7 46.2 L93.9 51.5 L99.3 49.2 L99.3 41.8 L104.1 40.6 L107.8 46.9 L113.6 46.2 L115.5 39 L120.5 39 L122.4 46.2 L128.2 46.9 L131.9 40.6 L136.7 41.8 L136.7 49.2 L142.1 51.5 L147.3 46.2 L151.6 48.7 L149.7 55.8 L154.4 59.4 L160.8 55.7 L164.3 59.2 L160.6 65.6 L164.2 70.3 L171.3 68.4 L173.8 72.7 L168.5 77.9 L170.8 83.3 L178.2 83.3 L179.4 88.1 L173.1 91.8 Z\" fill=\"var(--sunken)\"/><path d=\"M185.1 111.4 L177.9 113.2 L175.9 108.2 L182.2 104.5 L182.2 99.5 L175.9 95.8 L177.9 90.8 L185.1 92.6 L188.6 89.1 L186.8 81.9 L191.8 79.9 L195.5 86.2 L200.5 86.2 L204.2 79.9 L209.2 81.9 L207.4 89.1 L210.9 92.6 L218.1 90.8 L220.1 95.8 L213.8 99.5 L213.8 104.5 L220.1 108.2 L218.1 113.2 L210.9 111.4 L207.4 114.9 L209.2 122.1 L204.2 124.1 L200.5 117.8 L195.5 117.8 L191.8 124.1 L186.8 122.1 L188.6 114.9 Z\" fill=\"var(--sunken)\"/><text x=\"118\" y=\"98\" text-anchor=\"middle\" fill=\"currentColor\" stroke=\"none\">A</text><text x=\"118\" y=\"117\" text-anchor=\"middle\" fill=\"var(--muted)\" stroke=\"none\" font-size=\"12\">24 teeth</text><text x=\"198\" y=\"106.5\" text-anchor=\"middle\" fill=\"currentColor\" stroke=\"none\">B</text><text x=\"229\" y=\"106\" text-anchor=\"start\" fill=\"var(--muted)\" stroke=\"none\" font-size=\"12\">8 teeth</text><path d=\"M45.6 82.6 A75 75 0 0 1 94.8 30.7\" stroke=\"var(--accent)\"/><path d=\"M83.2 29.4 L94.8 30.7 L87.9 39.3\" stroke=\"var(--accent)\"/></svg>",
    },
    question: "Gear A drives gear B. While gear A makes 2 complete turns, how many turns does gear B make?",
    choices: ["2 turns", "3 turns", "6 turns", "Two-thirds of a turn"],
    answer: 2,
    explanation:
      "Gear A has 24 ÷ 8 = 3 times as many teeth, so gear B turns 3 times for every turn of gear A. In 2 turns of A, B makes 2 × 3 = 6 turns.",
  },
  {
    id: "mc-075",
    subject: "mc",
    topic: "Gears, Pulleys & Belts",
    difficulty: 2,
    figure: {
      alt: "Three pulleys in a row. Pulley A is joined to pulley B by an open belt that does not cross, and pulley B is joined to pulley C by a belt that is crossed between them. A curved arrow shows pulley A turning clockwise.",
      svg: "<svg viewBox=\"0 0 360 160\" xmlns=\"http://www.w3.org/2000/svg\" fill=\"none\" stroke=\"currentColor\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><circle cx=\"62\" cy=\"86\" r=\"28\" fill=\"var(--sunken)\"/><circle cx=\"62\" cy=\"86\" r=\"2.5\" fill=\"currentColor\" stroke=\"none\"/><circle cx=\"180\" cy=\"86\" r=\"28\" fill=\"var(--sunken)\"/><circle cx=\"180\" cy=\"86\" r=\"2.5\" fill=\"currentColor\" stroke=\"none\"/><circle cx=\"298\" cy=\"86\" r=\"28\" fill=\"var(--sunken)\"/><circle cx=\"298\" cy=\"86\" r=\"2.5\" fill=\"currentColor\" stroke=\"none\"/><line x1=\"62\" y1=\"114\" x2=\"180\" y2=\"114\"/><line x1=\"62\" y1=\"58\" x2=\"180\" y2=\"58\"/><line x1=\"193.3\" y1=\"110.6\" x2=\"284.7\" y2=\"61.4\"/><line x1=\"193.3\" y1=\"61.4\" x2=\"284.7\" y2=\"110.6\"/><path d=\"M47.9 80.9 A15 15 0 1 1 71.6 97.5\" stroke=\"var(--accent)\"/><path d=\"M82.1 90.2 L71.6 97.5 L71.3 87.9\" stroke=\"var(--accent)\"/><text x=\"62\" y=\"140\" text-anchor=\"middle\" fill=\"currentColor\" stroke=\"none\">A</text><text x=\"180\" y=\"140\" text-anchor=\"middle\" fill=\"currentColor\" stroke=\"none\">B</text><text x=\"298\" y=\"140\" text-anchor=\"middle\" fill=\"currentColor\" stroke=\"none\">C</text></svg>",
    },
    question: "Pulley A turns clockwise, as the arrow shows. Which way do pulleys B and C turn?",
    choices: ["Pulley B clockwise, pulley C counterclockwise", "Pulley B counterclockwise, pulley C clockwise", "Both pulleys clockwise", "Both pulleys counterclockwise"],
    answer: 0,
    explanation:
      "An open belt turns both of its pulleys the same way, so B turns clockwise like A. A crossed belt reverses the rotation, so C turns counterclockwise.",
  },
  {
    id: "mc-076",
    subject: "mc",
    topic: "Gears, Pulleys & Belts",
    difficulty: 1,
    figure: {
      alt: "A single belt wrapped around three pulleys: pulley A with a 12 in diameter, pulley B with a 4 in diameter, and pulley C with an 8 in diameter.",
      svg: "<svg viewBox=\"0 0 360 180\" xmlns=\"http://www.w3.org/2000/svg\" fill=\"none\" stroke=\"currentColor\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><circle cx=\"82\" cy=\"100\" r=\"42\" fill=\"var(--sunken)\"/><circle cx=\"246\" cy=\"52\" r=\"14\" fill=\"var(--sunken)\"/><circle cx=\"262\" cy=\"134\" r=\"28\" fill=\"var(--sunken)\"/><line x1=\"77\" y1=\"58.3\" x2=\"244.3\" y2=\"38.1\"/><line x1=\"259.1\" y1=\"47.1\" x2=\"288.2\" y2=\"124.1\"/><line x1=\"258.9\" y1=\"161.8\" x2=\"77.4\" y2=\"141.7\"/><text x=\"82\" y=\"104.5\" text-anchor=\"middle\" fill=\"currentColor\" stroke=\"none\">A</text><text x=\"246\" y=\"56.5\" text-anchor=\"middle\" fill=\"currentColor\" stroke=\"none\">B</text><text x=\"262\" y=\"138.5\" text-anchor=\"middle\" fill=\"currentColor\" stroke=\"none\">C</text><text x=\"82\" y=\"166\" text-anchor=\"middle\" fill=\"var(--muted)\" stroke=\"none\" font-size=\"12\">12 in</text><text x=\"270\" y=\"56\" text-anchor=\"start\" fill=\"var(--muted)\" stroke=\"none\" font-size=\"12\">4 in</text><text x=\"300\" y=\"138\" text-anchor=\"start\" fill=\"var(--muted)\" stroke=\"none\" font-size=\"12\">8 in</text></svg>",
    },
    question: "One belt runs around all three pulleys without slipping. The measurement beside each pulley is its diameter. Which pulley turns at the highest rpm?",
    choices: ["Pulley A", "Pulley B", "Pulley C", "All three turn at the same rpm"],
    answer: 1,
    explanation:
      "The belt moves at one speed, so the rim of every pulley moves at that same speed. The smallest pulley has the shortest rim, so it must make the most turns per minute: pulley B.",
  },
  {
    id: "mc-077",
    subject: "mc",
    topic: "Gears, Pulleys & Belts",
    difficulty: 2,
    figure: {
      alt: "A rope is tied to the ceiling, runs down and under a movable pulley that carries the load, then up and over a pulley fixed to the ceiling, and down to the free end, which is pulled downward.",
      svg: "<svg viewBox=\"0 0 360 212\" xmlns=\"http://www.w3.org/2000/svg\" fill=\"none\" stroke=\"currentColor\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><g stroke=\"var(--muted)\" stroke-width=\"1.25\"><line x1=\"104\" y1=\"20\" x2=\"111\" y2=\"13\"/><line x1=\"116\" y1=\"20\" x2=\"123\" y2=\"13\"/><line x1=\"128\" y1=\"20\" x2=\"135\" y2=\"13\"/><line x1=\"140\" y1=\"20\" x2=\"147\" y2=\"13\"/><line x1=\"152\" y1=\"20\" x2=\"159\" y2=\"13\"/><line x1=\"164\" y1=\"20\" x2=\"171\" y2=\"13\"/><line x1=\"176\" y1=\"20\" x2=\"183\" y2=\"13\"/><line x1=\"188\" y1=\"20\" x2=\"195\" y2=\"13\"/><line x1=\"200\" y1=\"20\" x2=\"207\" y2=\"13\"/><line x1=\"212\" y1=\"20\" x2=\"219\" y2=\"13\"/><line x1=\"224\" y1=\"20\" x2=\"231\" y2=\"13\"/><line x1=\"236\" y1=\"20\" x2=\"243\" y2=\"13\"/><line x1=\"248\" y1=\"20\" x2=\"255\" y2=\"13\"/></g><line x1=\"100\" y1=\"22\" x2=\"260\" y2=\"22\" stroke-width=\"3\"/><line x1=\"142\" y1=\"22\" x2=\"142\" y2=\"136\"/><line x1=\"178\" y1=\"136\" x2=\"178\" y2=\"58\"/><line x1=\"214\" y1=\"58\" x2=\"214\" y2=\"104\"/><line x1=\"214\" y1=\"104\" x2=\"214\" y2=\"138\" stroke=\"var(--accent)\"/><path d=\"M208.5 128 L214 138 L219.5 128\" stroke=\"var(--accent)\"/><text x=\"225\" y=\"132\" text-anchor=\"start\" fill=\"var(--accent)\" stroke=\"none\">pull</text><circle cx=\"160\" cy=\"136\" r=\"18\" fill=\"var(--sunken)\"/><circle cx=\"160\" cy=\"136\" r=\"2.5\" fill=\"currentColor\" stroke=\"none\"/><circle cx=\"196\" cy=\"58\" r=\"18\" fill=\"var(--sunken)\"/><circle cx=\"196\" cy=\"58\" r=\"2.5\" fill=\"currentColor\" stroke=\"none\"/><line x1=\"196\" y1=\"22\" x2=\"196\" y2=\"58\"/><line x1=\"160\" y1=\"136\" x2=\"160\" y2=\"170\"/><rect x=\"134\" y=\"170\" width=\"52\" height=\"30\" fill=\"var(--sunken)\"/><text x=\"160\" y=\"190\" text-anchor=\"middle\" fill=\"currentColor\" stroke=\"none\">load</text></svg>",
    },
    question: "Ignoring friction, how much rope must be pulled through at the free end to raise the load 3 ft with the pulley system shown?",
    choices: ["1.5 ft", "3 ft", "9 ft", "6 ft"],
    answer: 3,
    explanation:
      "Two rope segments support the movable pulley and its load, so the mechanical advantage is 2. Each of those two segments must get 3 ft shorter, so 2 × 3 = 6 ft of rope is pulled through.",
  },
  {
    id: "mc-078",
    subject: "mc",
    topic: "Gears, Pulleys & Belts",
    difficulty: 3,
    figure: {
      alt: "A block and tackle with two pulleys fixed to the ceiling and two movable pulleys joined by a bar that carries a 480 lb load. One end of the rope is tied to the ceiling; the rope passes under a movable pulley, over a fixed pulley, under the second movable pulley and over the second fixed pulley, so 4 rope segments run up from the movable pulleys. The free end hangs down from the last fixed pulley and is pulled downward.",
      svg: "<svg viewBox=\"0 0 360 242\" xmlns=\"http://www.w3.org/2000/svg\" fill=\"none\" stroke=\"currentColor\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><g stroke=\"var(--muted)\" stroke-width=\"1.25\"><line x1=\"64\" y1=\"20\" x2=\"71\" y2=\"13\"/><line x1=\"76\" y1=\"20\" x2=\"83\" y2=\"13\"/><line x1=\"88\" y1=\"20\" x2=\"95\" y2=\"13\"/><line x1=\"100\" y1=\"20\" x2=\"107\" y2=\"13\"/><line x1=\"112\" y1=\"20\" x2=\"119\" y2=\"13\"/><line x1=\"124\" y1=\"20\" x2=\"131\" y2=\"13\"/><line x1=\"136\" y1=\"20\" x2=\"143\" y2=\"13\"/><line x1=\"148\" y1=\"20\" x2=\"155\" y2=\"13\"/><line x1=\"160\" y1=\"20\" x2=\"167\" y2=\"13\"/><line x1=\"172\" y1=\"20\" x2=\"179\" y2=\"13\"/><line x1=\"184\" y1=\"20\" x2=\"191\" y2=\"13\"/><line x1=\"196\" y1=\"20\" x2=\"203\" y2=\"13\"/><line x1=\"208\" y1=\"20\" x2=\"215\" y2=\"13\"/><line x1=\"220\" y1=\"20\" x2=\"227\" y2=\"13\"/><line x1=\"232\" y1=\"20\" x2=\"239\" y2=\"13\"/><line x1=\"244\" y1=\"20\" x2=\"251\" y2=\"13\"/></g><line x1=\"60\" y1=\"22\" x2=\"260\" y2=\"22\" stroke-width=\"3\"/><line x1=\"95\" y1=\"22\" x2=\"95\" y2=\"150\"/><line x1=\"125\" y1=\"150\" x2=\"125\" y2=\"58\"/><line x1=\"155\" y1=\"58\" x2=\"155\" y2=\"150\"/><line x1=\"185\" y1=\"150\" x2=\"185\" y2=\"58\"/><line x1=\"215\" y1=\"58\" x2=\"215\" y2=\"106\"/><line x1=\"215\" y1=\"106\" x2=\"215\" y2=\"142\" stroke=\"var(--accent)\"/><path d=\"M209.5 132 L215 142 L220.5 132\" stroke=\"var(--accent)\"/><text x=\"226\" y=\"136\" text-anchor=\"start\" fill=\"var(--accent)\" stroke=\"none\">pull = ?</text><circle cx=\"110\" cy=\"150\" r=\"15\" fill=\"var(--sunken)\"/><circle cx=\"110\" cy=\"150\" r=\"2.5\" fill=\"currentColor\" stroke=\"none\"/><circle cx=\"170\" cy=\"150\" r=\"15\" fill=\"var(--sunken)\"/><circle cx=\"170\" cy=\"150\" r=\"2.5\" fill=\"currentColor\" stroke=\"none\"/><circle cx=\"140\" cy=\"58\" r=\"15\" fill=\"var(--sunken)\"/><circle cx=\"140\" cy=\"58\" r=\"2.5\" fill=\"currentColor\" stroke=\"none\"/><circle cx=\"200\" cy=\"58\" r=\"15\" fill=\"var(--sunken)\"/><circle cx=\"200\" cy=\"58\" r=\"2.5\" fill=\"currentColor\" stroke=\"none\"/><line x1=\"140\" y1=\"22\" x2=\"140\" y2=\"58\"/><line x1=\"200\" y1=\"22\" x2=\"200\" y2=\"58\"/><line x1=\"110\" y1=\"150\" x2=\"110\" y2=\"184\"/><line x1=\"170\" y1=\"150\" x2=\"170\" y2=\"184\"/><line x1=\"104\" y1=\"184\" x2=\"176\" y2=\"184\" stroke-width=\"4\"/><line x1=\"140\" y1=\"184\" x2=\"140\" y2=\"198\"/><rect x=\"108\" y=\"198\" width=\"64\" height=\"32\" fill=\"var(--sunken)\"/><text x=\"140\" y=\"219\" text-anchor=\"middle\" fill=\"currentColor\" stroke=\"none\">480 lb</text></svg>",
    },
    question: "Ignoring friction and the weight of the pulleys, what pull on the free end of the rope will hold the load shown?",
    choices: ["96 lb", "120 lb", "160 lb", "240 lb"],
    answer: 1,
    explanation:
      "Count the rope segments that hold up the lower (movable) pulleys: there are 4. The strand being pulled down comes off a fixed pulley, so it does not count. Pull = 480 ÷ 4 = 120 lb.",
  },
  {
    id: "mc-079",
    subject: "mc",
    topic: "Fluids & Pressure",
    difficulty: 2,
    figure: {
      alt: "A hydraulic system with two connected cylinders. A 40 lb force pushes down on a small piston with an area of 4 in². The large piston has an area of 20 in², and the upward force on it is unknown.",
      svg: "<svg viewBox=\"0 0 360 215\" xmlns=\"http://www.w3.org/2000/svg\" fill=\"none\" stroke=\"currentColor\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><path d=\"M70 105 L110 105 L110 155 L210 155 L210 105 L310 105 L310 185 L70 185 Z\" fill=\"var(--sunken)\" stroke=\"none\"/><path d=\"M70 60 L70 185 L310 185 L310 60\"/><path d=\"M110 60 L110 155 L210 155 L210 60\"/><rect x=\"71\" y=\"93\" width=\"38\" height=\"12\" fill=\"var(--surface)\"/><line x1=\"90\" y1=\"93\" x2=\"90\" y2=\"74\" stroke-width=\"4\"/><rect x=\"211\" y=\"93\" width=\"98\" height=\"12\" fill=\"var(--surface)\"/><line x1=\"260\" y1=\"93\" x2=\"260\" y2=\"74\" stroke-width=\"4\"/><line x1=\"90\" y1=\"32\" x2=\"90\" y2=\"68\" stroke=\"currentColor\"/><path d=\"M84.5 58 L90 68 L95.5 58\" stroke=\"currentColor\"/><text x=\"90\" y=\"22\" text-anchor=\"middle\" fill=\"currentColor\" stroke=\"none\">40 lb</text><line x1=\"260\" y1=\"68\" x2=\"260\" y2=\"32\" stroke=\"var(--accent)\"/><path d=\"M265.5 42 L260 32 L254.5 42\" stroke=\"var(--accent)\"/><text x=\"260\" y=\"22\" text-anchor=\"middle\" fill=\"var(--accent)\" stroke=\"none\">force = ?</text><text x=\"90\" y=\"205\" text-anchor=\"middle\" fill=\"var(--muted)\" stroke=\"none\" font-size=\"12\">area 4 in²</text><text x=\"260\" y=\"205\" text-anchor=\"middle\" fill=\"var(--muted)\" stroke=\"none\" font-size=\"12\">area 20 in²</text></svg>",
    },
    question: "The hydraulic system in the figure is filled with oil. Ignoring friction, how much force does the oil exert on the large piston?",
    choices: ["8 lb", "160 lb", "800 lb", "200 lb"],
    answer: 3,
    explanation:
      "Pressure under the small piston = force ÷ area = 40 ÷ 4 = 10 lb per square inch. The same pressure acts on the large piston, so its force = 10 × 20 = 200 lb.",
  },
  {
    id: "mc-080",
    subject: "mc",
    topic: "Fluids & Pressure",
    difficulty: 1,
    figure: {
      alt: "An open tank of water with three points marked in the water: A just below the surface, B about halfway down, and C near the bottom.",
      svg: "<svg viewBox=\"0 0 360 190\" xmlns=\"http://www.w3.org/2000/svg\" fill=\"none\" stroke=\"currentColor\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><rect x=\"71\" y=\"50\" width=\"218\" height=\"120\" fill=\"var(--sunken)\" stroke=\"none\"/><line x1=\"70\" y1=\"50\" x2=\"290\" y2=\"50\" stroke-width=\"1.25\"/><path d=\"M70 25 L70 170 L290 170 L290 25\"/><circle cx=\"115\" cy=\"70\" r=\"4\" fill=\"var(--accent)\" stroke=\"none\"/><text x=\"126\" y=\"74.5\" text-anchor=\"start\" fill=\"currentColor\" stroke=\"none\">A</text><circle cx=\"180\" cy=\"108\" r=\"4\" fill=\"var(--accent)\" stroke=\"none\"/><text x=\"191\" y=\"112.5\" text-anchor=\"start\" fill=\"currentColor\" stroke=\"none\">B</text><circle cx=\"245\" cy=\"150\" r=\"4\" fill=\"var(--accent)\" stroke=\"none\"/><text x=\"256\" y=\"154.5\" text-anchor=\"start\" fill=\"currentColor\" stroke=\"none\">C</text><text x=\"100\" y=\"155\" text-anchor=\"middle\" fill=\"var(--muted)\" stroke=\"none\" font-size=\"12\">water</text></svg>",
    },
    question: "At which labeled point in the open tank of water is the water pressure greatest?",
    choices: ["Point A", "Point B", "Point C", "The pressure is the same at all three points"],
    answer: 2,
    explanation:
      "Pressure in a liquid at rest depends on depth: the deeper the point, the more water is pressing down from above. Point C is the deepest, so the pressure is greatest there.",
  },
  {
    id: "mc-081",
    subject: "mc",
    topic: "Fluids & Pressure",
    difficulty: 2,
    figure: {
      alt: "Two open tanks of water standing side by side. Tank A is wide and tank B is narrow. The water is 4 ft deep in both tanks.",
      svg: "<svg viewBox=\"0 0 360 202\" xmlns=\"http://www.w3.org/2000/svg\" fill=\"none\" stroke=\"currentColor\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><line x1=\"15\" y1=\"170\" x2=\"345\" y2=\"170\" stroke=\"var(--line)\"/><rect x=\"41\" y=\"80\" width=\"148\" height=\"90\" fill=\"var(--sunken)\" stroke=\"none\"/><line x1=\"40\" y1=\"80\" x2=\"190\" y2=\"80\" stroke-width=\"1.25\"/><path d=\"M40 45 L40 170 L190 170 L190 45\"/><rect x=\"251\" y=\"80\" width=\"48\" height=\"90\" fill=\"var(--sunken)\" stroke=\"none\"/><line x1=\"250\" y1=\"80\" x2=\"300\" y2=\"80\" stroke-width=\"1.25\"/><path d=\"M250 45 L250 170 L300 170 L300 45\"/><g stroke=\"var(--muted)\" stroke-width=\"1.25\"><line x1=\"206\" y1=\"80\" x2=\"206\" y2=\"170\"/><line x1=\"200\" y1=\"80\" x2=\"212\" y2=\"80\"/><line x1=\"200\" y1=\"170\" x2=\"212\" y2=\"170\"/></g><text x=\"215\" y=\"129\" text-anchor=\"start\" fill=\"var(--muted)\" stroke=\"none\" font-size=\"12\">4 ft</text><g stroke=\"var(--muted)\" stroke-width=\"1.25\"><line x1=\"316\" y1=\"80\" x2=\"316\" y2=\"170\"/><line x1=\"310\" y1=\"80\" x2=\"322\" y2=\"80\"/><line x1=\"310\" y1=\"170\" x2=\"322\" y2=\"170\"/></g><text x=\"325\" y=\"129\" text-anchor=\"start\" fill=\"var(--muted)\" stroke=\"none\" font-size=\"12\">4 ft</text><text x=\"115\" y=\"192\" text-anchor=\"middle\" fill=\"currentColor\" stroke=\"none\">Tank A</text><text x=\"275\" y=\"192\" text-anchor=\"middle\" fill=\"currentColor\" stroke=\"none\">Tank B</text></svg>",
    },
    question: "Both tanks hold fresh water to the depth shown. How does the water pressure on the bottom of tank A compare with the water pressure on the bottom of tank B?",
    choices: ["It is the same in both tanks", "It is greater in tank A, because tank A holds more water", "It is greater in tank B, because the water is squeezed into a narrower tank", "It is greater in tank A, because its bottom has a larger area"],
    answer: 0,
    explanation:
      "Pressure in a liquid depends on its depth and density, not on the width or shape of the container. Both tanks hold water 4 ft deep, so the pressure on the bottom is the same; the wide tank's bottom feels more total force only because it has more area.",
  },
  {
    id: "mc-082",
    subject: "mc",
    topic: "Fluids & Pressure",
    difficulty: 3,
    figure: {
      alt: "A horizontal pipe that narrows from a wide section to a narrow section. The wide section has a cross-sectional area of 6 in² and the water in it moves at 2 ft/s. The narrow section has an area of 2 in² and the speed there is unknown.",
      svg: "<svg viewBox=\"0 0 360 165\" xmlns=\"http://www.w3.org/2000/svg\" fill=\"none\" stroke=\"currentColor\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><path d=\"M20 72 L150 72 L200 92 L340 92 L340 112 L200 112 L150 132 L20 132 Z\" fill=\"var(--sunken)\" stroke=\"none\"/><path d=\"M20 72 L150 72 L200 92 L340 92\"/><path d=\"M20 132 L150 132 L200 112 L340 112\"/><line x1=\"45\" y1=\"102\" x2=\"120\" y2=\"102\" stroke=\"currentColor\"/><path d=\"M110 107.5 L120 102 L110 96.5\" stroke=\"currentColor\"/><line x1=\"235\" y1=\"102\" x2=\"315\" y2=\"102\" stroke=\"var(--accent)\"/><path d=\"M305 107.5 L315 102 L305 96.5\" stroke=\"var(--accent)\"/><text x=\"85\" y=\"36\" text-anchor=\"middle\" fill=\"var(--muted)\" stroke=\"none\" font-size=\"12\">area 6 in²</text><text x=\"85\" y=\"54\" text-anchor=\"middle\" fill=\"currentColor\" stroke=\"none\">speed 2 ft/s</text><text x=\"270\" y=\"56\" text-anchor=\"middle\" fill=\"var(--muted)\" stroke=\"none\" font-size=\"12\">area 2 in²</text><text x=\"270\" y=\"74\" text-anchor=\"middle\" fill=\"var(--accent)\" stroke=\"none\">speed = ?</text></svg>",
    },
    question: "Water flows steadily through the pipe in the figure and fills it completely. How fast does the water move in the narrow section?",
    choices: ["2 ft/s", "6 ft/s", "4 ft/s", "12 ft/s"],
    answer: 1,
    explanation:
      "The same volume of water must pass every point each second, so area × speed stays constant: 6 × 2 = 2 × speed. Speed = 12 ÷ 2 = 6 ft/s; one-third of the area means three times the speed.",
  },
  {
    id: "mc-083",
    subject: "mc",
    topic: "Fluids & Pressure",
    difficulty: 1,
    figure: {
      alt: "Three blocks of equal size floating in a tank of water. Block A floats high, with only a small part of it under water. Block B floats half under water. Block C floats low, with almost all of it under water.",
      svg: "<svg viewBox=\"0 0 360 190\" xmlns=\"http://www.w3.org/2000/svg\" fill=\"none\" stroke=\"currentColor\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><rect x=\"31\" y=\"90\" width=\"298\" height=\"85\" fill=\"var(--sunken)\" stroke=\"none\"/><line x1=\"30\" y1=\"90\" x2=\"330\" y2=\"90\" stroke-width=\"1.25\"/><path d=\"M30 30 L30 175 L330 175 L330 30\"/><rect x=\"60\" y=\"48\" width=\"50\" height=\"50\" fill=\"var(--surface)\"/><line x1=\"61\" y1=\"90\" x2=\"109\" y2=\"90\" stroke=\"var(--line)\" stroke-width=\"1.25\"/><text x=\"85\" y=\"39\" text-anchor=\"middle\" fill=\"currentColor\" stroke=\"none\">A</text><rect x=\"155\" y=\"65\" width=\"50\" height=\"50\" fill=\"var(--surface)\"/><line x1=\"156\" y1=\"90\" x2=\"204\" y2=\"90\" stroke=\"var(--line)\" stroke-width=\"1.25\"/><text x=\"180\" y=\"56\" text-anchor=\"middle\" fill=\"currentColor\" stroke=\"none\">B</text><rect x=\"250\" y=\"84\" width=\"50\" height=\"50\" fill=\"var(--surface)\"/><line x1=\"251\" y1=\"90\" x2=\"299\" y2=\"90\" stroke=\"var(--line)\" stroke-width=\"1.25\"/><text x=\"275\" y=\"75\" text-anchor=\"middle\" fill=\"currentColor\" stroke=\"none\">C</text></svg>",
    },
    question: "Three solid blocks of the same size float in water as shown. Which block is made of the densest material?",
    choices: ["Block A", "Block B", "Block C", "They all have the same density, because all three float"],
    answer: 2,
    explanation:
      "A floating block sinks until it has displaced its own weight of water, so the denser (heavier) a block of a given size is, the lower it rides. Block C floats lowest, so it is the densest.",
  },
  {
    id: "mc-084",
    subject: "mc",
    topic: "Fluids & Pressure",
    difficulty: 2,
    figure: {
      alt: "Two identical open tanks, A and B, joined near the bottom by a pipe with a closed valve. The water is 6 ft deep in tank A and 2 ft deep in tank B.",
      svg: "<svg viewBox=\"0 0 360 200\" xmlns=\"http://www.w3.org/2000/svg\" fill=\"none\" stroke=\"currentColor\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><rect x=\"71\" y=\"50\" width=\"78\" height=\"120\" fill=\"var(--sunken)\" stroke=\"none\"/><rect x=\"216\" y=\"130\" width=\"78\" height=\"40\" fill=\"var(--sunken)\" stroke=\"none\"/><rect x=\"149\" y=\"155\" width=\"67\" height=\"10\" fill=\"var(--sunken)\" stroke=\"none\"/><line x1=\"70\" y1=\"50\" x2=\"150\" y2=\"50\" stroke-width=\"1.25\"/><line x1=\"215\" y1=\"130\" x2=\"295\" y2=\"130\" stroke-width=\"1.25\"/><path d=\"M150 35 L150 155 L172 155 M150 170 L150 165 L172 165 M150 170 L70 170 L70 35\"/><path d=\"M215 35 L215 155 L192 155 M215 170 L215 165 L192 165 M215 170 L295 170 L295 35\"/><path d=\"M172 152 L172 168 L192 152 L192 168 Z\" fill=\"var(--surface)\"/><line x1=\"182\" y1=\"160\" x2=\"182\" y2=\"145\"/><line x1=\"175\" y1=\"145\" x2=\"189\" y2=\"145\"/><g stroke=\"var(--muted)\" stroke-width=\"1.25\"><line x1=\"56\" y1=\"50\" x2=\"56\" y2=\"170\"/><line x1=\"50\" y1=\"50\" x2=\"62\" y2=\"50\"/><line x1=\"50\" y1=\"170\" x2=\"62\" y2=\"170\"/></g><text x=\"47\" y=\"114\" text-anchor=\"end\" fill=\"var(--muted)\" stroke=\"none\" font-size=\"12\">6 ft</text><g stroke=\"var(--muted)\" stroke-width=\"1.25\"><line x1=\"309\" y1=\"130\" x2=\"309\" y2=\"170\"/><line x1=\"303\" y1=\"130\" x2=\"315\" y2=\"130\"/><line x1=\"303\" y1=\"170\" x2=\"315\" y2=\"170\"/></g><text x=\"318\" y=\"154\" text-anchor=\"start\" fill=\"var(--muted)\" stroke=\"none\" font-size=\"12\">2 ft</text><text x=\"110\" y=\"25\" text-anchor=\"middle\" fill=\"currentColor\" stroke=\"none\">A</text><text x=\"255\" y=\"25\" text-anchor=\"middle\" fill=\"currentColor\" stroke=\"none\">B</text><text x=\"182\" y=\"190\" text-anchor=\"middle\" fill=\"var(--muted)\" stroke=\"none\" font-size=\"12\">closed valve</text></svg>",
    },
    question: "The two tanks in the figure are identical. The valve is opened and the water is left until it stops flowing. Ignoring the water in the pipe, how deep is the water in each tank?",
    choices: ["6 ft in tank A and 2 ft in tank B", "2 ft in tank A and 6 ft in tank B", "0 ft in tank A and 8 ft in tank B", "4 ft in each tank"],
    answer: 3,
    explanation:
      "Water flows from the tank with the higher level until the two levels are equal, because only then are the pressures at the two ends of the pipe the same. The total of 6 + 2 = 8 ft is shared equally by the two identical tanks: 4 ft each.",
  },
  {
    id: "mc-085",
    subject: "mc",
    topic: "Work, Energy & Power",
    difficulty: 1,
    figure: {
      alt: "A pendulum hanging from a ceiling, with four positions of the bob marked along its swing: A at the highest point on the left, B partway down on the left, C at the lowest point directly below the pivot, and D partway up on the right, lower than A.",
      svg: "<svg viewBox=\"0 0 360 190\" xmlns=\"http://www.w3.org/2000/svg\" fill=\"none\" stroke=\"currentColor\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><g stroke=\"var(--muted)\" stroke-width=\"1.25\"><line x1=\"134\" y1=\"22\" x2=\"141\" y2=\"15\"/><line x1=\"146\" y1=\"22\" x2=\"153\" y2=\"15\"/><line x1=\"158\" y1=\"22\" x2=\"165\" y2=\"15\"/><line x1=\"170\" y1=\"22\" x2=\"177\" y2=\"15\"/><line x1=\"182\" y1=\"22\" x2=\"189\" y2=\"15\"/><line x1=\"194\" y1=\"22\" x2=\"201\" y2=\"15\"/><line x1=\"206\" y1=\"22\" x2=\"213\" y2=\"15\"/><line x1=\"218\" y1=\"22\" x2=\"225\" y2=\"15\"/></g><line x1=\"130\" y1=\"24\" x2=\"230\" y2=\"24\" stroke-width=\"3\"/><path d=\"M99.7 119.8 A125 125 0 0 0 260.3 119.8\" stroke=\"var(--line)\" stroke-dasharray=\"4 4\"/><line x1=\"180\" y1=\"24\" x2=\"99.7\" y2=\"119.8\"/><line x1=\"180\" y1=\"24\" x2=\"137.2\" y2=\"141.5\" stroke=\"var(--muted)\" stroke-width=\"1.25\" stroke-dasharray=\"4 4\"/><line x1=\"180\" y1=\"24\" x2=\"180\" y2=\"149\" stroke=\"var(--muted)\" stroke-width=\"1.25\" stroke-dasharray=\"4 4\"/><line x1=\"180\" y1=\"24\" x2=\"232.8\" y2=\"137.3\" stroke=\"var(--muted)\" stroke-width=\"1.25\" stroke-dasharray=\"4 4\"/><circle cx=\"99.7\" cy=\"119.8\" r=\"9\" fill=\"var(--sunken)\"/><text x=\"84.9\" y=\"141.9\" text-anchor=\"middle\" fill=\"currentColor\" stroke=\"none\">A</text><circle cx=\"137.2\" cy=\"141.5\" r=\"9\" fill=\"var(--sunken)\"/><text x=\"129.4\" y=\"167.6\" text-anchor=\"middle\" fill=\"currentColor\" stroke=\"none\">B</text><circle cx=\"180\" cy=\"149\" r=\"9\" fill=\"var(--sunken)\"/><text x=\"180\" y=\"176.5\" text-anchor=\"middle\" fill=\"currentColor\" stroke=\"none\">C</text><circle cx=\"232.8\" cy=\"137.3\" r=\"9\" fill=\"var(--sunken)\"/><text x=\"242.5\" y=\"162.6\" text-anchor=\"middle\" fill=\"currentColor\" stroke=\"none\">D</text></svg>",
    },
    question: "The pendulum bob is released from rest at point A and swings through points B, C and D. At which of these points does the bob have the most gravitational potential energy?",
    choices: ["Point A", "Point B", "Point C", "Point D"],
    answer: 0,
    explanation:
      "Gravitational potential energy depends on height. Point A, where the bob is released, is the highest of the four positions, so the potential energy is greatest there. It is least at point C, the bottom of the swing, where the bob moves fastest.",
  },
  {
    id: "mc-086",
    subject: "mc",
    topic: "Work, Energy & Power",
    difficulty: 2,
    figure: {
      alt: "Three boxes resting on platforms of different heights. Box A weighs 10 lb and its platform is 6 ft above the floor. Box B weighs 20 lb and its platform is 4 ft above the floor. Box C weighs 40 lb and its platform is 1 ft above the floor.",
      svg: "<svg viewBox=\"0 0 360 218\" xmlns=\"http://www.w3.org/2000/svg\" fill=\"none\" stroke=\"currentColor\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><line x1=\"15\" y1=\"190\" x2=\"345\" y2=\"190\" stroke=\"var(--line)\"/><rect x=\"23\" y=\"70\" width=\"54\" height=\"120\" fill=\"var(--sunken)\"/><rect x=\"26\" y=\"38\" width=\"48\" height=\"32\" fill=\"var(--surface)\"/><text x=\"50\" y=\"58.5\" text-anchor=\"middle\" fill=\"currentColor\" stroke=\"none\" font-size=\"12\">10 lb</text><g stroke=\"var(--muted)\" stroke-width=\"1.25\"><line x1=\"91\" y1=\"70\" x2=\"91\" y2=\"190\"/><line x1=\"85\" y1=\"70\" x2=\"97\" y2=\"70\"/><line x1=\"85\" y1=\"190\" x2=\"97\" y2=\"190\"/></g><text x=\"100\" y=\"134\" text-anchor=\"start\" fill=\"var(--muted)\" stroke=\"none\" font-size=\"12\">6 ft</text><text x=\"50\" y=\"209\" text-anchor=\"middle\" fill=\"currentColor\" stroke=\"none\">A</text><rect x=\"133\" y=\"110\" width=\"54\" height=\"80\" fill=\"var(--sunken)\"/><rect x=\"136\" y=\"78\" width=\"48\" height=\"32\" fill=\"var(--surface)\"/><text x=\"160\" y=\"98.5\" text-anchor=\"middle\" fill=\"currentColor\" stroke=\"none\" font-size=\"12\">20 lb</text><g stroke=\"var(--muted)\" stroke-width=\"1.25\"><line x1=\"201\" y1=\"110\" x2=\"201\" y2=\"190\"/><line x1=\"195\" y1=\"110\" x2=\"207\" y2=\"110\"/><line x1=\"195\" y1=\"190\" x2=\"207\" y2=\"190\"/></g><text x=\"210\" y=\"154\" text-anchor=\"start\" fill=\"var(--muted)\" stroke=\"none\" font-size=\"12\">4 ft</text><text x=\"160\" y=\"209\" text-anchor=\"middle\" fill=\"currentColor\" stroke=\"none\">B</text><rect x=\"245\" y=\"170\" width=\"54\" height=\"20\" fill=\"var(--sunken)\"/><rect x=\"248\" y=\"138\" width=\"48\" height=\"32\" fill=\"var(--surface)\"/><text x=\"272\" y=\"158.5\" text-anchor=\"middle\" fill=\"currentColor\" stroke=\"none\" font-size=\"12\">40 lb</text><g stroke=\"var(--muted)\" stroke-width=\"1.25\"><line x1=\"313\" y1=\"170\" x2=\"313\" y2=\"190\"/><line x1=\"307\" y1=\"170\" x2=\"319\" y2=\"170\"/><line x1=\"307\" y1=\"190\" x2=\"319\" y2=\"190\"/></g><text x=\"322\" y=\"184\" text-anchor=\"start\" fill=\"var(--muted)\" stroke=\"none\" font-size=\"12\">1 ft</text><text x=\"272\" y=\"209\" text-anchor=\"middle\" fill=\"currentColor\" stroke=\"none\">C</text></svg>",
    },
    question: "Each box in the figure was lifted from the floor onto its platform. Lifting which box took the most work?",
    choices: ["Box A", "Box B", "Box C", "The same amount of work was done on all three boxes"],
    answer: 1,
    explanation:
      "Work = weight × height lifted. Box A: 10 × 6 = 60 ft-lb. Box B: 20 × 4 = 80 ft-lb. Box C: 40 × 1 = 40 ft-lb. Lifting box B took the most work.",
  },
  {
    id: "mc-087",
    subject: "mc",
    topic: "Work, Energy & Power",
    difficulty: 2,
    figure: {
      alt: "A platform 3 ft high with a ramp leading up to it on each side. Ramp A, on the left, is 5 ft long and steep. Ramp B, on the right, is 10 ft long and gentle.",
      svg: "<svg viewBox=\"0 0 360 162\" xmlns=\"http://www.w3.org/2000/svg\" fill=\"none\" stroke=\"currentColor\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><line x1=\"15\" y1=\"138\" x2=\"345\" y2=\"138\" stroke=\"var(--line)\"/><path d=\"M46 138 L110 90 L160 90 L312.6 138 Z\" fill=\"var(--sunken)\"/><g stroke=\"var(--muted)\" stroke-width=\"1.25\"><line x1=\"124\" y1=\"90\" x2=\"124\" y2=\"138\"/><line x1=\"118\" y1=\"90\" x2=\"130\" y2=\"90\"/><line x1=\"118\" y1=\"138\" x2=\"130\" y2=\"138\"/></g><text x=\"133\" y=\"118\" text-anchor=\"start\" fill=\"var(--muted)\" stroke=\"none\" font-size=\"12\">3 ft</text><text x=\"62\" y=\"62\" text-anchor=\"middle\" fill=\"currentColor\" stroke=\"none\">Ramp A</text><text x=\"62\" y=\"79\" text-anchor=\"middle\" fill=\"var(--muted)\" stroke=\"none\" font-size=\"12\">5 ft long</text><text x=\"258\" y=\"62\" text-anchor=\"middle\" fill=\"currentColor\" stroke=\"none\">Ramp B</text><text x=\"258\" y=\"79\" text-anchor=\"middle\" fill=\"var(--muted)\" stroke=\"none\" font-size=\"12\">10 ft long</text></svg>",
    },
    question: "The same crate can be pushed up either ramp to the top of the platform. Ignoring friction, which statement is true?",
    choices: ["Ramp A needs less force, and the work done is the same on both ramps", "Ramp B needs less force and less work", "Ramp A needs less work, because it is shorter", "Ramp B needs less force, and the work done is the same on both ramps"],
    answer: 3,
    explanation:
      "Without friction, the work done equals the crate's weight × the height gained, and the height is 3 ft either way. The longer ramp spreads that work over twice the distance, so it needs only half the force.",
  },
  {
    id: "mc-088",
    subject: "mc",
    topic: "Work, Energy & Power",
    difficulty: 2,
    figure: {
      alt: "A hoist mounted on a ceiling lifting a 300 lb crate on a cable. The crate has been raised 10 ft above the floor in 5 seconds.",
      svg: "<svg viewBox=\"0 0 360 215\" xmlns=\"http://www.w3.org/2000/svg\" fill=\"none\" stroke=\"currentColor\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><g stroke=\"var(--muted)\" stroke-width=\"1.25\"><line x1=\"114\" y1=\"18\" x2=\"121\" y2=\"11\"/><line x1=\"126\" y1=\"18\" x2=\"133\" y2=\"11\"/><line x1=\"138\" y1=\"18\" x2=\"145\" y2=\"11\"/><line x1=\"150\" y1=\"18\" x2=\"157\" y2=\"11\"/><line x1=\"162\" y1=\"18\" x2=\"169\" y2=\"11\"/><line x1=\"174\" y1=\"18\" x2=\"181\" y2=\"11\"/><line x1=\"186\" y1=\"18\" x2=\"193\" y2=\"11\"/><line x1=\"198\" y1=\"18\" x2=\"205\" y2=\"11\"/><line x1=\"210\" y1=\"18\" x2=\"217\" y2=\"11\"/><line x1=\"222\" y1=\"18\" x2=\"229\" y2=\"11\"/><line x1=\"234\" y1=\"18\" x2=\"241\" y2=\"11\"/></g><line x1=\"110\" y1=\"20\" x2=\"250\" y2=\"20\" stroke-width=\"3\"/><line x1=\"40\" y1=\"200\" x2=\"320\" y2=\"200\" stroke=\"var(--line)\"/><rect x=\"152\" y=\"20\" width=\"56\" height=\"28\" fill=\"var(--sunken)\"/><text x=\"180\" y=\"39\" text-anchor=\"middle\" fill=\"currentColor\" stroke=\"none\" font-size=\"12\">hoist</text><line x1=\"180\" y1=\"48\" x2=\"180\" y2=\"92\"/><rect x=\"150\" y=\"92\" width=\"60\" height=\"40\" fill=\"var(--sunken)\"/><text x=\"180\" y=\"117\" text-anchor=\"middle\" fill=\"currentColor\" stroke=\"none\">300 lb</text><line x1=\"128\" y1=\"176\" x2=\"128\" y2=\"126\" stroke=\"var(--accent)\"/><path d=\"M133.5 136 L128 126 L122.5 136\" stroke=\"var(--accent)\"/><g stroke=\"var(--muted)\" stroke-width=\"1.25\"><line x1=\"228\" y1=\"132\" x2=\"228\" y2=\"200\"/><line x1=\"222\" y1=\"132\" x2=\"234\" y2=\"132\"/><line x1=\"222\" y1=\"200\" x2=\"234\" y2=\"200\"/></g><text x=\"238\" y=\"162\" text-anchor=\"start\" fill=\"var(--muted)\" stroke=\"none\" font-size=\"12\">raised 10 ft</text><text x=\"238\" y=\"179\" text-anchor=\"start\" fill=\"var(--muted)\" stroke=\"none\" font-size=\"12\">in 5 seconds</text></svg>",
    },
    question: "The hoist raises the crate at a steady speed through the height shown in the time shown. How much power does the hoist deliver to the crate?",
    choices: ["150 ft-lb per second", "3,000 ft-lb per second", "600 ft-lb per second", "15,000 ft-lb per second"],
    answer: 2,
    explanation:
      "Work = force × distance = 300 × 10 = 3,000 ft-lb. Power = work ÷ time = 3,000 ÷ 5 = 600 ft-lb per second.",
  },
  {
    id: "mc-089",
    subject: "mc",
    topic: "Work, Energy & Power",
    difficulty: 3,
    figure: {
      alt: "A roller-coaster track. The car starts at point A, 20 m above the ground, rolls down into a dip close to the ground, and climbs over a second hill whose top, point B, is 15 m above the ground.",
      svg: "<svg viewBox=\"0 0 360 205\" xmlns=\"http://www.w3.org/2000/svg\" fill=\"none\" stroke=\"currentColor\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><line x1=\"12\" y1=\"190\" x2=\"348\" y2=\"190\" stroke=\"var(--line)\"/><g stroke=\"var(--muted)\" stroke-width=\"1.25\" stroke-dasharray=\"4 4\"><line x1=\"42\" y1=\"53\" x2=\"42\" y2=\"190\"/><line x1=\"245\" y1=\"88\" x2=\"245\" y2=\"190\"/></g><path d=\"M20 50 L40 50 C95 50 100 184 150 184 C200 184 200 85 245 85 C290 85 292 165 342 168\" stroke-width=\"3\"/><rect x=\"29\" y=\"35\" width=\"26\" height=\"11\" fill=\"var(--sunken)\"/><circle cx=\"35\" cy=\"46.5\" r=\"2.5\" fill=\"currentColor\" stroke=\"none\"/><circle cx=\"49\" cy=\"46.5\" r=\"2.5\" fill=\"currentColor\" stroke=\"none\"/><text x=\"42\" y=\"26\" text-anchor=\"middle\" fill=\"currentColor\" stroke=\"none\">A</text><text x=\"245\" y=\"72\" text-anchor=\"middle\" fill=\"currentColor\" stroke=\"none\">B</text><text x=\"51\" y=\"128\" text-anchor=\"start\" fill=\"var(--muted)\" stroke=\"none\" font-size=\"12\">20 m</text><text x=\"254\" y=\"146\" text-anchor=\"start\" fill=\"var(--muted)\" stroke=\"none\" font-size=\"12\">15 m</text></svg>",
    },
    question: "A roller-coaster car starts from rest at point A and rolls along the track shown. Ignoring friction and taking g as 10 m/s², how fast is the car moving as it passes point B?",
    choices: ["10 m/s", "15 m/s", "20 m/s", "50 m/s"],
    answer: 0,
    explanation:
      "Only the drop in height matters: 20 − 15 = 5 m. The potential energy lost becomes kinetic energy, so speed² = 2 × g × drop = 2 × 10 × 5 = 100, and speed = 10 m/s.",
  },
  {
    id: "mc-090",
    subject: "mc",
    topic: "Work, Energy & Power",
    difficulty: 3,
    figure: {
      alt: "A 100 lb crate being pushed with a force of 50 lb up a ramp that is 10 ft long and rises 4 ft.",
      svg: "<svg viewBox=\"0 0 360 205\" xmlns=\"http://www.w3.org/2000/svg\" fill=\"none\" stroke=\"currentColor\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><line x1=\"15\" y1=\"185\" x2=\"345\" y2=\"185\" stroke=\"var(--line)\"/><path d=\"M40 185 L287.5 185 L287.5 77 Z\" fill=\"var(--sunken)\"/><path d=\"M150.4 136.8 L201.8 114.4 L189 85.1 L137.6 107.5 Z\" fill=\"var(--surface)\"/><text x=\"171.3\" y=\"114.6\" text-anchor=\"middle\" fill=\"currentColor\" stroke=\"none\" font-size=\"12\" transform=\"rotate(-23.6 171.3 114.6)\">100 lb</text><line x1=\"75.7\" y1=\"152\" x2=\"140\" y2=\"123.9\" stroke=\"var(--accent)\"/><path d=\"M133 132.9 L140 123.9 L128.6 122.9\" stroke=\"var(--accent)\"/><text x=\"103.8\" y=\"128.8\" text-anchor=\"middle\" fill=\"var(--accent)\" stroke=\"none\" font-size=\"12\" transform=\"rotate(-23.6 103.8 128.8)\">50 lb push</text><g stroke=\"var(--muted)\" stroke-width=\"1.25\"><line x1=\"18.4\" y1=\"135.5\" x2=\"265.9\" y2=\"27.5\"/><line x1=\"20.8\" y1=\"141\" x2=\"16\" y2=\"130\"/><line x1=\"268.3\" y1=\"33\" x2=\"263.5\" y2=\"22\"/></g><text x=\"138.9\" y=\"74.2\" text-anchor=\"middle\" fill=\"var(--muted)\" stroke=\"none\" font-size=\"12\" transform=\"rotate(-23.6 138.9 74.2)\">10 ft</text><g stroke=\"var(--muted)\" stroke-width=\"1.25\"><line x1=\"301.5\" y1=\"77\" x2=\"301.5\" y2=\"185\"/><line x1=\"295.5\" y1=\"77\" x2=\"307.5\" y2=\"77\"/><line x1=\"295.5\" y1=\"185\" x2=\"307.5\" y2=\"185\"/></g><text x=\"310.5\" y=\"135\" text-anchor=\"start\" fill=\"var(--muted)\" stroke=\"none\" font-size=\"12\">4 ft</text></svg>",
    },
    question: "A worker pushes the crate up the ramp at a steady speed with the force shown. What is the efficiency of the ramp?",
    choices: ["40%", "80%", "50%", "125%"],
    answer: 1,
    explanation:
      "Useful work out = weight × height = 100 × 4 = 400 ft-lb. Work put in = push × ramp length = 50 × 10 = 500 ft-lb. Efficiency = 400 ÷ 500 = 80%.",
  },
];
