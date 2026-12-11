// Generates the Assembling Objects question bank and lessons.
//
//   node scripts/generate-ao.mjs            writes data/questions/ao.ts and data/lessons/ao.ts
//
// Every question is drawn by this script, so the answer key is correct by
// construction: wrong choices are built to differ from the right one in a
// measurable way (see `clearlyDifferent` and the connection distractors).
// The output is deterministic; change SEED or the counts to get a new set.
import { writeFileSync } from "node:fs";
import { fileURLToPath } from "node:url";
import path from "node:path";

const SEED = 4181;
const PUZZLE_COUNT = 24;
const CONNECT_COUNT = 24;

// ── Random numbers ───────────────────────────────────────────────────────
function mulberry32(seed) {
  let a = seed >>> 0;
  return () => {
    a = (a + 0x6d2b79f5) >>> 0;
    let t = a;
    t = Math.imul(t ^ (t >>> 15), t | 1);
    t ^= t + Math.imul(t ^ (t >>> 7), t | 61);
    return ((t ^ (t >>> 14)) >>> 0) / 4294967296;
  };
}
const random = mulberry32(SEED);
const rand = (min, max) => min + random() * (max - min);
const randInt = (min, max) => Math.floor(rand(min, max + 1));
const pick = (items) => items[Math.floor(random() * items.length)];
function shuffled(items) {
  const result = [...items];
  for (let i = result.length - 1; i > 0; i--) {
    const j = Math.floor(random() * (i + 1));
    [result[i], result[j]] = [result[j], result[i]];
  }
  return result;
}

// ── Geometry ─────────────────────────────────────────────────────────────
const DEG = Math.PI / 180;
const sub = (a, b) => [a[0] - b[0], a[1] - b[1]];
const cross = (a, b) => a[0] * b[1] - a[1] * b[0];
const dist = (a, b) => Math.hypot(a[0] - b[0], a[1] - b[1]);

function area(poly) {
  let sum = 0;
  for (let i = 0; i < poly.length; i++) sum += cross(poly[i], poly[(i + 1) % poly.length]);
  return Math.abs(sum) / 2;
}
function perimeter(poly) {
  let sum = 0;
  for (let i = 0; i < poly.length; i++) sum += dist(poly[i], poly[(i + 1) % poly.length]);
  return sum;
}
function centroid(poly) {
  let x = 0;
  let y = 0;
  let twiceArea = 0;
  for (let i = 0; i < poly.length; i++) {
    const p = poly[i];
    const q = poly[(i + 1) % poly.length];
    const c = cross(p, q);
    twiceArea += c;
    x += (p[0] + q[0]) * c;
    y += (p[1] + q[1]) * c;
  }
  return [x / (3 * twiceArea), y / (3 * twiceArea)];
}
function bounds(points) {
  const xs = points.map((p) => p[0]);
  const ys = points.map((p) => p[1]);
  const minX = Math.min(...xs);
  const maxX = Math.max(...xs);
  const minY = Math.min(...ys);
  const maxY = Math.max(...ys);
  return { minX, maxX, minY, maxY, width: maxX - minX, height: maxY - minY };
}
/** Rotate about the origin, then scale, then move. `flip` mirrors left-right first. */
function place(point, { angle = 0, scale = 1, dx = 0, dy = 0, flip = false }) {
  const x = flip ? -point[0] : point[0];
  const y = point[1];
  const cos = Math.cos(angle * DEG);
  const sin = Math.sin(angle * DEG);
  return [(x * cos - y * sin) * scale + dx, (x * sin + y * cos) * scale + dy];
}
const placeAll = (points, t) => points.map((p) => place(p, t));
const recenter = (poly, c = centroid(poly)) => poly.map((p) => sub(p, c));

