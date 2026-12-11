import { useText } from "@/i18n/useText";
import s from "../ContactSection.module.css";
import { EXTERNAL_LINKS } from "@/lib/site";

export const ContactInfo = () => {
  const t = useText();
  return (
    <div className={s.info_container}>
      <div className={s.contact}>
        <h2>{t.nav.contact}</h2>
        <address>
          <p title={t.contact.email}>simontellez05@gmail.com</p>
          <p title={t.contact.phone}>+57 316 8505764</p>
        </address>
      </div>

      <div className={s.aboutme}>
        <h2>{t.about.title}</h2>
        <div role="group" aria-label={t.contact.links}>
          {Object.values(EXTERNAL_LINKS).map((link) => {
            const Icon = link.icon;
            const label = link === EXTERNAL_LINKS.cv ? t.hero.secondary : link.label;
            return (
              <a
                key={link.href}
                title={label}
                href={link.href}
                target="_blank"
                rel="noopener noreferrer"
              >
                <Icon aria-label={label} />
              </a>
            );
          })}
        </div>
      </div>
    </div>
  );
};
