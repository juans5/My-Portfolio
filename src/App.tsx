import { useEffect, useLayoutEffect } from "react";
import { Analytics } from "@vercel/analytics/react";
import { SECTIONS } from "@/lib/site";
import { Nav } from "@/features/nav/Nav";
import { House } from "@/features/house/House";
import { Hallway } from "@/features/house/Hallway";
import houseStyles from "@/features/house/House.module.css";
import { HeroSection } from "@/features/hero/Hero";
import { ProjectSection } from "@/features/projects/ProjectSection";
import { AboutMe } from "@/features/about/About";
import { ContactMe } from "@/features/contact/Contact";

import { ChapterLabel } from "@/features/story/ChapterLabel";
import { StoryThread } from "@/features/story/StoryThread";
import styles from "@/features/story/Story.module.css";

export default function App() {
  useLayoutEffect(() => {
    document.getElementById(window.location.hash.slice(1))?.scrollIntoView({ behavior: "instant" });
  }, []);

  // Pause CSS animations while their section is out of view.
  useEffect(() => {
    const observer = new IntersectionObserver((entries) => {
      for (const entry of entries) {
        entry.target.toggleAttribute("data-offscreen", !entry.isIntersecting);
      }
    });
    document.querySelectorAll("header[id], section[id]").forEach((section) => observer.observe(section));
    return () => observer.disconnect();
  }, []);

  return (
    <>
      <Nav />
      <House />
      <main className={styles.story}>
        <StoryThread />
        <HeroSection chapter={<ChapterLabel index={0} />} />
        <Hallway to={SECTIONS.projects} />
        <ProjectSection chapter={<ChapterLabel index={1} />} />
        <Hallway to={SECTIONS.about} />
        <AboutMe chapter={<ChapterLabel index={2} />} />
        <Hallway to={SECTIONS.contact} />
        <ContactMe chapter={<ChapterLabel index={3} />} />
        <div className={houseStyles.finish} aria-hidden="true" />
      </main>
      <Analytics />
    </>
  );
}
