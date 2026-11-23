"use client";

import { useEffect, useRef, type ReactNode } from "react";
import styles from "./savings-options.module.css";

export default function SavingsCardStack({ children }: { children: ReactNode }) {
  const stackRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const stack = stackRef.current;
    const firstCard = stack?.querySelector<HTMLElement>(":scope > :first-child");
    const secondCard = stack?.querySelector<HTMLElement>(":scope > :last-child");
    if (!stack || !firstCard || !secondCard || !("ResizeObserver" in window)) return;

    const motion = window.matchMedia("(prefers-reduced-motion: no-preference)");
    let frame = 0;

    const updateProgress = () => {
      frame = 0;
      if (!motion.matches) return;

      const entryDistance = window.innerHeight - secondCard.getBoundingClientRect().top;
      const progress = Math.max(0, Math.min(1, (entryDistance - 32) / 240));
      stack.style.setProperty("--stack-progress", String(progress * progress * (3 - 2 * progress)));
    };

    const queueProgress = () => {
      if (motion.matches && !frame) frame = window.requestAnimationFrame(updateProgress);
    };

    const updateCardHeight = () => {
      stack.style.setProperty("--first-card-height", `${firstCard.offsetHeight}px`);
      queueProgress();
    };

    updateCardHeight();
    const observer = new ResizeObserver(updateCardHeight);
    observer.observe(firstCard);
    window.addEventListener("scroll", queueProgress, { passive: true });
    window.addEventListener("resize", queueProgress);
    motion.addEventListener("change", queueProgress);

    return () => {
      observer.disconnect();
      window.cancelAnimationFrame(frame);
      window.removeEventListener("scroll", queueProgress);
      window.removeEventListener("resize", queueProgress);
      motion.removeEventListener("change", queueProgress);
    };
  }, []);

  return <div ref={stackRef} className={styles.stack}>{children}</div>;
}
