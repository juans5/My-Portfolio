import { useText } from "@/i18n/useText";
import { motion } from "framer-motion";
import { useMouseParallax } from "./useMouseParallax";
import styles from "./Hero.module.css";

const nodes = [
  { label: "problem", x: 36, y: 76, arrival: 0 },
  { label: "architecture", x: 134, y: 76, arrival: 0.45 },
  { label: "ai", x: 228, y: 33, arrival: 1 },
  { label: "web", x: 228, y: 119, arrival: 1 },
  { label: "solution", x: 320, y: 76, arrival: 1.5 },
] as const;

const edges = [
  { d: "M36 76 H134", start: 0, duration: 0.45 },
  { d: "M134 76 H172 L205 33 H228", start: 0.45, duration: 0.55 },
  { d: "M134 76 H172 L205 119 H228", start: 0.45, duration: 0.55 },
  { d: "M228 33 H247 L290 76 H320", start: 1, duration: 0.5 },
  { d: "M228 119 H247 L290 76 H320", start: 1, duration: 0.5 },
];

export function SystemDiagram() {
  const t = useText();
  const { x, y } = useMouseParallax();
  return (
    <motion.svg className={styles.diagram} viewBox="-8 0 372 152" aria-hidden="true" style={{ x, y }}>
      <g className={styles.edges}>
        {edges.map(({ d, start, duration }) => (
          <path key={d} d={d} pathLength={1}
            style={{ animationDelay: `${start}s`, animationDuration: `${duration}s` }} />
        ))}
      </g>
      {nodes.map(({ label, x, y, arrival }) => (
        <g key={label} className={styles.node} transform={`translate(${x} ${y})`}
          style={{ animationDelay: `${arrival}s` }}>
          <circle r="3" />
          <text y="-11" textAnchor="middle">{t.diagram[label]}</text>
        </g>
      ))}
      <circle className={styles.traveler} r="2.5" />
    </motion.svg>
  );
}
