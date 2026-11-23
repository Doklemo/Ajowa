import Image from "next/image";
import styles from "./why-ajowa.module.css";

const benefits = [
  {
    icon: "refresh",
    title: "Organised Savings Circles",
    description: "Set up your savings arrangement with defined contribution amounts, schedules, member limits and policies.",
  },
  {
    icon: "document-text",
    title: "Clear Contribution Records",
    description: "Keep track of contributions and payment statuses instead of relying entirely on informal updates or scattered records.",
  },
  {
    icon: "setting-2",
    title: "Flexible Savings Options",
    description: "Choose between rotation savings and travel-goal savings based on what your group wants to achieve.",
  },
  {
    icon: "people",
    title: "Member Visibility",
    description: "Members can view relevant circle information, contribution history and payout records within their shared circle.",
  },
  {
    icon: "category-2",
    title: "Circle Administration",
    description: "Circle creators can manage membership, review join requests, monitor contributions and oversee their circle.",
  },
  {
    icon: "notification",
    title: "Payment Notifications",
    description: "Receive updates about payment due dates, successful contributions, payout activity and other important circle events.",
  },
];

export default function WhyAjowa() {
  return (
    <section id="why-ajowa" className={styles.section} aria-labelledby="why-ajowa-title">
      <div className={styles.inner}>
        <header className={styles.intro}>
          <div>
            <p className={styles.eyebrow}>Why Choose Ajowa?</p>
            <h2 id="why-ajowa-title">Group Savings, Organised for the Way We Live Today</h2>
          </div>
          <p className={styles.description}>
            Group savings work best when everyone understands the arrangement and knows what is
            expected of them. Ajowa helps bring structure, visibility and accountability to the process.
          </p>
        </header>
        <ul className={styles.benefits} role="list">
          {benefits.map(({ icon, title, description }) => (
            <li className={styles.benefit} key={icon}>
              <Image src={`/images/why-ajowa/${icon}.svg`} alt="" width={32} height={32} />
              <h3>{title}</h3>
              <p>{description}</p>
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}
