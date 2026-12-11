import { FaFileAlt } from "react-icons/fa";
import { SiGithub, SiLinkedin } from "react-icons/si";

export const EXTERNAL_LINKS = {
  github: { href: "https://github.com/juans5", label: "GitHub", icon: SiGithub },
  linkedin: { href: "https://linkedin.com/in/juan-simon-developer", label: "LinkedIn", icon: SiLinkedin },
  cv: { href: "/cv/juan-simon-tellez-cv-en.pdf", label: "CV", icon: FaFileAlt },
};

export const SECTIONS = {
  home: "home",
  projects: "projects",
  about: "about",
  contact: "contact",
} as const;

export const NAV_LINKS = Object.values(SECTIONS);
