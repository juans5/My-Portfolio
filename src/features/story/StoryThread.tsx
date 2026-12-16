import { useLayoutEffect, useRef, useState } from "react";
import { motion, useScroll, useTransform, type MotionValue } from "framer-motion";
import { useLanguage } from "@/i18n/useText";
import { useMotionScale } from "@/lib/useScrollDrift";
import { measureStory, type Geometry } from "./geometry";
import styles from "./Story.module.css";

const tipRadius = 3.5;

function Ring({ x, y, passed, scroll, reduced }: { x: number; y: number; passed: number; scroll: MotionValue<number>; reduced: boolean }) {
  const opacity = useTransform(scroll, [passed - 14, passed], [.2, 1]);
  return <motion.circle cx={x} cy={y} r="4" className={styles.ring} style={{ opacity: reduced ? 1 : opacity }} />;
}

function Drawing({ shape, folded, reduced, nativeRail, scrollY }: {
  shape: Geometry; folded: boolean; reduced: boolean; nativeRail: boolean; scrollY: MotionValue<number>;
}) {
  const { nodes, stops, end, railStart, railEnd } = shape;
  const last = folded ? shape.join : stops.length - 1;
  const pin = railStart.y - railStart.scroll;
  // Native sticky handles page movement. Only the small pen and its tail
  // translate, by the distance between the two on-screen endpoints.
  const travel = railEnd.y - railEnd.scroll - pin;
  const penY = useTransform(scrollY, [railStart.scroll, railEnd.scroll], [0, travel]);
  // Hand off when the whole tip clears the rail in the viewport. Distance
  // along the curve changes faster than the vertical scroll near a bend.
  const onRail = useTransform(scrollY, scroll => nativeRail &&
    scroll >= railStart.scroll - tipRadius && scroll <= railEnd.scroll + tipRadius);
  const position = useTransform(() => {
    if (reduced) return stops[last];
    const scroll = scrollY.get();
    // Keep the long SVG stroke still while the sticky line extends it.
    if (onRail.get()) return railStart;
    if (scroll >= stops[last].scroll) return stops[last];
    if (scroll <= stops[0].scroll) return stops[0];
    let low = 0, next = last;
    while (next - low > 1) {
      const mid = Math.floor((low + next) / 2);
      if (stops[mid].scroll <= scroll) low = mid;
      else next = mid;
    }
    const a = stops[next - 1], b = stops[next];
    const f = (scroll - a.scroll) / (b.scroll - a.scroll);
    return { x: a.x + (b.x - a.x) * f, y: a.y + (b.y - a.y) * f, distance: a.distance + (b.distance - a.distance) * f };
  });
  const length = useTransform(position, p => p.distance / end);
  const x = useTransform(position, p => p.x);
  const y = useTransform(position, p => p.y);
  const railVisibility = useTransform(onRail, active => active ? "visible" : "hidden");
  const tipVisibility = useTransform(onRail, active => active ? "hidden" : "visible");
  return <>
    <svg className={styles.layer} aria-hidden="true" focusable="false">
      <motion.path className={styles.line} d={shape.path} style={{ pathLength: length }} />
      {nodes.map((p, i) => <Ring key={i} x={p.x} y={p.y} passed={p.scroll} scroll={scrollY} reduced={reduced} />)}
      {reduced && <circle className={styles.tip} cx={nodes[0].x} cy={nodes[0].y} r={tipRadius} />}
      <motion.g style={{ x, y, visibility: tipVisibility }}><circle className={styles.tip} r={tipRadius} /></motion.g>
    </svg>
    {nativeRail && (
      <motion.div data-story-rail aria-hidden="true" className={styles.rail} style={{
        left: railStart.x, top: railStart.y, height: railEnd.y - railStart.y, visibility: railVisibility,
      }}>
        <div className={styles.pin} style={{ top: pin }}>
          <motion.div data-story-pen className={styles.pen} style={{ y: penY }} />
        </div>
      </motion.div>
    )}
  </>;
}

export function StoryThread() {
  const viewport = useRef<HTMLDivElement>(null);
  const [shape, setShape] = useState<Geometry>();
  const [folded, setFolded] = useState(false);
  const { language } = useLanguage();
  const { scrollY } = useScroll();
  const reduced = useMotionScale() === 0;
  const nativeRail = useMotionScale(false) === 0 && !reduced;

  useLayoutEffect(() => {
    const probe = viewport.current!;
    const main = probe.parentElement!;
    const stage = main.querySelector<HTMLElement>("[data-stage]")!;
    const grid = main.querySelector<HTMLElement>("[data-story-grid]")!;
    let threshold = Infinity;
    let lit: boolean | undefined;
    const highlight = () => {
      const active = reduced || scrollY.get() >= threshold;
      if (active !== lit) grid.toggleAttribute("data-story-lit", active);
      lit = active;
    };
    // Browser controls can change the reported height during a swipe. Keep
    // the hero, deck and pen on the same small viewport until the width changes.
    let width = 0;
    let height: number | undefined;
    const measure = () => {
      if (nativeRail && width !== main.clientWidth) {
        width = main.clientWidth;
        height = probe.getBoundingClientRect().height;
        main.style.setProperty("--story-height", `${height}px`);
      }
      const next = measureStory(main, height);
      threshold = next.cardScroll;
      highlight();
      setFolded(["folding", "flying", "sent"].includes(stage.dataset.stage!));
      setShape(next);
    };
    // A width change can update --story-height and resize the observed deck.
    // Keep that write outside the ResizeObserver delivery cycle.
    let frame = 0;
    const resize = new ResizeObserver(() => {
      cancelAnimationFrame(frame);
      frame = requestAnimationFrame(measure);
    });
    for (const element of [main, grid, ...grid.children, ...main.querySelectorAll("header, section, [data-story-letter], [data-story-chapter]")]) resize.observe(element);
    const mutation = new MutationObserver(measure);
    mutation.observe(stage, { attributes: true, attributeFilter: ["data-stage"] });
    const unsubscribe = reduced ? undefined : scrollY.on("change", highlight);
    window.addEventListener("resize", measure);
    measure();
    return () => {
      resize.disconnect();
      cancelAnimationFrame(frame);
      mutation.disconnect();
      unsubscribe?.();
      window.removeEventListener("resize", measure);
      main.style.removeProperty("--story-height");
    };
  }, [language, reduced, nativeRail, scrollY]);

  return <>
    <div ref={viewport} className={styles.viewport} aria-hidden="true" />
    {shape && <Drawing shape={shape} folded={folded} reduced={reduced} nativeRail={nativeRail} scrollY={scrollY} />}
  </>;
}
