import type { Metadata } from "next";
import Image from "next/image";
import HomepageSections from "../homepage-sections";
import heroStyles from "../hero.module.css";
import SiteFooter from "../site-footer";
import SiteHeader from "../site-header";
import RotationFeatures from "./features";
import styles from "./page.module.css";

export const metadata: Metadata = {
  title: "Rotation Savings | Ajowa",
  description: "Save together, follow an agreed payout order and track your contributions with Ajowa.",
};

const rotationSteps = [
  "Create Your Circle",
  "Define the Contribution Arrangement",
  "Establish the Payout Order",
  "Invite Members",
  "Members Make Contributions",
  "Payouts Follow the Agreed Order",
  "Complete the Rotation",
];

export default function RotationSavingsPage() {
  return (
    <>
      <HomepageSections>
        <div className={styles.hero}>
          <SiteHeader currentPage="/rotation-savings" />
          <div className={styles.content}>
            <h1>Save Regularly. Receive Your Turn. Keep Moving Forward.</h1>
            <p>
              Bring Ajo and Esusu into a simpler, more organised digital experience.
              Contribute together, follow an agreed payout order and track every
              contribution with ease throughout your savings cycle.
            </p>
            <button type="button" className={heroStyles.primary} disabled>Download the App</button>
          </div>
          <Image
            className={styles.artwork}
            src="/images/ajowa-rotation-hero.png"
            alt="A woman holding naira notes, surrounded by portraits of other savings circle members"
            width={691}
            height={645}
            preload
          />
        </div>
        <section className={styles.overview} id="understanding-rotation-savings" aria-labelledby="rotation-overview-title">
          <div className={styles.overviewCopy}>
            <h2 id="rotation-overview-title">Understanding Rotation Savings</h2>
            <div className={styles.overviewBody}>
              <p>
                Rotation Savings is a group savings arrangement where members contribute a fixed
                amount at regular intervals, taking turns to receive the total pooled contributions
                based on an agreed payout order.
              </p>
              <p>
                For example, a group of 10 members contributing ₦50,000 monthly creates a total
                pool of ₦500,000 per cycle. One member receives the full amount each month, and
                the rotation continues until every member has received their payout.
              </p>
              <p>
                This approach helps groups save consistently, plan ahead and access larger sums
                through collective contributions.
              </p>
            </div>
          </div>
          <div className={styles.overviewVisual}>
            <Image
              src="/images/ajowa-rotation-circle.png"
              alt="Ajowa Circle Details screen showing contribution progress, circle rules and payout details"
              width={299}
              height={597}
            />
          </div>
        </section>
        <section className={styles.howItWorks} id="how-rotation-savings-works" aria-labelledby="rotation-steps-title">
          <div className={styles.stepsLayout}>
            <div className={styles.stepsCopy}>
              <h2 id="rotation-steps-title">How It Works on Ajowa</h2>
              <ol className={styles.steps}>
                {rotationSteps.map((step) => <li key={step}>{step}</li>)}
              </ol>
            </div>
            <div className={styles.stepsVisual}>
              <Image
                src="/images/ajowa-rotation-create.png"
                alt="Create a Circle screen showing the contribution amount, frequency, duration and member slots"
                width={289}
                height={575}
              />
              <Image
                src="/images/ajowa-rotation-details.png"
                alt="Circle Details screen showing the savings circle status, payout order and contribution details"
                width={288}
                height={576}
              />
            </div>
          </div>
        </section>
        <RotationFeatures />
      </HomepageSections>
      <SiteFooter />
    </>
  );
}
