import type { CSSProperties, ReactElement } from "react";
import { motion } from "framer-motion";
import { useScrollDrift } from "@/lib/useScrollDrift";
import { useText } from "@/i18n/useText";
import { SECTIONS } from "@/lib/site";
import { ProjectDeck } from "./ProjectDeck";
import { featuredProjects } from "./projects.data";
import styles from "./ProjectSection.module.css";

export function ProjectSection({ chapter }: { chapter: ReactElement }) {
  const { nav, projects } = useText();
  const heading = useScrollDrift<HTMLDivElement>({ x: -80 });
  const cards = featuredProjects.map(({ id, image, href }) => {
    const project = projects[id];
    return (
      <article key={id} className={`${styles.project} ${styles[id]}`}>
        <a className={styles.frame} href={href} target="_blank" rel="noopener noreferrer"
          aria-label={project.alt} style={{ "--project-image": `url("${image.src}")` } as CSSProperties}>
          <img {...image} loading="lazy" alt={project.alt} />
        </a>
        <div className={styles.details}>
          <p className={styles.label}>{project.label}</p>
          <h3>{project.name}</h3>
          <p className={styles.description}>{project.description}</p>
          <p className={styles.stack}>{project.stack}</p>
          <a className={styles.link} href={href} target="_blank" rel="noopener noreferrer">
            {project.link}
          </a>
        </div>
      </article>
    );
  });
  cards.push(
    <div key="development" className={styles.development}>
      <h3>{projects.inDevelopment}</h3>
      <div className={styles.upcoming}>
        {[projects.uttrio, projects.numa].map(project => (
          <article key={project.name}>
            <h4>{project.name}</h4>
            <p className={styles.description}>{project.description}</p>
            <p className={styles.stack}>{project.stack}</p>
          </article>
        ))}
      </div>
    </div>,
  );

  return (
    <section id={SECTIONS.projects} className={styles.projects} aria-labelledby="projects-heading">
      <motion.div {...heading}>
        {chapter}
        <h2 id="projects-heading" className={styles.heading}><span>{nav.projects}</span></h2>
      </motion.div>
      <ProjectDeck>{cards}</ProjectDeck>
    </section>
  );
}
