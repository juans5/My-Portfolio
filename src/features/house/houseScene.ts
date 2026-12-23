import { POINTS, SHAPES } from "@/lib/lineShapes";
import { SECTIONS } from "@/lib/site";

type Options = {
  rooms: [string, string, string, string];
  captions: string[];
  still: boolean;
};

type Pair = [number, number];
type Vec = [number, number, number];
type Camera = { pos: Vec; look: Vec };
type Key = Camera & { p: number };
type Room = [x: number, z: number, width: number, depth: number];
type Item =
  | { kind: "panel"; a: Pair; b: Pair; text: string }
  | { kind: "box"; center: Pair; size: Vec; gold?: boolean };

const clamp01 = (v: number) => Math.max(0, Math.min(1, v));
function smoothstep(a: number, b: number, v: number) {
  const x = clamp01((v - a) / (b - a));
  return x * x * (3 - 2 * x);
}
const lerp = (a: number, b: number, k: number) => a + (b - a) * k;
const add = (a: Vec, b: Vec): Vec => [a[0] + b[0], a[1] + b[1], a[2] + b[2]];
const sub = (a: Vec, b: Vec): Vec => [a[0] - b[0], a[1] - b[1], a[2] - b[2]];
const mul = (a: Vec, k: number): Vec => [a[0] * k, a[1] * k, a[2] * k];
const lerp3 = (a: Vec, b: Vec, k: number) => add(a, mul(sub(b, a), k));
const dot = (a: Vec, b: Vec) => a[0] * b[0] + a[1] * b[1] + a[2] * b[2];
const cross = (a: Vec, b: Vec): Vec =>
  [a[1] * b[2] - a[2] * b[1], a[2] * b[0] - a[0] * b[2], a[0] * b[1] - a[1] * b[0]];
const norm = (a: Vec) => mul(a, 1 / (Math.hypot(...a) || 1));

// Catmull-Rom interpolation keeps the camera moving smoothly through each key.
function keyed(keys: Key[], p: number): Camera {
  let i = 0;
  while (i < keys.length - 2 && p > keys[i + 1].p) i++;
  const k0 = keys[Math.max(0, i - 1)], k1 = keys[i], k2 = keys[i + 1], k3 = keys[Math.min(keys.length - 1, i + 2)];
  const t = clamp01((p - k1.p) / (k2.p - k1.p)), t2 = t * t, t3 = t2 * t;
  function curve(a: Vec, b: Vec, c: Vec, d: Vec): Vec {
    const at = (j: number) => .5 * (2 * b[j] + (-a[j] + c[j]) * t +
      (2 * a[j] - 5 * b[j] + 4 * c[j] - d[j]) * t2 + (-a[j] + 3 * b[j] - 3 * c[j] + d[j]) * t3);
    return [at(0), at(1), at(2)];
  }
  return { pos: curve(k0.pos, k1.pos, k2.pos, k3.pos), look: curve(k0.look, k1.look, k2.look, k3.look) };
}

// Home, Projects, About and Contact surround the courtyard.
const ROOMS: Room[] = [[-4, -11, 8, 7], [-14, -5, 10, 10], [-4, 4, 8, 7], [4, -4, 8, 8]];
const DOORS: Pair[] = [[0, -11], [0, -4], [-4, 0], [0, 4], [4, 0]];
const ITEMS: Item[] = [
  { kind: "panel", a: [-12.5, -5], b: [-9, -5], text: "ONMO+" },
  { kind: "panel", a: [-9, 5], b: [-12.5, 5], text: "Setrace" },
  { kind: "box", center: [0, 8.5], size: [2.6, 1.1, .78] },
  { kind: "box", center: [9.5, 0], size: [1, 1.4, 1], gold: true },
];
const CENTER: Vec = [-1, 0, 0];
const WALL_H = 2.6;
const INITIALS: Pair[][] = [
  [[-.6, 2], [-.6, -1], [-.9, -1.8], [-1.6, -2], [-2.3, -1.7], [-2.5, -1.1]],
  [[2.4, 1.6], [1.9, 2], [1, 2], [.5, 1.5], [.6, .6], [1.4, .1], [2.2, -.4], [2.4, -1.2], [1.9, -1.9], [1, -2], [.4, -1.6]],
];

