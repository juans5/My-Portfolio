type Pair = [x: number, y: number];
/* pen is 0 where the line jumps to a new stroke, so that piece stays invisible. */
type Point = { x: number; y: number; pen: number };

export const POINTS = 1100;

// Spread the same number of points along every shape, so any shape can turn into any other.
function sample(strokes: Pair[][]): Point[] {
  const gap = (a: Pair, b: Pair) => Math.hypot(b[0] - a[0], b[1] - a[1]);
  const lengths = strokes.map(s => s.slice(1).reduce((sum, p, i) => sum + gap(s[i], p), 0));
  const total = lengths.reduce((a, b) => a + b);
  const points: Point[] = [];
  strokes.forEach((stroke, k) => {
    const left = POINTS - points.length;
    const count = k === strokes.length - 1 ? left : Math.max(14, Math.round(POINTS * lengths[k] / total));
    let segment = 0, passed = 0;
    for (let i = 0; i < count; i++) {
      const target = lengths[k] * i / (count - 1);
      while (segment < stroke.length - 2 && passed + gap(stroke[segment], stroke[segment + 1]) < target) {
        passed += gap(stroke[segment], stroke[segment + 1]);
        segment++;
      }
      const a = stroke[segment], b = stroke[segment + 1];
      const f = Math.min(1, (target - passed) / (gap(a, b) || 1));
      points.push({ x: a[0] + (b[0] - a[0]) * f, y: a[1] + (b[1] - a[1]) * f, pen: i ? 1 : 0 });
    }
  });
  return points;
}

function arc(x: number, y: number, r: number, from = 0, to = Math.PI * 2, steps = 26): Pair[] {
  return Array.from({ length: steps + 1 }, (_, i) => {
    const angle = from + (to - from) * i / steps;
    return [x + r * Math.cos(angle), y + r * Math.sin(angle)];
  });
}

function box(x: number, y: number, w: number, h: number, r: number): Pair[] {
  const q = Math.PI / 2;
  return [
    ...arc(x + r, y + r, r, 2 * q, 3 * q, 6), ...arc(x + w - r, y + r, r, 3 * q, 4 * q, 6),
    ...arc(x + w - r, y + h - r, r, 0, q, 6), ...arc(x + r, y + h - r, r, q, 2 * q, 6), [x, y + r],
  ];
}

// All shapes live in a box from -1 to 1.
const tangle = sample([Array.from({ length: 1600 }, (_, i): Pair => {
  const t = i / 1600 * Math.PI * 2;
  return [
    .52 * Math.sin(5 * t + .4) + .3 * Math.sin(13 * t + 1) + .16 * Math.sin(23 * t),
    .46 * Math.sin(7 * t + 1.3) + .28 * Math.cos(11 * t) + .14 * Math.sin(29 * t + 2),
  ];
})]);

const browser = sample([
  box(-1, -.72, 2, 1.44, .07),
  [[-1, -.5], [1, -.5]],
  arc(-.9, -.61, .025), arc(-.81, -.61, .025), arc(-.72, -.61, .025),
  [[-.82, -.28], [-.1, -.28]], [[-.82, -.14], [-.3, -.14]],
  [[-.82, .03], [-.2, .03]], [[-.82, .11], [-.34, .11]],
  box(-.82, .26, .36, .15, .04),
  box(.1, -.32, .74, .74, .05),
  [[.1, .28], [.32, .02], [.46, .16], [.64, -.08], [.84, .14]], arc(.3, -.14, .07),
  [[-.82, .56], [.84, .56]],
]);

// The S of the Setrace logo: its center line in icon pixels, then both edges of the letter.
const spine: Pair[][] = [
  [[331, 203], [326, 160], [296, 134], [250, 134]],
  [[250, 134], [208, 134], [181, 157], [181, 192]],
  [[181, 192], [181, 226], [205, 239], [258, 252]],
  [[258, 252], [312, 265], [337, 283], [337, 318]],
  [[337, 318], [337, 354], [308, 376], [262, 376]],
  [[262, 376], [210, 376], [180, 347], [175, 301]],
];
function letter(x: number, y: number, scale: number): Pair[] {
  const edge = (side: number) => spine.flatMap(([a, b, c, d]) => Array.from({ length: 13 }, (_, i): Pair => {
    const t = i / 12, u = 1 - t;
    const at = (k: 0 | 1) => u ** 3 * a[k] + 3 * u * u * t * b[k] + 3 * u * t * t * c[k] + t ** 3 * d[k];
    const slope = (k: 0 | 1) => u * u * (b[k] - a[k]) + 2 * u * t * (c[k] - b[k]) + t * t * (d[k] - c[k]);
    const half = 16.5 * side / Math.hypot(slope(0), slope(1));
    return [x + (at(0) - slope(1) * half - 256) * scale, y + (at(1) + slope(0) * half - 255) * scale];
  }));
  const outline = [...edge(1), ...edge(-1).reverse()];
  return [...outline, outline[0]];
}

// Setrace: the logo beside the app's Today screen.
const setrace = sample([
  box(-.98, -.43, .86, .86, .2),
  letter(-.55, 0, .0021),
  [[.22, -.74], [.48, -.74]],
  // The week, with today marked.
  ...[0, 1, 2, 4, 5, 6].map(day => arc(.24 + day * .1, -.53, .018, 0, Math.PI * 2, 10)),
  box(.49, -.6, .1, .14, .03),
  // Sessions this week: a ring with a dumbbell.
  box(.2, -.36, .68, .32, .06),
  arc(.37, -.2, .1),
  [[.32, -.235], [.32, -.165]], [[.32, -.2], [.42, -.2]], [[.42, -.235], [.42, -.165]],
  [[.54, -.24], [.68, -.24]], [[.54, -.15], [.8, -.15]],
  // Strength going up.
  [[.22, .3], [.36, .2], [.48, .24], [.62, .12], [.74, .15], [.86, .04]],
  // Start workout.
  box(.2, .46, .68, .16, .05),
  [[.5, .5], [.5, .58], [.57, .54], [.5, .5]],
  ...[0, 1, 2, 3].map(tab => arc(.3 + tab * .16, .755, .02, 0, Math.PI * 2, 10)),
  box(.2, .69, .68, .13, .06),
  // Long enough to give up the points that the small strokes borrow.
  box(.1, -.92, .88, 1.84, .14),
]);

export const SHAPES = [tangle, browser, setrace];
