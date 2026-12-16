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
    const count = k === strokes.length - 1 ? left : Math.max(3, Math.round(POINTS * lengths[k] / total));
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

const layers: { r: number; nodes: Pair[] }[] = [
  { r: .07, nodes: [[-.88, -.42], [-.88, 0], [-.88, .42]] },
  { r: .07, nodes: [[-.3, -.6], [-.3, -.2], [-.3, .2], [-.3, .6]] },
  { r: .07, nodes: [[.3, -.42], [.3, 0], [.3, .42]] },
  { r: .12, nodes: [[.88, 0]] },
];
const network = sample(layers.flatMap(({ r, nodes }, i) => {
  const next = layers[i + 1];
  return nodes.flatMap(a => [arc(...a, r), ...(next?.nodes ?? []).map((b): Pair[] => {
    const angle = Math.atan2(b[1] - a[1], b[0] - a[0]);
    return [
      [a[0] + r * Math.cos(angle), a[1] + r * Math.sin(angle)],
      [b[0] - next.r * Math.cos(angle), b[1] - next.r * Math.sin(angle)],
    ];
  })]);
}));

export const SHAPES = [tangle, browser, network];
