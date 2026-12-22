import { useText } from "@/i18n/useText";
import { SECTIONS } from "@/lib/site";
import styles from "./House.module.css";

type Destination = Exclude<keyof typeof SECTIONS, "home">;

export function Hallway({ to }: { to: Destination }) {
  const t = useText();
  const label = to === SECTIONS.contact ? t.house.last : t.house.next;
  const className = to === SECTIONS.projects ? `${styles.hallway} ${styles.long}` : styles.hallway;
  return <div className={className} aria-hidden="true">{`${label} · ${t.nav[to]}`}</div>;
}
