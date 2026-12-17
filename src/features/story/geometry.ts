import { entranceRange } from "@/lib/useScrollDrift";

type Point = { x: number; y: number };
type Stop = Point & { distance: number; scroll: number };

// Sample the same cubics we render, once per layout. The pen can then follow
// the dash by distance without querying SVG geometry during a scroll.
function route(origin: Point, start: number) {
  const stops: Stop[] = [{ ...origin, distance: 0, scroll: start }];
  let path = `M${origin.x} ${origin.y}`;
  let anchor = 0;
  const last = () => stops[stops.length - 1];

  function sample(x: number, y: number) {
    const prev = last();
    const distance = prev.distance + Math.hypot(x - prev.x, y - prev.y);
    stops.push({ x, y, distance, scroll: 0 });
  }

  function line(x: number, y: number) {
    path += ` L${x} ${y}`;
    sample(x, y);
  }

  function curve(ax: number, ay: number, bx: number, by: number, x: number, y: number) {
    path += ` C${ax} ${ay} ${bx} ${by} ${x} ${y}`;
    const from = last();
    for (let i = 1; i <= 32; i++) {
      const t = i / 32, u = 1 - t;
      const cubic = (a: number, b: number, c: number, d: number) =>
        u ** 3 * a + 3 * u * u * t * b + 3 * u * t * t * c + t ** 3 * d;
      sample(cubic(from.x, ax, bx, x), cubic(from.y, ay, by, y));
    }
  }

  // Round both turns into a horizontal gutter between cards.
  function cross(x: number, y: number, radius = 18) {
    const left = last().x;
    const dx = Math.sign(x - left) * radius;
    line(left, y - radius);
    curve(left, y - radius * .45, left + dx * .45, y, left + dx, y);
    line(x - dx, y);
    curve(x - dx * .45, y, x, y + radius * .45, x, y + radius);
  }

  // Reserve scroll travel for sideways runs, including the form perimeter.
  function arrive(scroll: number) {
    const from = stops[anchor];
    const length = last().distance - from.distance;
    for (let i = anchor + 1; i < stops.length; i++) {
      const fraction = (stops[i].distance - from.distance) / length;
      stops[i].scroll = from.scroll + fraction * (scroll - from.scroll);
    }
    anchor = stops.length - 1;
    return last();
  }

  return { stops, line, curve, cross, arrive, last, get path() { return path; } };
}