function corners([x, z, w, d]: Room, y: number): Vec[] {
  return [[x, y, z], [x + w, y, z], [x + w, y, z + d], [x, y, z + d]];
}

function walls(room: Room) {
  const floor = corners(room, 0);
  const segments: [Vec, Vec][] = [];
  floor.forEach((a, i) => {
    const b = floor[(i + 1) % 4];
    const edge = sub(b, a);
    const length = Math.hypot(...edge);
    const cuts: number[] = [];
    for (const [x, z] of DOORS) {
      const door: Vec = [x, 0, z];
      const u = dot(sub(door, a), edge) / (length * length);
      if (u > 0 && u < 1 && Math.hypot(...sub(lerp3(a, b, u), door)) < .05) cuts.push(u * length);
    }
    // Leave a gap of .7 units on either side of each door.
    let start = 0;
    for (const cut of [...cuts.sort((a, b) => a - b), length + .7]) {
      const end = Math.min(length, cut - .7);
      if (end > start) segments.push([lerp3(a, b, start / length), lerp3(a, b, end / length)]);
      start = cut + .7;
    }
  });
  return segments;
}

function inside([x, z, w, d]: Room, q: Vec, margin = 0) {
  return q[0] > x - margin && q[0] < x + w + margin && q[2] > z - margin && q[2] < z + d + margin;
}

const WALLS = ROOMS.map(walls);
const itemRooms = ITEMS.map(item => {
  const [x, z] = item.kind === "panel" ? item.a : item.center;
  return ROOMS.findIndex(room => inside(room, [x, 0, z], .1));
});

// Each hallway ends at the next section. Arrive just before its content comes into view.
function measure(width: number) {
  const narrow = width < 600;
  const h = document.documentElement.clientHeight;
  const max = Math.max(1, document.documentElement.scrollHeight - h);
  const scroll = window.scrollY;
  const box = (id: string) => {
    const rect = document.getElementById(id)!.getBoundingClientRect();
    return [rect.top + scroll, rect.bottom + scroll];
  };
  const [pT, pB] = box(SECTIONS.projects), [aT, aB] = box(SECTIONS.about), [cT] = box(SECTIONS.contact);
  const arrive = (top: number) => top - h * 1.05;
  const hIn = h * .45, pS = arrive(pT), hOut = Math.max(hIn + 1, pS - h * .5);
  const pE = Math.max(pS + 1, pB - h * .8);
  const aS = arrive(aT), aE = Math.max(aS + 1, aB - h * .8);
  const cS = arrive(cT), fin = max - h * .8;
  const cE = Math.max(cS + 1, fin - h * .1);
  const story = [hIn * .7 / max, (hIn + h * .15) / max, hOut / max, (hOut + h * .25) / max];

  const route: [number, Vec, Vec][] = [
    [0, [0, 27, -22], [-1, 0, 0]],
    [hIn * .5, [0, 3, -16], [0, 1.2, -7]],
    [hIn, [0, 1.7, -10.4], [0, 1.5, -6]],
  ];
  if (narrow) route.push([lerp(hIn, hOut, .92), [0, 1.7, -9.9], [0, 1.5, -6]]);
  route.push(
    [hOut, [narrow ? 0 : .5, 1.7, -9.8], [0, 1.5, -6]],
    [lerp(hOut, pS, .55), [0, 1.7, -2], [-6, 1.4, 0]],
    [pS, [-5, 1.7, 0], [-14, 1.5, 0]],
    [pE, [-8.5, 1.7, .3], [-14, 1.5, -1.2]],
    [lerp(pE, aS, .5), [-1.5, 1.7, 1], [0, 1.4, 6]],
    [aS, [0, 1.7, 5.4], [0, 1.1, 10]],
    [aE, [.9, 1.7, 6.6], [-1.2, 1.1, 10.5]],
    [lerp(aE, cS, .5), [1, 1.7, 1], [6, 1.4, 0]],
    [cS, [5.3, 1.7, 0], [11, 1.2, 0]],
    [cE, [6.8, 1.7, -.6], [11.5, 1.1, .6]],
    [max, [15, 24, -16], [-1, 1, 0]],
  );
  let previous = -1;
  const keys = route.map(([offset, pos, look]) => {
    previous = Math.max(offset, previous + 1);
    return { p: previous / max, pos, look };
  });
  const arrivals = ROOMS.map(room => keys.find(key => inside(room, key.pos))?.p ?? 1);
  return { keys, max, story, arrivals, finish: cE / max, narrow };
}

