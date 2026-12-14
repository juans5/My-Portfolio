import { motion, useScroll, useTransform, type MotionValue } from "framer-motion";
import { useMouseParallax } from "./useMouseParallax";
import styles from "./Hero.module.css";

const strands = Array.from({ length: 6 }, (_, i) => {
  const x = 30 + i * 68;
  return `M ${x} 0 C ${x} 115, 0 170, 0 240`;
});

export function HeroTraces({ pan }: { pan: MotionValue<number> }) {
  const { x, y } = useMouseParallax();
  // Pan the far ends, keeping the bottom-left junction on the thread.
  const rotate = useTransform(pan, amount => 6 * amount);
  const skewX = useTransform(() => Math.atan((x.get() - 32 * pan.get()) / 240) * 180 / Math.PI);
  const scaleY = useTransform(y, value => 1 + value / 240);
  return (
    <span data-story-origin className={styles.origin} aria-hidden="true">
      <motion.svg viewBox="0 0 420 240" style={{ rotate, skewX, scaleY }} className={styles.traces}>
        <g>{strands.map(d => <path key={d} d={d} pathLength={1} />)}</g>
      </motion.svg>
    </span>
  );
}

export function ScrollCue() {
  const { scrollY } = useScroll();
  const opacity = useTransform(scrollY, [0, 24], [1, 0]);
  return <motion.span className={styles.cue} aria-hidden="true" style={{ opacity }} />;
}
