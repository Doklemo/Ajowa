"use client";

import { useEffect, useRef } from "react";
import Image from "next/image";
import styles from "./site-footer.module.css";

const artwork = "/images/ajowa-footer-wordmark.svg";

export default function FooterWordmark() {
  const wordmark = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const element = wordmark.current;
    const footer = element?.closest("footer");
    if (!element || !footer || !("IntersectionObserver" in window)) return;

    const observer = new IntersectionObserver(([entry]) => {
      if (!entry.isIntersecting) return;
      element.dataset.motion = "rolling";
      observer.disconnect();
    });

    element.dataset.motion = "waiting";
    observer.observe(footer);
    return () => observer.disconnect();
  }, []);

  return (
    <div ref={wordmark} className={styles.wordmark} aria-hidden="true">
      <Image className={styles.letters} src={artwork} alt="" width={946} height={200} />
      <div className={styles.symbolTrack}>
        <div className={styles.symbol}>
          <Image src={artwork} alt="" width={946} height={200} />
        </div>
      </div>
    </div>
  );
}
