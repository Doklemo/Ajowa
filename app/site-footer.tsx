import Image from "next/image";
import styles from "./site-footer.module.css";

type FooterLink = { label: string; href?: string };

const groups: { title: string; links: FooterLink[] }[] = [
  { title: "Explore", links: [
    { label: "Home", href: "/" },
    { label: "About Ajowa", href: "#about-ajowa" },
    { label: "FAQs & Contact", href: "#faqs" },
  ] },
  { title: "Saving Options", links: [
    { label: "Rotation Savings", href: "#rotation-savings" },
    { label: "Travel Goal Savings", href: "#travel-goal-savings" },
  ] },
  { title: "Legal", links: [
    { label: "Terms of Service" },
    { label: "Privacy Policy" },
  ] },
];

const stores = [
  { label: "App Store", icon: "ajowa-app-store.svg" },
  { label: "Google Play", icon: "ajowa-google-play.svg" },
];

export default function SiteFooter() {
  return (
    <footer className={styles.footer}>
      <div className={styles.inner}>
        <div className={styles.top}>
          <div className={styles.brand}>
            <a href="/" aria-label="Ajowa home">
              <Image src="/images/ajowa-logo.svg" alt="" width={152} height={40} />
            </a>
            <p>
              Save together. Achieve more.<br />
              Ajowa brings people together through organised group savings circles, helping
              individuals and communities manage contributions and work towards shared financial goals.
            </p>
            <div className={styles.stores}>
              {stores.map(({ label, icon }) => (
                <button type="button" disabled className={styles.store} key={label}>
                  <Image src={`/images/${icon}`} alt="" width={40} height={40} />
                  <span><small>Get it on</small>{label}</span>
                </button>
              ))}
            </div>
          </div>
          <nav aria-label="Footer" className={styles.navigation}>
            {groups.map(({ title, links }) => (
              <div key={title}>
                <h2>{title}</h2>
                <ul>
                  {links.map(({ label, href }) => (
                    <li key={label}>
                      {href ? <a href={href}>{label}</a> : <span aria-disabled="true">{label}</span>}
                    </li>
                  ))}
                </ul>
              </div>
            ))}
          </nav>
        </div>
        <Image className={styles.wordmark} src="/images/ajowa-footer-wordmark.svg" alt="" width={946} height={200} />
        <p className={styles.copyright}>© 2026 Ajowa. All rights reserved.</p>
      </div>
    </footer>
  );
}
