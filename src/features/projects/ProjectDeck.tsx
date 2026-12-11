import { Fragment, useRef, type FocusEvent, type ReactElement } from "react";
import { motion, useScroll, useTransform } from "framer-motion";
import styles from "./ProjectSection.module.css";

export function ProjectDeck({ children }: { children: ReactElement[] }) {
  // Each range starts when its card touches the previous card and ends when it pins.
  const first = useRef<HTMLDivElement>(null);
  const second = useRef<HTMLDivElement>(null);
  const third = useRef<HTMLDivElement>(null);
  const markers = [first, second, third];
  const { scrollYProgress: secondCover } = useScroll({ target: second, offset: ["start start", "end start"] });
  const { scrollYProgress: thirdCover } = useScroll({ target: third, offset: ["start start", "end start"] });
  const firstScale = useTransform(() => 1 - 0.05 * (secondCover.get() + thirdCover.get()));
  const secondScale = useTransform(thirdCover, [0, 1], [1, 0.95]);
  const firstShade = useTransform(secondCover, [0, 1], [0, 0.5]);
  const secondShade = useTransform(thirdCover, [0, 1], [0, 0.5]);

  // Covered cards count as on screen, so the browser alone can leave a focused link hidden.
  function uncover(event: FocusEvent<HTMLDivElement>, index: number) {
    const marker = markers[index].current;
    if (!marker || !event.target.matches("a:focus-visible")) return;
    if (getComputedStyle(event.currentTarget).position !== "sticky") return;
    window.scrollBy({ top: marker.getBoundingClientRect().bottom, behavior: "instant" });
  }

  return (
    <div className={styles.deck}>
      {children.map((content, index) => {
        const pin = `calc(var(--pile-top) + ${index} * var(--card-step))`;
        return (
          <Fragment key={content.key}>
            <div className={styles.anchor} aria-hidden="true">
              <div className={styles.coverRange} ref={markers[index]} style={{ bottom: pin }} />
            </div>
            <motion.div
              className={styles.card}
              style={{ top: pin, scale: [firstScale, secondScale, 1][index] }}
              onFocusCapture={event => uncover(event, index)}
            >
              {content}
              {index < 2 && <motion.div aria-hidden="true" className={styles.shade} style={{ opacity: [firstShade, secondShade][index] }} />}
            </motion.div>
          </Fragment>
        );
      })}
    </div>
  );
}
