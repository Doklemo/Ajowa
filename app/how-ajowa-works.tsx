"use client";

import Image from "next/image";
import { useState } from "react";
import styles from "./how-ajowa-works.module.css";

const steps = [
  ["Create Your Account", "Open the Ajowa Mobile App, register with your details and complete the required identity verification.", "Ajowa welcome screen: Each member receives their payout on the set date."],
  ["Create or Join a Circle", "Start your own savings circle or browse available public circles. You can also join a private circle through an invitation link or code.", "Ajowa dashboard with options to create or join a circle"],
  ["Agree on the Savings Arrangement", "For a rotation circle, members follow the agreed contribution amount, frequency and payout order. For a travel-goal circle, members work towards the shared target amount and target date.", "Circle creation confirmation with contribution and payout details"],
  ["Make Your Contributions", "Members make their contributions according to the agreed schedule through the available payment process.", "Circle overview with contribution details and a payment button"],
  ["Track Your Progress", "View contribution records, payment statuses, payout information and the progress of your savings circle.", "Circle members and their contribution progress"],
  ["Complete Your Savings Cycle", "Follow the circle through its payout schedule or shared target, then review the circle’s completion and renewal options.", "Withdrawal confirmation in the Ajowa app"],
];

const previewHeights = [1198, 1199, 1197, 1198, 577, 1198];

export default function HowAjowaWorks() {
  const [activeStep, setActiveStep] = useState(0);
  const preview = (
    <Image
      key={activeStep}
      src={activeStep === 0 ? "/images/how-ajowa-works-account.webp" : `/images/how-ajowa-works-${activeStep + 1}.png`}
      alt={steps[activeStep][2]}
      width={activeStep === 4 ? 299 : 578}
      height={previewHeights[activeStep]}
    />
  );

  return (
    <section id="how-ajowa-works" className={styles.section} aria-labelledby="how-ajowa-works-title">
      <div className={styles.inner}>
        <div>
          <p className={styles.eyebrow}>How Ajowa Works</p>
          <h2 id="how-ajowa-works-title">Getting Started<br />Is Simple</h2>
          <div className={styles.steps}>
            {steps.map(([title, description], index) => {
              const number = index + 1;
              const active = index === activeStep;
              return (
                <div className={styles.step} key={title}>
                  <h3>
                    <button
                      type="button"
                      id={`how-step-${number}`}
                      aria-expanded={active}
                      aria-controls={`how-panel-${number}`}
                      aria-disabled={active}
                      onClick={() => setActiveStep(index)}
                    >
                      Step {number}: {title}
                    </button>
                  </h3>
                  <div id={`how-panel-${number}`} hidden={!active} className={styles.panel}>
                    <p>{description}</p>
                    {active && <div className={`${styles.preview} ${styles.mobilePreview}`}>{preview}</div>}
                  </div>
                </div>
              );
            })}
          </div>
        </div>
        <div className={`${styles.preview} ${styles.desktopPreview}`}>{preview}</div>
      </div>
    </section>
  );
}
