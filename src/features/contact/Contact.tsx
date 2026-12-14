import type { ReactElement } from "react";
import { useState, type ComponentType, type FormEvent } from "react";
import { motion } from "framer-motion";
import { useScrollDrift } from "@/lib/useScrollDrift";
import { FaWhatsapp } from "react-icons/fa";
import { FiArrowUpRight, FiCheck, FiMail } from "react-icons/fi";
import { useLanguage, useText } from "@/i18n/useText";
import { EXTERNAL_LINKS, SECTIONS } from "@/lib/site";
import styles from "./Contact.module.css";

const CONTACT_EMAIL = "simontellez05@gmail.com";
const WHATSAPP = "573133594260";

type Icon = ComponentType<{ "aria-hidden"?: boolean }>;

function Badge({ icon: Glyph }: { icon: Icon }) {
  return <span className={styles.badge}><Glyph aria-hidden /></span>;
}

function Tile({ href, icon, label, action }: { href: string; icon: Icon; label: string; action: string }) {
  const drift = useScrollDrift<HTMLAnchorElement>({ x: -60, y: 40 });
  return (
    <motion.a {...drift} href={href} target="_blank" rel="noopener noreferrer">
      <Badge icon={icon} />
      <FiArrowUpRight className={styles.arrow} aria-hidden />
      <span><small>{label}</small><b>{action}</b></span>
    </motion.a>
  );
}

type Stage = "writing" | "sending" | "folding" | "flying" | "sent";

const wait = (ms: number) => new Promise((resolve) => setTimeout(resolve, ms));

export function ContactMe({ chapter }: { chapter: ReactElement }) {
  const t = useText().contact;
  const { language } = useLanguage();
  const email = useScrollDrift<HTMLButtonElement>({ x: -60, y: 40 });
  const letter = useScrollDrift<HTMLFormElement>({ x: 60, y: 40, settle: "outline" });
  const [stage, setStage] = useState<Stage>("writing");
  const [failed, setFailed] = useState(false);
  const [copied, setCopied] = useState(false);
  const [recipient, setRecipient] = useState({ name: "", email: "" });

  async function send(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    const data = Object.fromEntries(new FormData(event.currentTarget)) as Record<string, string>;
    setFailed(false);
    setStage("sending");
    try {
      const response = await fetch("/api/contact", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(data),
      });
      if (!response.ok || (await response.json())?.ok !== true) throw new Error("Contact failed");
    } catch {
      setStage("writing");
      setFailed(true);
      return;
    }
    setRecipient({ name: data.name.trim().split(/\s+/)[0], email: data.email.trim() });
    // The letter folds into an envelope that flies away; with reduced motion it simply shows the thanks.
    if (!matchMedia("(prefers-reduced-motion: reduce)").matches) {
      setStage("folding");
      await wait(1500);
      setStage("flying");
      await wait(700);
    }
    setStage("sent");
  }

  async function copyEmail() {
    try {
      await navigator.clipboard.writeText(CONTACT_EMAIL);
      setCopied(true);
      setTimeout(() => setCopied(false), 1600);
    } catch {
      window.location.href = `mailto:${CONTACT_EMAIL}`;
    }
  }

  const folded = stage === "folding" || stage === "flying" || stage === "sent";

  return (
    <section id={SECTIONS.contact} className={styles.section} aria-labelledby="contact-heading">
      <div className={styles.inner}>
        {chapter}
        <p className={styles.eyebrow}>{t.eyebrow}</p>
        <h2 id="contact-heading" className={styles.heading}>{t.title}</h2>
        <div className={styles.split} onFocusCapture={({ target }) => {
          if (target.matches(":focus-visible")) target.scrollIntoView({ block: "nearest", behavior: "instant" });
        }}>
          <div className={styles.quick}>
            <motion.button {...email} type="button" className={styles.wideTile} onClick={copyEmail}>
              <Badge icon={copied ? FiCheck : FiMail} />
              <span><small>{t.email}</small><b>{CONTACT_EMAIL.replace(/@.*/, "@")}<wbr />{CONTACT_EMAIL.replace(/.*@/, "")}</b><em aria-live="polite">{copied ? t.copied : t.copy}</em></span>
            </motion.button>
            <Tile href={`https://wa.me/${WHATSAPP}?text=${encodeURIComponent(t.whatsappMessage)}`} icon={FaWhatsapp} label="WhatsApp" action={t.whatsapp} />
            <Tile href={EXTERNAL_LINKS.linkedin.href} icon={EXTERNAL_LINKS.linkedin.icon} label="LinkedIn" action={t.linkedin} />
            <Tile href={EXTERNAL_LINKS.github.href} icon={EXTERNAL_LINKS.github.icon} label="GitHub" action={t.github} />
            <Tile href={EXTERNAL_LINKS.cv.href(language)} icon={EXTERNAL_LINKS.cv.icon} label="CV" action={t.cv} />
          </div>

          <motion.div style={letter.style} className={styles.stage} data-stage={stage}>
            <form ref={letter.ref} data-story-letter className={styles.paper} onSubmit={send} inert={folded}>
              <h3>{t.dear}</h3>
              <label>{t.name}<input name="name" required maxLength={100} autoComplete="name" /></label>
              <label>{t.message}<textarea name="message" rows={3} required maxLength={3000} /></label>
              <label>{t.reply}<input name="email" type="email" required maxLength={200} autoComplete="email" /></label>
              {/* Hidden from people; bots that fill every field are ignored by the server. */}
              <input className={styles.trap} name="website" tabIndex={-1} autoComplete="off" aria-hidden="true" />
              {failed && <p className={styles.error} role="alert">{t.error.replace("{email}", CONTACT_EMAIL)}</p>}
              <div className={styles.sign}>
                <div className={styles.stamp} aria-hidden="true">BOG<br />{new Date().getFullYear()}</div>
                <button disabled={stage === "sending"}>{stage === "sending" ? t.sending : t.send}</button>
              </div>
            </form>
            <div className={styles.envelope} aria-hidden="true"><div /><div /></div>
            <div className={styles.done} role="status">
              {stage === "sent" && <div><h3>{t.sent}</h3><p>{t.thanks.replace(/\{(name|email)\}/g, (_, key: "name" | "email") => recipient[key])}</p></div>}
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
