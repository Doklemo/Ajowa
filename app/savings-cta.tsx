import Image from "next/image";
import styles from "./savings-cta.module.css";

export default function SavingsCta() {
  return (
    <section id="get-the-app" className={styles.section} aria-labelledby="savings-cta-title">
      <div className={styles.banner}>
        <div className={styles.copy}>
          <h2 id="savings-cta-title">Your Next Savings Goal Starts with a Plan.</h2>
          <p>
            Bring your people together, choose your savings arrangement and start working towards
            something meaningful. Whether you are organising a traditional rotating savings circle
            or planning a shared goal, Ajowa gives your group a structured way to save together.
          </p>
          <button type="button" className={styles.button} disabled>Get the App</button>
        </div>
        <div className={styles.artwork}>
          <Image
            src="/images/ajowa-cta.png"
            alt="A hand holding a phone displaying the Ajowa savings dashboard"
            width={552}
            height={430}
          />
        </div>
      </div>
    </section>
  );
}
