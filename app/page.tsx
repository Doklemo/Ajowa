import HomepageSections from "./homepage-sections";
import Image from "next/image";
import styles from "./hero.module.css";
import SiteHeader from "./site-header";
import AboutAjowa from "./about-ajowa";
import SavingsOptions from "./savings-options";
import HowAjowaWorks from "./how-ajowa-works";
import WhyAjowa from "./why-ajowa";
import Faq from "./faq";
import SavingsCta from "./savings-cta";
import SiteFooter from "./site-footer";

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

          <SiteHeader />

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
