import type { Metadata } from "next";
import Image from "next/image";
import HomepageSections from "../homepage-sections";
import heroStyles from "../hero.module.css";
import audienceStyles from "../savings-audience.module.css";
import SavingsCta from "../savings-cta";
import stepsStyles from "../savings-steps.module.css";
import SiteFooter from "../site-footer";
import SiteHeader from "../site-header";
import TravelFeatures from "./features";
import styles from "./page.module.css";

export const metadata: Metadata = {
  title: "Travel Goal Savings | Ajowa",
  description: "Save towards a shared financial target, track your group’s progress and work towards an agreed date.",
};

const arrangements = [
  {
    title: "Rotation Savings",
    points: [
      "Designed for groups where members take turns receiving the pooled contribution.",
      "Has a fixed member count.",
      "Uses a predetermined payout order.",
      "Each cycle has one scheduled payout recipient.",
      "Continues according to the agreed rotation.",
    ],
  },
  {
    title: "Travel Goal Savings",
    points: [
      "Designed for groups working towards one shared financial target.",
      "Has a defined target amount and target date.",
      "Focuses on collective progress.",
      "Does not use a rotating payout order.",
      "Provides for a lump-sum disbursement ahead of the target date.",
    ],
  },
];

const sharedGoals = [
  ["Group Travel", "Plan and save towards a holiday or group trip."],
  ["Family Plans", "Organise contributions towards a shared family objective."],
  ["Special Occasions", "Save towards a celebration or important group event."],
  ["Community Projects", "Bring members together to work towards a common financial target."],
  ["Other Shared Goals", "Create a savings arrangement around an objective that matters to your group."],
];

const travelSteps = [
  "Create a Travel Goal Circle",
  "Define Your Shared Target",
  "Invite Members",
  "Members Join and Participate",
  "Contribute Towards the Goal",
  "Track Your Progress",
  "Work Towards Disbursement",
];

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
              src="/images/ajowa-travel-circle-details.png"
              alt="Ajowa’s Rwanda vacation circle showing the group’s savings progress, target date and contributions"
              width={578}
              height={1198}
            />
          </div>
        </section>
        <section className={stepsStyles.howItWorks} id="how-travel-goal-savings-works" aria-labelledby="travel-steps-title">
          <div className={stepsStyles.stepsLayout}>
            <div className={stepsStyles.stepsCopy}>
              <h2 id="travel-steps-title">How It Works on Ajowa</h2>
              <ol className={stepsStyles.steps}>
                {travelSteps.map((step) => <li key={step}>{step}</li>)}
              </ol>
            </div>
            <div className={stepsStyles.stepsVisual}>
              <Image
                src="/images/ajowa-travel-create.png"
                alt="Travel Goal Circle setup showing the shared savings target and member contribution amount"
                width={289}
                height={575}
              />
              <Image
                src="/images/ajowa-travel-members.png"
                alt="Circle Members screen showing each member’s contribution progress"
                width={289}
                height={575}
              />
            </div>
          </div>
        </section>
        <TravelFeatures />
        <section className={audienceStyles.audience} data-variant="travel" id="shared-savings-goals" aria-labelledby="shared-goals-title">
          <div className={audienceStyles.audienceInner}>
            <div className={audienceStyles.audienceIntro}>
              <p>What Can Your Group Save Towards?</p>
              <h2 id="shared-goals-title">Give Your Group a Goal to Work Towards</h2>
              <p className={audienceStyles.supportingCopy}>A shared financial goal can be different for every group.</p>
              <Image
                className={audienceStyles.audiencePhoto}
                src="/images/ajowa-travel-goals.webp"
                alt="Friends planning a trip together around a map"
                width={1200}
                height={800}
                sizes="(max-width: 820px) 100vw, 45vw"
              />
            </div>
            <div className={audienceStyles.goals}>
              <ul className={audienceStyles.audienceGroups}>
                {sharedGoals.map(([title, description]) => (
                  <li key={title}>
                    <h3>{title}</h3>
                    <p>{description}</p>
                  </li>
                ))}
              </ul>
              <p className={audienceStyles.agreement}>The specific goal and financial arrangements should be agreed upon by the members before participating.</p>
            </div>
          </div>
        </section>
        <section className={styles.comparison} id="travel-goal-vs-rotation-savings" aria-labelledby="savings-comparison-title">
          <h2 id="savings-comparison-title">Which Savings Arrangement Is Right for Your Group?</h2>
          <div className={styles.comparisonGrid}>
            {arrangements.map(({ title, points }) => (
              <article className={styles.comparisonCard} key={title}>
                <h3>{title}</h3>
                <ul>
                  {points.map((point) => <li key={point}>{point}</li>)}
                </ul>
              </article>
            ))}
          </div>
          <p className={styles.comparisonSummary}>
            Both options provide a structured way to organise group contributions.
            The best choice depends on what your group wants to achieve.
          </p>
        </section>
        <SavingsCta variant="travel" />
      </HomepageSections>
      <SiteFooter />
    </>
  );
}
