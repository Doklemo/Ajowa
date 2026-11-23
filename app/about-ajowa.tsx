"use client";

import Image from "next/image";
import { useEffect, useRef } from "react";
import styles from "./about-ajowa.module.css";

export default function AboutAjowa() {
  const sectionRef = useRef<HTMLElement>(null);

  useEffect(() => {
    const section = sectionRef.current;
    if (!section || !("IntersectionObserver" in window)) return;
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;

    const observer = new IntersectionObserver((entries) => {
      for (const entry of entries) {
        if (!entry.isIntersecting) continue;
        entry.target.classList.add(styles.reveal);
        observer.unobserve(entry.target);
      }
    });

    for (const panel of section.children) observer.observe(panel);
    return () => observer.disconnect();
  }, []);

  return (
    <section ref={sectionRef} id="about-ajowa" className={styles.section} aria-labelledby="about-ajowa-title">
      <div className={styles.content}>
        <h2 id="about-ajowa-title">A Smarter Way to Save Together</h2>
        <div>
          <p>
            For generations, people have relied on group savings arrangements such as Ajo and
            Esusu to achieve financial goals. Friends, families, colleagues and trusted
            communities come together, agree on how much everyone will contribute, and follow
            a shared savings arrangement. Ajowa brings this familiar concept into a structured
            digital experience. With Ajowa, you can organise a savings circle, invite people
            to participate, agree on contribution schedules and keep track of the circle’s progress.
          </p>
          <button type="button" className={styles.cta} disabled>Explore Ajowa</button>
        </div>
      </div>
      <div className={styles.visual}>
        <Image
          src="/images/ajowa-introduction.png"
          alt="Ajowa app dashboard showing contributions and savings circles"
          width={289}
          height={590}
        />
      </div>
    </section>
  );
}
