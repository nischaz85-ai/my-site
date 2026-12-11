import type { Question } from "@/lib/types";

export const questions: Question[] = [
  // ───────────── Fractions & Decimals ─────────────
  {
    id: "ar-001",
    subject: "ar",
    topic: "Fractions & Decimals",
    difficulty: 1,
    question:
      "Maria jogged 2 1/2 miles on Monday and 1 3/4 miles on Tuesday. How many miles did she jog in all?",
    choices: ["3 1/4 miles", "3 3/4 miles", "4 1/4 miles", "4 1/2 miles"],
    answer: 2,
    explanation:
      "Use a common denominator: 2 2/4 + 1 3/4 = 3 5/4. Since 5/4 = 1 1/4, the total is 4 1/4 miles.",
  },
  {
    id: "ar-002",
    subject: "ar",
    topic: "Fractions & Decimals",
    difficulty: 1,
    question:
      "A carpenter cuts a piece 2 5/8 feet long from a board that is 8 feet long. How long is the remaining piece?",
    choices: ["5 3/8 feet", "5 5/8 feet", "6 3/8 feet", "6 5/8 feet"],
    answer: 0,
    explanation:
      "Borrow 1 from the 8 and write it as 8/8: 7 8/8 − 2 5/8 = 5 3/8 feet.",
  },
  {
    id: "ar-003",
    subject: "ar",
    topic: "Fractions & Decimals",
    difficulty: 1,
    question: "Gasoline costs $3.40 per gallon. How much does it cost to buy 12.5 gallons?",
    choices: ["$40.80", "$42.05", "$44.20", "$42.50"],
    answer: 3,
    explanation:
      "12 × $3.40 = $40.80 and 0.5 × $3.40 = $1.70. $40.80 + $1.70 = $42.50.",
  },
  {
    id: "ar-004",
    subject: "ar",
    topic: "Fractions & Decimals",
    difficulty: 1,
    question:
      "A roll of ribbon 6 yards long is cut into pieces that are each 3/4 yard long. How many pieces are made?",
    choices: ["2 pieces", "8 pieces", "18 pieces", "24 pieces"],
    answer: 1,
    explanation: "Divide by flipping the fraction: 6 ÷ 3/4 = 6 × 4/3 = 24/3 = 8 pieces.",
  },
  {
    id: "ar-005",
    subject: "ar",
    topic: "Fractions & Decimals",
    difficulty: 2,
    question:
      "A truck's fuel tank holds 24 gallons when full. The gauge shows the tank is 5/8 full. How many gallons are needed to fill it the rest of the way?",
    choices: ["9 gallons", "15 gallons", "8 gallons", "3 gallons"],
    answer: 0,
    explanation:
      "The empty part is 1 − 5/8 = 3/8 of the tank. 3/8 × 24 = 9 gallons.",
  },
  {
    id: "ar-006",
    subject: "ar",
    topic: "Fractions & Decimals",
    difficulty: 2,
    question:
      "A mechanic uses 3/8 of a case of motor oil on Monday and 1/4 of the case on Tuesday. What fraction of the case is left?",
    choices: ["1/8", "5/8", "3/8", "2/3"],
    answer: 2,
    explanation:
      "1/4 = 2/8, so 3/8 + 2/8 = 5/8 of the case was used. 1 − 5/8 = 3/8 is left.",
  },
  {
    id: "ar-007",
    subject: "ar",
    topic: "Fractions & Decimals",
    difficulty: 2,
    question:
      "Steak sells for $7.60 per pound. Dana buys 2.5 pounds and pays with a $20 bill. How much change should she receive?",
    choices: ["$4.80", "$1.00", "$19.00", "$4.30"],
    answer: 1,
    explanation:
      "2 × $7.60 = $15.20 and half a pound is $3.80, so the steak costs $19.00. $20.00 − $19.00 = $1.00.",
  },
  {
    id: "ar-008",
    subject: "ar",
    topic: "Fractions & Decimals",
    difficulty: 2,
    question:
      "A hiking trail is 7 1/2 miles long. Marcus has hiked 2/5 of the trail. How many miles does he have left to hike?",
    choices: ["3 miles", "3 3/4 miles", "7 1/10 miles", "4 1/2 miles"],
    answer: 3,
    explanation:
      "He has hiked 2/5 × 7 1/2 = 2/5 × 15/2 = 3 miles. 7 1/2 − 3 = 4 1/2 miles are left.",
  },
  {
    id: "ar-009",
    subject: "ar",
    topic: "Fractions & Decimals",
    difficulty: 2,
    question:
      "A stack of 15 identical sheets of plywood is 11 1/4 inches tall. How thick is each sheet?",
    choices: ["2/3 inch", "3/4 inch", "1 1/3 inches", "7/8 inch"],
    answer: 1,
    explanation:
      "11 1/4 = 45/4. Dividing by 15 gives 45/4 × 1/15 = 45/60 = 3/4 inch.",
  },
  {
    id: "ar-010",
    subject: "ar",
    topic: "Fractions & Decimals",
    difficulty: 2,
    question:
      "A cashier works 7.5 hours a day for 4 days at $14.20 per hour. What is her gross pay for the 4 days?",
    choices: ["$106.50", "$397.60", "$426.00", "$454.40"],
    answer: 2,
    explanation: "Hours: 7.5 × 4 = 30. Pay: 30 × $14.20 = $426.00.",
  },
  {
    id: "ar-011",
    subject: "ar",
    topic: "Fractions & Decimals",
    difficulty: 3,
    question:
      "Lena spends 1/3 of her paycheck on rent and 1/4 of what is left on groceries. After paying for both she has $420. How much was her paycheck?",
    choices: ["$840", "$1,008", "$630", "$560"],
    answer: 0,
    explanation:
      "After rent, 2/3 of the paycheck remains. Groceries take 1/4 of 2/3 = 1/6, leaving 2/3 − 1/6 = 1/2 of the paycheck. If 1/2 is $420, the paycheck was $840.",
  },
  {
    id: "ar-012",
    subject: "ar",
    topic: "Fractions & Decimals",
    difficulty: 3,
    question:
      "A delivery truck's tank holds 30 gallons. The driver starts the day with the tank 3/4 full, uses 2/5 of that fuel on his route, and then adds 6.5 gallons at a station. How many gallons are in the tank now?",
    choices: ["13.5 gallons", "15.5 gallons", "17 gallons", "20 gallons"],
    answer: 3,
    explanation:
      "Start: 3/4 × 30 = 22.5 gallons. Used: 2/5 × 22.5 = 9 gallons, leaving 13.5. After the fill-up: 13.5 + 6.5 = 20 gallons.",
  },

  // ───────────── Percent & Interest ─────────────
  {
    id: "ar-013",
    subject: "ar",
    topic: "Percent & Interest",
    difficulty: 1,
    question: "A jacket regularly priced at $80 is on sale for 25% off. What is the sale price?",
    choices: ["$20", "$60", "$55", "$64"],
    answer: 1,
    explanation: "25% of $80 is $20. $80 − $20 = $60.",
  },
  {
    id: "ar-014",
    subject: "ar",
    topic: "Percent & Interest",
    difficulty: 1,
    question: "The bill for dinner at a restaurant is $45. How much is a 20% tip?",
    choices: ["$4.50", "$6.75", "$54.00", "$9.00"],
    answer: 3,
    explanation: "10% of $45 is $4.50, so 20% is 2 × $4.50 = $9.00.",
  },
  {
    id: "ar-015",
    subject: "ar",
    topic: "Percent & Interest",
    difficulty: 1,
    question:
      "On a 40-question practice test, Jordan answered 34 questions correctly. What percent of the questions did he answer correctly?",
    choices: ["15%", "34%", "85%", "80%"],
    answer: 2,
    explanation: "Part ÷ whole: 34 ÷ 40 = 17/20 = 0.85 = 85%.",
  },
  {
    id: "ar-016",
    subject: "ar",
    topic: "Percent & Interest",
    difficulty: 1,
    question:
      "Andre deposits $1,200 in an account that pays 5% simple interest per year. How much interest does the account earn in 3 years?",
    choices: ["$180", "$60", "$36", "$1,380"],
    answer: 0,
    explanation: "I = P × r × t = $1,200 × 0.05 × 3 = $60 × 3 = $180.",
  },
  {
    id: "ar-017",
    subject: "ar",
    topic: "Percent & Interest",
    difficulty: 2,
    question:
      "A television is priced at $350. Sales tax is 6%. What is the total cost of the television?",
    choices: ["$21.00", "$356.00", "$329.00", "$371.00"],
    answer: 3,
    explanation: "Tax: 0.06 × $350 = $21. Total: $350 + $21 = $371.00.",
  },
  {
    id: "ar-018",
    subject: "ar",
    topic: "Percent & Interest",
    difficulty: 2,
    question:
      "A shop buys a bicycle from the manufacturer for $120 and marks the price up 35%. What is the shop's selling price?",
    choices: ["$162", "$42", "$155", "$78"],
    answer: 0,
    explanation: "Markup: 0.35 × $120 = $42. Selling price: $120 + $42 = $162.",
  },
  {
    id: "ar-019",
    subject: "ar",
    topic: "Percent & Interest",
    difficulty: 2,
    question:
      "Monthly rent on an apartment goes up from $800 to $920. What is the percent increase?",
    choices: ["12%", "13%", "15%", "120%"],
    answer: 2,
    explanation:
      "The increase is $920 − $800 = $120. Divide by the original rent: 120 ÷ 800 = 0.15 = 15%.",
  },
  {
    id: "ar-020",
    subject: "ar",
    topic: "Percent & Interest",
    difficulty: 2,
    question:
      "A salesperson is paid $400 a week plus a 5% commission on her sales. One week she sells $6,200 worth of merchandise. How much does she earn that week?",
    choices: ["$310", "$710", "$730", "$3,500"],
    answer: 1,
    explanation: "Commission: 0.05 × $6,200 = $310. Total: $400 + $310 = $710.",
  },
  {
    id: "ar-021",
    subject: "ar",
    topic: "Percent & Interest",
    difficulty: 2,
    question:
      "A platoon has marched 18 miles, which is 60% of the total distance it must cover. What is the total distance?",
    choices: ["30 miles", "10.8 miles", "28.8 miles", "45 miles"],
    answer: 0,
    explanation:
      "18 = 0.60 × total, so total = 18 ÷ 0.60 = 180 ÷ 6 = 30 miles.",
  },
  {
    id: "ar-022",
    subject: "ar",
    topic: "Percent & Interest",
    difficulty: 2,
    question:
      "Ray borrows $2,500 at 6% simple annual interest. How much will he repay in all at the end of 2 years?",
    choices: ["$300", "$2,650", "$2,800", "$2,809"],
    answer: 2,
    explanation:
      "Interest: $2,500 × 0.06 × 2 = $300. Total repaid: $2,500 + $300 = $2,800.",
  },
  {
    id: "ar-023",
    subject: "ar",
    topic: "Percent & Interest",
    difficulty: 3,
    question:
      "A coat with a regular price of $150 is marked 20% off. At the register, a coupon takes another 10% off the sale price. What is the final price of the coat?",
    choices: ["$105", "$108", "$120", "$135"],
    answer: 1,
    explanation:
      "20% of $150 is $30, so the sale price is $120. The coupon takes 10% of $120 = $12, so the final price is $120 − $12 = $108.",
  },
  {
    id: "ar-024",
    subject: "ar",
    topic: "Percent & Interest",
    difficulty: 3,
    question:
      "Carla deposits $1,200 in an account that pays simple interest. After 18 months the account has earned $90 in interest. What is the annual interest rate?",
    choices: ["3.75%", "7.5%", "11.25%", "5%"],
    answer: 3,
    explanation:
      "18 months is 1.5 years. Rate = I ÷ (P × t) = 90 ÷ (1,200 × 1.5) = 90 ÷ 1,800 = 0.05 = 5%.",
  },

  // ───────────── Ratios & Proportions ─────────────
  {
    id: "ar-025",
    subject: "ar",
    topic: "Ratios & Proportions",
    difficulty: 1,
    question:
      "A lawn-care guide says to use 2 pounds of fertilizer for every 50 square feet of lawn. How many pounds are needed for 175 square feet?",
    choices: ["3.5 pounds", "6 pounds", "87.5 pounds", "7 pounds"],
    answer: 3,
    explanation:
      "175 ÷ 50 = 3.5 groups of 50 square feet. 3.5 × 2 pounds = 7 pounds.",
  },
  {
    id: "ar-026",
    subject: "ar",
    topic: "Ratios & Proportions",
    difficulty: 1,
    question:
      "A car uses 3 gallons of gas to travel 84 miles. At that rate, how many gallons will it use to travel 196 miles?",
    choices: ["6 gallons", "7 gallons", "9 gallons", "28 gallons"],
    answer: 1,
    explanation: "84 ÷ 3 = 28 miles per gallon. 196 ÷ 28 = 7 gallons.",
  },
  {
    id: "ar-027",
    subject: "ar",
    topic: "Ratios & Proportions",
    difficulty: 1,
    question:
      "The ratio of cars to trucks in a motor pool is 5 to 2. If there are 14 trucks, how many cars are there?",
    choices: ["35 cars", "10 cars", "28 cars", "49 cars"],
    answer: 0,
    explanation:
      "Set up 5/2 = x/14. Since 14 is 7 × 2, the number of cars is 7 × 5 = 35.",
  },
  {
    id: "ar-028",
    subject: "ar",
    topic: "Ratios & Proportions",
    difficulty: 1,
    question:
      "At a school store, 4 notebooks cost $10. At the same price per notebook, how much do 10 notebooks cost?",
    choices: ["$16", "$20", "$25", "$40"],
    answer: 2,
    explanation: "One notebook costs $10 ÷ 4 = $2.50. Ten cost 10 × $2.50 = $25.",
  },
  {
    id: "ar-029",
    subject: "ar",
    topic: "Ratios & Proportions",
    difficulty: 2,
    question:
      "A concrete mix is made of cement, sand and gravel in a ratio of 1 to 2 to 3 by weight. How many pounds of sand are in 180 pounds of the mix?",
    choices: ["30 pounds", "90 pounds", "60 pounds", "120 pounds"],
    answer: 2,
    explanation:
      "There are 1 + 2 + 3 = 6 parts, so each part is 180 ÷ 6 = 30 pounds. Sand is 2 parts: 2 × 30 = 60 pounds.",
  },
  {
    id: "ar-030",
    subject: "ar",
    topic: "Ratios & Proportions",
    difficulty: 2,
    question:
      "Two business partners split a $720 profit in a ratio of 5 to 3. How much does the partner with the larger share receive?",
    choices: ["$144", "$270", "$432", "$450"],
    answer: 3,
    explanation:
      "5 + 3 = 8 parts, and $720 ÷ 8 = $90 per part. The larger share is 5 × $90 = $450.",
  },
  {
    id: "ar-031",
    subject: "ar",
    topic: "Ratios & Proportions",
    difficulty: 2,
    question:
      "A pancake recipe that makes 6 servings calls for 2 1/4 cups of flour. How many cups of flour are needed to make 16 servings?",
    choices: ["6 cups", "4 1/2 cups", "12 1/4 cups", "36 cups"],
    answer: 0,
    explanation:
      "Flour per serving: 2 1/4 ÷ 6 = 9/4 × 1/6 = 3/8 cup. For 16 servings: 16 × 3/8 = 6 cups.",
  },
  {
    id: "ar-032",
    subject: "ar",
    topic: "Ratios & Proportions",
    difficulty: 2,
    question:
      "A fence post 6 feet tall casts a shadow 4 feet long. At the same time, a flagpole casts a shadow 22 feet long. How tall is the flagpole?",
    choices: ["14 2/3 feet", "33 feet", "24 feet", "88 feet"],
    answer: 1,
    explanation:
      "Height over shadow: 6/4 = h/22. Cross-multiply: 4 × h = 132, so h = 33 feet.",
  },
  {
    id: "ar-033",
    subject: "ar",
    topic: "Ratios & Proportions",
    difficulty: 2,
    question:
      "A machine stamps out 150 bolts every 12 minutes. At that rate, how many bolts does it make in 1 hour 20 minutes?",
    choices: ["750 bolts", "900 bolts", "1,500 bolts", "1,000 bolts"],
    answer: 3,
    explanation:
      "1 hour 20 minutes is 80 minutes. The machine makes 150 ÷ 12 = 12.5 bolts per minute, and 12.5 × 80 = 1,000 bolts.",
  },
  {
    id: "ar-034",
    subject: "ar",
    topic: "Ratios & Proportions",
    difficulty: 2,
    question:
      "On a blueprint, 1/4 inch represents 1 foot. A wall is drawn 4 1/2 inches long on the blueprint. How long is the actual wall?",
    choices: ["1 1/8 feet", "9 feet", "18 feet", "16 feet"],
    answer: 2,
    explanation:
      "There are four 1/4-inch lengths in each inch, so 1 inch represents 4 feet. 4 1/2 × 4 = 18 feet.",
  },
  {
    id: "ar-035",
    subject: "ar",
    topic: "Ratios & Proportions",
    difficulty: 3,
    question:
      "A room measures 15 feet by 12 feet. Carpet costs $18 per square yard installed. How much does it cost to carpet the whole room?",
    choices: ["$360", "$1,080", "$3,240", "$120"],
    answer: 0,
    explanation:
      "Area: 15 × 12 = 180 square feet. One square yard is 9 square feet, so 180 ÷ 9 = 20 square yards. 20 × $18 = $360.",
  },
  {
    id: "ar-036",
    subject: "ar",
    topic: "Ratios & Proportions",
    difficulty: 3,
    question:
      "A punch is made of juice and water in a ratio of 3 to 5. A cook makes 48 ounces of punch and then stirs in 6 more ounces of juice. What is the new ratio of juice to water?",
    choices: ["3:5", "4:5", "9:5", "5:4"],
    answer: 1,
    explanation:
      "48 ounces in 3 + 5 = 8 parts is 6 ounces per part: 18 ounces of juice and 30 ounces of water. Adding 6 ounces of juice gives 24 to 30, which reduces to 4:5.",
  },

  // ───────────── Rates, Distance & Work ─────────────
  {
    id: "ar-037",
    subject: "ar",
    topic: "Rates, Distance & Work",
    difficulty: 1,
    question:
      "A supply convoy travels at a steady 48 miles per hour for 3 1/2 hours. How far does it travel?",
    choices: ["168 miles", "144 miles", "156 miles", "192 miles"],
    answer: 0,
    explanation:
      "Distance = rate × time = 48 × 3 1/2. 48 × 3 = 144 and 48 × 1/2 = 24, so 144 + 24 = 168 miles.",
  },
  {
    id: "ar-038",
    subject: "ar",
    topic: "Rates, Distance & Work",
    difficulty: 1,
    question: "A cyclist rides 45 miles in 2 1/2 hours. What is her average speed?",
    choices: ["15 mph", "22.5 mph", "18 mph", "20 mph"],
    answer: 2,
    explanation: "Rate = distance ÷ time = 45 ÷ 2.5 = 90 ÷ 5 = 18 mph.",
  },
  {
    id: "ar-039",
    subject: "ar",
    topic: "Rates, Distance & Work",
    difficulty: 1,
    question:
      "A hose fills a tank at a rate of 12 gallons per minute. How long does it take to fill a 300-gallon tank?",
    choices: ["20 minutes", "25 minutes", "30 minutes", "36 minutes"],
    answer: 1,
    explanation: "Time = amount ÷ rate = 300 ÷ 12 = 25 minutes.",
  },
  {
    id: "ar-040",
    subject: "ar",
    topic: "Rates, Distance & Work",
    difficulty: 2,
    question:
      "Tom drives 150 miles at 50 miles per hour and then 120 miles at 60 miles per hour. How long does the whole drive take?",
    choices: ["2 hours 27 minutes", "4 hours 30 minutes", "4 hours 54 minutes", "5 hours"],
    answer: 3,
    explanation:
      "First part: 150 ÷ 50 = 3 hours. Second part: 120 ÷ 60 = 2 hours. Total: 3 + 2 = 5 hours.",
  },
  {
    id: "ar-041",
    subject: "ar",
    topic: "Rates, Distance & Work",
    difficulty: 2,
    question:
      "Two trains leave the same station at the same time and travel in opposite directions, one at 60 miles per hour and the other at 75 miles per hour. After how long will they be 405 miles apart?",
    choices: ["5.4 hours", "3 hours", "6.75 hours", "27 hours"],
    answer: 1,
    explanation:
      "Moving in opposite directions, the trains separate at 60 + 75 = 135 miles per hour. 405 ÷ 135 = 3 hours.",
  },
  {
    id: "ar-042",
    subject: "ar",
    topic: "Rates, Distance & Work",
    difficulty: 2,
    question:
      "Nina earns $16 per hour and is paid time and a half for every hour over 40 in a week. What is her gross pay for a week in which she works 46 hours?",
    choices: ["$688", "$736", "$784", "$1,104"],
    answer: 2,
    explanation:
      "Regular pay: 40 × $16 = $640. Overtime rate: 1.5 × $16 = $24, and 6 × $24 = $144. Total: $640 + $144 = $784.",
  },
  {
    id: "ar-043",
    subject: "ar",
    topic: "Rates, Distance & Work",
    difficulty: 2,
    question:
      "Working at the same rate, 6 painters can paint a barracks in 10 days. How long would it take 15 painters to do the same job?",
    choices: ["4 days", "1 day", "6 days", "25 days"],
    answer: 0,
    explanation:
      "The job takes 6 × 10 = 60 painter-days of work. With 15 painters, 60 ÷ 15 = 4 days.",
  },
  {
    id: "ar-044",
    subject: "ar",
    topic: "Rates, Distance & Work",
    difficulty: 2,
    question:
      "A car averages 28 miles per gallon. Gas costs $3.50 per gallon. How much will the gas cost for a 420-mile trip?",
    choices: ["$15.00", "$98.00", "$120.00", "$52.50"],
    answer: 3,
    explanation: "Gallons needed: 420 ÷ 28 = 15. Cost: 15 × $3.50 = $52.50.",
  },
  {
    id: "ar-045",
    subject: "ar",
    topic: "Rates, Distance & Work",
    difficulty: 2,
    question:
      "A runner keeps a steady pace of 6 miles per hour. How many minutes does it take her to run 4.5 miles?",
    choices: ["27 minutes", "75 minutes", "45 minutes", "80 minutes"],
    answer: 2,
    explanation:
      "Time = distance ÷ rate = 4.5 ÷ 6 = 0.75 hour. 0.75 × 60 = 45 minutes.",
  },
  {
    id: "ar-046",
    subject: "ar",
    topic: "Rates, Distance & Work",
    difficulty: 3,
    question:
      "Working alone, Alex can mow a field in 4 hours. Working alone, Ben can mow the same field in 12 hours. How long does it take them to mow the field working together?",
    choices: ["2 hours", "3 hours", "8 hours", "16 hours"],
    answer: 1,
    explanation:
      "In one hour Alex mows 1/4 of the field and Ben mows 1/12. Together: 1/4 + 1/12 = 3/12 + 1/12 = 4/12 = 1/3 of the field per hour, so the job takes 3 hours.",
  },
  {
    id: "ar-047",
    subject: "ar",
    topic: "Rates, Distance & Work",
    difficulty: 3,
    question:
      "A cargo truck leaves a depot at 8:00 a.m. traveling 40 miles per hour. A jeep leaves the same depot at 9:30 a.m. and follows the same route at 60 miles per hour. At what time does the jeep catch up to the truck?",
    choices: ["10:30 a.m.", "11:00 a.m.", "12:00 noon", "12:30 p.m."],
    answer: 3,
    explanation:
      "In 1.5 hours the truck gets 40 × 1.5 = 60 miles ahead. The jeep closes the gap at 60 − 40 = 20 miles per hour, so it needs 60 ÷ 20 = 3 hours. 9:30 a.m. + 3 hours = 12:30 p.m.",
  },
  {
    id: "ar-048",
    subject: "ar",
    topic: "Rates, Distance & Work",
    difficulty: 3,
    question:
      "Rita drives to a town 120 miles away at 60 miles per hour and drives home on the same road at 40 miles per hour. What is her average speed for the round trip?",
    choices: ["48 mph", "50 mph", "45 mph", "52 mph"],
    answer: 0,
    explanation:
      "Going: 120 ÷ 60 = 2 hours. Returning: 120 ÷ 40 = 3 hours. Average speed = total distance ÷ total time = 240 ÷ 5 = 48 mph.",
  },

  // ───────────── Averages & Number Sense ─────────────
  {
    id: "ar-049",
    subject: "ar",
    topic: "Averages & Number Sense",
    difficulty: 1,
    question:
      "A bowler's scores in four games are 150, 165, 180 and 145. What is her average score?",
    choices: ["155", "160", "157.5", "165"],
    answer: 1,
    explanation: "Sum: 150 + 165 + 180 + 145 = 640. Average: 640 ÷ 4 = 160.",
  },
  {
    id: "ar-050",
    subject: "ar",
    topic: "Averages & Number Sense",
    difficulty: 1,
    question:
      "Sam saves $3 the first week, $7 the second week, $11 the third week and $15 the fourth week. If the pattern continues, how much will he save in the sixth week?",
    choices: ["$19", "$24", "$27", "$23"],
    answer: 3,
    explanation:
      "Each week he saves $4 more than the week before. Week 5 is $15 + $4 = $19 and week 6 is $19 + $4 = $23.",
  },
  {
    id: "ar-051",
    subject: "ar",
    topic: "Averages & Number Sense",
    difficulty: 1,
    question:
      "A warehouse has 197 crates, and each crate holds 48 boxes of rations. Which is the best estimate of the total number of boxes?",
    choices: ["about 1,000", "about 5,000", "about 10,000", "about 100,000"],
    answer: 2,
    explanation:
      "Round 197 to 200 and 48 to 50. 200 × 50 = 10,000, so there are about 10,000 boxes.",
  },
  {
    id: "ar-052",
    subject: "ar",
    topic: "Averages & Number Sense",
    difficulty: 2,
    question:
      "The high temperatures in a town for seven days were 68, 74, 75, 70, 88, 72 and 64 degrees. What was the median high temperature?",
    choices: ["72 degrees", "70 degrees", "73 degrees", "74 degrees"],
    answer: 0,
    explanation:
      "Put the values in order: 64, 68, 70, 72, 74, 75, 88. The median is the middle (fourth) value, 72 degrees.",
  },
  {
    id: "ar-053",
    subject: "ar",
    topic: "Averages & Number Sense",
    difficulty: 2,
    question:
      "Luis scored 82, 76 and 90 on his first three tests. What score does he need on the fourth test to have an average of 85 for all four tests?",
    choices: ["85", "87", "83", "92"],
    answer: 3,
    explanation:
      "An average of 85 on four tests requires 4 × 85 = 340 points. He has 82 + 76 + 90 = 248, so he needs 340 − 248 = 92.",
  },
  {
    id: "ar-054",
    subject: "ar",
    topic: "Averages & Number Sense",
    difficulty: 2,
    question:
      "A gym charges a one-time sign-up fee of $25 plus $18 per month. What is the total cost of a membership for 9 months?",
    choices: ["$162", "$187", "$243", "$387"],
    answer: 1,
    explanation:
      "Multiply before adding: 9 × $18 = $162 in monthly charges, then $162 + $25 = $187.",
  },
  {
    id: "ar-055",
    subject: "ar",
    topic: "Averages & Number Sense",
    difficulty: 2,
    question:
      "Kim buys 3 shirts at $14 each and 2 pairs of socks at $4.50 each. She pays with three $20 bills. How much change does she receive?",
    choices: ["$9.00", "$13.50", "$18.00", "$51.00"],
    answer: 0,
    explanation:
      "Shirts: 3 × $14 = $42. Socks: 2 × $4.50 = $9. Total: $51. Change: $60 − $51 = $9.00.",
  },
  {
    id: "ar-056",
    subject: "ar",
    topic: "Averages & Number Sense",
    difficulty: 2,
    question:
      "A 6:45 p.m. movie showing begins with 15 minutes of previews, followed by a film that runs 2 hours 35 minutes. At what time does the film end?",
    choices: ["9:05 p.m.", "9:20 p.m.", "9:35 p.m.", "9:50 p.m."],
    answer: 2,
    explanation:
      "The previews end at 6:45 + 0:15 = 7:00 p.m. Adding 2 hours 35 minutes gives 9:35 p.m.",
  },
  {
    id: "ar-057",
    subject: "ar",
    topic: "Averages & Number Sense",
    difficulty: 2,
    question:
      "A rectangular garden is 24 feet long and 15 feet wide. Fencing costs $6 per foot. How much does it cost to fence all four sides of the garden?",
    choices: ["$234", "$468", "$360", "$2,160"],
    answer: 1,
    explanation:
      "Perimeter: 2 × (24 + 15) = 78 feet. Cost: 78 × $6 = $468.",
  },
  {
    id: "ar-058",
    subject: "ar",
    topic: "Averages & Number Sense",
    difficulty: 3,
    question:
      "On a test, the 12 students in one class averaged 80 and the 8 students in another class averaged 90. What was the average score for all 20 students?",
    choices: ["82", "85", "84", "86"],
    answer: 2,
    explanation:
      "Total points: 12 × 80 + 8 × 90 = 960 + 720 = 1,680. Average: 1,680 ÷ 20 = 84.",
  },
  {
    id: "ar-059",
    subject: "ar",
    topic: "Averages & Number Sense",
    difficulty: 3,
    question:
      "A recruit does 10 push-ups on day 1, 13 on day 2, 17 on day 3, 22 on day 4 and 28 on day 5. If the pattern continues, how many push-ups will he do on day 8?",
    choices: ["43", "46", "62", "52"],
    answer: 3,
    explanation:
      "The increases grow by 1 each day: +3, +4, +5, +6, then +7, +8, +9. Day 6 is 35, day 7 is 43 and day 8 is 52.",
  },
  {
    id: "ar-060",
    subject: "ar",
    topic: "Averages & Number Sense",
    difficulty: 3,
    question:
      "An electrician charges $80 for the first hour and $50 for each additional hour, plus the cost of parts. A job takes 5 hours and uses $120 in parts. The customer pays the bill in 4 equal payments. How much is each payment?",
    choices: ["$100.00", "$70.00", "$112.50", "$130.00"],
    answer: 0,
    explanation:
      "Labor: $80 + 4 × $50 = $280. Adding $120 in parts gives $400. Each payment: $400 ÷ 4 = $100.00.",
  },
];
