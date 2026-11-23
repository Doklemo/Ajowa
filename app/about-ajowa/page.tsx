import type { Metadata } from "next";
import Image from "next/image";
import SiteFooter from "../site-footer";
import SiteHeader from "../site-header";
import styles from "./page.module.css";

export const metadata: Metadata = {
  title: "About Ajowa",
  description: "Ajowa brings people together through smarter group savings.",
};

export default function AboutAjowaPage() {
  return (
    <>
      <div className={styles.hero}>
        <SiteHeader currentPage="/about-ajowa" />
        <main className={styles.content}>
          <h1>Bringing People<br className={styles.desktopBreak} /> Together Through<br className={styles.desktopBreak} /> Smarter Group Savings</h1>
          <p>
            Ajowa is built around a simple idea: people can achieve more when they work
            towards financial goals together. We are bringing the familiar concept of
            group savings into a structured digital experience that makes it easier to
            organise contributions, follow progress and manage savings circles.
          </p>
        </main>
        <Image
          className={styles.photo}
          src="/images/ajowa-about-hero.png"
          alt="A person holding a phone displaying the Ajowa savings dashboard"
          width={748}
          height={799}
          preload
        />
      </div>
      <SiteFooter />
    </>
  );
}
