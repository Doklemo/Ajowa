import Image from "next/image";
import styles from "./savings-cta.module.css";

const content = {
  home: {
    title: "Your Next Savings Goal Starts with a Plan.",
    description: "Bring your people together, choose your savings arrangement and start working towards something meaningful. Whether you are organising a traditional rotating savings circle or planning a shared goal, Ajowa gives your group a structured way to save together.",
  },
  rotation: {
    title: "Ready to Organise Your Rotation Savings Circle?",
    description: "Bring your group together, agree on your contribution arrangements and manage your rotation through Ajowa.",
  },
  travel: {
    title: "Whatever the Goal, Start with a Plan.",
    description: "Bring your group together and start working towards a shared financial target.",
  },
  faq: {
    title: "Ready to Make Saving Together Easier?",
    description: "Join a savings circle, organise your own group or start working towards a shared financial goal. Your next step starts with Ajowa.",
  },
  about: {
    title: "Let’s Make Saving Together Easier",
    description: "Whether you are starting a savings circle with people you already know or looking to participate in an available community circle, Ajowa gives you a structured way to get started.",
  },
};

export default function SavingsCta({ variant = "home" }: { variant?: keyof typeof content }) {
  const { title, description } = content[variant];
  return (
    <section id="get-the-app" className={styles.section} aria-labelledby="savings-cta-title">
      <div className={styles.banner} data-variant={variant}>
        <div className={styles.copy}>
          <h2 id="savings-cta-title">{title}</h2>
          <p>{description}</p>
          <button type="button" className={styles.button} disabled>Get the App</button>
        </div>
        <div className={styles.artwork}>
          <Image
            src="/images/ajowa-cta-mobile-app.png"
            alt="A hand holding a phone displaying the Ajowa savings dashboard"
            width={1104}
            height={1027}
          />
        </div>
      </div>
    </section>
  );
}
