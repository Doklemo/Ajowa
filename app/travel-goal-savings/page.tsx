import type { Metadata } from "next";
import Image from "next/image";
import HomepageSections from "../homepage-sections";
import heroStyles from "../hero.module.css";
import SiteFooter from "../site-footer";
import SiteHeader from "../site-header";
import styles from "./page.module.css";

export const metadata: Metadata = {
  title: "Travel Goal Savings | Ajowa",
  description: "Save towards a shared financial target, track your group’s progress and work towards an agreed date.",
};

export default function TravelGoalSavingsPage() {
  return (
    <>
      <HomepageSections>
        <div className={styles.hero}>
          <SiteHeader currentPage="/travel-goal-savings" />
          <div className={styles.copy}>
            <h1>One Shared Goal. One Group. A Plan to Get There.</h1>
            <p>
              Some goals are easier to pursue when you have people working towards them with you.
              Travel Goal Savings allows a group to contribute towards one shared financial target,
              monitor their collective progress and work towards an agreed target date.
            </p>
            <button type="button" className={heroStyles.primary} disabled>Download the App</button>
          </div>
          <Image
            className={styles.photo}
            src="/images/ajowa-travel-hero.webp"
            alt="Friends walking together on a city street"
            width={652}
            height={800}
            sizes="(max-width: 920px) 100vw, 45.28vw"
            preload
          />
        </div>
        <section className={styles.overview} aria-labelledby="travel-overview-title">
          <div className={styles.overviewCopy}>
            <h2 id="travel-overview-title">Save Towards Something Together</h2>
            <div className={styles.overviewBody}>
              <p>
                Travel Goal Savings is a group savings arrangement designed for people who want to achieve a shared
                financial target. Unlike rotation savings, where members receive payouts one after another, travel-goal circles
                focus on one common target.
              </p>
              <p>
                The group agrees on the amount it wants to achieve and establishes a target date. Members then contribute
                towards that shared goal according to the circle’s agreed arrangements.
              </p>
              <p>
                The accumulated funds are scheduled for lump-sum disbursement ahead of the target date. This arrangement
                is suitable for groups that want to plan and save towards a common objective rather than receive
                individual rotating payouts.
              </p>
            </div>
          </div>
          <div className={styles.overviewVisual}>
            <Image
              src="/images/ajowa-travel-circle.png"
              alt="Ajowa’s Rwanda vacation circle showing the group’s savings progress, target date and contributions"
              width={299}
              height={597}
            />
          </div>
        </section>
      </HomepageSections>
      <SiteFooter />
    </>
  );
}
