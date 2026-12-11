import type { Lesson } from "@/lib/types";

export const lessons: Lesson[] = [
  {
    id: "ar-fractions-decimals",
    subject: "ar",
    topic: "Fractions & Decimals",
    title: "Fractions and Decimals in Word Problems",
    summary:
      "How to add, subtract, multiply and divide fractions, mixed numbers and decimals when they are buried inside a word problem.",
    minutes: 7,
    sections: [
      {
        heading: "Turn the words into an operation",
        blocks: [
          {
            type: "p",
            text: "Every Arithmetic Reasoning question hides a small calculation inside a story. Before you compute anything, decide what is being asked and which operation the wording signals.",
          },
          {
            type: "table",
            headers: ["Words in the problem", "Operation"],
            rows: [
              ["in all, total, combined, altogether", "Add"],
              ["left, remaining, how much more, change", "Subtract"],
              ["of (2/3 of the tank), at a price per pound, each for several", "Multiply"],
              ["split, shared equally, cut into pieces of, how many fit", "Divide"],
            ],
          },
          {
            type: "tip",
            text: "There is no calculator on the test, so the numbers are chosen to work out cleanly. If your work turns ugly, reread the problem before pushing on.",
          },
        ],
      },
      {
        heading: "Adding and subtracting fractions",
        blocks: [
          {
            type: "p",
            text: "Fractions can only be added or subtracted when the denominators match. Rewrite them with a common denominator, combine the numerators, and keep the denominator. To add 2 1/2 and 1 3/4, change 1/2 to 2/4: 2 2/4 + 1 3/4 = 3 5/4, and since 5/4 is 1 1/4, the sum is 4 1/4.",
          },
          {
            type: "example",
            title: "Borrowing from a whole number",
            problem:
              "A piece 3 5/8 feet long is cut from a 10-foot board. How long is the piece that is left?",
            steps: [
              "Write 10 as 9 8/8 so there is a fraction to subtract from.",
              "Subtract the fractions: 8/8 − 5/8 = 3/8.",
              "Subtract the whole numbers: 9 − 3 = 6.",
            ],
            answer: "6 3/8 feet",
          },
        ],
      },
      {
        heading: "Multiplying and dividing fractions",
        blocks: [
          {
            type: "p",
            text: "The word of after a fraction means multiply. To find 3/8 of 24 gallons, divide by the bottom and multiply by the top: 24 ÷ 8 = 3, then 3 × 3 = 9 gallons. To divide by a fraction, flip it and multiply. Change mixed numbers to improper fractions first.",
          },
          {
            type: "formula",
            label: "Dividing by a fraction",
            formula: "a ÷ b/c = a × c/b",
            note: "Example: 6 ÷ 3/4 = 6 × 4/3 = 24/3 = 8",
          },
          {
            type: "example",
            title: "How many portions?",
            problem:
              "A cook has 4 1/2 pounds of ground beef and makes patties that weigh 3/8 pound each. How many patties can be made?",
            steps: [
              "Change the mixed number: 4 1/2 = 9/2.",
              "Flip the divisor and multiply: 9/2 × 8/3 = 72/6.",
              "Simplify: 72 ÷ 6 = 12.",
            ],
            answer: "12 patties",
          },
        ],
      },
      {
        heading: "A fraction of what remains",
        blocks: [
          {
            type: "p",
            text: "Harder problems take a fraction of a leftover amount, not of the original. Work in order and track what is left after each step. When a problem gives the fraction used and asks what is left, subtract from 1: a tank that is 5/8 full has 3/8 of its space empty.",
          },
          {
            type: "example",
            problem:
              "Jay spends 1/4 of his $1,200 paycheck on rent and then 1/3 of what remains on a car payment. How much money is left?",
            steps: [
              "Rent: 1/4 × $1,200 = $300, leaving $900.",
              "Car payment: 1/3 × $900 = $300.",
              "Left: $900 − $300 = $600.",
            ],
            answer: "$600",
          },
          {
            type: "tip",
            text: "Adding 1/4 and 1/3 to get 7/12 would be wrong here, because the second fraction is taken from the remainder. Expect that mistake to show up among the answer choices.",
          },
        ],
      },
      {
        heading: "Decimals and money",
        blocks: [
          {
            type: "p",
            text: "Line up the decimal points to add or subtract. To multiply, ignore the decimal points, multiply, then put back as many decimal places as the two numbers had in total. Often it is quicker to split a number into easy pieces: 12.5 × $3.40 is 12 × $3.40 = $40.80 plus half of $3.40 = $1.70, or $42.50.",
          },
          {
            type: "table",
            headers: ["Fraction", "Decimal"],
            rows: [
              ["1/2", "0.5"],
              ["1/4", "0.25"],
              ["3/4", "0.75"],
              ["1/5", "0.2"],
              ["1/8", "0.125"],
              ["3/8", "0.375"],
              ["5/8", "0.625"],
              ["1/3", "about 0.333"],
              ["2/3", "about 0.667"],
            ],
          },
          {
            type: "example",
            title: "Price per pound and change",
            problem:
              "Chicken costs $6.40 per pound. Ana buys 2.5 pounds and pays with a $20 bill. How much change does she get?",
            steps: [
              "Two pounds cost 2 × $6.40 = $12.80.",
              "The half pound costs $3.20, so the total is $12.80 + $3.20 = $16.00.",
              "Change: $20.00 − $16.00 = $4.00.",
            ],
            answer: "$4.00",
          },
        ],
      },
    ],
    keyPoints: [
      "Match the denominators before adding or subtracting fractions, and borrow from the whole number when needed.",
      "Of means multiply; to divide by a fraction, flip it and multiply.",
      "Change mixed numbers to improper fractions before multiplying or dividing.",
      "For a fraction of the remainder, find what is left after each step instead of adding the fractions.",
      "Split decimals into easy pieces (the whole part plus a half or a quarter) to multiply without a calculator.",
    ],
  },
  {
    id: "ar-percent-interest",
    subject: "ar",
    topic: "Percent & Interest",
    title: "Percent, Discounts and Simple Interest",
    summary:
      "One setup, part = percent × whole, handles tips, tax, discounts, markups and commission. Add the simple interest formula and you are ready for every percent question.",
    minutes: 7,
    sections: [
      {
        heading: "Percent means per hundred",
        blocks: [
          {
            type: "p",
            text: "A percent is a fraction with a denominator of 100. To use a percent in a calculation, move the decimal point two places left: 6% = 0.06, 35% = 0.35, 125% = 1.25. Many common percents are easier to use as fractions.",
          },
          {
            type: "table",
            headers: ["Percent", "Decimal", "Fraction"],
            rows: [
              ["10%", "0.10", "1/10"],
              ["12.5%", "0.125", "1/8"],
              ["20%", "0.20", "1/5"],
              ["25%", "0.25", "1/4"],
              ["33 1/3%", "about 0.333", "1/3"],
              ["50%", "0.50", "1/2"],
              ["75%", "0.75", "3/4"],
            ],
          },
          {
            type: "tip",
            text: "Build any percent from 10%. To find 10%, move the decimal point one place left. Then 5% is half of that, 20% is double, and 15% is 10% plus 5%. For 15% of $60: $6 + $3 = $9.",
          },
        ],
      },
      {
        heading: "One setup for every percent question",
        blocks: [
          {
            type: "formula",
            label: "Percent equation",
            formula: "part = percent × whole",
            note: "Write the percent as a decimal. The whole is usually the number that follows the word of.",
          },
          {
            type: "list",
            items: [
              "Find the part: 30% of 80 is 0.30 × 80 = 24.",
              "Find the percent: part ÷ whole. 34 right out of 40 is 34 ÷ 40 = 0.85 = 85%.",
              "Find the whole: part ÷ percent. If 18 is 60% of a number, the number is 18 ÷ 0.60 = 30.",
            ],
          },
          {
            type: "example",
            title: "Finding the whole",
            problem:
              "A recruit has done 24 push-ups, which is 40% of her goal. What is her goal?",
            steps: ["Set up: 24 = 0.40 × goal.", "Divide: 24 ÷ 0.40 = 240 ÷ 4 = 60."],
            answer: "60 push-ups",
          },
        ],
      },
      {
        heading: "Discount, tax, tip, markup and commission",
        blocks: [
          {
            type: "p",
            text: "These are all the same two steps: find the percent of the starting amount, then add it or subtract it.",
          },
          {
            type: "list",
            items: [
              "Discount: subtract from the regular price.",
              "Sales tax and tip: add to the bill.",
              "Markup: add to what the store paid.",
              "Commission: a percent of sales, added to any base pay.",
            ],
          },
          {
            type: "example",
            title: "Discount, then tax",
            problem:
              "A $60 pair of boots is 15% off. Sales tax of 5% is charged on the sale price. What is the total cost?",
            steps: [
              "Discount: 15% of $60 = $9, so the sale price is $51.",
              "Tax: 5% of $51 = $2.55.",
              "Total: $51 + $2.55 = $53.55.",
            ],
            answer: "$53.55",
          },
          {
            type: "tip",
            text: "Two discounts in a row cannot be added together. 20% off and then 10% off a $150 coat is $120, then $108. That is not the same as 30% off, which would be $105. The second percent applies to the new, smaller price.",
          },
        ],
      },
      {
        heading: "Percent increase and decrease",
        blocks: [
          {
            type: "formula",
            label: "Percent change",
            formula: "percent change = amount of change ÷ original amount",
            note: "Always divide by the starting value, not the new one.",
          },
          {
            type: "example",
            problem: "A monthly bus pass goes from $50 to $62. What is the percent increase?",
            steps: ["Change: $62 − $50 = $12.", "Divide by the original: 12 ÷ 50 = 0.24."],
            answer: "24%",
          },
        ],
      },
      {
        heading: "Simple interest",
        blocks: [
          {
            type: "formula",
            label: "Simple interest",
            formula: "I = P × r × t",
            note: "P is the principal (the amount borrowed or deposited), r is the yearly rate as a decimal, and t is the time in years.",
          },
          {
            type: "p",
            text: "Time must be in years, so divide months by 12: 18 months is 1.5 years. Read the question closely. It may ask for the interest alone or for the total, which is principal plus interest. To find a missing rate, divide the interest by P × t.",
          },
          {
            type: "example",
            title: "Total repaid",
            problem:
              "Dee borrows $2,000 at 4% simple annual interest for 30 months. How much does she repay in all?",
            steps: [
              "Time: 30 ÷ 12 = 2.5 years.",
              "Interest: $2,000 × 0.04 × 2.5 = $80 × 2.5 = $200.",
              "Total: $2,000 + $200 = $2,200.",
            ],
            answer: "$2,200",
          },
          {
            type: "example",
            title: "Finding the rate",
            problem:
              "A $600 deposit earns $54 in simple interest over 2 years. What is the annual rate?",
            steps: ["P × t = $600 × 2 = $1,200.", "Rate: 54 ÷ 1,200 = 0.045."],
            answer: "4.5%",
          },
        ],
      },
    ],
    keyPoints: [
      "Part = percent × whole. Divide to find a missing percent or a missing whole.",
      "Build percents from 10% for fast mental math.",
      "Discounts subtract; tax, tips and markups add. Apply each percent to the current amount.",
      "Percent change = change ÷ original amount.",
      "Simple interest: I = P × r × t, with t in years. Add the principal if the question asks for the total.",
    ],
  },
  {
    id: "ar-ratios-proportions",
    subject: "ar",
    topic: "Ratios & Proportions",
    title: "Ratios, Proportions and Conversions",
    summary:
      "Ratios compare quantities and proportions scale them up or down. Learn to split a total by a ratio, set up and cross-multiply a proportion, and convert units.",
    minutes: 7,
    sections: [
      {
        heading: "What a ratio tells you",
        blocks: [
          {
            type: "p",
            text: "A ratio compares quantities: 5 cars to 2 trucks can be written 5:2 or 5/2. Order matters, so 5:2 is not 2:5. A ratio compares the parts to each other. To connect it to a total, add the parts: 5 cars to 2 trucks means 7 parts in all, so cars are 5/7 of the vehicles.",
          },
          {
            type: "example",
            title: "Splitting a total by a ratio",
            problem:
              "A 40-pound batch of trail mix has nuts and raisins in a ratio of 3 to 2. How many pounds of nuts are in it?",
            steps: [
              "Add the parts: 3 + 2 = 5 parts.",
              "Size of one part: 40 ÷ 5 = 8 pounds.",
              "Nuts are 3 parts: 3 × 8 = 24.",
            ],
            answer: "24 pounds",
          },
          {
            type: "tip",
            text: "If something is added to a mixture, turn the ratio into real amounts first, change the amounts, then write and reduce the new ratio.",
          },
        ],
      },
      {
        heading: "Setting up a proportion",
        blocks: [
          {
            type: "p",
            text: "A proportion says two ratios are equal. Use one whenever a problem says at the same rate. Put the same kind of quantity on top in both fractions, then cross-multiply.",
          },
          {
            type: "formula",
            label: "Cross-multiplication",
            formula: "If a/b = c/d, then a × d = b × c",
            note: "Multiply the two numbers on the complete diagonal, then divide by the number that is left.",
          },
          {
            type: "example",
            problem:
              "Three cans of paint cover 420 square feet. At the same rate, how many cans are needed to cover 980 square feet?",
            steps: [
              "Put cans over square feet: 3/420 = x/980.",
              "Cross-multiply: 420 × x = 3 × 980 = 2,940.",
              "Divide: 2,940 ÷ 420 = 7.",
            ],
            answer: "7 cans",
          },
        ],
      },
      {
        heading: "The unit-rate shortcut",
        blocks: [
          {
            type: "p",
            text: "Often it is faster to find the amount for one unit and then multiply. If 4 notebooks cost $10, one costs $2.50, so 10 cost $25. With recipes, find the amount per serving.",
          },
          {
            type: "example",
            title: "Scaling a recipe",
            problem:
              "A recipe that serves 4 uses 1 1/2 cups of broth. How much broth is needed to serve 10?",
            steps: [
              "Per serving: 1 1/2 ÷ 4 = 3/2 × 1/4 = 3/8 cup.",
              "For 10 servings: 10 × 3/8 = 30/8 = 3 3/4.",
            ],
            answer: "3 3/4 cups",
          },
          {
            type: "tip",
            text: "Check the direction. If the amount is being scaled up, the answer must be larger than what you started with. An upside-down proportion gives an answer that is too small.",
          },
        ],
      },
      {
        heading: "Scales and shadows",
        blocks: [
          {
            type: "p",
            text: "Maps and blueprints are proportions: drawing length compared with real length stays constant. If 1/4 inch stands for 1 foot, each inch stands for 4 feet, so a wall drawn 4 1/2 inches long is 4 1/2 × 4 = 18 feet. Shadow problems work the same way, because at any one moment every object has the same height-to-shadow ratio.",
          },
          {
            type: "example",
            title: "Using a shadow",
            problem:
              "A 5-foot post casts a 3-foot shadow. At the same time a tree casts a 12-foot shadow. How tall is the tree?",
            steps: [
              "Height over shadow: 5/3 = h/12.",
              "Cross-multiply: 3 × h = 5 × 12 = 60.",
              "Divide: h = 60 ÷ 3 = 20.",
            ],
            answer: "20 feet",
          },
        ],
      },
      {
        heading: "Converting units",
        blocks: [
          {
            type: "table",
            headers: ["Measure", "Equivalent"],
            rows: [
              ["1 foot", "12 inches"],
              ["1 yard", "3 feet"],
              ["1 square yard", "9 square feet"],
              ["1 mile", "5,280 feet"],
              ["1 pound", "16 ounces"],
              ["1 gallon", "4 quarts"],
              ["1 hour", "60 minutes"],
            ],
          },
          {
            type: "p",
            text: "Multiply to change to a smaller unit and divide to change to a larger one. Convert mixed units before you compute: 1 hour 20 minutes is 80 minutes. Area units are squared. A square yard is 3 feet by 3 feet, so divide square feet by 9, not 3: a 12-foot by 9-foot floor is 108 square feet, or 108 ÷ 9 = 12 square yards.",
          },
        ],
      },
    ],
    keyPoints: [
      "Add the parts of a ratio to get the whole, then find the size of one part.",
      "In a proportion, keep the same units in the same positions and cross-multiply.",
      "Finding the amount for one unit is often the quickest route.",
      "Scale drawings and shadows are proportions.",
      "Convert units before computing, and divide square feet by 9 to get square yards.",
    ],
  },
  {
    id: "ar-rates-distance-work",
    subject: "ar",
    topic: "Rates, Distance & Work",
    title: "Rates, Distance and Work",
    summary:
      "Distance, pay, fuel and work problems all run on one idea: amount = rate × time. Learn the three forms of the formula and how to combine rates.",
    minutes: 8,
    sections: [
      {
        heading: "One formula, three forms",
        blocks: [
          {
            type: "formula",
            label: "Distance",
            formula: "d = r × t",
            note: "Rearranged: r = d ÷ t and t = d ÷ r.",
          },
          {
            type: "p",
            text: "Units must agree. If speed is in miles per hour, time must be in hours. Divide minutes by 60 to get hours, and multiply a decimal part of an hour by 60 to get minutes: 0.75 hour is 45 minutes, not 75.",
          },
          {
            type: "table",
            headers: ["Minutes", "Part of an hour"],
            rows: [
              ["15", "1/4 or 0.25"],
              ["20", "1/3"],
              ["30", "1/2 or 0.5"],
              ["40", "2/3"],
              ["45", "3/4 or 0.75"],
            ],
          },
          {
            type: "example",
            title: "Finding time",
            problem:
              "A cyclist rides at 16 miles per hour. How many minutes does a 12-mile ride take?",
            steps: ["t = d ÷ r = 12 ÷ 16 = 0.75 hour.", "Convert: 0.75 × 60 = 45."],
            answer: "45 minutes",
          },
        ],
      },
      {
        heading: "Trips in parts and average speed",
        blocks: [
          {
            type: "p",
            text: "For a trip with two legs, find the time for each leg and add. Average speed for a whole trip is total distance divided by total time. Never just average the two speeds, because more time is spent at the slower one.",
          },
          {
            type: "example",
            title: "Average speed",
            problem:
              "A driver covers 90 miles at 45 mph and then 90 more miles at 30 mph. What is the average speed for the whole trip?",
            steps: [
              "First leg: 90 ÷ 45 = 2 hours.",
              "Second leg: 90 ÷ 30 = 3 hours.",
              "Total: 180 miles ÷ 5 hours = 36.",
            ],
            answer: "36 mph",
          },
        ],
      },
      {
        heading: "Two travelers",
        blocks: [
          {
            type: "list",
            items: [
              "Opposite directions (moving apart or toward each other): add the speeds.",
              "Same direction: subtract the speeds to find how fast the gap closes.",
              "Catch-up: time = head-start distance ÷ difference in speeds.",
            ],
          },
          {
            type: "example",
            title: "Catching up",
            problem:
              "A van leaves at 1:00 p.m. going 30 mph. A car leaves from the same place at 2:00 p.m. going 45 mph on the same road. When does the car catch the van?",
            steps: [
              "Head start: the van travels 30 miles in the first hour.",
              "Closing speed: 45 − 30 = 15 mph.",
              "Time to catch up: 30 ÷ 15 = 2 hours after 2:00 p.m.",
            ],
            answer: "4:00 p.m.",
          },
        ],
      },
      {
        heading: "Pay, fuel and flow rates",
        blocks: [
          {
            type: "p",
            text: "Anything with the word per is a rate and works like d = r × t. Pay = hourly rate × hours. Gallons used = miles ÷ miles per gallon. Time to fill a tank = gallons ÷ gallons per minute. Time and a half means 1.5 times the regular rate, and it applies only to the overtime hours.",
          },
          {
            type: "example",
            title: "Overtime pay",
            problem:
              "Rosa earns $18 an hour and time and a half for hours over 40. What is her gross pay for a 44-hour week?",
            steps: [
              "Regular pay: 40 × $18 = $720.",
              "Overtime rate: 1.5 × $18 = $27.",
              "Overtime pay: 4 × $27 = $108.",
              "Total: $720 + $108 = $828.",
            ],
            answer: "$828",
          },
        ],
      },
      {
        heading: "Work problems",
        blocks: [
          {
            type: "p",
            text: "If a job takes 6 hours, the worker finishes 1/6 of it each hour. When people or machines work together, add their hourly fractions, then flip the result to get the time.",
          },
          {
            type: "formula",
            label: "Working together",
            formula: "1/a + 1/b = 1/t",
            note: "a and b are the times alone and t is the time together. Shortcut for two workers: t = (a × b) ÷ (a + b).",
          },
          {
            type: "example",
            title: "Two pumps",
            problem:
              "One pump can empty a tank in 6 hours and a second pump can empty it in 3 hours. How long do they take working together?",
            steps: [
              "Add the rates: 1/6 + 1/3 = 1/6 + 2/6 = 3/6 = 1/2 of the tank per hour.",
              "Flip: at 1/2 tank per hour, the whole tank takes 2 hours.",
            ],
            answer: "2 hours",
          },
          {
            type: "p",
            text: "When every worker works at the same rate, more workers means less time. Multiply workers by days to get the size of the job: 4 workers for 9 days is 36 worker-days, so 12 workers need 36 ÷ 12 = 3 days.",
          },
          {
            type: "tip",
            text: "Sanity check: the time working together is always less than the faster worker's time alone. Adding or averaging the two times gives a wrong answer that is likely to be among the choices.",
          },
        ],
      },
    ],
    keyPoints: [
      "d = r × t, r = d ÷ t and t = d ÷ r, with matching units.",
      "Average speed = total distance ÷ total time, never the average of the speeds.",
      "Add speeds for opposite directions; subtract them for catch-up problems.",
      "Overtime is 1.5 × the regular rate, paid only on the extra hours.",
      "Combined work: add the fractions of the job done per hour, then flip.",
      "For the same job, workers × time stays constant.",
    ],
  },
  {
    id: "ar-averages-number-sense",
    subject: "ar",
    topic: "Averages & Number Sense",
    title: "Averages, Patterns and Number Sense",
    summary:
      "Mean and median, number patterns, estimation, and the careful multi-step arithmetic that many Arithmetic Reasoning questions come down to.",
    minutes: 7,
    sections: [
      {
        heading: "Mean and median",
        blocks: [
          {
            type: "formula",
            label: "Mean (average)",
            formula: "mean = sum of the values ÷ number of values",
          },
          {
            type: "p",
            text: "The median is the middle value after the numbers are put in order. With an even count, it is the mean of the two middle values. Always sort first; the middle number as listed is a trap.",
          },
          {
            type: "example",
            title: "Mean and median of a list",
            problem:
              "A squad's run times in minutes are 12, 7, 9, 20 and 7. Find the mean and the median.",
            steps: [
              "Sum: 12 + 7 + 9 + 20 + 7 = 55.",
              "Mean: 55 ÷ 5 = 11.",
              "Order: 7, 7, 9, 12, 20. The middle value is 9.",
            ],
            answer: "Mean 11 minutes, median 9 minutes",
          },
        ],
      },
      {
        heading: "Working backward from an average",
        blocks: [
          {
            type: "p",
            text: "Turn the formula around: total = average × count. This solves missing-score problems and combined averages.",
          },
          {
            type: "example",
            title: "Missing score",
            problem:
              "Tia scored 78, 84 and 90 on three tests. What does she need on the fourth test to average 85?",
            steps: [
              "Total needed: 4 × 85 = 340.",
              "Total so far: 78 + 84 + 90 = 252.",
              "Needed: 340 − 252 = 88.",
            ],
            answer: "88",
          },
          {
            type: "p",
            text: "To combine groups of different sizes, add the group totals and divide by the total count. If 10 people average 70 and 30 people average 90, the total is 700 + 2,700 = 3,400, and 3,400 ÷ 40 = 85. The answer sits closer to the larger group's average, not halfway between.",
          },
        ],
      },
      {
        heading: "Sequences and patterns",
        blocks: [
          {
            type: "p",
            text: "Find what happens from one term to the next by writing the differences between neighbors.",
          },
          {
            type: "list",
            items: [
              "Same difference each time: 4, 9, 14, 19 adds 5 at every step.",
              "Growing differences: 2, 5, 9, 14, 20 adds 3, 4, 5, 6, so the next term adds 7 and is 27.",
              "Same multiplier: 3, 6, 12, 24 doubles at every step.",
            ],
          },
          {
            type: "example",
            title: "A later term",
            problem:
              "A theater has 14 seats in the first row, 17 in the second and 20 in the third. If the pattern continues, how many seats are in the tenth row?",
            steps: [
              "Each row adds 3 seats.",
              "From row 1 to row 10 there are 9 steps: 9 × 3 = 27.",
              "14 + 27 = 41.",
            ],
            answer: "41 seats",
          },
          {
            type: "tip",
            text: "Count the steps carefully. The tenth term is 9 steps after the first, not 10.",
          },
        ],
      },
      {
        heading: "Order of operations and multi-step problems",
        blocks: [
          {
            type: "p",
            text: "Multiply and divide before you add and subtract, unless parentheses say otherwise. A flat fee plus a charge per unit is the classic case: a $30 fee plus $12 an hour for 5 hours is 30 + 12 × 5 = 30 + 60 = $90, not 42 × 5. If the first unit has its own price, take it out of the count first: 5 hours means 1 first hour and 4 additional hours.",
          },
          {
            type: "example",
            title: "Making change",
            problem:
              "Lee buys 4 sandwiches at $7.50 each and 2 drinks at $3.25 each and pays with two $20 bills. How much change does he get?",
            steps: [
              "Sandwiches: 4 × $7.50 = $30.00.",
              "Drinks: 2 × $3.25 = $6.50.",
              "Total: $30.00 + $6.50 = $36.50.",
              "Change: $40.00 − $36.50 = $3.50.",
            ],
            answer: "$3.50",
          },
          {
            type: "tip",
            text: "Write down each intermediate result. Wrong choices are usually what you get by stopping one step early.",
          },
        ],
      },
      {
        heading: "Estimation, time and measurement",
        blocks: [
          {
            type: "p",
            text: "When a question asks for the best estimate, round each number to something easy and then compute: 31 × 589 is about 30 × 600 = 18,000. Rounding is also a quick check on an exact answer.",
          },
          {
            type: "p",
            text: "For clock problems, add hours and minutes separately and trade 60 minutes for 1 hour. Starting at 10:50 a.m. and adding 3 hours 25 minutes gives 1:50 p.m. plus 25 minutes, which is 2:15 p.m.",
          },
          {
            type: "table",
            headers: ["Rectangle measure", "Formula", "Typical use"],
            rows: [
              ["Perimeter", "2 × (length + width)", "Fencing, trim, borders"],
              ["Area", "length × width", "Carpet, paint, sod"],
            ],
          },
        ],
      },
    ],
    keyPoints: [
      "Mean = sum ÷ count; median = the middle value after sorting.",
      "Total = average × count solves missing-score and combined-group problems.",
      "For sequences, look at the differences between neighboring terms.",
      "Multiply before adding: fee + rate × quantity.",
      "Round to easy numbers to estimate or to check an answer.",
      "Perimeter goes around a shape; area covers it.",
    ],
  },
];