/** Splits a convex polygon by the infinite line through a and b. */
function splitConvex(poly, a, b) {
  const direction = sub(b, a);
  const side = poly.map((p) => cross(direction, sub(p, a)));
  const left = [];
  const right = [];
  for (let i = 0; i < poly.length; i++) {
    const p = poly[i];
    const q = poly[(i + 1) % poly.length];
    const sp = side[i];
    const sq = side[(i + 1) % poly.length];
    if (sp >= 0) left.push(p);
    if (sp <= 0) right.push(p);
    if ((sp > 0 && sq < 0) || (sp < 0 && sq > 0)) {
      const t = sp / (sp - sq);
      const hit = [p[0] + (q[0] - p[0]) * t, p[1] + (q[1] - p[1]) * t];
      left.push(hit);
      right.push(hit);
    }
  }
  return [left, right].filter((piece) => piece.length >= 3 && area(piece) > 1e-6);
}
function shortestEdge(poly) {
  let shortest = Infinity;
  for (let i = 0; i < poly.length; i++) {
    shortest = Math.min(shortest, dist(poly[i], poly[(i + 1) % poly.length]));
  }
  return shortest;
}
function pointOnPerimeter(poly, fraction) {
  let target = perimeter(poly) * fraction;
  for (let i = 0; i < poly.length; i++) {
    const p = poly[i];
    const q = poly[(i + 1) % poly.length];
    const length = dist(p, q);
    if (target <= length) {
      const t = target / length;
      return [p[0] + (q[0] - p[0]) * t, p[1] + (q[1] - p[1]) * t];
    }
    target -= length;
  }
  return poly[0];
}

// ── SVG output ───────────────────────────────────────────────────────────
const n = (value) => String(Math.round(value * 10) / 10);
const pointList = (poly) => poly.map((p) => `${n(p[0])},${n(p[1])}`).join(" ");
const svg = (width, height, body) =>
  `<svg viewBox="0 0 ${width} ${height}" xmlns="http://www.w3.org/2000/svg" fill="none" stroke="currentColor" stroke-width="2" stroke-linejoin="round" stroke-linecap="round">${body}</svg>`;
const polygon = (poly) => `<polygon points="${pointList(poly)}" fill="var(--sunken)"/>`;

// ── Puzzle questions: which figure do these pieces make? ─────────────────
function regular(sides, radius, startAngle = -90) {
  return Array.from({ length: sides }, (_, i) => {
    const angle = (startAngle + (360 / sides) * i) * DEG;
    return [radius * Math.cos(angle), radius * Math.sin(angle)];
  });
}
const OUTLINES = [
  { name: "square", round: false, poly: [[-50, -50], [50, -50], [50, 50], [-50, 50]] },
  { name: "rectangle", round: false, poly: [[-66, -40], [66, -40], [66, 40], [-66, 40]] },
  { name: "right triangle", round: false, poly: recenter([[0, 0], [0, 100], [124, 100]]) },
  { name: "triangle", round: false, poly: recenter([[0, -62], [62, 48], [-62, 48]]) },
  { name: "hexagon", round: false, poly: regular(6, 58, 0) },
  { name: "circle", round: true, poly: regular(40, 54) },
  { name: "pentagon", round: false, poly: recenter([[-48, 50], [48, 50], [48, -8], [0, -54], [-48, -8]]) },
  { name: "trapezoid", round: false, poly: recenter([[-68, 42], [68, 42], [34, -42], [-34, -42]]) },
  { name: "octagon", round: false, poly: regular(8, 56, 22.5) },
];

/** Cuts an outline with straight lines into 3 to 5 reasonably sized pieces. */
function cutOutline(outline, wantPieces) {
  for (let attempt = 0; attempt < 400; attempt++) {
    const cuts = wantPieces === 3 ? 2 : pick([2, 3]);
    let pieces = [outline.poly];
    for (let c = 0; c < cuts; c++) {
      const start = random();
      const a = pointOnPerimeter(outline.poly, start);
      const b = pointOnPerimeter(outline.poly, (start + rand(0.28, 0.72)) % 1);
      pieces = pieces.flatMap((piece) => splitConvex(piece, a, b));
    }
    if (pieces.length !== wantPieces) continue;
    const total = area(outline.poly);
    const minEdge = outline.round ? 0 : 13;
    if (pieces.some((piece) => area(piece) / total < 0.1)) continue;
    if (pieces.some((piece) => !outline.round && shortestEdge(piece) < minEdge)) continue;
    // Round pieces: reject slivers by comparing area with bounding box.
    if (pieces.some((piece) => Math.min(bounds(piece).width, bounds(piece).height) < 22)) continue;
    return pieces;
  }
  return null;
}

