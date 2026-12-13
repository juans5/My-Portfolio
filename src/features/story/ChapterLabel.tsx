import { useText } from "@/i18n/useText";
import styles from "./Story.module.css";

export function ChapterLabel({ index }: { index: 0 | 1 | 2 | 3 }) {
  const { chapters } = useText();
  return <p data-story-chapter className={styles.chapter}>0{index + 1} — {chapters[index]}</p>;
}
