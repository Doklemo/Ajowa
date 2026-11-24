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

const savingsGroups = [
  ["Friends", "Organise a regular savings arrangement with people you know."],
  ["Families", "Bring family members together around a structured contribution plan."],
  ["Colleagues", "Create a savings circle with people who share a workplace or professional environment."],
  ["Associations and Communities", "Coordinate contributions among members of an organised group."],
  ["Existing Ajo and Esusu Groups", "Bring an existing rotating savings arrangement into a digital platform where contributions and payout activity can be tracked."],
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
        <section className={styles.audience} id="who-rotation-savings-is-for" aria-labelledby="rotation-audience-title">
          <div className={styles.audienceInner}>
            <div className={styles.audienceIntro}>
              <p>Who Is Rotation Savings For?</p>
              <h2 id="rotation-audience-title">A Practical Option for Groups That Want to Save Together</h2>
              <Image
                className={styles.audiencePhoto}
                src="/images/ajowa-rotation-group.webp"
                alt="Four people planning their group savings together using a phone and notebook"
                width={1200}
                height={800}
              />
            </div>
            <ul className={styles.audienceGroups}>
              {savingsGroups.map(([title, description]) => (
                <li key={title}>
                  <h3>{title}</h3>
                  <p>{description}</p>
                </li>
              ))}
            </ul>
          </div>
        </section>
        <section className={styles.rules} id="circle-rules-and-responsibilities" aria-labelledby="rotation-rules-title">
          <div className={styles.rulesInner}>
            <div>
              <p className={styles.rulesLabel}>Understanding Circle Rules and Responsibilities</p>
              <h2 id="rotation-rules-title">Clear Agreements Matter</h2>
              <p className={styles.rulesLead}>Every rotation circle operates according to its own agreed arrangements.</p>
            </div>
            <div className={styles.rulesDetails}>
              <p>Before joining or creating a circle, members should understand the contribution schedule, payout order, default-handling policy and exit policy.</p>
              <p>The circle administrator establishes these policies during setup.</p>
              <p>If a member misses a contribution or chooses to leave before receiving their payout, the applicable circle policy determines how the situation is handled.</p>
              <p>A member who has already received a rotation payout but does not complete their remaining contributions is treated under the circle’s default-handling policy.</p>
              <p className={styles.rulesNote}>Ajowa provides tools to help members and administrators monitor activity, but it does not guarantee that every member will meet their financial commitments.</p>
            </div>
          </div>
        </section>
      </HomepageSections>
      <SiteFooter />
    </>
  );
}