/** Size-sorted description of a set of pieces, used to compare two assemblies. */
function signature(pieces, total) {
  return pieces
    .map((piece) => ({ area: area(piece) / total, perimeter: perimeter(piece) / Math.sqrt(total) }))
    .sort((a, b) => a.area - b.area || a.perimeter - b.perimeter);
}
/** True when two sets of pieces could not be mistaken for the same set. */
function clearlyDifferent(a, b) {
  if (a.length !== b.length) return true;
  return a.some(
    (piece, i) =>
      Math.abs(piece.area - b[i].area) > 0.07 || Math.abs(piece.perimeter - b[i].perimeter) > 0.3,
  );
}

function assembledFigure(outline, pieces, label) {
  const box = bounds(outline.poly);
  const scale = Math.min(150 / box.width, 112 / box.height, 1.15);
  const t = { scale, dx: 100 - ((box.minX + box.maxX) / 2) * scale, dy: 70 - ((box.minY + box.maxY) / 2) * scale };
  const body = pieces.map((piece) => polygon(placeAll(piece, t))).join("");
  return { svg: svg(200, 140, body), alt: label };
}

function piecesFigure(pieces) {
  const order = shuffled(pieces).map((piece) => ({ poly: recenter(piece), angle: randInt(0, 11) * 30 }));
  const slot = 400 / order.length;
  const rotated = order.map((item) => placeAll(item.poly, { angle: item.angle }));
  const scale = Math.min(
    1,
    ...rotated.map((poly) => {
      const box = bounds(poly);
      return Math.min((slot - 16) / box.width, 104 / box.height);
    }),
  );
  const body = rotated
    .map((poly, i) => {
      const box = bounds(poly);
      const dx = slot * (i + 0.5) - ((box.minX + box.maxX) / 2) * scale;
      const dy = 65 - ((box.minY + box.maxY) / 2) * scale;
      return polygon(placeAll(poly, { scale, dx, dy }));
    })
    .join("");
  return {
    svg: svg(400, 130, body),
    alt: `${order.length} separate flat pieces, turned at different angles, that fit together to make one figure.`,
  };
}

function makePuzzle(index) {
  const wantPieces = [3, 3, 4, 4, 4, 5][index % 6];
  for (let attempt = 0; attempt < 200; attempt++) {
    const outline = pick(OUTLINES);
    const pieces = cutOutline(outline, wantPieces);
    if (!pieces) continue;
    const total = area(outline.poly);
    const options = [{ outline, pieces, signature: signature(pieces, total) }];

    // Two wrong choices keep the outline and change the cuts; the third may change the outline.
    for (let d = 0; d < 3 && options.length === d + 1; d++) {
      for (let tries = 0; tries < 60; tries++) {
        const other = d === 2 && random() < 0.5 ? pick(OUTLINES.filter((o) => o !== outline)) : outline;
        const otherPieces = cutOutline(other, wantPieces);
        if (!otherPieces) continue;
        const sig = signature(otherPieces, area(other.poly));
        if (options.every((option) => clearlyDifferent(option.signature, sig))) {
          options.push({ outline: other, pieces: otherPieces, signature: sig });
          break;
        }
      }
    }
    if (options.length !== 4) continue;

    const answer = index % 4;
    const wrong = shuffled(options.slice(1));
    const ordered = [...wrong];
    ordered.splice(answer, 0, options[0]);
    const sidesOf = (piece) => (outline.round ? null : piece.length);
    const sideCounts = pieces.map(sidesOf);
    const shapeWords = outline.round
      ? `${pieces.length} pieces`
      : describePieces(sideCounts);
    return {
      topic: "Puzzle Assembly",
      difficulty: wantPieces === 3 ? 1 : wantPieces === 4 ? 2 : 3,
      figure: piecesFigure(pieces),
      question: "Which figure can be made by fitting these pieces together?",
      choiceFigures: ordered.map((option, i) =>
        assembledFigure(option.outline, option.pieces, `Choice figure ${i + 1}: a ${option.outline.name} divided into ${option.pieces.length} pieces.`),
      ),
      choices: ordered.map((option, i) => `Assembled figure ${i + 1} (${option.outline.name})`),
      answer,
      explanation: `The pieces are ${shapeWords}. Only the correct figure is a ${outline.name} cut into pieces of exactly those shapes and sizes. Pieces may be turned, but in the other figures at least one piece has a different shape or size.`,
    };
  }
  throw new Error("could not build a puzzle question");
}

