import { useLayoutEffect } from "react";
import { Analytics } from "@vercel/analytics/react";
import { Nav } from "@/features/nav/Nav";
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

  return (
    <>
      <Nav />
      <main className={styles.story}>
        <StoryThread />
        <HeroSection chapter={<ChapterLabel index={0} />} />
        <ProjectSection chapter={<ChapterLabel index={1} />} />
        <AboutMe chapter={<ChapterLabel index={2} />} />
        <ContactMe chapter={<ChapterLabel index={3} />} />
      </main>
      <Analytics />
    </>
  );
}
