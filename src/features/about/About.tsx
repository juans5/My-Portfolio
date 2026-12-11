import styles from "./About.module.css";
import { AboutBackground } from "./components/AboutBackground";
import { AboutDescription } from "./components/AboutDescription";
import { useText } from "@/i18n/useText";
import { useRef } from "react";
import { useInView } from "framer-motion";
import { Reveal } from "@/components/Reveal";
import { SECTIONS } from "@/lib/site";

export const AboutMe = () => {
  const t = useText();
  const containerRef = useRef<HTMLDivElement>(null);
  const isInView = useInView(containerRef, { amount: 0.3, once: true });

  return (
    <Reveal as="section" id={SECTIONS.about} className={styles.about_container}>
      <AboutBackground className={styles.svg_background} startAnimation={isInView} />
      <div ref={containerRef} className={styles.content_wrapper}>
        <h2 className={styles.title}>{t.about.title}</h2>
        <AboutDescription className={styles.description_container} />
      </div>
    </Reveal>
  );
};
