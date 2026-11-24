import SavingsCardStack from "./savings-card-stack";
import Image from "next/image";
import styles from "./savings-options.module.css";

const options = [
  {
    id: "rotation-savings",
    label: "Rotation Savings",
    title: ["Save Together.", "Take Turns Receiving"],
    description: "Bring the traditional Ajo or Esusu experience into a more organised system. Members contribute a fixed amount regularly, with each person receiving the pooled contributions in an agreed order until everyone gets their turn.",
    features: [
      "Fixed contribution amounts", "Predetermined payout order",
      "Agreed contribution frequency", "Contribution and payout tracking",
      "Defined number of members", "Clear visibility into the circle’s progress",
    ],
    image: { width: 563, height: 527, alt: "A woman holding naira notes, surrounded by members of a savings circle" },
  },
  {
    id: "travel-goal-savings",
    label: "Travel Goals Savings",
    title: ["Have a Shared Goal?", "Save Towards It Together"],
    description: "Save together towards a shared goal with a clear target and timeline. Whether planning a group trip or working towards a common milestone, Ajowa helps everyone contribute, track progress and receive the pooled funds ahead of the agreed date.",
    features: [
      "Shared financial target", "Group contribution tracking",
      "Agreed contribution arrangements", "Progress visibility",
      "Defined target date.", "Lump-sum disbursement by target date",
    ],
    image: { width: 509, height: 569, alt: "Friends exploring a city together" },
  },
];

export default function SavingsOptions() {
  return (
    <section data-skip-scroll-reveal id="savings-options" className={styles.section} aria-labelledby="savings-title">
      <div className={styles.inner}>
        <header className={styles.intro} data-scroll-reveal>
          <h2 id="savings-title">Two Ways to Save.<br />One Shared Purpose</h2>
          <p>Different savings goals require different approaches. Ajowa supports two types of savings circles, giving you the flexibility to choose the arrangement that works for your group.</p>
        </header>
        <SavingsCardStack>
          {options.map(({ id, label, title, description, features, image }) => {
            const isRotation = id === "rotation-savings";
            return (
              <article key={id} id={id} className={`${styles.card} ${isRotation ? styles.rotation : styles.travel}`} aria-labelledby={`${id}-title`}>
                <div className={styles.copy}>
                  <div>
                    <p className={styles.label}>{label}</p>
                    <h3 id={`${id}-title`}>{title[0]}<br />{title[1]}</h3>
                  </div>
                  <div>
                    <p className={styles.description}>{description}</p>
                    <ul className={styles.features}>
                      {features.map((feature) => <li key={feature}>{feature}</li>)}
                    </ul>
                    {isRotation ? (
                      <a className={styles.cta} href="/rotation-savings">Explore Rotation Savings</a>
                    ) : (
                      <button type="button" className={styles.cta} disabled>Explore Travel-goal Savings</button>
                    )}
                  </div>
                </div>
                <div className={styles.visual}>
                  <Image src={`/images/${id}.png`} {...image} />
                </div>
              </article>
            );
          })}
        </SavingsCardStack>
      </div>
    </section>
  );
}