const NEAR = .15;
const VIEW = 75;
const SANS = '"DM Sans Variable","DM Sans",system-ui,sans-serif';

function projection(ctx: CanvasRenderingContext2D, width: number, height: number, camera: Camera, end: number) {
  const focal = Math.max(Math.min(width, height) * 1.05, height * .7);
  const ox = width / 2, oy = height * (.47 - .12 * end);
  const forward = norm(sub(camera.look, camera.pos));
  const right = norm(cross([0, 1, 0], forward));
  const up = cross(forward, right);
  const cam = (q: Vec): Vec => {
    const v = sub(q, camera.pos);
    return [dot(v, right), dot(v, up), dot(v, forward)];
  };
  const screen = (v: Vec): Pair => [ox + focal * v[0] / v[2], oy - focal * v[1] / v[2]];
  const fog = (v: Vec) => clamp01(1 - v[2] / VIEW) * clamp01((v[2] - NEAR) / 1.2);

  // Clip at the near plane, then group segments by paint for one stroke per style.
  const batch = new Map<string, number[]>();
  function line(start: Vec, stop: Vec, rgb: string, alpha: number, weight: number, dashed = false) {
    let a = cam(start), b = cam(stop);
    if (a[2] < NEAR && b[2] < NEAR) return;
    const fade = fog(a[2] < b[2] ? b : a);
    if (a[2] < NEAR) a = lerp3(a, b, (NEAR - a[2]) / (b[2] - a[2]));
    if (b[2] < NEAR) b = lerp3(b, a, (NEAR - b[2]) / (a[2] - b[2]));
    const opacity = Math.round(Math.min(1, alpha * fade * 1.8) * 50) / 50;
    if (!opacity) return;
    const key = `${rgb}|${opacity}|${weight}|${Number(dashed)}`;
    let points = batch.get(key);
    if (!points) {
      points = [];
      batch.set(key, points);
    }
    points.push(...screen(a), ...screen(b));
  }

  function flush() {
    for (const [key, points] of batch) {
      const [rgb, alpha, weight, dashed] = key.split("|");
      ctx.setLineDash(dashed === "1" ? [6, 5] : []);
      ctx.beginPath();
      for (let i = 0; i < points.length; i += 4) {
        ctx.moveTo(points[i], points[i + 1]);
        ctx.lineTo(points[i + 2], points[i + 3]);
      }
      ctx.strokeStyle = `rgba(${rgb},${alpha})`;
      ctx.lineWidth = Number(weight) * 1.2;
      ctx.stroke();
    }
    ctx.setLineDash([]);
  }

  function quad(corners: Vec[], rgb: string, alpha: number) {
    const vertices = corners.map(cam);
    if (vertices.some(v => v[2] < NEAR)) return;
    ctx.beginPath();
    ctx.moveTo(...screen(vertices[0]));
    for (let i = 1; i < vertices.length; i++) ctx.lineTo(...screen(vertices[i]));
    ctx.closePath();
    ctx.fillStyle = `rgba(${rgb},${Math.min(1, alpha * fog(vertices[0]) * 1.8)})`;
    ctx.fill();
  }

  function label(q: Vec, text: string, rgb: string, alpha: number, size: number) {
    const v = cam(q);
    if (v[2] < 1) return;
    ctx.font = `500 ${Math.max(14, Math.min(width < 600 ? 16 : 22, size * focal / v[2]))}px ${SANS}`;
    ctx.textAlign = "center";
    ctx.textBaseline = "middle";
    ctx.fillStyle = `rgba(${rgb},${Math.min(1, alpha * fog(v) * 1.5)})`;
    ctx.fillText(text, ...screen(v));
  }

  return { ctx, forward, right, cam, screen, line, flush, quad, label };
}

type View = ReturnType<typeof projection>;
type Palette = { bg: string; cream: string; gold: string };

