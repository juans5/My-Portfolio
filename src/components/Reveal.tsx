import { motion, useReducedMotion } from "framer-motion";
import type { ReactNode } from "react";

interface RevealProps {
  as?: "div" | "section";
  children: ReactNode;
  className?: string;
  id?: string;
}

export function Reveal({ as = "div", children, className, id }: RevealProps) {
  const Element = motion[as];
  const reduced = useReducedMotion();

  return (
    <Element
      id={id}
      className={className}
      initial={reduced ? false : { opacity: 0, y: 70 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true }}
      transition={{ duration: reduced ? 0 : 0.6 }}
    >
      {children}
    </Element>
  );
}
