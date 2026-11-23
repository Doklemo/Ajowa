import Image from "next/image";
import styles from "./hero.module.css";

const navigation = [
  "About Ajowa",
  "Rotation Savings",
  "Travel-goal Savings",
  "FAQs & Contact",
];

export default function Home() {
  return (
    <main>
      <section className={styles.hero} aria-labelledby="hero-title">
        <Image
          src="/images/ajowa-hero.webp"
          className={styles.photo}
          alt=""
          width={1908}
          height={1272}
          preload
        />

        <header className={styles.header}>
          <a href="/" aria-label="Ajowa home">
            <Image src="/images/ajowa-logo.svg" alt="Ajowa" width={152} height={40} />
          </a>

          <nav className={styles.desktopNav} aria-label="Main navigation">
            {navigation.map((label) => (
              <span key={label} role="link" aria-disabled="true">{label}</span>
            ))}
          </nav>

          <button type="button" className={styles.primary} disabled>Get the app</button>

          <details className={styles.mobileMenu}>
            <summary aria-label="Menu">
              <Image src="/images/menu.svg" alt="" width={24} height={24} />
            </summary>
            <nav aria-label="Mobile navigation">
              {navigation.map((label) => (
                <span key={label} role="link" aria-disabled="true">{label}</span>
              ))}
            </nav>
          </details>
        </header>

        <div className={styles.content}>
          <h1 id="hero-title">Save Together. Achieve More. The Ajowa Way</h1>
          <p>
            Ajowa makes group savings simple and organised, bringing friends,
            families and communities together to save towards individual or
            shared goals with a clear plan and a structured system.
          </p>
          <div className={styles.actions}>
            <button type="button" className={styles.primary} disabled>Download the App</button>
            <button type="button" className={styles.secondary} disabled>Discover How it Works</button>
          </div>
        </div>
      </section>
    </main>
  );
}