export function measureStory(main: HTMLElement, viewport = document.documentElement.clientHeight) {
  const bounds = main.getBoundingClientRect();
  // The root font size grows on large screens, and the cards grow with it.
  const unit = parseFloat(getComputedStyle(document.documentElement).fontSize) / 16;
  const corner = 20 * unit;
  const phone = matchMedia("(width < 720px)").matches;
  const local = (element: Element) => {
    const r = element.getBoundingClientRect();
    return { x: r.left - bounds.left, y: r.top - bounds.top, width: r.width, height: r.height };
  };
  const origin = local(main.querySelector("[data-story-origin]")!);
  const hero = main.querySelector("header")!;
  const heroEnd = local(hero).height - parseFloat(getComputedStyle(hero).paddingBottom) + 8;
  const labels = main.querySelectorAll("[data-story-chapter]");
  const [, build, about, contact] = Array.from(labels, element => {
    const { y, height } = local(element);
    return y + height / 2;
  });
  const deckElement = main.querySelector<HTMLElement>("[data-story-deck]")!;
  const deck = local(deckElement);
  const bento = main.querySelector<HTMLElement>("[data-story-grid]")!;
  const grid = local(bento);
  const [intro, time, experience, work, stack, steps] = Array.from(bento.children, element => {
    const cell = element as HTMLElement;
    return { x: grid.x + cell.offsetLeft, y: grid.y + cell.offsetTop, w: cell.offsetWidth, h: cell.offsetHeight };
  });
  const form = main.querySelector<HTMLFormElement>("[data-story-letter]")!;
  const stage = form.parentElement!;
  const split = local(stage.parentElement!);
  const top = split.y + stage.offsetTop + form.offsetTop;
  const left = split.x + stage.offsetLeft + form.offsetLeft;
  const right = left + form.offsetWidth;
  const lower = top + form.offsetHeight;
  const { outline, end } = entranceRange(top, form.offsetHeight);

  const west = phone ? 10 : grid.x - 16 * unit;
  const east = phone ? bounds.width - 10 : deck.x + deck.width + 16 * unit;
  const at = (y: number) => y - .58 * viewport;
  // The phone's pen starts near the chapter label and finishes at the
  // bottom of the last card just as it unpins, including on short screens.
  const mobile = matchMedia("(pointer: coarse) and (width < 1000px) and (prefers-reduced-motion: no-preference)").matches;
  const lastCard = deckElement.lastElementChild as HTMLElement;
  const startY = mobile ? Math.max(64, .12 * viewport) : .58 * viewport;
  const finishY = mobile ? parseFloat(getComputedStyle(lastCard).top) + lastCard.offsetHeight : .58 * viewport;
  const draw = route(origin, Math.max(0, at(origin.y)));
  const { stops, line, curve, cross, arrive } = draw;
  const nodes = [stops[0]];

  // Leave room for the name as it pans towards the left margin.
  const rail = phone ? 5 : Math.max(6, origin.x - 32);
  curve(origin.x, origin.y + 48, rail, origin.y + 48, rail, origin.y + 104);
  line(rail, heroEnd);
  arrive(at(heroEnd));
  if (phone) {
    const mid = (build + heroEnd) / 2;
    curve(rail, mid + 12, east, mid - 12, east, build);
    nodes.push(arrive(build - startY));
  } else {
    const label = document.createRange();
    label.selectNodeContents(labels[1]);
    const node = deck.x + label.getBoundingClientRect().width + 36;
    const reach = Math.min(112, (node - rail) * .45);
    curve(rail, build - 78, node - reach, build - 55, node, build);
    nodes.push(arrive(at(build)));
    curve(node + reach, build + 55, east, build + 45, east, deck.y + 40);
    arrive(deck.y + 40 - startY);
  }
  const railStart = draw.last();
  const turn = deck.y + deck.height;
  line(east, turn);
  const railEnd = arrive(turn - finishY);
  const sweep = (about - turn) * .55;
  curve(east, turn + sweep, west, about - sweep, west, about);
  nodes.push(arrive(at(about)));

  const cardScroll = at(grid.y - 24 * unit);
  line(west, grid.y - 48 * unit);
  arrive(cardScroll);
  const firstGap = (time.y + time.h + work.y) / 2;
  const center = (time.x + time.w + experience.x) / 2;
  if (time.y === intro.y) {
    // Four columns: between the two small cards, then back around the wide cards.
    cross(center, grid.y - 24 * unit, 22);
    cross((intro.x + intro.w + work.x) / 2, firstGap);
    cross(west, (work.y + work.h + stack.y) / 2);
  } else if (time.y === experience.y) {
    // Two columns: the intro spans both, and the steps occupy the last row.
    cross(center, (intro.y + intro.h + time.y) / 2);
    cross(west, (stack.y + stack.h + steps.y) / 2);
  } else {
    cross(east, (intro.y + intro.h + time.y) / 2);
    cross(west, (work.y + work.h + stack.y) / 2);
  }
  const exit = grid.y + grid.height;
  line(west, exit);
  arrive(at(exit));

  const middle = (exit + contact) / 2;
  const bend = (contact - exit) * .26;
  const far = phone ? bounds.width * .76 : east;
  curve(west, exit + bend, far, middle - bend, far, middle);
  curve(far, middle + bend, west, contact - bend, west, contact);
  nodes.push(arrive(at(contact)));

  // When stacked, the approach runs through the gap above the paper.
  const gap = stage.offsetTop ? 7 * unit : 24 * unit;
  line(west, top - gap - 18);
  curve(west, top - gap, west + 10, top - gap, west + 18, top - gap);
  curve(west + 32, top - gap, left + 6, top - 1, left + corner, top - 1);
  arrive(outline);
  const join = stops.length - 1;
  // Quarter circles, one pixel outside the paper's rounded corners.
  const k = (corner + 1) * .552285;
  line(right - corner, top - 1);
  curve(right - corner + k, top - 1, right + 1, top + corner - k, right + 1, top + corner);
  line(right + 1, lower - corner);
  curve(right + 1, lower - corner + k, right - corner + k, lower + 1, right - corner, lower + 1);
  line(left + corner, lower + 1);
  curve(left + corner - k, lower + 1, left - 1, lower - corner + k, left - 1, lower - corner);
  line(left - 1, top + corner);
  curve(left - 1, top + corner - k, left + corner - k, top - 1, left + corner, top - 1);
  arrive(end);
  return { stops, end: draw.last().distance, join, nodes, cardScroll, path: draw.path, railStart, railEnd };
}

export type Geometry = ReturnType<typeof measureStory>;
