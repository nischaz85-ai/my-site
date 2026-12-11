import type { Lesson } from "@/lib/types";

export const lessons: Lesson[] = [
  // ───────────────────────── Number Properties ─────────────────────────
  {
    id: "mk-number-properties",
    subject: "mk",
    topic: "Number Properties",
    title: "Number Properties: The Rules Behind Every Calculation",
    summary:
      "Order of operations, signed numbers, primes, GCF and LCM, fractions, decimals, percents and scientific notation. These rules are tested directly and hide inside almost every other math question.",
    minutes: 7,
    sections: [
      {
        heading: "Order of operations",
        blocks: [
          {
            type: "p",
            text: "When an expression mixes operations, there is only one correct order to work in. Remember it as PEMDAS.",
          },
          {
            type: "list",
            items: [
              "Parentheses: work inside grouping symbols first.",
              "Exponents: powers and roots come next.",
              "Multiplication and Division: equal rank, done from left to right.",
              "Addition and Subtraction: equal rank, done from left to right.",
            ],
          },
          {
            type: "example",
            title: "Using PEMDAS",
            problem: "What is 20 − 2 × (1 + 2)² ÷ 6?",
            steps: [
              "Parentheses: 1 + 2 = 3.",
              "Exponent: 3² = 9.",
              "Multiply and divide from left to right: 2 × 9 = 18, then 18 ÷ 6 = 3.",
              "Subtract: 20 − 3 = 17.",
            ],
            answer: "17",
          },
          {
            type: "tip",
            text: "The classic mistake is working straight from left to right. In 18 − 6 ÷ 2, the division happens first, so the answer is 18 − 3 = 15, not 6.",
          },
        ],
      },
      {
        heading: "Signed numbers and absolute value",
        blocks: [
          {
            type: "table",
            headers: ["Operation", "Rule", "Example"],
            rows: [
              ["Add, same signs", "Add and keep the sign", "−4 + (−5) = −9"],
              ["Add, different signs", "Subtract; keep the sign of the larger size", "−9 + 4 = −5"],
              ["Subtract", "Add the opposite", "−7 − (−12) = −7 + 12 = 5"],
              ["Multiply or divide, same signs", "Positive", "(−3)(−4) = 12"],
              ["Multiply or divide, different signs", "Negative", "−20 ÷ 5 = −4"],
            ],
          },
          {
            type: "p",
            text: "A negative number raised to an even power is positive; raised to an odd power it stays negative. So (−2)² = 4 but (−2)³ = −8.",
          },
          {
            type: "p",
            text: "Absolute value, written |x|, is a number's distance from zero, so it is never negative: |−7| = 7 and |7| = 7. Treat the bars like parentheses. Finish the work inside first, then drop any negative sign: |3 − 10| = |−7| = 7.",
          },
        ],
      },
      {
        heading: "Primes, factors, GCF and LCM",
        blocks: [
          {
            type: "p",
            text: "A prime number has exactly two factors: 1 and itself. The primes below 30 are 2, 3, 5, 7, 11, 13, 17, 19, 23 and 29. The number 1 is not prime, and 2 is the only even prime. To test any number under 100, check whether 2, 3, 5 or 7 divides it. If none does, it is prime.",
          },
          {
            type: "list",
            items: [
              "Quick test for 3: add the digits. For 57, 5 + 7 = 12, a multiple of 3, so 57 = 3 × 19 is not prime.",
              "Greatest common factor (GCF): the largest number that divides both numbers evenly.",
              "Least common multiple (LCM): the smallest number that both numbers divide into evenly.",
            ],
          },
          {
            type: "example",
            title: "GCF and LCM from prime factors",
            problem: "Find the GCF and the LCM of 12 and 18.",
            steps: [
              "Break each number into primes: 12 = 2² × 3 and 18 = 2 × 3².",
              "GCF: take each shared prime with its smaller power: 2 × 3 = 6.",
              "LCM: take every prime with its larger power: 2² × 3² = 36.",
              "Check: GCF × LCM = 6 × 36 = 216, which equals 12 × 18.",
            ],
            answer: "GCF = 6 and LCM = 36",
          },
        ],
      },
      {
        heading: "Fractions, decimals, percents and reciprocals",
        blocks: [
          {
            type: "list",
            items: [
              "Add or subtract fractions: get a common denominator first. 2/3 + 1/4 = 8/12 + 3/12 = 11/12.",
              "Multiply fractions: top times top, bottom times bottom. 2/3 × 3/5 = 6/15 = 2/5.",
              "Reciprocal: flip the fraction. The reciprocal of 3/4 is 4/3. Convert a mixed number first: 1 1/2 = 3/2, so its reciprocal is 2/3.",
              "Divide fractions: multiply by the reciprocal of the second fraction. 5/6 ÷ 2/3 = 5/6 × 3/2 = 15/12 = 5/4.",
              "Multiply decimals: multiply as whole numbers, then give the answer as many decimal places as the factors have in total. For 0.2 × 0.07, 2 × 7 = 14 with three places: 0.014.",
              "Percent means per hundred: 35% = 0.35 = 35/100. To find a percent of a number, multiply: 20% of 45 = 0.20 × 45 = 9.",
            ],
          },
          {
            type: "tip",
            text: "Build percents from 10%. For 35% of 80: 10% is 8, so 30% is 24 and 5% is 4. Total: 28.",
          },
        ],
      },
      {
        heading: "Scientific notation",
        blocks: [
          {
            type: "p",
            text: "Scientific notation writes a number as a value from 1 up to (but not including) 10, times a power of 10. A positive exponent means a large number; a negative exponent means a small one.",
          },
          {
            type: "formula",
            label: "Two examples",
            formula: "47,000 = 4.7 × 10⁴     0.0063 = 6.3 × 10⁻³",
            note: "Count how many places the decimal point moves to sit just after the first nonzero digit.",
          },
          {
            type: "example",
            title: "Multiplying in scientific notation",
            problem: "Write (3 × 10⁴) × (5 × 10²) in scientific notation.",
            steps: [
              "Multiply the front numbers: 3 × 5 = 15.",
              "Add the exponents: 10⁴ × 10² = 10⁶. So far: 15 × 10⁶.",
              "15 is not between 1 and 10. Rewrite it as 1.5 × 10¹, which raises the exponent by one: 1.5 × 10⁷.",
            ],
            answer: "1.5 × 10⁷",
          },
        ],
      },
    ],
    keyPoints: [
      "PEMDAS: parentheses, exponents, multiply and divide left to right, then add and subtract left to right.",
      "Subtracting a negative is adding, and two negatives multiply to a positive.",
      "Absolute value is distance from zero and is never negative.",
      "GCF uses the shared prime factors; LCM is the smallest number both divide into.",
      "To divide by a fraction, multiply by its reciprocal.",
      "In scientific notation, multiply the front numbers and add the exponents, then adjust so the front number is between 1 and 10.",
    ],
  },

  // ───────────────────────────── Algebra ─────────────────────────────
  {
    id: "mk-algebra",
    subject: "mk",
    topic: "Algebra",
    title: "Algebra: Expressions, Equations and Lines",
    summary:
      "How to evaluate and simplify expressions, solve equations and inequalities, handle two equations at once, and work with slope and the equation of a line.",
    minutes: 8,
    sections: [
      {
        heading: "Expressions: evaluate, simplify, translate",
        blocks: [
          {
            type: "p",
            text: "To evaluate an expression, replace each letter with its value. Put negative values in parentheses so the signs stay straight: if x = −3, then 2x² − x = 2(−3)² − (−3) = 18 + 3 = 21.",
          },
          {
            type: "p",
            text: "To simplify, distribute first and then combine like terms (terms with the same variable and power). A minus sign in front of parentheses changes every sign inside.",
          },
          {
            type: "example",
            title: "Distribute, then combine",
            problem: "Simplify 5x − 2(x − 4).",
            steps: [
              "Distribute −2 to both terms: 5x − 2x + 8.",
              "Combine like terms: 3x + 8.",
            ],
            answer: "3x + 8",
          },
          {
            type: "table",
            headers: ["Phrase", "Expression"],
            rows: [
              ["the sum of a number and 7", "n + 7"],
              ["4 less than a number", "n − 4"],
              ["twice a number, decreased by 5", "2n − 5"],
              ["the product of 3 and a number", "3n"],
              ["a number divided by 6", "n/6"],
              ["3 times the sum of a number and 2", "3(n + 2)"],
            ],
          },
          {
            type: "tip",
            text: "Watch the order with 'less than'. The phrase '5 less than x' means x − 5, not 5 − x.",
          },
        ],
      },
      {
        heading: "Solving linear equations",
        blocks: [
          {
            type: "p",
            text: "The goal is to get the variable alone. Whatever you do to one side, do to the other.",
          },
          {
            type: "list",
            items: [
              "Clear parentheses by distributing. Clear a fraction by multiplying both sides by its denominator.",
              "Combine like terms on each side.",
              "Move variable terms to one side and plain numbers to the other.",
              "Divide by the number in front of the variable.",
            ],
          },
          {
            type: "example",
            title: "Variables on both sides",
            problem: "Solve 4(x − 3) = 2x + 6.",
            steps: [
              "Distribute: 4x − 12 = 2x + 6.",
              "Subtract 2x from both sides: 2x − 12 = 6.",
              "Add 12 to both sides: 2x = 18.",
              "Divide by 2: x = 9.",
              "Check: 4(9 − 3) = 24 and 2(9) + 6 = 24.",
            ],
            answer: "x = 9",
          },
          {
            type: "tip",
            text: "If you get stuck, plug each answer choice into the equation. The one that makes both sides equal is correct.",
          },
        ],
      },
      {
        heading: "Inequalities",
        blocks: [
          {
            type: "p",
            text: "Solve an inequality exactly like an equation, with one extra rule: when you multiply or divide both sides by a negative number, flip the inequality sign.",
          },
          {
            type: "example",
            title: "Flipping the sign",
            problem: "Solve 7 − 3x ≤ 19.",
            steps: [
              "Subtract 7 from both sides: −3x ≤ 12.",
              "Divide by −3 and flip the sign: x ≥ −4.",
              "Test x = 0, which should work: 7 − 3(0) = 7, and 7 ≤ 19 is true.",
            ],
            answer: "x ≥ −4",
          },
        ],
      },
      {
        heading: "Systems of two equations",
        blocks: [
          {
            type: "p",
            text: "A system asks for the x and y that make both equations true. With elimination, you add or subtract the equations so one variable cancels. With substitution, you solve one equation for a variable and put that into the other.",
          },
          {
            type: "example",
            title: "Elimination",
            problem: "Solve 3x + y = 13 and x − y = 3.",
            steps: [
              "The y terms are opposites, so add the equations: 4x = 16.",
              "Divide by 4: x = 4.",
              "Substitute into x − y = 3: 4 − y = 3, so y = 1.",
              "Check in the first equation: 3(4) + 1 = 13.",
            ],
            answer: "x = 4 and y = 1",
          },
          {
            type: "tip",
            text: "Read which variable the question asks for. The value of the other variable is almost always one of the wrong choices.",
          },
        ],
      },
      {
        heading: "Slope and the equation of a line",
        blocks: [
          {
            type: "formula",
            label: "Slope between two points",
            formula: "m = (y₂ − y₁)/(x₂ − x₁)",
            note: "Rise over run. Subtract in the same order on the top and the bottom.",
          },
          {
            type: "formula",
            label: "Slope-intercept form",
            formula: "y = mx + b",
            note: "m is the slope and b is the y-intercept, the point where the line crosses the y-axis.",
          },
          {
            type: "example",
            title: "Line from a slope and a point",
            problem: "Find the equation of the line with slope −2 that passes through (3, 1).",
            steps: [
              "Start with y = mx + b and m = −2: y = −2x + b.",
              "Substitute the point: 1 = −2(3) + b, so 1 = −6 + b.",
              "Add 6 to both sides: b = 7.",
            ],
            answer: "y = −2x + 7",
          },
          {
            type: "list",
            items: [
              "Parallel lines have equal slopes.",
              "Perpendicular lines have negative reciprocal slopes, such as 2 and −1/2, or 3/4 and −4/3.",
              "To read the slope of a line like 3x − 4y = 12, solve for y first: y = (3/4)x − 3, so the slope is 3/4.",
            ],
          },
        ],
      },
    ],
    keyPoints: [
      "Distribute before combining like terms, and carry a minus sign to every term inside the parentheses.",
      "Do the same thing to both sides of an equation until the variable stands alone.",
      "Flip the inequality sign when you multiply or divide by a negative number.",
      "For a system, eliminate one variable, solve, then substitute back.",
      "Slope is change in y over change in x. In y = mx + b, m is the slope and b is the y-intercept.",
      "Parallel lines have equal slopes; perpendicular lines have negative reciprocal slopes.",
    ],
  },

  // ──────────────────────── Exponents & Roots ────────────────────────
  {
    id: "mk-exponents-roots",
    subject: "mk",
    topic: "Exponents & Roots",
    title: "Exponents and Roots",
    summary:
      "The exponent rules, zero and negative exponents, square and cube roots, simplifying radicals, and what a fractional exponent means.",
    minutes: 7,
    sections: [
      {
        heading: "What an exponent means",
        blocks: [
          {
            type: "p",
            text: "An exponent tells you how many times to use the base as a factor: 2³ = 2 × 2 × 2 = 8. It does not mean 2 × 3.",
          },
          {
            type: "p",
            text: "Parentheses decide what the exponent applies to. (−3)² = (−3)(−3) = 9, but −3² means −(3²) = −9. A negative base in parentheses gives a positive result for an even exponent and a negative result for an odd one: (−3)⁴ = 81 and (−2)³ = −8.",
          },
        ],
      },
      {
        heading: "The exponent rules",
        blocks: [
          {
            type: "table",
            headers: ["Situation", "What to do", "Example"],
            rows: [
              ["Multiplying, same base", "Add the exponents", "x³ · x⁴ = x⁷"],
              ["Dividing, same base", "Subtract the exponents", "x⁸ ÷ x² = x⁶"],
              ["Power of a power", "Multiply the exponents", "(x³)⁴ = x¹²"],
              ["Power of a product", "Apply the exponent to every factor", "(2x³)² = 4x⁶"],
              ["Zero exponent", "Any nonzero base gives 1", "5⁰ = 1"],
              ["Negative exponent", "Take the reciprocal", "2⁻³ = 1/2³ = 1/8"],
            ],
          },
          {
            type: "example",
            title: "Combining the rules",
            problem: "Simplify (3x²)³ · x⁻⁴.",
            steps: [
              "Power of a product: (3x²)³ = 3³ · (x²)³ = 27x⁶.",
              "Multiply by x⁻⁴ by adding exponents: 6 + (−4) = 2.",
            ],
            answer: "27x²",
          },
          {
            type: "tip",
            text: "Exponents are added only when you multiply powers of the same base. x³ + x⁴ cannot be combined, and x³ · y⁴ stays as it is. Also remember that a negative exponent never makes a number negative; it makes a fraction.",
          },
        ],
      },
      {
        heading: "Square roots and cube roots",
        blocks: [
          {
            type: "p",
            text: "A square root asks: what number times itself gives this? √(49) = 7 because 7² = 49. A cube root asks which number used three times as a factor gives this: ∛(64) = 4 because 4 × 4 × 4 = 64. Memorize the values below so you recognize them instantly.",
          },
          {
            type: "table",
            headers: ["n", "n²", "n³"],
            rows: [
              ["2", "4", "8"],
              ["3", "9", "27"],
              ["4", "16", "64"],
              ["5", "25", "125"],
              ["6", "36", "216"],
              ["7", "49", "343"],
              ["8", "64", "512"],
              ["9", "81", "729"],
              ["10", "100", "1,000"],
              ["11", "121", "1,331"],
              ["12", "144", "1,728"],
            ],
          },
          {
            type: "p",
            text: "Three more squares worth knowing: 13² = 169, 14² = 196 and 15² = 225.",
          },
        ],
      },
      {
        heading: "Simplifying radicals",
        blocks: [
          {
            type: "p",
            text: "A radical is in simplest form when the number under the root has no perfect-square factor left. One rule does the work.",
          },
          {
            type: "formula",
            label: "Product rule for roots",
            formula: "√(a × b) = √a × √b",
            note: "It works for multiplication and division only, never for addition or subtraction.",
          },
          {
            type: "example",
            title: "Pulling out a perfect square",
            problem: "Simplify √(48).",
            steps: [
              "Find the largest perfect square that divides 48: 48 = 16 × 3.",
              "Split the root: √(48) = √(16) × √3.",
              "Take the root of the perfect square: 4√3.",
            ],
            answer: "4√3",
          },
          {
            type: "p",
            text: "Radicals add the way like terms do: only matching roots combine. Simplify each one first, then add the numbers in front.",
          },
          {
            type: "example",
            title: "Adding radicals",
            problem: "Simplify √(12) + √(27).",
            steps: [
              "√(12) = √(4 × 3) = 2√3.",
              "√(27) = √(9 × 3) = 3√3.",
              "Add the numbers in front: 2√3 + 3√3 = 5√3.",
            ],
            answer: "5√3",
          },
          {
            type: "tip",
            text: "A root cannot be split across addition. √(9 + 16) = √(25) = 5, not 3 + 4 = 7.",
          },
        ],
      },
      {
        heading: "Fractional exponents and root equations",
        blocks: [
          {
            type: "p",
            text: "A fractional exponent is a root in disguise. The bottom number names the root and the top number is the power. So 25^(1/2) = √(25) = 5, and 8^(1/3) = ∛(8) = 2.",
          },
          {
            type: "example",
            title: "A fractional exponent",
            problem: "What is 27^(2/3)?",
            steps: [
              "The denominator 3 means cube root: ∛(27) = 3.",
              "The numerator 2 means square: 3² = 9.",
            ],
            answer: "9",
          },
          {
            type: "p",
            text: "To solve an equation that contains a square root, get the root alone and square both sides. If √(x − 1) = 5, then x − 1 = 25 and x = 26.",
          },
        ],
      },
    ],
    keyPoints: [
      "Multiply powers of the same base: add exponents. Divide: subtract. Power of a power: multiply.",
      "x⁰ = 1 for any nonzero x, and a negative exponent means reciprocal: 2⁻³ = 1/8.",
      "(−3)² = 9 but −3² = −9. Parentheses matter.",
      "To simplify a radical, pull out the largest perfect-square factor: √(48) = 4√3.",
      "Only like radicals can be added: 2√3 + 3√3 = 5√3.",
      "In a fractional exponent, the denominator is the root and the numerator is the power.",
    ],
  },

  // ───────────────────── Quadratics & Factoring ─────────────────────
  {
    id: "mk-quadratics-factoring",
    subject: "mk",
    topic: "Quadratics & Factoring",
    title: "Quadratics and Factoring",
    summary:
      "Multiplying binomials with FOIL, factoring trinomials and differences of squares, and solving quadratic equations by factoring.",
    minutes: 8,
    sections: [
      {
        heading: "Multiplying binomials with FOIL",
        blocks: [
          {
            type: "p",
            text: "To multiply two binomials, multiply every term in the first by every term in the second. FOIL keeps track of the four products: First, Outer, Inner, Last.",
          },
          {
            type: "example",
            title: "FOIL",
            problem: "Multiply (x + 4)(x − 6).",
            steps: [
              "First: x · x = x².",
              "Outer: x · (−6) = −6x.",
              "Inner: 4 · x = 4x.",
              "Last: 4 · (−6) = −24.",
              "Combine the middle terms: x² − 6x + 4x − 24 = x² − 2x − 24.",
            ],
            answer: "x² − 2x − 24",
          },
          {
            type: "table",
            headers: ["Pattern", "Result", "Example"],
            rows: [
              ["(a + b)²", "a² + 2ab + b²", "(x + 5)² = x² + 10x + 25"],
              ["(a − b)²", "a² − 2ab + b²", "(x − 3)² = x² − 6x + 9"],
              ["(a + b)(a − b)", "a² − b²", "(x + 4)(x − 4) = x² − 16"],
            ],
          },
          {
            type: "tip",
            text: "(x + 5)² is not x² + 25. Write it as (x + 5)(x + 5) and FOIL so you keep the middle term.",
          },
        ],
      },
      {
        heading: "Factoring: common factors and differences of squares",
        blocks: [
          {
            type: "p",
            text: "Factoring is FOIL in reverse: you rewrite an expression as a product. Always look for a common factor first. In 6x² + 9x both terms share 3x, so 6x² + 9x = 3x(2x + 3).",
          },
          {
            type: "formula",
            label: "Difference of squares",
            formula: "a² − b² = (a + b)(a − b)",
            note: "This works only for subtraction. A sum of squares such as x² + 9 does not factor this way.",
          },
          {
            type: "p",
            text: "Examples: x² − 25 = (x + 5)(x − 5), and 4x² − 9 = (2x + 3)(2x − 3). Use both ideas together when you can: 2x² − 50 = 2(x² − 25) = 2(x + 5)(x − 5).",
          },
        ],
      },
      {
        heading: "Factoring trinomials",
        blocks: [
          {
            type: "p",
            text: "To factor x² + bx + c, find two numbers that multiply to c and add to b. Those two numbers go into the parentheses.",
          },
          {
            type: "table",
            headers: ["Signs in the trinomial", "Signs of the two numbers"],
            rows: [
              ["c positive, b positive", "Both positive"],
              ["c positive, b negative", "Both negative"],
              ["c negative", "One of each; the larger one takes the sign of b"],
            ],
          },
          {
            type: "example",
            title: "Factoring a trinomial",
            problem: "Factor x² − 3x − 10.",
            steps: [
              "List pairs that multiply to −10: 1 and −10, −1 and 10, 2 and −5, −2 and 5.",
              "Pick the pair that adds to −3: 2 and −5.",
              "Write the factors: (x + 2)(x − 5).",
              "Check with FOIL: x² − 5x + 2x − 10 = x² − 3x − 10.",
            ],
            answer: "(x + 2)(x − 5)",
          },
          {
            type: "p",
            text: "When x² has a number in front, as in 2x² + 5x + 3, use trial and check. The first terms must be 2x and x, and the last terms must multiply to 3. Testing (2x + 3)(x + 1) gives 2x² + 2x + 3x + 3 = 2x² + 5x + 3, so it works.",
          },
        ],
      },
      {
        heading: "Solving quadratics by factoring",
        blocks: [
          {
            type: "p",
            text: "The zero product rule: if a product equals zero, at least one factor is zero. So (x − 2)(x + 7) = 0 means x − 2 = 0 or x + 7 = 0, which gives x = 2 or x = −7. Each solution has the opposite sign of the number in its factor.",
          },
          {
            type: "list",
            items: [
              "Move every term to one side so the other side is 0.",
              "Factor.",
              "Set each factor equal to 0 and solve.",
            ],
          },
          {
            type: "example",
            title: "Solving by factoring",
            problem: "Solve x² + 3x = 28.",
            steps: [
              "Subtract 28 to get 0 on one side: x² + 3x − 28 = 0.",
              "Two numbers that multiply to −28 and add to 3 are 7 and −4, so (x + 7)(x − 4) = 0.",
              "Set each factor to 0: x = −7 or x = 4.",
              "Check x = 4: 16 + 12 = 28. Check x = −7: 49 − 21 = 28.",
            ],
            answer: "x = −7 or x = 4",
          },
          {
            type: "tip",
            text: "Never divide both sides by x. In x² = 5x, dividing by x leaves only x = 5 and loses the solution x = 0. Instead write x² − 5x = 0, factor it as x(x − 5) = 0, and get x = 0 or x = 5.",
          },
        ],
      },
      {
        heading: "Simplifying fractions that contain polynomials",
        blocks: [
          {
            type: "p",
            text: "Factor the top and the bottom, then cancel factors that match. You may cancel only whole factors, never single terms that are being added or subtracted.",
          },
          {
            type: "example",
            title: "Factor, then cancel",
            problem: "Simplify (x² − 4)/(x² + 3x + 2).",
            steps: [
              "Factor the top: (x + 2)(x − 2).",
              "Factor the bottom: (x + 2)(x + 1).",
              "Cancel the common factor (x + 2).",
            ],
            answer: "(x − 2)/(x + 1)",
          },
          {
            type: "tip",
            text: "On a factoring question you can check any choice by multiplying it back out. Look at the last term and the middle term first; a wrong choice usually fails one of them right away.",
          },
        ],
      },
    ],
    keyPoints: [
      "FOIL: First, Outer, Inner, Last, then combine the middle terms.",
      "(a + b)² = a² + 2ab + b². Do not drop the middle term.",
      "Difference of squares: a² − b² = (a + b)(a − b).",
      "To factor x² + bx + c, find two numbers that multiply to c and add to b.",
      "To solve a quadratic: get 0 on one side, factor, and set each factor equal to 0.",
      "Cancel common factors, never individual terms.",
    ],
  },

  // ───────────────────────────── Geometry ─────────────────────────────
  {
    id: "mk-geometry",
    subject: "mk",
    topic: "Geometry",
    title: "Geometry: Angles, Shapes and Solids",
    summary:
      "The angle facts, triangle rules, and perimeter, area and volume formulas that Mathematics Knowledge expects you to know by heart.",
    minutes: 8,
    sections: [
      {
        heading: "Angles and parallel lines",
        blocks: [
          {
            type: "list",
            items: [
              "A right angle is 90°, a straight line is 180°, and a full turn is 360°.",
              "Complementary angles add to 90°. Supplementary angles add to 180°.",
              "An acute angle is less than 90°. An obtuse angle is between 90° and 180°.",
              "When two lines cross, the angles opposite each other (vertical angles) are equal.",
            ],
          },
          {
            type: "p",
            text: "When a transversal crosses two parallel lines it makes eight angles, but only two different sizes. Corresponding angles are equal, and so are alternate interior angles. Interior angles on the same side of the transversal are supplementary. If one angle is 70°, every angle is either 70° or 110°.",
          },
        ],
      },
      {
        heading: "Triangles",
        blocks: [
          {
            type: "list",
            items: [
              "The three angles of any triangle add to 180°.",
              "Isosceles: two equal sides and two equal angles. Equilateral: three equal sides and three 60° angles.",
              "In a right triangle, the hypotenuse is the side opposite the 90° angle. It is always the longest side.",
            ],
          },
          {
            type: "formula",
            label: "Pythagorean theorem",
            formula: "a² + b² = c²",
            note: "a and b are the legs and c is the hypotenuse. It works for right triangles only.",
          },
          {
            type: "example",
            title: "Finding a missing leg",
            problem: "A right triangle has a leg of 5 and a hypotenuse of 13. Find the other leg.",
            steps: [
              "Set up: 5² + b² = 13².",
              "Square: 25 + b² = 169.",
              "Subtract 25: b² = 144.",
              "Take the square root: b = 12.",
            ],
            answer: "12",
          },
          {
            type: "table",
            headers: ["Right triangle", "Sides", "Example"],
            rows: [
              ["3-4-5 and its multiples", "3 : 4 : 5", "6-8-10, 9-12-15"],
              ["5-12-13 and its multiples", "5 : 12 : 13", "10-24-26"],
              ["45°-45°-90°", "leg, leg, leg × √2", "5, 5, 5√2"],
              ["30°-60°-90°", "short leg, short leg × √3, short leg × 2", "4, 4√3, 8"],
            ],
          },
        ],
      },
      {
        heading: "Perimeter, area and circles",
        blocks: [
          {
            type: "p",
            text: "Perimeter is the distance around a figure: add the sides. Area is the surface inside, measured in square units.",
          },
          {
            type: "table",
            headers: ["Shape", "Perimeter", "Area"],
            rows: [
              ["Square, side s", "4s", "s²"],
              ["Rectangle, length l and width w", "2l + 2w", "l × w"],
              ["Triangle, base b and height h", "sum of the three sides", "(1/2) × b × h"],
              ["Parallelogram, base b and height h", "sum of the four sides", "b × h"],
              ["Trapezoid, bases b₁ and b₂, height h", "sum of the four sides", "(1/2) × (b₁ + b₂) × h"],
              ["Circle, radius r", "circumference = 2πr", "πr²"],
            ],
          },
          {
            type: "p",
            text: "The height is always measured at a right angle to the base; it is not a slanted side. For circles, the diameter is twice the radius, and answers are usually left in terms of π.",
          },
          {
            type: "example",
            title: "Circle from a diameter",
            problem: "A circle has a diameter of 12. Find its circumference and its area.",
            steps: [
              "Radius: 12 ÷ 2 = 6.",
              "Circumference: 2π(6) = 12π.",
              "Area: π(6²) = 36π.",
            ],
            answer: "Circumference 12π and area 36π",
          },
          {
            type: "tip",
            text: "Check whether the question gives the radius or the diameter. Putting the diameter into πr² makes the area four times too large.",
          },
        ],
      },
      {
        heading: "Volume",
        blocks: [
          {
            type: "table",
            headers: ["Solid", "Volume"],
            rows: [
              ["Rectangular box", "length × width × height"],
              ["Cube, edge s", "s³"],
              ["Cylinder, radius r and height h", "πr²h"],
            ],
          },
          {
            type: "example",
            title: "Volume of a cylinder",
            problem: "Find the volume of a cylinder with a radius of 2 and a height of 7.",
            steps: [
              "Area of the circular base: π(2²) = 4π.",
              "Multiply by the height: 4π × 7 = 28π.",
            ],
            answer: "28π cubic units",
          },
        ],
      },
      {
        heading: "Polygons, similar figures and distance",
        blocks: [
          {
            type: "formula",
            label: "Sum of the interior angles of a polygon with n sides",
            formula: "(n − 2) × 180°",
            note: "Triangle 180°, quadrilateral 360°, pentagon 540°, hexagon 720°. In a regular polygon all angles are equal, so divide the sum by n.",
          },
          {
            type: "p",
            text: "Similar figures have the same shape but different sizes. Their angles match and their sides are in proportion. If a 3-4-5 triangle is similar to one whose shortest side is 12, the scale factor is 12 ÷ 3 = 4, so the other sides are 16 and 20.",
          },
          {
            type: "formula",
            label: "Distance between two points",
            formula: "d = √((x₂ − x₁)² + (y₂ − y₁)²)",
            note: "This is the Pythagorean theorem with the changes in x and y as the legs. From (1, 2) to (6, 14) the changes are 5 and 12, so the distance is 13.",
          },
        ],
      },
    ],
    keyPoints: [
      "Triangle angles add to 180°, supplementary angles add to 180°, and complementary angles add to 90°.",
      "Parallel lines cut by a transversal make only two angle sizes, and the two sizes add to 180°.",
      "a² + b² = c² for right triangles. Know 3-4-5 and 5-12-13.",
      "Circle: C = 2πr and A = πr². Halve the diameter first.",
      "Volume of a box is length × width × height; volume of a cylinder is πr²h.",
      "The interior angles of an n-sided polygon total (n − 2) × 180°.",
    ],
  },
];
