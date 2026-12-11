import { useEffect } from "react";
import { useSpring } from "framer-motion";

const spring = { stiffness: 90, damping: 22, mass: 1 };

export function useMouseParallax() {
  const x = useSpring(0, spring);
  const y = useSpring(0, spring);

  useEffect(() => {
    const enabled = window.matchMedia("(prefers-reduced-motion: no-preference)");
    const reset = () => {
      x.jump(0);
      y.jump(0);
    };
    const move = (event: PointerEvent) => {
      if (!enabled.matches || event.pointerType !== "mouse") return;
      x.set((Math.max(0, Math.min(1, event.clientX / window.innerWidth)) - 0.5) * 24);
      y.set((Math.max(0, Math.min(1, event.clientY / window.innerHeight)) - 0.5) * 24);
    };
    enabled.addEventListener("change", reset);
    window.addEventListener("pointermove", move);
    return () => {
      enabled.removeEventListener("change", reset);
      window.removeEventListener("pointermove", move);
    };
  }, [x, y]);

  return { x, y };
}