function drawRooms(
  view: View, { cream, gold }: Palette, rooms: string[], rise: number[], here: number, end: number, arrived: number, nameOpacity: number, narrow: boolean,
) {
  const { line, quad, label } = view;
  for (let x = -30; x <= 30; x += 2) {
    line([CENTER[0] + x, 0, -26], [CENTER[0] + x, 0, 26], cream, x % 10 ? .04 : .08, .8);
  }
  for (let z = -26; z <= 26; z += 2) {
    line([CENTER[0] - 30, 0, z], [CENTER[0] + 30, 0, z], cream, .04, .8);
  }

  ROOMS.forEach((room, i) => {
    const [x, z, w, d] = room;
    const built = rise[i], h = WALL_H * built, on = i === here && end < .5;
    quad(corners(room, 0), on ? gold : cream, on ? .035 : .018 * built);
    for (const [a, b] of WALLS[i]) {
      if (built < .98) line(a, b, gold, .55 * (1 - built) + .1, 1.4, true);
      if (h <= .02) continue;
      const topA = add(a, [0, h, 0]), topB = add(b, [0, h, 0]);
      line(topA, topB, on ? gold : cream, on ? .4 : .3, 1.2);
      line(a, topA, cream, .2, 1);
      line(b, topB, cream, .2, 1);
      const n = Math.max(1, Math.round(Math.hypot(...sub(b, a)) / 1.6));
      for (let j = 1; j < n; j++) {
        const point = lerp3(a, b, j / n);
        line(point, add(point, [0, h, 0]), cream, .07, .8);
      }
      quad([a, b, topB, topA], cream, .028 * built);
    }
    const alpha = .55 * nameOpacity * Math.max(narrow ? 0 : 1 - built, smoothstep(.2, .7, arrived));
    label([x + w / 2, .02, z + d / 2], rooms[i], on ? gold : cream, alpha, .9);

    // The glass gables settle onto the rooms one at a time.
    const roof = smoothstep(.25 + i * .1, .6 + i * .1, arrived);
    if (roof > 0) {
      const y = WALL_H + 1.7 * roof;
      const c = corners(room, WALL_H);
      const [a, b]: [Vec, Vec] = w >= d
        ? [[x, y, z + d / 2], [x + w, y, z + d / 2]]
        : [[x + w / 2, y, z], [x + w / 2, y, z + d]];
      const edges = w >= d ? [[0, 1], [3, 2]] : [[0, 3], [1, 2]];
      line(a, b, gold, .8 * roof, 1.4);
      for (const [first, second] of edges) {
        quad([c[first], c[second], b, a], cream, .045 * roof);
        line(c[first], a, gold, .55 * roof, 1.1);
        line(c[second], b, gold, .55 * roof, 1.1);
      }
    }
  });

  const lid = smoothstep(.55, .9, arrived);
  if (lid > 0) {
    const courtyard = corners([-4, -4, 8, 8], WALL_H);
    quad(courtyard, cream, .05 * lid);
    courtyard.forEach((c, k) => line(c, courtyard[(k + 1) % 4], gold, .7 * lid, 1.3));
  }
}

const ease = (t: number) => t < .5 ? 4 * t ** 3 : 1 - (2 - 2 * t) ** 3 / 2;

function drawStory(view: View, { cream, gold }: Palette, captions: string[], m: number, visible: number, time: number) {
  const { ctx, cam, screen, label } = view;
  const index = Math.min(1, Math.floor(m)), move = m - index;
  const from = SHAPES[index], to = SHAPES[index + 1];
  const center: Vec = [0, 1.55, -6.2], size = .95;
  ctx.beginPath();
  let started = false;
  for (let i = 0; i < POINTS; i++) {
    const u = ease(clamp01(move * 1.6 - .6 * i / POINTS));
    const loose = Math.sin(u * Math.PI) * .14;
    const a = from[i], b = to[i];
    const x = lerp(a.x, b.x, u) + loose * Math.sin(i * .021 + time);
    const y = lerp(a.y, b.y, u) + loose * Math.cos(i * .017 + time * 1.1);
    const v = cam([center[0] + x * size, center[1] - y * size, center[2]]);
    if (v[2] < NEAR) {
      started = false;
      continue;
    }
    const pen = u < .5 ? a.pen : b.pen;
    if (!started || !pen) ctx.moveTo(...screen(v));
    else ctx.lineTo(...screen(v));
    started = true;
  }
  ctx.lineJoin = "round";
  ctx.strokeStyle = `rgba(${gold},${.9 * visible})`;
  ctx.lineWidth = 1.6;
  ctx.stroke();
  label(add(center, [0, -1.25, 0]), captions[Math.round(m)], cream, .7 * visible, .17);
}

