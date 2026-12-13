type Point = { x: number; y: number };
type Stop = Point & { distance: number; scroll: number };

export function measureStory(main: HTMLElement) {
  const bounds = main.getBoundingClientRect();
  const viewport = document.documentElement.clientHeight;
  const bottom = Math.max(1, document.documentElement.scrollHeight - viewport);
  const local = (element: Element) => {
    const r = element.getBoundingClientRect();
    return { x: r.left - bounds.left, y: r.top - bounds.top, width: r.width, height: r.height };
  };
  const origin = local(main.querySelector("[data-story-origin]")!);
  const labels = Array.from(main.querySelectorAll("[data-story-chapter]"), local);
  const grid = local(main.querySelector("[data-story-grid]")!);
  const form = main.querySelector<HTMLFormElement>("[data-story-letter]")!;
  const stage = local(form.parentElement!);
  const paper = { x: stage.x + form.offsetLeft, y: stage.y + form.offsetTop, width: form.offsetWidth, height: form.offsetHeight };
  const phone = matchMedia("(width < 720px)").matches;
  const rail = (x: number) => phone ? 10 : x - 16;
  const nodes = labels.map(({ x, y, height }) => ({ x: rail(x), y: y + height / 2 }));
  nodes[0] = origin;
  const edge = phone ? 10 : grid.x + 1;
  const entry = { x: paper.x + 20, y: paper.y - 1 };
  // Approach along the gap above the letter, clear of its neighbouring tiles.
  const hero = local(main.querySelector("header")!);
  const cardEntry = { x: edge, y: grid.y };
  const points = [
    origin,
    { x: origin.x, y: hero.y + hero.height },
    nodes[1],
    nodes[2],
    { x: rail(grid.x), y: grid.y - 16 },
    cardEntry,
    { x: edge, y: grid.y + grid.height },
    nodes[3],
    { x: nodes[3].x, y: entry.y - 6 },
    { x: entry.x, y: entry.y - 6 },
    entry,
  ];
  const join = points.length - 1;
  const right = paper.x + paper.width;
  const lower = paper.y + paper.height;
  // Follow the paper's 20px rounded corners just outside its opaque background.
  for (const [cx, cy, angle] of [[right - 20, paper.y + 20, -90],
    [right - 20, lower - 20, 0], [paper.x + 20, lower - 20, 90], [paper.x + 20, paper.y + 20, 180]]) {
    for (let i = 0; i <= 8; i++) {
      const a = (angle + i * 90 / 8) * Math.PI / 180;
      points.push({ x: cx + 21 * Math.cos(a), y: cy + 21 * Math.sin(a) });
    }
  }

  const stops: Stop[] = [];
  const startScroll = Math.max(0, origin.y - viewport * .55);
  const approach = Math.min(bottom - 1, Math.max(startScroll + 1, entry.y - viewport * .62));
  for (const [i, p] of points.entries()) {
    const last = stops[i - 1];
    const distance = last ? last.distance + Math.hypot(p.x - last.x, p.y - last.y) : 0;
    stops.push({ ...p, distance, scroll: startScroll });
  }
  // Reserve scroll travel for the horizontal approach and the form perimeter.
  const turn = join - 2;
  const railEnd = Math.max(startScroll, approach - viewport * .12);
  for (let i = 1; i <= turn; i++) {
    const fraction = (points[i].y - origin.y) / (points[turn].y - origin.y);
    stops[i].scroll = startScroll + fraction * (railEnd - startScroll);
  }
  const end = stops[stops.length - 1].distance;
  for (let i = turn + 1; i < stops.length; i++) {
    const from = i <= join ? turn : join;
    const to = i <= join ? join : stops.length - 1;
    const fraction = (stops[i].distance - stops[from].distance) / (stops[to].distance - stops[from].distance);
    stops[i].scroll = i <= join ? railEnd + fraction * (approach - railEnd) : approach + fraction * (bottom - approach);
  }
  return {
    stops, end, join,
    nodes: nodes.map(node => stops[points.indexOf(node)]),
    cardScroll: stops[points.indexOf(cardEntry)].scroll,
    path: points.map((p, i) => `${i ? "L" : "M"}${p.x} ${p.y}`).join(" "),
  };
}

export type Geometry = ReturnType<typeof measureStory>;
