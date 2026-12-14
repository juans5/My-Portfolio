import { useLayoutEffect, useRef, useSyncExternalStore } from "react";
import { useMotionValue, useScroll, useTransform } from "framer-motion";

const reduced = matchMedia("(prefers-reduced-motion: reduce)");
const phone = matchMedia("(width < 720px)");
// Touch screens scroll on the compositor while these transforms update a frame
// later on the main thread, so large elements visibly shake under a finger.
const touch = matchMedia("(pointer: coarse)");
// Read snapshots separately so a resize measurement can't consume a
// pending preference change on the lists delivering change events.
const queries = [matchMedia(reduced.media), matchMedia(phone.media), matchMedia(touch.media)];

function subscribe(update: () => void) {
  queries.forEach(query => query.addEventListener("change", update));
  return () => queries.forEach(query => query.removeEventListener("change", update));
}

export function useMotionScale(onTouch = true) {
  return useSyncExternalStore(subscribe, () =>
    reduced.matches || (!onTouch && touch.matches) ? 0 : phone.matches ? 0.5 : 1);
}

export function entranceRange(top: number, height: number) {
  const viewport = document.documentElement.clientHeight;
  const bottom = document.documentElement.scrollHeight - viewport;
  const start = top - viewport;
  const end = Math.min(bottom, top + (height - viewport) / 2);
  // Leave the last part of the letter's entrance for tracing its border.
  return { start, end, outline: start + (end - start) * 0.58 };
}

type Drift = { x: number; y?: number; rotate?: number; delay?: number; settle?: "center" | "start" | "outline"; onTouch?: boolean };

export function useScrollDrift<T extends HTMLElement>({ x, y = 0, rotate = 0, delay = 0, settle = "center", onTouch = true }: Drift) {
  const ref = useRef<T>(null);
  const scale = useMotionScale(onTouch);
  const { scrollY } = useScroll();
  const range = useMotionValue({ start: 0, end: 1, outline: 1 });

  // Cache "start end" → "center center" outside the scroll loop. Layout
  // offsets ignore the element's own rotation and any parent translation.
  useLayoutEffect(() => {
    if (!scale) return;
    const target = ref.current!;
    const measure = () => {
      let top = 0;
      for (let el: HTMLElement | null = target; el; el = el.offsetParent as HTMLElement | null) {
        top += el.offsetTop;
      }
      range.set(entranceRange(top, settle === "start" ? 0 : target.offsetHeight));
    };
    const observer = new ResizeObserver(measure);
    observer.observe(target);
    observer.observe(document.body);
    window.addEventListener("resize", measure);
    measure();
    return () => {
      window.removeEventListener("resize", measure);
      observer.disconnect();
    };
  }, [range, scale, settle]);

  const remaining = useTransform(() => {
    if (!scale) return 0;
    const { start, end, outline } = range.get();
    const finish = settle === "outline" ? outline : end;
    const progress = (scrollY.get() - start) / Math.max(1, finish - start);
    const fraction = Math.min(1, Math.max(0, (1 - progress) / (1 - delay)));
    return scale * fraction ** (settle === "start" ? 3 : 2);
  });
  const translateX = useTransform(remaining, amount => x * amount);
  const translateY = useTransform(remaining, amount => y * amount);
  const angle = useTransform(remaining, amount => rotate * amount);
  // The paper stops translating before the pen touches it, then reaches
  // full opacity exactly as the last corner is drawn.
  const opacity = useTransform(() => {
    if (settle !== "outline" || !scale) return 1;
    const { start, end } = range.get();
    return 1 - .2 * Math.max(0, Math.min(1, (end - scrollY.get()) / (end - start)));
  });
  return { ref, style: { x: translateX, y: translateY, rotate: angle, opacity: settle === "outline" ? opacity : undefined } };
}
