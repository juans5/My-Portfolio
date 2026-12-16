import { useEffect } from "react";
import { useText } from "@/i18n/useText";
import { SECTIONS } from "@/lib/site";
import buttons from "@/components/Actions.module.css";
import styles from "./NotFound.module.css";

const four = (x: number) =>
  `M ${x + 150} 60 L ${x} 240 H ${x + 180} C ${x + 235} 240, ${x + 150} 100, ${x + 150} 170 V 340`;

/* One thread: it comes in from the left, writes 404 and snaps. */
const thread = [
  { d: "M -1700 180 C -600 180, -100 -60, 320 60", time: 0.5 },
  { d: four(170), time: 0.45, digit: true },
  { d: "M 320 340 C 320 420, 465 420, 465 200", time: 0.15 },
  { d: "M 465 200 C 465 15, 655 15, 655 200 S 465 385, 465 200", time: 0.4, digit: true },
  { d: "M 560 61 C 640 61, 780 -50, 880 60", time: 0.2 },
  { d: four(730), time: 0.45, digit: true },
].map((part, i, all) => ({ ...part, delay: all.slice(0, i).reduce((sum, p) => sum + p.time, 0) }));

export function NotFound() {
  const t = useText();
  useEffect(() => {
    document.title = `404 | ${t.meta.title}`;
  }, [t]);
  return (
    <main className={styles.page}>
      <svg className={styles.thread} viewBox="160 20 790 480" aria-hidden="true">
        {thread.map(({ d, time, delay, digit }) => (
          <path key={d} d={d} pathLength={1} className={digit ? styles.digit : styles.link}
            style={{ animationDuration: `${time}s`, animationDelay: `${delay}s` }} />
        ))}
        <g className={styles.end}>
          <path d="M 880 340 C 880 390, 850 400, 862 462" className={styles.link} />
          <circle cx="862" cy="465" r="7" />
        </g>
      </svg>
      <div className={styles.copy}>
        <p className={styles.label}>{t.notFound.label}</p>
        <h1>{t.notFound.title}</h1>
        <p className={styles.line}>{t.notFound.line}</p>
        <div className={buttons.actions}>
          <a className={buttons.primary} href="/">{t.notFound.home}</a>
          <a href={`/#${SECTIONS.projects}`}>{t.notFound.projects}</a>
        </div>
      </div>
    </main>
  );
}
