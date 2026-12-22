import { useText } from "@/i18n/useText";
import { SHAPES } from "@/lib/lineShapes";
import styles from "./LineStory.module.css";

export function LineStory() {
  const { line } = useText();
  const browser = SHAPES[1].map(({ x, y, pen }) => `${pen ? "L" : "M"}${x} ${y}`).join("");

  return (
    <div className={styles.line} aria-hidden="true">
      <div className={styles.picture}>
        <svg viewBox="-1.06 -.975 2.12 1.95" focusable="false">
          <path d={browser} />
        </svg>
      </div>
      <p>{line[1]}</p>
    </div>
  );
}