function describePieces(sideCounts) {
  const names = { 3: "triangle", 4: "four-sided piece", 5: "five-sided piece", 6: "six-sided piece", 7: "seven-sided piece" };
  const counts = new Map();
  for (const sides of sideCounts) counts.set(sides, (counts.get(sides) ?? 0) + 1);
  const words = ["zero", "one", "two", "three", "four", "five"];
  const parts = [...counts.entries()]
    .sort((a, b) => a[0] - b[0])
    .map(([sides, count]) => `${words[count]} ${names[sides] ?? `${sides}-sided piece`}${count > 1 ? "s" : ""}`);
  return parts.length === 1 ? parts[0] : `${parts.slice(0, -1).join(", ")} and ${parts.at(-1)}`;
}

// ── Connection questions: which figure joins point A to point B? ─────────
// Anchors on one shape are chosen so no two could be confused, even if the
// shape is turned over. `chiral` shapes look different when mirrored.
function arcPolygon(radius, fromDeg, toDeg, steps) {
  return Array.from({ length: steps + 1 }, (_, i) => {
    const angle = (fromDeg + ((toDeg - fromDeg) * i) / steps) * DEG;
    return [radius * Math.cos(angle), radius * Math.sin(angle)];
  });
}
const SHAPES = [
  {
    name: "rectangle", chiral: false, poly: [[-48, -26], [48, -26], [48, 26], [-48, 26]],
    anchors: [
      { at: [-48, -26], text: "a corner of the rectangle" },
      { at: [0, -26], text: "the middle of a long side of the rectangle" },
      { at: [48, 0], text: "the middle of a short side of the rectangle" },
      { at: [0, 0], text: "the center of the rectangle" },
    ],
  },
  {
    name: "L shape", chiral: true, poly: [[-40, -48], [-6, -48], [-6, 14], [40, 14], [40, 48], [-40, 48]],
    anchors: [
      { at: [-6, 14], text: "the inside corner of the L" },
      { at: [-23, -48], text: "the end of the tall arm of the L" },
      { at: [40, 31], text: "the end of the short arm of the L" },
      { at: [-40, 48], text: "the outer corner at the bend of the L" },
    ],
  },
  {
    name: "right triangle", chiral: true, poly: [[-24, -46], [-24, 40], [38, 40]],
    anchors: [
      { at: [-24, 40], text: "the square corner of the triangle" },
      { at: [-24, -46], text: "the sharpest point of the triangle" },
      { at: [7, -3], text: "the middle of the longest side of the triangle" },
    ],
  },
  {
    name: "tall triangle", chiral: false, poly: [[0, -52], [38, 38], [-38, 38]],
    anchors: [
      { at: [0, -52], text: "the top point of the tall triangle" },
      { at: [0, 38], text: "the middle of the short side of the tall triangle" },
      { at: [38, 38], text: "a corner on the short side of the tall triangle" },
    ],
  },
  {
    name: "circle", chiral: false, poly: regular(40, 36),
    anchors: [
      { at: [0, 0], text: "the center of the circle" },
      { at: [36, 0], text: "the edge of the circle" },
    ],
  },
  {
    name: "half circle", chiral: false, poly: arcPolygon(46, 180, 360, 24).map((p) => [p[0], p[1] + 20]),
    anchors: [
      { at: [0, 20], text: "the middle of the straight side of the half circle" },
      { at: [0, -26], text: "the top of the curve of the half circle" },
      { at: [46, 20], text: "a corner of the half circle" },
    ],
  },
  {
    name: "house shape", chiral: false, poly: [[-36, 44], [36, 44], [36, -8], [0, -46], [-36, -8]],
    anchors: [
      { at: [0, -46], text: "the peak of the house shape" },
      { at: [0, 44], text: "the middle of the bottom of the house shape" },
      { at: [36, 44], text: "a bottom corner of the house shape" },
      { at: [0, 6], text: "the center of the house shape" },
    ],
  },
  {
    name: "T shape", chiral: false, poly: [[-46, -44], [46, -44], [46, -14], [14, -14], [14, 48], [-14, 48], [-14, -14], [-46, -14]],
    anchors: [
      { at: [0, 48], text: "the bottom end of the T" },
      { at: [0, -44], text: "the middle of the top of the T" },
      { at: [46, -29], text: "one end of the crossbar of the T" },
      { at: [14, -14], text: "an inside corner of the T" },
    ],
  },
  {
    name: "flag", chiral: true, poly: [[-30, -50], [-18, -50], [-18, -46], [36, -22], [-18, 2], [-18, 50], [-30, 50]],
    anchors: [
      { at: [36, -22], text: "the tip of the flag" },
      { at: [-24, 50], text: "the bottom of the flagpole" },
      { at: [-24, -50], text: "the top of the flagpole" },
    ],
  },
  {
    name: "arrow", chiral: false, poly: [[-50, -11], [6, -11], [6, -30], [50, 0], [6, 30], [6, 11], [-50, 11]],
    anchors: [
      { at: [50, 0], text: "the point of the arrow" },
      { at: [-50, 0], text: "the tail end of the arrow" },
      { at: [6, -30], text: "one barb of the arrowhead" },
    ],
  },
  {
    name: "trapezoid", chiral: false, poly: [[-50, 28], [50, 28], [24, -28], [-24, -28]],
    anchors: [
      { at: [0, 28], text: "the middle of the long side of the trapezoid" },
      { at: [0, -28], text: "the middle of the short top side of the trapezoid" },
      { at: [50, 28], text: "a corner on the long side of the trapezoid" },
    ],
  },
  {
    name: "square", chiral: false, poly: [[-36, -36], [36, -36], [36, 36], [-36, 36]],
    anchors: [
      { at: [-36, -36], text: "a corner of the square" },
      { at: [0, -36], text: "the middle of a side of the square" },
      { at: [0, 0], text: "the center of the square" },
    ],
  },
  {
    name: "slanted box", chiral: false, poly: [[-52, 26], [22, 26], [52, -26], [-22, -26]],
    anchors: [
      { at: [-52, 26], text: "a sharp corner of the slanted box" },
      { at: [22, 26], text: "a wide corner of the slanted box" },
      { at: [0, 0], text: "the center of the slanted box" },
    ],
  },
];

