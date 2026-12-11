import { NAV_LINKS } from "@/lib/site";
import { dictionaries, isLanguage, useLanguage, useText } from "@/i18n/useText";
import styles from "./Nav.module.css";

export function Nav() {
  const t = useText();
  const { language, changeLanguage } = useLanguage();
  return (
    <nav className={styles.nav} aria-label={t.nav.label}>
      <ul>
        {NAV_LINKS.map(id => (
          <li key={id}><a href={`#${id}`}>{t.nav[id]}</a></li>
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
