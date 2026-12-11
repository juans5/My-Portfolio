import { Reveal } from "@/components/Reveal";
import { useText } from "@/i18n/useText";
import { SECTIONS } from "@/lib/site";
import { featuredProjects } from "./projects.data";
import styles from "./ProjectSection.module.css";

export function ProjectSection() {
  const { nav, projects } = useText();

  return (
    <section id={SECTIONS.projects} className={styles.projects} aria-labelledby="projects-heading">
      <h2 id="projects-heading" className={styles.heading}>{nav.projects}</h2>
      <div className={styles.featured}>
        {featuredProjects.map(({ id, image, href }) => {
          const project = projects[id];
          return (
            <article key={id}>
              <Reveal className={styles.row}>
                <a className={styles.frame} href={href} target="_blank" rel="noopener noreferrer">
                  <img src={image} width={1440} height={900} loading="lazy" alt={project.alt} />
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
              </Reveal>
            </article>
          );
        })}
      </div>
      <div className={styles.development}>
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
      </div>
    </section>
  );
}