const DOT = 4.2;
const dot = (p) => `<circle cx="${n(p[0])}" cy="${n(p[1])}" r="${DOT}" fill="currentColor" stroke="var(--surface)" stroke-width="1.5"/>`;

/** Draws two shapes side by side, each turned at its own angle, joined dot to dot. */
function connectionFigure(parts, label) {
  const centers = [[58, 70], [152, 70]];
  let body = "";
  const dots = [];
  parts.forEach((part, i) => {
    const turned = placeAll(part.shape.poly, { angle: part.angle, flip: part.flip });
    const box = bounds(turned);
    const scale = Math.min(74 / box.width, 96 / box.height, 0.92);
    const t = {
      angle: part.angle,
      flip: part.flip,
      scale,
      dx: centers[i][0] - ((box.minX + box.maxX) / 2) * scale,
      dy: centers[i][1] + part.lift - ((box.minY + box.maxY) / 2) * scale,
    };
    body += polygon(placeAll(part.shape.poly, t));
    dots.push(place(part.anchor.at, t));
  });
  body += `<line x1="${n(dots[0][0])}" y1="${n(dots[0][1])}" x2="${n(dots[1][0])}" y2="${n(dots[1][1])}" stroke="var(--accent)" stroke-width="2.5"/>`;
  body += dots.map(dot).join("");
  return { svg: svg(210, 140, body), alt: label };
}

