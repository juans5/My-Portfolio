import { motion, useReducedMotion } from "framer-motion";
import { useText } from "@/i18n/useText";

export function AboutDescription({ className }: { className: string }) {
  const t = useText();
  const reduced = useReducedMotion();
  return (
    <motion.div
      className={className}
      initial={reduced ? false : { opacity: 0, y: 15 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ amount: 0.3, once: true }}
      transition={{ duration: reduced ? 0 : 0.5 }}
    >
      <h3>{t.about.subtitle}</h3>
      <p>{t.about.bio}</p>
    </motion.div>
  );
}
