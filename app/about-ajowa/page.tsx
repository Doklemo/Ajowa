import type { Metadata } from "next";
import Image from "next/image";
import CoreValues from "./core-values";
import HomepageSections from "../homepage-sections";
import SavingsCta from "../savings-cta";
import SiteFooter from "../site-footer";
import SiteHeader from "../site-header";
import styles from "./page.module.css";

export const metadata: Metadata = {
  title: "About Ajowa",
  description: "Ajowa brings people together through smarter group savings.",
};

export default function AboutAjowaPage() {
  return (
    <>
      <HomepageSections>
        <div className={styles.hero}>
          <SiteHeader currentPage="/about-ajowa" />
          <div className={styles.content}>
            <h1>Bringing People<br className={styles.desktopBreak} /> Together Through<br className={styles.desktopBreak} /> Smarter Group Savings</h1>
            <p>
              Ajowa is built around a simple idea: people can achieve more when they work
              towards financial goals together. We are bringing the familiar concept of
              group savings into a structured digital experience that makes it easier to
              organise contributions, follow progress and manage savings circles.
            </p>
          </div>
          <Image
            className={styles.photo}
            src="/images/ajowa-about-hero-app-preview.webp"
            alt="A person holding a phone displaying the Ajowa savings dashboard"
            width={2048}
            height={1516}
            preload
          />
        </div>
        <section className={styles.story} id="our-story" aria-labelledby="our-story-title">
          <div className={styles.storyCopy}>
            <p className={styles.storyLabel}>Our Story</p>
            <h2 id="our-story-title">Inspired by a Familiar Way of Saving</h2>
            <p className={styles.storyBody}>
              Across Nigeria and many African communities, group savings have always played an important
              role in how people manage money and achieve their goals. Known by different names, including
              Ajo and Esusu, these arrangements bring people together to contribute towards a common
              financial structure. Friends save together. Colleagues organise contributions. Families
              support one another. Communities create arrangements that help members meet financial
              commitments. However, managing these arrangements manually can become difficult as groups
              grow. Keeping track of payments, remembering contribution dates, monitoring payout schedules
              and maintaining accurate records can require significant effort. Ajowa was created to bring
              more structure to this familiar savings culture. By combining the principles of group savings
              with a digital platform, Ajowa makes it easier for people to organise savings circles and
              follow their progress.
            </p>
          </div>
          <Image
            className={styles.storyPhoto}
            src="/images/ajowa-our-story.png"
            alt="Four friends laughing together in front of a colourful mural"
            width={563}
            height={648}
          />
        </section>
        <section className={styles.purpose} id="mission-and-vision" aria-label="Mission and vision">
          <div className={styles.purposeGrid}>
            <article className={`${styles.purposeCard} ${styles.mission}`}>
              <p className={styles.purposeLabel}>Our Mission</p>
              <h2>Making Group Savings Easier to Organise and Manage</h2>
              <p className={styles.purposeBody}>
                Our mission is to provide a structured digital platform that helps individuals
                and communities organise group savings, manage contributions and work towards
                shared financial goals. We want to make group savings easier to understand,
                easier to manage and more transparent for everyone involved.
              </p>
            </article>
            <article className={`${styles.purposeCard} ${styles.vision}`}>
              <p className={styles.purposeLabel}>Our Vision</p>
              <h2>A Better Way for People to Achieve Financial Goals Together</h2>
              <p className={styles.purposeBody}>
                We envision a future where individuals and communities can organise their savings
                goals through accessible digital tools. A future where group savings arrangements
                are easier to establish, contribution records are easier to follow and members
                have better visibility into their financial commitments.
              </p>
            </article>
          </div>
        </section>
        <CoreValues />
        <section className={styles.difference} id="what-makes-ajowa-different" aria-labelledby="difference-title">
          <div className={styles.differenceInner}>
            <div>
              <p className={styles.storyLabel}>What Makes Ajowa Different?</p>
              <h2 id="difference-title">More Than Just a Place to Track Contributions</h2>
              <p className={styles.storyBody}>
                Ajowa is designed around the complete group savings experience. It does not simply
                provide a place to record payments. It supports the different stages of organising
                and managing a savings circle. From account registration and identity verification
                to circle creation, invitations, contribution tracking, payout monitoring and
                administration, Ajowa brings these activities together within one digital platform.
                Users can choose the savings arrangement that suits their group, while circle
                administrators have access to tools that help them manage membership and monitor
                activity.
              </p>
            </div>
            <div className={styles.differenceVisual}>
              <Image
                src="/images/ajowa-circles-mobile.png"
                alt="Ajowa Circles screen showing rotation savings and travel goal savings circles"
                width={578}
                height={1198}
              />
            </div>
          </div>
        </section>
        <SavingsCta variant="about" />
      </HomepageSections>
      <SiteFooter />
    </>
  );
}
