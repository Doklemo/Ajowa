import Image from "next/image";
import styles from "./about-ajowa.module.css";

export default function AboutAjowa() {
  return (
    <section id="about-ajowa" className={styles.section} aria-labelledby="about-ajowa-title">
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
          <a className={styles.cta} href="#savings-options">Explore Ajowa</a>
        </div>
      </div>
      <div className={styles.visual}>
        <Image
          src="/images/ajowa-introduction-dashboard.png"
          alt="Ajowa app dashboard showing contributions and savings circles"
          width={578}
          height={1199}
        />
      </div>
    </section>
  );
}
