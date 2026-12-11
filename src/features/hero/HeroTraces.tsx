import styles from "./Hero.module.css";

// Seven lines start spread out, turn 45 degrees and continue as one tight bundle.
const traces = Array.from({ length: 7 }, (_, i) => {
  const start = 20 + i * 44;
  const end = 302 + i * 9;
  const turn = start - 60 - i * 14;
  return `M${start} -60 V${turn} L${end} ${turn + end - start} V900`;
});

/** Backdrop for small screens, where the labelled diagram does not fit. */
export function HeroTraces() {
  return (
    <svg className={styles.traces} viewBox="0 0 375 700" preserveAspectRatio="xMaxYMin slice" aria-hidden="true">
      {traces.map(d => <path key={d} d={d} />)}
      <path className={styles.pulse} d={traces[3]} pathLength={1} />
    </svg>
  );
}
