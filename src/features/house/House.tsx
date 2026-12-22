import { useEffect, useRef } from "react";
import { useText } from "@/i18n/useText";
import { useMotionScale } from "@/lib/useScrollDrift";
import { startHouse } from "./houseScene";
import styles from "./House.module.css";

export function House() {
  const canvas = useRef<HTMLCanvasElement>(null);
  const t = useText();
  const still = useMotionScale() === 0;

  useEffect(() => {
    const { home, projects, about, contact } = t.nav;
    return startHouse(canvas.current!, {
      rooms: [home, projects, about, contact],
      captions: t.line,
      still,
    });
  }, [t, still]);

  return <canvas ref={canvas} className={styles.house} aria-hidden="true" />;
}