/** The question picture: each shape upright with its marked point, lettered A and B. */
function markedShapesFigure(first, second) {
  const centers = [[92, 68], [308, 68]];
  let body = "";
  [first, second].forEach((part, i) => {
    const box = bounds(part.shape.poly);
    const scale = Math.min(104 / box.width, 104 / box.height, 1.1);
    const t = { scale, dx: centers[i][0] - ((box.minX + box.maxX) / 2) * scale, dy: centers[i][1] - ((box.minY + box.maxY) / 2) * scale };
    body += polygon(placeAll(part.shape.poly, t));
    const p = place(part.anchor.at, t);
    const middle = place(centroid(part.shape.poly), t);
    // Push the letter away from the shape's middle; for a center point, put it above.
    let away = sub(p, middle);
    const length = Math.hypot(away[0], away[1]);
    away = length < 6 ? [0, -1] : [away[0] / length, away[1] / length];
    const letter = [p[0] + away[0] * 15, p[1] + away[1] * 15 + 4.5];
    body += dot(p);
    body += `<text x="${n(letter[0])}" y="${n(letter[1])}" text-anchor="middle" fill="var(--accent)" stroke="none" font-size="14" font-weight="700">${"AB"[i]}</text>`;
  });
  body += `<line x1="170" y1="68" x2="230" y2="68" stroke="var(--accent)" stroke-width="2.5"/>${dot([170, 68])}${dot([230, 68])}`;
  body += `<text x="170" y="54" text-anchor="middle" fill="var(--accent)" stroke="none" font-size="14" font-weight="700">A</text>`;
  body += `<text x="230" y="54" text-anchor="middle" fill="var(--accent)" stroke="none" font-size="14" font-weight="700">B</text>`;
  return {
    svg: svg(400, 136, body),
    alt: `A ${first.shape.name} with point A marked at ${first.anchor.text}, a ${second.shape.name} with point B marked at ${second.anchor.text}, and between them a line whose ends are labeled A and B.`,
  };
}

function makeConnection(index) {
  const wantMirror = index % 3 !== 0;
  for (let attempt = 0; attempt < 500; attempt++) {
    const [s1, s2] = shuffled(SHAPES).slice(0, 2);
    if (wantMirror !== (s1.chiral || s2.chiral)) continue;
    const a1 = pick(s1.anchors);
    const a2 = pick(s2.anchors);
    const other1 = pick(s1.anchors.filter((a) => a !== a1));
    const other2 = pick(s2.anchors.filter((a) => a !== a2));
    const turn = () => randInt(0, 23) * 15;
    const lift = () => randInt(-10, 10);
    const part = (shape, anchor, flip = false) => ({ shape, anchor, flip, angle: turn(), lift: lift() });

    const correct = { parts: [part(s1, a1), part(s2, a2)], why: null };
    const wrong = [
      { parts: [part(s1, other1), part(s2, a2)], why: `one puts the line at ${other1.text} instead of ${a1.text}` },
      { parts: [part(s1, a1), part(s2, other2)], why: `one puts the line at ${other2.text} instead of ${a2.text}` },
    ];
    if (wantMirror) {
      const flipFirst = s1.chiral && (!s2.chiral || random() < 0.5);
      wrong.push({
        parts: [part(s1, a1, flipFirst), part(s2, a2, !flipFirst)],
        why: `one shows the ${flipFirst ? s1.name : s2.name} flipped over into its mirror image`,
      });
    } else {
      wrong.push({ parts: [part(s1, other1), part(s2, other2)], why: "one has both points in the wrong place" });
    }

    const answer = (index + 1) % 4;
    const ordered = shuffled(wrong);
    ordered.splice(answer, 0, correct);
    const reasons = wrong.map((w) => w.why);
    return {
      topic: "Connecting Points",
      difficulty: !wantMirror ? 1 : s1.chiral && s2.chiral ? 3 : 2,
      figure: markedShapesFigure({ shape: s1, anchor: a1 }, { shape: s2, anchor: a2 }),
      question: "Which figure shows the two shapes joined by a line from point A to point B?",
      choiceFigures: ordered.map((option, i) =>
        connectionFigure(
          option.parts,
          `Choice figure ${i + 1}: a ${s1.name} and a ${s2.name} joined by a line, from ${option.parts[0].anchor.text}${option.parts[0].flip ? " (shape mirrored)" : ""} to ${option.parts[1].anchor.text}${option.parts[1].flip ? " (shape mirrored)" : ""}.`,
        ),
      ),
      choices: ordered.map((option, i) => `Connected figure ${i + 1}`),
      answer,
      explanation: `Point A is at ${a1.text} and point B is at ${a2.text}, so the line must run between exactly those two places. Of the wrong figures, ${reasons[0]}, ${reasons[1]}, and ${reasons[2]}. Shapes may be turned, but never flipped.`,
    };
  }
  throw new Error("could not build a connection question");
}

