import type { ReactElement } from "react";
import { HeroTraces, ScrollCue } from "./HeroTraces";
import { SystemDiagram } from "./SystemDiagram";
import styles from "./Hero.module.css";
import { useLanguage, useText } from "@/i18n/useText";
import { EXTERNAL_LINKS, SECTIONS } from "@/lib/site";

export function HeroSection({ chapter }: { chapter: ReactElement }) {
  const t = useText();
  const { language } = useLanguage();
  return (
    <header id={SECTIONS.home} className={styles.hero}>
      <div className={styles.drawing}><SystemDiagram /></div>
      <div className={styles.copy}>
        <div className={styles.opening}>{chapter}<HeroTraces /></div>
        <p className={styles.role}>{t.hero.role}</p>
        <h1><span className={styles.mask}><span>Juan Simón</span></span>{" "}
          <span className={styles.mask}><span>Téllez</span></span></h1>
        <p className={styles.summary}>{t.hero.line}</p>
        <div className={styles.actions}>
          <a className={styles.primary} href={`#${SECTIONS.contact}`}>{t.hero.primary}</a>
          <a href={EXTERNAL_LINKS.cv.href(language)} target="_blank" rel="noopener noreferrer">{t.hero.secondary}</a>
        </div>
      </div>
      <ScrollCue />
    </header>
  );
}

