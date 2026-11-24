import styles from "./features.module.css";

const features = [
  {
    title: "Fixed Contribution Amount",
    description: "Members follow the contribution amount established when the circle is created.",
    tone: "lavender",
    icon: "M4 6h16a2 2 0 0 1 2 2v8a2 2 0 0 1-2 2H4a2 2 0 0 1-2-2V8a2 2 0 0 1 2-2Z M6 12h.01 M18 12h.01 M14 12a2 2 0 1 1-4 0 2 2 0 0 1 4 0Z",
  },
  {
    title: "Agreed Contribution Frequency",
    description: "The circle operates according to its defined contribution schedule.",
    tone: "lime",
    icon: "M16 2v4 M8 2v4 M3 10h18 M5 4h14a2 2 0 0 1 2 2v14a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2V6a2 2 0 0 1 2-2Z M10 16l2 2 4-4",
  },
  {
    title: "Predetermined Payout Order",
    description: "Members can see the agreed order in which payouts are scheduled.",
    tone: "blue",
    icon: "M10 6h11 M10 12h11 M10 18h11 M4 6h.01 M4 12h.01 M4 18h.01",
  },
  {
    title: "Contribution Tracking",
    description: "Members can follow contribution records and payment statuses within their circle.",
    tone: "mint",
    icon: "M9 5H6a2 2 0 0 0-2 2v13a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2V7a2 2 0 0 0-2-2h-3 M10 2h4a1 1 0 0 1 1 1v3a1 1 0 0 1-1 1h-4a1 1 0 0 1-1-1V3a1 1 0 0 1 1-1Z M9 14l2 2 4-4",
  },
  {
    title: "Payout History",
    description: "Payout information is recorded so members can follow the progress of the rotation.",
    tone: "peach",
    icon: "M3 12a9 9 0 1 1 2.6 6.4 M3 4v8h8 M12 7v5l3 2",
  },
  {
    title: "Circle Administration",
    description: "Administrators can monitor contributions, manage members, review join requests and oversee their circle.",
    tone: "rose",
    icon: "M16 21v-2a4 4 0 0 0-4-4H6a4 4 0 0 0-4 4v2 M22 21v-2a4 4 0 0 0-3-3.9 M16 3.1a4 4 0 0 1 0 7.8 M13 7a4 4 0 1 1-8 0 4 4 0 0 1 8 0Z",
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
                <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.7" strokeLinecap="round" strokeLinejoin="round">
                  <path d={icon} />
                </svg>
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
