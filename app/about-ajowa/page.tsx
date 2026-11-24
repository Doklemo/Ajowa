import type { Metadata } from "next";
import Image from "next/image";
import HomepageSections from "../homepage-sections";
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
            src="/images/ajowa-about-hero.png"
            alt="A person holding a phone displaying the Ajowa savings dashboard"
            width={748}
            height={799}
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
      </HomepageSections>
      <SiteFooter />
    </>
  );
}
