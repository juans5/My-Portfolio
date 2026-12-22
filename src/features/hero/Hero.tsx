import type { ReactElement } from "react";
import { useRef } from "react";
import { motion, useScroll, useTransform } from "framer-motion";
import { useMotionScale } from "@/lib/useScrollDrift";
import { HeroTraces, ScrollCue } from "./HeroTraces";
import { LineStory } from "./LineStory";
import buttons from "@/components/Actions.module.css";
import styles from "./Hero.module.css";
import { useLanguage, useText } from "@/i18n/useText";
import { EXTERNAL_LINKS, SECTIONS } from "@/lib/site";

export function HeroSection({ chapter }: { chapter: ReactElement }) {
  const t = useText();
  const { language } = useLanguage();
  const ref = useRef<HTMLElement>(null);
  const scale = useMotionScale(false);
  const reduced = useMotionScale() === 0;
  const { scrollYProgress } = useScroll({ target: ref, offset: ["start start", "end start"] });
  const pan = useTransform(scrollYProgress, progress => progress * scale);
  const nameX = useTransform(pan, amount => -40 * amount);
  const nameY = useTransform(pan, amount => -30 * amount);
  const opacity = useTransform(scrollYProgress, [0, 0.7], [1, scale ? 0.3 : 1]);
  const x = useTransform(pan, amount => 36 * amount);
  const y = useTransform(pan, amount => -24 * amount);
  return (
    <header ref={ref} id={SECTIONS.home} className={styles.hero}>
      <div className={styles.copy}>
        <div className={styles.opening}>{chapter}<HeroTraces pan={pan} /></div>
        <p className={styles.role}>{t.hero.role}</p>
        <motion.h1 style={{ x: nameX, y: nameY, opacity }}>
          <span className={styles.mask}><span>Juan Simón</span></span>{" "}
          <span className={styles.mask}><span>Téllez</span></span>
        </motion.h1>
        <motion.div style={{ x, y }}>
          <p className={styles.summary}>{t.hero.line}</p>
          <div className={`${buttons.actions} ${styles.actions}`}>
            <a className={buttons.primary} href={`#${SECTIONS.contact}`}>{t.hero.primary}</a>
            <a href={EXTERNAL_LINKS.cv.href(language)} target="_blank" rel="noopener noreferrer">{t.hero.secondary}</a>
          </div>
        </motion.div>
      </div>
      <div className={styles.drawing}>{reduced && <LineStory />}</div>
      <ScrollCue />
    </header>
  );
}

