import { useEffect, useState } from "react";
import { NAV_LINKS } from "@/lib/site";
import { dictionaries, isLanguage, useLanguage, useText } from "@/i18n/useText";
import styles from "./Nav.module.css";

export function Nav() {
  const t = useText();
  const { language, changeLanguage } = useLanguage();
  const [active, setActive] = useState("home");
  useEffect(() => {
    let observer: IntersectionObserver;
    function observeSections() {
      observer?.disconnect();
      const marker = Math.floor(window.innerHeight / 3);
      observer = new IntersectionObserver(entries => {
        const current = entries.find(entry => entry.isIntersecting);
        if (current) setActive(current.target.id);
      }, { rootMargin: `-${marker}px 0px -${window.innerHeight - marker - 1}px 0px` });
      for (const id of NAV_LINKS) {
        const section = document.getElementById(id);
        if (section) observer.observe(section);
      }
    }
    observeSections();
    window.addEventListener("resize", observeSections);
    return () => {
      observer.disconnect();
      window.removeEventListener("resize", observeSections);
    };
  }, []);
  return (
    <nav className={styles.nav} aria-label={t.nav.label}>
      <ul>
        {NAV_LINKS.map(id => (
          <li key={id}><a href={`#${id}`} aria-current={active === id ? "true" : undefined}>{t.nav[id]}</a></li>
        ))}
      </ul>
      <select value={language} aria-label={t.nav.language} onChange={event => {
        const next = event.currentTarget.value;
        if (isLanguage(next)) changeLanguage(next);
      }}>
        {Object.entries(dictionaries).map(([code, text]) => (
          <option key={code} value={code} lang={code} aria-label={text.languageName}>
            {code.toUpperCase()}
          </option>
        ))}
      </select>
    </nav>
  );
}
