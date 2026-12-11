import { HeroTraces } from "./HeroTraces";
import { SystemDiagram } from "./SystemDiagram";
import styles from "./Hero.module.css";
import { useText } from "@/i18n/useText";
import { EXTERNAL_LINKS, SECTIONS } from "@/lib/site";

export function HeroSection() {
  const t = useText();
  return (
    <header id={SECTIONS.home} className={styles.hero}>
      <HeroTraces />
      <div className={styles.drawing}><SystemDiagram /></div>
      <div className={styles.copy}>
        <p className={styles.role}>{t.hero.role}</p>
        <h1>Juan Simón<br />Téllez</h1>
        <p className={styles.summary}>{t.hero.line}</p>
        <div className={styles.actions}>
          <a className={styles.primary} href={`#${SECTIONS.contact}`}>{t.hero.primary}</a>
          <a href={EXTERNAL_LINKS.cv.href} target="_blank" rel="noopener noreferrer">{t.hero.secondary}</a>
        </div>
      </div>
    </header>
  );
}
