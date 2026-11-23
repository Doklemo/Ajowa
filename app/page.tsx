import HomepageSections from "./homepage-sections";
import Image from "next/image";
import styles from "./hero.module.css";
import MobileMenu, { type NavigationItem } from "./mobile-menu";
import AboutAjowa from "./about-ajowa";
import SavingsOptions from "./savings-options";
import HowAjowaWorks from "./how-ajowa-works";
import WhyAjowa from "./why-ajowa";
import Faq from "./faq";
import SavingsCta from "./savings-cta";
import SiteFooter from "./site-footer";

const navigation: NavigationItem[] = [
  { label: "About Ajowa", href: "#about-ajowa" },
  { label: "Rotation Savings", href: "#rotation-savings" },
  { label: "Travel-goal Savings", href: "#travel-goal-savings" },
  { label: "FAQs & Contact", href: "#faqs" },
];

export default function Home() {
  return (
    <>
      <HomepageSections>
        <section data-skip-scroll-reveal className={styles.hero} aria-labelledby="hero-title">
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
              {navigation.map(({ label, href }) => (
                href ? <a key={label} href={href}>{label}</a>
                  : <span key={label} role="link" aria-disabled="true">{label}</span>
              ))}
            </nav>

            <button type="button" className={styles.primary} disabled>Get the app</button>

            <MobileMenu navigation={navigation} />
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
              <a className={styles.secondary} href="#how-ajowa-works">Discover How it Works</a>
            </div>
          </div>
        </section>
        <AboutAjowa />
        <SavingsOptions />
        <HowAjowaWorks />
        <WhyAjowa />
        <Faq />
        <SavingsCta />
      </HomepageSections>
      <SiteFooter />
    </>
  );
}
