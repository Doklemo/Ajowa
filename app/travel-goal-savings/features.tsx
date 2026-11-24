import styles from "../savings-features.module.css";

const features = [
  { title: "Shared Financial Target", description: "Create a circle around one defined financial goal.", tone: "peach", icon: "/images/rotation-features/money.svg" },
  { title: "Target Date", description: "Establish when the group intends to achieve its target.", tone: "blue", icon: "/images/rotation-features/calendar-2.svg" },
  { title: "Group Contribution Tracking", description: "Monitor the contributions made towards the shared goal.", tone: "mint", icon: "/images/rotation-features/clipboard-tick.svg" },
  { title: "Payment Records", description: "Access contribution history and payment status information.", tone: "lavender", icon: "/images/rotation-features/receipt-text.svg" },
  { title: "Circle Administration", description: "Administrators can manage membership, monitor contributions and oversee circle activity.", tone: "rose", icon: "/images/rotation-features/profile-2user.svg" },
  { title: "Notifications", description: "Receive relevant updates about payment deadlines, successful contributions and other important circle activities.", tone: "lime", icon: "/images/why-ajowa/notification.svg" },
];

export default function TravelFeatures() {
  return (
    <section className={styles.section} id="travel-goal-savings-features" aria-labelledby="travel-features-title">
      <div className={styles.inner}>
        <h2 id="travel-features-title">Features of<br /> Travel Goal Savings</h2>
        <div className={styles.grid}>
          {features.map(({ title, description, icon, tone }) => (
            <article className={styles.card} data-tone={tone} key={title}>
              <span className={styles.icon} aria-hidden="true">
                <span className={styles.iconGlyph} style={{ maskImage: `url("${icon}")` }} />
              </span>
              <h3>{title}</h3>
              <p>{description}</p>
            </article>
          ))}
          <article className={styles.featured} data-variant="travel">
            <div>
              <h3>Visual Progress Tracking</h3>
              <p>See how far the group has progressed towards the target amount.</p>
            </div>
            <div className={styles.preview} aria-label="Example of shared savings progress">
              <div className={styles.previewHeading}><span>Rwanda vacation</span><strong>40%</strong></div>
              <div className={styles.progressTrack} aria-hidden="true"><span /></div>
              <div className={styles.previewDetails}><span>₦1,200,000 saved</span><span>₦3,000,000 target</span></div>
            </div>
          </article>
        </div>
      </div>
    </section>
  );
}
