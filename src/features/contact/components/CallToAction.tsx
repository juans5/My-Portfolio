import { useText } from "@/i18n/useText";
import s from "../ContactSection.module.css";

export const CallToAction = () => {
  const t = useText();
  const phone = "573168505764";

  const whatsappUrl = `https://wa.me/${phone}?text=${encodeURIComponent(t.contact.message)}`;
  return (
    <div className={s.cta_container}>
      <h2>
        <a
          href={whatsappUrl}
          title={t.contact.whatsapp}
          target="_blank"
          rel="noopener noreferrer"
        >
          {t.contact.cta}
        </a>
      </h2>
    </div>
  );
};
