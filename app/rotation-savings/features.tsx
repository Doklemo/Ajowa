import Image from "next/image";
import styles from "./features.module.css";

const features = [
  {
    title: "Fixed Contribution Amount",
    description: "Members follow the contribution amount established when the circle is created.",
    tone: "lavender",
    icon: "money",
  },
  {
    title: "Agreed Contribution Frequency",
    description: "The circle operates according to its defined contribution schedule.",
    tone: "lime",
    icon: "calendar-2",
  },
  {
    title: "Predetermined Payout Order",
    description: "Members can see the agreed order in which payouts are scheduled.",
    tone: "blue",
    icon: "task",
  },
  {
    title: "Contribution Tracking",
    description: "Members can follow contribution records and payment statuses within their circle.",
    tone: "mint",
    icon: "clipboard-tick",
  },
  {
    title: "Payout History",
    description: "Payout information is recorded so members can follow the progress of the rotation.",
    tone: "peach",
    icon: "receipt-text",
  },
  {
    title: "Circle Administration",
    description: "Administrators can monitor contributions, manage members, review join requests and oversee their circle.",
    tone: "rose",
    icon: "profile-2user",
  },
];

export default function RotationFeatures() {
  return (
    <section className={styles.section} id="rotation-savings-features" aria-labelledby="rotation-features-title">
      <div className={styles.inner}>
        <h2 id="rotation-features-title">Features of<br /> Rotation Savings</h2>
        <div className={styles.grid}>
          {features.map(({ title, description, icon, tone }) => (
            <article className={styles.card} data-tone={tone} key={title}>
              <span className={styles.icon} aria-hidden="true">
                <Image src={`/images/rotation-features/${icon}.svg`} alt="" width={24} height={24} />
              </span>
              <h3>{title}</h3>
              <p>{description}</p>
            </article>
          ))}
          <article className={styles.featured}>
            <div>
              <h3>Progress Indicators</h3>
              <p>Members can view progress towards the next payout, alongside relevant member and completed-round information.</p>
            </div>
            <div className={styles.preview} aria-hidden="true">
              <div className={styles.previewHeading}><span>Next payout progress</span><strong>70%</strong></div>
              <div className={styles.progressTrack}><span /></div>
              <div className={styles.previewDetails}><span>10 members</span><span>7 of 10 rounds completed</span></div>
            </div>
          </article>
        </div>
      </div>
    </section>
  );
}
