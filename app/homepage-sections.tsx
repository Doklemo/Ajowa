"use client";

import { useEffect, useRef, type ReactNode } from "react";
import styles from "./homepage-sections.module.css";

export default function HomepageSections({ children }: { children: ReactNode }) {
  const mainRef = useRef<HTMLElement>(null);

  useEffect(() => {
    const main = mainRef.current;
    if (!main || !("IntersectionObserver" in window)) return;
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;

    const observer = new IntersectionObserver((entries) => {
      for (const { isIntersecting, target } of entries) {
        if (!isIntersecting) continue;
        target.classList.add(styles.growIn);
        observer.unobserve(target);
      }
    }, { rootMargin: "0px 0px -120px 0px" });

    const revealTargets = main.querySelectorAll(
      ":scope > section:not([data-skip-scroll-reveal]), [data-scroll-reveal]",
    );
    for (const target of revealTargets) {
      observer.observe(target);
    }

    return () => observer.disconnect();
  }, []);

  return <main ref={mainRef}>{children}</main>;
}