// ── Build everything ─────────────────────────────────────────────────────
const puzzles = Array.from({ length: PUZZLE_COUNT }, (_, i) => makePuzzle(i));
const connections = Array.from({ length: CONNECT_COUNT }, (_, i) => makeConnection(i));
const questions = [...puzzles, ...connections].map((q, i) => ({
  id: `ao-${String(i + 1).padStart(3, "0")}`,
  subject: "ao",
  ...q,
}));

const s = (value) => JSON.stringify(value);
const figureSource = (figure, indent) =>
  `{\n${indent}  alt: ${s(figure.alt)},\n${indent}  svg: ${s(figure.svg)},\n${indent}}`;
const questionSource = (q) => `  {
    id: ${s(q.id)},
    subject: "ao",
    topic: ${s(q.topic)},
    difficulty: ${q.difficulty},
    figure: ${figureSource(q.figure, "    ")},
    question: ${s(q.question)},
    choiceFigures: [
${q.choiceFigures.map((f) => `      ${figureSource(f, "      ")},`).join("\n")}
    ],
    choices: [${q.choices.map(s).join(", ")}],
    answer: ${q.answer},
    explanation:
      ${s(q.explanation)},
  },`;

const root = path.resolve(path.dirname(fileURLToPath(import.meta.url)), "..");
const header = "// Generated by scripts/generate-ao.mjs. Do not edit by hand; change the script and run it again.\n";
writeFileSync(
  path.join(root, "data/questions/ao.ts"),
  `${header}import type { Question } from "@/lib/types";\n\nexport const questions: Question[] = [\n${questions.map(questionSource).join("\n")}\n];\n`,
);

