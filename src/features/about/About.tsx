import type { ReactElement } from "react";
import { useEffect, useState, type PointerEvent, type ReactNode } from "react";
import { motion } from "framer-motion";
import { useScrollDrift } from "@/lib/useScrollDrift";
import { useText } from "@/i18n/useText";
import { SECTIONS } from "@/lib/site";
import styles from "./About.module.css";

const STACK = [
  ["TypeScript", "React", "Next.js", "PostgreSQL"],
  ["Prisma", "Tailwind", "Node.js", "Figma"],
];

function bogotaTime() {
  return new Intl.DateTimeFormat("en-GB", { timeZone: "America/Bogota", hour: "2-digit", minute: "2-digit" })
    .format(new Date())
    .split(":");
}

// The spotlight follows the pointer; the tilt only applies to a mouse, and eases back when it leaves.
function track(event: PointerEvent<HTMLElement>) {
  const card = event.currentTarget;
  const box = card.getBoundingClientRect();
  const x = event.clientX - box.left;
  const y = event.clientY - box.top;
  card.style.setProperty("--x", `${x}px`);
  card.style.setProperty("--y", `${y}px`);
  if (event.pointerType === "mouse" && !matchMedia("(prefers-reduced-motion: reduce)").matches) {
    card.classList.add(styles.tilting);
    card.style.transform = `perspective(900px) rotateX(${(y / box.height - 0.5) * -4}deg) rotateY(${(x / box.width - 0.5) * 4}deg)`;
  }
}

function settle(event: PointerEvent<HTMLElement>) {
  event.currentTarget.classList.remove(styles.tilting);
  event.currentTarget.style.transform = "";
}

function Card({ className = "", index, label, children }: { className?: string; index: number; label?: string; children: ReactNode }) {
  const side = index % 2 ? 1 : -1;
  const drift = useScrollDrift<HTMLDivElement>({
    x: 60 * side, y: 40, rotate: 1.5 * side, delay: (index % 3) * 0.04, settle: "start",
  });
  return (
    <motion.div {...drift} className={className}>
      <article className={styles.cell} aria-label={label} onPointerMove={track} onPointerLeave={settle}>
        {children}
      </article>
    </motion.div>
  );
}

function Step({ index, text }: { index: number; text: string }) {
  const drift = useScrollDrift<HTMLLIElement>({ x: 72, delay: index * 0.09 });
  return <motion.li {...drift}>{text}</motion.li>;
}

export function AboutMe({ chapter }: { chapter: ReactElement }) {
  const t = useText().about;
  const [[hours, minutes], setTime] = useState(bogotaTime);

  useEffect(() => {
    const timer = setInterval(() => setTime(bogotaTime()), 10_000);
    return () => clearInterval(timer);
  }, []);

  return (
    <section id={SECTIONS.about} className={styles.section} aria-labelledby="about-heading">
      <div className={styles.inner}>
        {chapter}
        <p className={styles.eyebrow}>{t.eyebrow}</p>
        <h2 id="about-heading" className={styles.heading}>{t.title}</h2>
        <div data-story-grid className={styles.bento}>
          <Card index={0} className={styles.intro}>
            <div className={styles.mono} aria-hidden="true">JS</div>
            <small>{t.role}</small>
            <h3>Juan Simón Téllez</h3>
            <p>{t.bio}</p>
          </Card>
          <Card index={1}>
            <small>{t.time}</small>
            <p className={styles.clock}><time>{hours}<span>:</span>{minutes}</time></p>
            <div className={styles.globe} aria-hidden="true" />
          </Card>
          <Card index={2}>
            <small>{t.experience}</small>
            <h3>{t.years}</h3>
            <p className={styles.note}>{t.onmo}</p>
          </Card>
          <Card index={3} className={`${styles.wide} ${styles.build}`}>
            <small>{t.building}</small>
            <ul>
              <li><b>Setrace</b><em className={styles.live}>{t.inUse}</em></li>
              <li><b>Uttrio</b><em>{t.inDevelopment}</em></li>
              <li><b>Numa</b><em>{t.inDevelopment}</em></li>
            </ul>
          </Card>
          <Card index={4} className={styles.wide} label={`${t.stack}: ${STACK.flat().join(", ")}`}>
            <div className={styles.orbit} aria-hidden="true">
              <span className={styles.core}>{t.stack}</span>
              {STACK.map((ring, r) => (
                <div key={r} className={styles.ring}>
                  {ring.map((tool) => <span key={tool}>{tool}</span>)}
                </div>
              ))}
            </div>
          </Card>
          <Card index={5} className={styles.wide}>
            <small>{t.howLabel}</small>
            <ol className={styles.steps}>
              {t.steps.map((step, index) => <Step key={step} index={index} text={step} />)}
            </ol>
          </Card>
        </div>
      </div>
    </section>
  );
}