function drawItems(view: View, { cream, gold }: Palette, rise: number[], end: number, calm: number) {
  const { line, quad, label } = view;
  ITEMS.forEach((item, i) => {
    const built = rise[itemRooms[i]];
    if (built < .05) return;
    if (item.kind === "panel") {
      const y0 = .9, y1 = .9 + 1.5 * built;
      const at = (t: number, y: number): Vec =>
        [lerp(item.a[0], item.b[0], t), y, lerp(item.a[1], item.b[1], t)];
      const a = at(0, y0), b = at(1, y0), topA = at(0, y1), topB = at(1, y1);
      quad([a, b, topB, topA], gold, .05);
      line(a, b, gold, .6, 1.2);
      line(topA, topB, gold, .6, 1.2);
      line(a, topA, gold, .6, 1.2);
      line(b, topB, gold, .6, 1.2);
      for (let k = 1; k < 4; k++) {
        const y = lerp(y0, y1, k / 4);
        line(at(.12, y), at(k === 2 ? .7 : .5, y), cream, .25, 1);
      }
      label(at(.5, y1 + .3), item.text, gold, .8 * built * calm, .32);
    } else {
      const [w, d, height] = item.size;
      const footprint: Room = [item.center[0] - w / 2, item.center[1] - d / 2, w, d];
      const highlight = item.gold && end < .3;
      const color = highlight ? gold : cream, alpha = highlight ? .7 : .35;
      const base = corners(footprint, 0), top = corners(footprint, height * built);
      for (let k = 0; k < 4; k++) {
        line(top[k], top[(k + 1) % 4], color, alpha, 1.2);
        line(base[k], top[k], color, alpha * .6, 1);
      }
      quad(top, color, highlight ? .1 : .04);
    }
  });
}

// Turn the initials with the camera so they always read upright.
function drawInitials({ right, forward, line }: View, gold: string, arrived: number) {
  const across = norm([right[0], 0, right[2]]), along = norm([forward[0], 0, forward[2]]);
  const point = ([x, z]: Pair) => add(add(mul(across, x), mul(along, z)), [CENTER[0] + 1, .05, 0]);
  INITIALS.forEach((letter, n) => {
    const progress = smoothstep(.1 + n * .2, .45 + n * .2, arrived);
    const count = Math.floor(progress * (letter.length - 1));
    for (let i = 0; i < count; i++) {
      const a = point(letter[i]), b = point(letter[i + 1]);
      line(a, b, gold, .14, 9);
      line(a, b, gold, .9, 2.2);
    }
  });
}

function palette(canvas: HTMLCanvasElement): Palette {
  const style = getComputedStyle(canvas);
  const rgb = (name: string) => {
    const value = parseInt(style.getPropertyValue(name).trim().slice(1), 16);
    return [value >> 16, (value >> 8) & 255, value & 255].join(",");
  };
  return { bg: rgb("--bg"), cream: rgb("--text"), gold: rgb("--accent") };
}

