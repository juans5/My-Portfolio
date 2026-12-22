import { useRef, type FocusEvent, type ReactElement, type Ref } from "react";
import { motion, useScroll, useTransform, type MotionValue } from "framer-motion";
import { useMotionScale, useScrollDrift } from "@/lib/useScrollDrift";
import styles from "./ProjectSection.module.css";

const smoothstep = (t: number) => t * t * (3 - 2 * t);

function DeckCard({ index, marker, scale, opacity, shade, onFocus, children }: {
  index: number;
  marker: Ref<HTMLDivElement>;
  scale: MotionValue<number> | number;
  opacity: MotionValue<number> | number;
  shade?: MotionValue<number>;
  onFocus: (event: FocusEvent<HTMLDivElement>) => void;
  children: ReactElement;
}) {
  // The zero-height anchor stays in flow as the card pins below it.
  const { ref, style } = useScrollDrift<HTMLDivElement>({ x: 60, y: 40, rotate: 2 });
  const pin = `calc(var(--pile-top) + ${index} * var(--card-step))`;
  return (
    <>
      <div ref={ref} className={styles.anchor} aria-hidden="true"
        style={{ scrollMarginTop: `max(var(--nav-clearance), ${pin})` }}>
        <div className={styles.coverRange} ref={marker} style={{ bottom: pin }} />
      </div>
      <motion.div className={styles.card} style={{ top: pin, scale }} onFocusCapture={onFocus}>
        <motion.div className={styles.surface} style={{ ...style, opacity }}>
          {children}
          {shade && <motion.div aria-hidden="true" className={styles.shade} style={{ opacity: shade }} />}
        </motion.div>
      </motion.div>
    </>
  );
}

export function ProjectDeck({ children }: { children: ReactElement[] }) {
  // On touch, let native sticky positioning own the cards throughout the
  // gesture. The shade still gives the stack depth without moving the text.
  const scaleCards = useMotionScale(false) !== 0;
  // Each range starts when its card touches the previous card and ends when it pins.
  const first = useRef<HTMLDivElement>(null);
  const second = useRef<HTMLDivElement>(null);
  const third = useRef<HTMLDivElement>(null);
  const markers = [first, second, third];
  const { scrollYProgress: secondCover } = useScroll({ target: second, offset: ["start start", "end start"] });
  const { scrollYProgress: thirdCover } = useScroll({ target: third, offset: ["start start", "end start"] });
  const firstScale = useTransform(() => 1 - 0.05 * (secondCover.get() + thirdCover.get()));
  const secondScale = useTransform(thirdCover, [0, 1], [1, 0.95]);
  const firstOpacity = useTransform(secondCover, [0.35, 0.8], [1, 0], { ease: smoothstep });
  const secondOpacity = useTransform(thirdCover, [0.35, 0.8], [1, 0], { ease: smoothstep });
  const firstShade = useTransform(secondCover, [0, 1], [0, 0.5]);
  const secondShade = useTransform(thirdCover, [0, 1], [0, 0.5]);

  // Covered cards count as on screen, so the browser alone can leave a focused link hidden.
  function uncover(event: FocusEvent<HTMLDivElement>, index: number) {
    const marker = markers[index].current;
    if (!marker || !event.target.matches("a:focus-visible")) return;
    if (getComputedStyle(event.currentTarget).position !== "sticky") return;
    // A tall card pins with its image partly above the viewport. Show the
    // image below the nav first, then pin for the link at the bottom.
    if (event.target.matches(`.${styles.frame}`)) {
      marker.parentElement!.scrollIntoView({ block: "start", behavior: "instant" });
      return;
    }
    window.scrollBy({ top: marker.getBoundingClientRect().bottom, behavior: "instant" });
  }

  return (
    <div data-story-deck className={styles.deck}>
      {children.map((content, index) => (
        <DeckCard key={content.key} index={index} marker={markers[index]}
          scale={scaleCards ? [firstScale, secondScale, 1][index] : 1}
          opacity={scaleCards ? [firstOpacity, secondOpacity, 1][index] : 1}
          shade={[firstShade, secondShade][index]}
          onFocus={event => uncover(event, index)}>
          {content}
        </DeckCard>
      ))}
    </div>
  );
}
