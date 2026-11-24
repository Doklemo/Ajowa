import type { Metadata } from "next";
import Image from "next/image";
import heroStyles from "../hero.module.css";
import SiteFooter from "../site-footer";
import SiteHeader from "../site-header";
import styles from "./page.module.css";

export const metadata: Metadata = {
  title: "Rotation Savings | Ajowa",
  description: "Save together, follow an agreed payout order and track your contributions with Ajowa.",
};

export default function RotationSavingsPage() {
  return (
    <>
      <div className={styles.hero}>
        <SiteHeader currentPage="/rotation-savings" />
        <main className={styles.content}>
          <h1>Save Regularly. Receive Your Turn. Keep Moving Forward.</h1>
          <p>
            Bring Ajo and Esusu into a simpler, more organised digital experience.
            Contribute together, follow an agreed payout order and track every
            contribution with ease throughout your savings cycle.
          </p>
          <button type="button" className={heroStyles.primary} disabled>Download the App</button>
        </main>
        <Image
          className={styles.artwork}
          src="/images/ajowa-rotation-hero.png"
          alt="A woman holding naira notes, surrounded by portraits of other savings circle members"
          width={691}
          height={645}
          preload
        />
      </div>
      <SiteFooter />
    </>
  );
}