export function startHouse(canvas: HTMLCanvasElement, { rooms, captions, still }: Options) {
  const ctx = canvas.getContext("2d");
  const vignette = document.createElement("canvas");
  const shade = vignette.getContext("2d");
  if (!ctx || !shade) return () => undefined;
  const colors = palette(canvas);
  let width = 0, height = 0;
  let route: ReturnType<typeof measure>;
  let camera: Camera | undefined;
  let frame = 0, last = 0, time = 0;
  let target = window.scrollY, scroll = target, velocity = 0;
  let skip = false;

  const render = (p: number, real: number, behind: number, dt: number) => {
    const { keys, arrivals, story, finish } = route;
    const end = smoothstep(finish, lerp(finish, 1, .7), p);
    const arrived = Math.min(end, smoothstep(finish, lerp(finish, 1, .7), real));
    const calm = 1 - smoothstep(height * .15, height * .6, behind);
    const rise = arrivals.map(at => smoothstep(at - .06, at, p));
    const { pos, look } = keyed(keys, p);
    const here = ROOMS.findIndex(room => inside(room, pos));
    let destination = pos;
    if (end > 0) {
      const angle = end * (.6 + time * .07);
      const [x, y, z] = sub(pos, CENTER);
      const cos = Math.cos(angle), sin = Math.sin(angle);
      destination = add(CENTER, [x * cos - z * sin, y, x * sin + z * cos]);
      if (route.narrow) destination = lerp3(destination, add(look, mul(sub(destination, look), 1.6)), end);
    }
    if (!camera || still) {
      camera = { pos: destination, look };
    } else {
      const k = 1 - Math.exp(-dt * 4.5);
      camera.pos = lerp3(camera.pos, destination, k);
      camera.look = lerp3(camera.look, look, k);
    }

    // The slight sway is independent of the camera easing towards its key.
    const eye = add(camera.pos, [Math.sin(time * .5) * .03, Math.sin(time * .8) * .025, 0]);
    const view = projection(ctx, width, height, { pos: eye, look: camera.look }, end);
    ctx.fillStyle = `rgb(${colors.bg})`;
    ctx.fillRect(0, 0, width, height);
    ctx.globalAlpha = lerp(.5, 1, smoothstep(0, keys[2].p, Math.min(p, real)));
    const [fadeIn, start, stop, fadeOut] = story;
    const fade = (position: number) => smoothstep(fadeIn, start, position) * (1 - smoothstep(stop, fadeOut, position));
    const visible = Math.min(fade(p), fade(real));
    drawRooms(view, colors, rooms, rise, here, end, arrived, (1 - visible) * calm, route.narrow);
    if (visible > .01) {
      const m = 2 * smoothstep(start, lerp(start, stop, .92), p);
      drawStory(view, colors, captions, m, visible, time);
    }
    drawItems(view, colors, rise, end, calm);
    if (arrived > 0) drawInitials(view, colors.gold, arrived);
    view.flush();
    ctx.globalAlpha = 1;
    ctx.drawImage(vignette, 0, 0, width, height);

    return end === 0 && Math.hypot(...sub(camera.pos, destination)) < .0001 &&
      Math.hypot(...sub(camera.look, look)) < .0001;
  };

  const resize = () => {
    if (document.hidden) return;
    const w = canvas.clientWidth, h = canvas.clientHeight;
    route = measure(w);
    skip = false;
    // The browser bar and content can resize the page without resizing the fixed canvas.
    if (width === w && height === h) return;
    width = w;
    height = h;
    const dpr = Math.min(window.devicePixelRatio || 1, 1.5);
    const pixelsWide = Math.round(width * dpr), pixelsHigh = Math.round(height * dpr);
    if (canvas.width !== pixelsWide) canvas.width = pixelsWide;
    if (canvas.height !== pixelsHigh) canvas.height = pixelsHigh;
    ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
    vignette.width = pixelsWide;
    vignette.height = pixelsHigh;
    shade.scale(dpr, dpr);
    const gradient = shade.createRadialGradient(
      width / 2, height / 2, Math.min(width, height) * .3,
      width / 2, height / 2, Math.max(width, height) * .8,
    );
    gradient.addColorStop(0, `rgba(${colors.bg},0)`);
    gradient.addColorStop(1, `rgba(${colors.bg},.6)`);
    shade.fillStyle = gradient;
    shade.fillRect(0, 0, width, height);
    if (still) render(0, 0, 0, 0);
  };

  const tick = (now: number) => {
    frame = requestAnimationFrame(tick);
    const elapsed = Math.max(0, (now - last) / 1000);
    time += elapsed;
    last = now;
    const next = window.scrollY;
    if (skip && next === target) {
      skip = false;
      return;
    }
    target = next;
    const dt = Math.min(.05, elapsed || .016);
    velocity += ((target - scroll) * 22 - velocity * 9.4) * dt;
    scroll += velocity * dt;
    const settled = Math.abs(target - scroll) < .01 && Math.abs(velocity) < .01;
    if (settled) {
      scroll = target;
      velocity = 0;
    }
    skip = render(clamp01(scroll / route.max), clamp01(target / route.max), Math.abs(target - scroll), dt) && settled;
  };

  const visibility = () => {
    cancelAnimationFrame(frame);
    if (document.hidden) return;
    resize();
    if (!still) {
      last = performance.now();
      frame = requestAnimationFrame(tick);
    }
  };

  const observer = new ResizeObserver(resize);
  observer.observe(document.body);
  observer.observe(canvas);
  document.addEventListener("visibilitychange", visibility);
  visibility();

  return () => {
    cancelAnimationFrame(frame);
    observer.disconnect();
    document.removeEventListener("visibilitychange", visibility);
  };
}
