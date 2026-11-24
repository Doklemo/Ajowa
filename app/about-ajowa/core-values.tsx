import styles from "./core-values.module.css";

const values = [
  {
    title: "Transparency",
    description: "Every member should have access to relevant information about their savings circle, including contribution records, payment statuses and payout information.",
    colour: styles.transparency,
  },
  {
    title: "Accountability",
    description: "Group savings depend on people honouring their commitments. Ajowa provides tools that help members and circle administrators monitor participation and contribution performance.",
    colour: styles.accountability,
  },
  {
    title: "Community",
    description: "Financial goals do not always have to be pursued alone. We believe people can make meaningful progress when they organise and save together.",
    colour: styles.community,
  },
  {
    title: "Simplicity",
    description: "Managing a savings circle should not require complicated processes. We aim to make the experience straightforward and accessible.",
    colour: styles.simplicity,
  },
  {
    title: "Structure",
    description: "Clear contribution schedules, agreed policies and organised records help savings circles operate with better coordination.",
    colour: styles.structure,
  },
];

export default function CoreValues() {
  return (
    <section className={styles.section} id="core-values" aria-labelledby="core-values-title">
      <div className={styles.header}>
        <div>
          <p>Our Core Values</p>
          <h2 id="core-values-title">What We Believe In</h2>
        </div>
        <label className={styles.pause}>
          <input type="checkbox" /> Pause scrolling
        </label>
      </div>
      <div className={styles.viewport} tabIndex={0} role="group" aria-label="Core values cards">
        <div className={styles.track}>
          {[false, true].map((duplicate) => (
            <ul key={String(duplicate)} className={styles.cards} aria-hidden={duplicate || undefined}>
              {values.map(({ title, description, colour }) => (
                <li key={title} className={colour}>
                  <h3>{title}</h3>
                  <p>{description}</p>
                </li>
              ))}
            </ul>
          ))}
        </div>
      </div>
    </section>
  );
}
