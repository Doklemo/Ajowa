import Image from "next/image";
import MobileMenu, { type NavigationItem } from "./mobile-menu";
import styles from "./hero.module.css";

const navigation: NavigationItem[] = [
  { label: "About Ajowa", href: "/about-ajowa" },
  { label: "Rotation Savings", href: "/rotation-savings" },
  { label: "Travel-goal Savings", href: "/travel-goal-savings" },
  { label: "FAQs & Contact", href: "/faqs-contact/" },
];

export default function SiteHeader({ currentPage }: { currentPage?: string }) {
  return (
    <header className={styles.header}>
      <a href="/" aria-label="Ajowa home">
        <Image src="/images/ajowa-logo.svg" alt="" width={152} height={40} />
      </a>
      <nav className={styles.desktopNav} aria-label="Main navigation">
        {navigation.map(({ label, href }) => (
          <a key={label} href={href} aria-current={href === currentPage ? "page" : undefined}>
            {label}
          </a>
        ))}
      </nav>
      <button type="button" className={styles.primary} disabled>Get the app</button>
      <MobileMenu navigation={navigation} currentPage={currentPage} />
    </header>
  );
}
