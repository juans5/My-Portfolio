import { useEffect, useRef } from "react";
import { useReducedMotion } from "framer-motion";
import { useText } from "@/i18n/useText";
import { POINTS, SHAPES } from "./lineShapes";
import styles from "./LineStory.module.css";

const HOLD = 2.6, MOVE = 2.2, STEP = HOLD + MOVE;
const ENTRANCE = 1.6;
const clamp = (value: number) => Math.min(1, Math.max(0, value));
const ease = (t: number) => t < .5 ? 4 * t ** 3 : 1 - (2 - 2 * t) ** 3 / 2;

/* One gold line: a tangled problem, then a web product, then an AI system. */
export function LineStory() {
  const { line } = useText();
  const root = useRef<HTMLDivElement>(null);
  const canvas = useRef<HTMLCanvasElement>(null);
  const reduced = useReducedMotion();

  useEffect(() => {
    const holder = root.current!, surface = canvas.current!;
    const g = surface.getContext("2d");
    if (!g) return;
    const color = getComputedStyle(surface).color;
    const mouse = { x: 0, y: 0, near: false };
    let width = 0, height = 0, time = 0, before = 0, frame = 0;

    function draw() {
      if (!g || !width || !height) return;
      const index = reduced ? 1 : Math.floor(time / STEP) % SHAPES.length;
      const following = (index + 1) % SHAPES.length;
      const move = reduced ? 0 : clamp((time % STEP - HOLD) / MOVE);
      const from = SHAPES[index], to = SHAPES[following];
      const caption = String(move < .5 ? index : following);
      if (holder.dataset.shape !== caption) holder.dataset.shape = caption;

      const size = Math.min(width / 2.12, height / 1.95);
      const drawn = reduced ? POINTS : Math.ceil(POINTS * ease(clamp(time / ENTRANCE)));
      g.clearRect(0, 0, width, height);
      g.strokeStyle = g.fillStyle = g.shadowColor = color;
      g.lineWidth = Math.max(1.1, size * .0085);
      g.lineJoin = "round";

      const glow = Math.floor(time * .06 % 1 * (POINTS - 1));
      let px = 0, py = 0, last = -1, tipX = 0, tipY = 0;
      for (let i = 0; i < drawn; i++) {
        // The change travels along the line, as if somebody pulled one end.
        const u = ease(clamp(move * 1.6 - .6 * i / POINTS));
        const loose = Math.sin(u * Math.PI) * .16;
        const breath = reduced ? 0 : (index === 0 ? 1 - u : following === 0 ? u : 0) * .035;
        const a = from[i], b = to[i];
        let x = width / 2 + size * (a.x + (b.x - a.x) * u + loose * Math.sin(i * .021 + time) + breath * Math.sin(time * .9 + i * .013));
        let y = height / 2 + size * (a.y + (b.y - a.y) * u + loose * Math.cos(i * .017 + time * 1.1) + breath * Math.cos(time * .8 + i * .017));
        if (mouse.near) {
          const dx = x - mouse.x, dy = y - mouse.y;
          const distance = Math.hypot(dx, dy) || 1, reach = size * .42;
          if (distance < reach) {
            const push = (1 - distance / reach) ** 2 * size * .16 / distance;
            x += dx * push;
            y += dy * push;
          }
        }
        // Join points of the same opacity into one stroke.
        const alpha = Math.round((a.pen + (b.pen - a.pen) * u) * 5) / 5;
        if (i && alpha !== last) {
          if (last >= 0) g.stroke();
          g.globalAlpha = alpha * .92;
          g.beginPath();
          g.moveTo(px, py);
          last = alpha;
        }
        if (i) g.lineTo(x, y);
        if (i === glow || i === drawn - 1 && drawn < POINTS) { tipX = x; tipY = y; }
        px = x;
        py = y;
      }
      if (last >= 0) g.stroke();
      g.globalAlpha = 1;
      if (reduced) return;
      g.shadowBlur = size * .08;
      g.beginPath();
      g.arc(tipX, tipY, Math.max(2.5, size * .02), 0, Math.PI * 2);
      g.fill();
      g.shadowBlur = 0;
    }

    function tick(now: number) {
      // A long pause (another tab, scrolled away) must not skip the story ahead.
      time += Math.min(.05, before ? (now - before) / 1000 : 0);
      before = now;
      draw();
      frame = requestAnimationFrame(tick);
    }

    const resize = new ResizeObserver(() => {
      const density = Math.min(2, window.devicePixelRatio || 1);
      width = surface.clientWidth;
      height = surface.clientHeight;
      surface.width = Math.round(width * density);
      surface.height = Math.round(height * density);
      g.scale(density, density);
      draw();
    });
    resize.observe(surface);

    if (reduced) return () => resize.disconnect();

    const visible = new IntersectionObserver(([entry]) => {
      cancelAnimationFrame(frame);
      before = 0;
      if (entry.isIntersecting) frame = requestAnimationFrame(tick);
    });
    visible.observe(surface);

    function follow(event: PointerEvent) {
      if (event.pointerType !== "mouse") return;
      const bounds = surface.getBoundingClientRect();
      mouse.x = event.clientX - bounds.left;
      mouse.y = event.clientY - bounds.top;
      mouse.near = true;
    }
    window.addEventListener("pointermove", follow, { passive: true });
    return () => {
      cancelAnimationFrame(frame);
      resize.disconnect();
      visible.disconnect();
      window.removeEventListener("pointermove", follow);
    };
  }, [reduced]);

  return (
    <div ref={root} className={styles.line} data-shape={reduced ? 1 : 0} aria-hidden="true">
      <canvas ref={canvas} />
      <p>{line.map(text => <span key={text}>{text}</span>)}</p>
    </div>
  );
}
