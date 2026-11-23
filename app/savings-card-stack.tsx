"use client";

import { useEffect, useRef, type ReactNode } from "react";
import styles from "./savings-options.module.css";

export default function SavingsCardStack({ children }: { children: ReactNode }) {
  const stackRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const stack = stackRef.current;
    const firstCard = stack?.firstElementChild;
    if (!stack || !firstCard || !("ResizeObserver" in window)) return;

    const updateCardHeight = () => {
      const height = (firstCard as HTMLElement).offsetHeight;
      stack.style.setProperty("--first-card-height", `${height}px`);
    };

    updateCardHeight();
    const observer = new ResizeObserver(updateCardHeight);
    observer.observe(firstCard);
    return () => observer.disconnect();
  }, []);

  return <div ref={stackRef} className={styles.stack}>{children}</div>;
}
