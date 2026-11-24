import styles from "./features.module.css";

const features = [
  {
    title: "Fixed Contribution Amount",
    description: "Members follow the contribution amount established when the circle is created.",
    icon: "M4 7h16v10H4z M8 12h.01 M16 12h.01 M12 10a2 2 0 1 0 0 4 2 2 0 0 0 0-4z",
  },
  {
    title: "Agreed Contribution Frequency",
    description: "The circle operates according to its defined contribution schedule.",
    icon: "M5 6h14v14H5z M8 4v4 M16 4v4 M5 10h14 M8 14h2 M14 14h2 M8 17h2",
  },
  {
    title: "Predetermined Payout Order",
    description: "Members can see the agreed order in which payouts are scheduled.",
    icon: "M9 6h11 M9 12h11 M9 18h11 M4 6h.01 M4 12h.01 M4 18h.01",
  },
  {
    title: "Contribution Tracking",
    description: "Members can follow contribution records and payment statuses within their circle.",
    icon: "M8 5H5v15h14V5h-3 M8 4h8v4H8z M8 14l3 3 5-5",
  },
  {
    title: "Payout History",
    description: "Payout information is recorded so members can follow the progress of the rotation.",
    icon: "M4 11a8 8 0 1 1 2 6 M4 6v5h5 M12 8v4l3 2",
  },
  {
    title: "Circle Administration",
    description: "Administrators can monitor contributions, manage members, review join requests and oversee their circle.",
    icon: "M9 12a3 3 0 1 0 0-6 3 3 0 0 0 0 6z M3 20v-2a4 4 0 0 1 4-4h4a4 4 0 0 1 4 4v2 M16 6a3 3 0 0 1 0 6 M21 20v-2a4 4 0 0 0-3-4",
  },
];

export default function RotationFeatures() {
  return (
    <section className={styles.section} id="rotation-savings-features" aria-labelledby="rotation-features-title">
      <div className={styles.inner}>
        <h2 id="rotation-features-title">Features of Rotation Savings</h2>
        <div className={styles.grid}>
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
          {features.map(({ title, description, icon }) => (
            <article className={styles.card} key={title}>
              <span className={styles.icon} aria-hidden="true">
                <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.7" strokeLinecap="round" strokeLinejoin="round">
                  <path d={icon} />
                </svg>
              </span>
              <h3>{title}</h3>
              <p>{description}</p>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}