// Lessons use two of the generated questions as worked examples.
const puzzleExample = puzzles.find((q) => q.difficulty === 2);
const connectExample = connections.find((q) => q.difficulty === 2);
const lessons = [
  {
    id: "ao-puzzle-assembly",
    subject: "ao",
    topic: "Puzzle Assembly",
    title: "Puzzles: Fitting Pieces Together",
    summary: "How to tell which finished figure a set of loose pieces makes, without getting lost turning them in your head.",
    minutes: 5,
    sections: [
      {
        heading: "What the question looks like",
        blocks: [
          { type: "p", text: "You see a row of loose, flat pieces. Below it are four finished figures. Exactly one of them can be built from the pieces shown, using every piece once and with nothing left over." },
          { type: "figure", figure: puzzleExample.figure, caption: "The pieces, turned at different angles." },
          { type: "figure", figure: puzzleExample.choiceFigures[puzzleExample.answer], caption: "The figure those pieces make." },
          { type: "p", text: "The pieces may be slid and turned, like parts on a table. They are never flipped over, and they never change size." },
        ],
      },
      {
        heading: "A method that works",
        blocks: [
          { type: "list", items: [
            "Count the pieces. A finished figure with a different number of parts is out immediately.",
            "Name each piece by its number of sides: two triangles and a four-sided piece, for example. A choice with the wrong mix is out.",
            "Pick the most unusual piece, such as the largest one or the one with the sharpest point, and look for it in each choice.",
            "Compare sizes. Wrong choices often have the right kinds of shapes in the wrong proportions, such as two equal halves where the pieces show one large part and one small part.",
            "Check the outline last. The pieces of a circle have curved edges; the pieces of a square do not.",
          ] },
          { type: "tip", text: "Do not try to rebuild the whole figure in your head. Eliminating three choices is faster and safer than proving one." },
        ],
      },
      {
        heading: "Traps to expect",
        blocks: [
          { type: "table", headers: ["Trap", "How to catch it"], rows: [
            ["Right outline, cut in different places", "Compare the largest piece with the largest part of the figure"],
            ["Right pieces, wrong count", "Count before anything else"],
            ["Similar pieces in the wrong proportions", "Check whether a cut is near the middle or near an edge"],
            ["A different outline altogether", "Curved edges mean a round figure; count the outside corners"],
          ] },
        ],
      },
      {
        heading: "Pacing",
        blocks: [
          { type: "p", text: "The computer test gives 18 minutes for 15 questions, a little over a minute each. Most can be settled in 30 seconds by counting and checking one distinctive piece, which leaves time for the hard ones." },
          { type: "tip", text: "If two choices still look possible, compare them with each other. Find the one place they differ, then check that detail against the pieces." },
        ],
      },
    ],
    keyPoints: [
      "Every piece is used once; pieces are turned and slid but never flipped or resized.",
      "Count the pieces first, then match the kinds of shapes.",
      "Use the most distinctive piece to test each choice.",
      "Size and proportion separate the close choices.",
      "Eliminate wrong choices instead of rebuilding the figure mentally.",
    ],
  },
  {
    id: "ao-connecting-points",
    subject: "ao",
    topic: "Connecting Points",
    title: "Connections: Joining Point A to Point B",
    summary: "How to find the figure where two shapes are joined at exactly the marked points.",
    minutes: 5,
    sections: [
      {
        heading: "What the question looks like",
        blocks: [
          { type: "p", text: "You see two shapes. One has a dot labeled A, the other a dot labeled B, and a short line shows that A must be joined to B. The four choices show the same two shapes joined by a line, turned to new angles. Only one has the line touching both shapes at the marked points." },
          { type: "figure", figure: connectExample.figure, caption: "Point A and point B, and the line that must join them." },
          { type: "figure", figure: connectExample.choiceFigures[connectExample.answer], caption: "The correct connection: both shapes are turned, but each dot is in the same place on its shape." },
        ],
      },
      {
        heading: "Describe each point in words",
        blocks: [
          { type: "p", text: "Before looking at the choices, say where each dot sits on its shape: at a corner, in the middle of a side, or in the center. Add which corner or side if the shape has different ones: the sharpest point of the triangle, the inside corner of the L, the long side of the rectangle." },
          { type: "p", text: "That description does not change when the shape is turned. A dot at the tip of an arrow is still at the tip when the arrow points down." },
          { type: "tip", text: "Check one shape at a time. Find every choice where point A is right, then check point B only in those." },
        ],
      },
      {
        heading: "Watch for flipped shapes",
        blocks: [
          { type: "p", text: "Shapes may be turned any amount, but not flipped over. A flipped shape is a mirror image, and for a lopsided shape such as an L or a flag the mirror image is a different shape. The dot can be in what looks like the right place and the choice is still wrong." },
          { type: "list", items: [
            "To test an L: put the tall arm pointing up. If the foot points right in the question, it must point right in the answer.",
            "Symmetrical shapes such as circles, squares and plain rectangles look the same flipped, so you only need to check the dot.",
          ] },
        ],
      },
      {
        heading: "Traps to expect",
        blocks: [
          { type: "table", headers: ["Trap", "How to catch it"], rows: [
            ["Dot moved from a corner to the middle of a side", "Say the location in words first"],
            ["Dot on the wrong corner or wrong side", "Note what makes that corner or side different"],
            ["Dot in the center instead of on the edge", "A center point has the line crossing into the shape"],
            ["Shape flipped into its mirror image", "Turn it upright in your head and compare which way it faces"],
          ] },
        ],
      },
    ],
    keyPoints: [
      "Put each marked point into words: which corner, which side, or the center.",
      "Turning a shape does not move the point relative to the shape.",
      "Check point A in all four choices, then point B in the survivors.",
      "A flipped (mirror-image) shape makes the choice wrong even if the dots look right.",
      "Symmetrical shapes cannot be caught by flipping; lopsided ones can.",
    ],
  },
];

writeFileSync(
  path.join(root, "data/lessons/ao.ts"),
  `${header}import type { Lesson } from "@/lib/types";\n\nexport const lessons: Lesson[] = ${JSON.stringify(lessons, null, 2)};\n`,
);

console.log(`Wrote ${questions.length} questions (${puzzles.length} puzzles, ${connections.length} connections) and ${lessons.length} lessons.`);
