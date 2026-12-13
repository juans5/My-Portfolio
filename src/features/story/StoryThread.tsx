import { useLayoutEffect, useRef, useState, useSyncExternalStore } from "react";
import { motion, useScroll, useTransform, type MotionValue } from "framer-motion";
import { useLanguage } from "@/i18n/useText";
import { measureStory, type Geometry } from "./geometry";
import styles from "./Story.module.css";

const preference = window.matchMedia("(prefers-reduced-motion: reduce)");
function subscribeMotion(callback: () => void) {
  preference.addEventListener("change", callback);
  return () => preference.removeEventListener("change", callback);
}

function Ring({ x, y, passed, scroll, reduced }: { x: number; y: number; passed: number; scroll: MotionValue<number>; reduced: boolean }) {
  const opacity = useTransform(scroll, [passed - 14, passed], [.2, 1]);
  return <motion.circle cx={x} cy={y} r="4" className={styles.ring} style={{ opacity: reduced ? 1 : opacity }} />;
}

function Drawing({ shape, folded, reduced, scrollY }: {
  shape: Geometry; folded: boolean; reduced: boolean; scrollY: MotionValue<number>;
}) {
  const { nodes, stops, end } = shape;
  const last = folded ? shape.join : stops.length - 1;
  const position = useTransform(() => {
    const scroll = scrollY.get();
    if (reduced || scroll >= stops[last].scroll) return stops[last];
    const next = stops.findIndex(p => p.scroll > scroll);
    if (next <= 0) return stops[0];
    const a = stops[next - 1], b = stops[next];
    const f = (scroll - a.scroll) / (b.scroll - a.scroll);
    return { x: a.x + (b.x - a.x) * f, y: a.y + (b.y - a.y) * f, distance: a.distance + (b.distance - a.distance) * f };
  });
  const length = useTransform(position, p => p.distance / end);
  const x = useTransform(position, p => p.x);
  const y = useTransform(position, p => p.y);
  return <>
    <motion.path className={styles.line} d={shape.path} style={{ pathLength: length }} />
    {nodes.map((p, i) => <Ring key={i} x={p.x} y={p.y} passed={p.scroll} scroll={scrollY} reduced={reduced} />)}
    {reduced && <circle className={styles.tip} cx={nodes[0].x} cy={nodes[0].y} r="3.5" />}
    <motion.g style={{ x, y }}><circle className={styles.tip} r="3.5" /></motion.g>
  </>;
}

export function StoryThread() {
  const layer = useRef<SVGSVGElement>(null);
  const [shape, setShape] = useState<Geometry>();
  const [folded, setFolded] = useState(false);
  const { language } = useLanguage();
  const { scrollY } = useScroll();
  const reduced = useSyncExternalStore(subscribeMotion, () => preference.matches);

  useLayoutEffect(() => {
    const main = layer.current!.parentElement!;
    const stage = main.querySelector<HTMLElement>("[data-stage]")!;
    const grid = main.querySelector<HTMLElement>("[data-story-grid]")!;
    let threshold = Infinity;
    const highlight = () => grid.toggleAttribute("data-story-lit", reduced || scrollY.get() >= threshold);
    const measure = () => {
      const next = measureStory(main);
      threshold = next.cardScroll;
      highlight();
      setFolded(["folding", "flying", "sent"].includes(stage.dataset.stage!));
      setShape(next);
    };
    const resize = new ResizeObserver(measure);
    for (const element of [main, grid, ...main.querySelectorAll("header, section, [data-story-letter], [data-story-chapter]")]) resize.observe(element);
    const mutation = new MutationObserver(measure);
    mutation.observe(stage, { attributes: true, attributeFilter: ["data-stage"] });
    const unsubscribe = scrollY.on("change", highlight);
    window.addEventListener("resize", measure);
    measure();
    return () => {
      resize.disconnect();
      mutation.disconnect();
      unsubscribe();
      window.removeEventListener("resize", measure);
    };
  }, [language, reduced, scrollY]);

  return <svg ref={layer} className={styles.layer} aria-hidden="true" focusable="false">
    {shape && <Drawing shape={shape} folded={folded} reduced={reduced} scrollY={scrollY} />}
  </svg>;
}
