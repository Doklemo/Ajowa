"use client";

import Image from "next/image";
import { useEffect, useRef } from "react";
import styles from "./hero.module.css";

export type NavigationItem = { label: string; href: string };

export default function MobileMenu({ navigation, currentPage }: { navigation: NavigationItem[]; currentPage?: string }) {
  const dialog = useRef<HTMLDialogElement>(null);

  useEffect(() => {
    const desktop = window.matchMedia("(width > 920px)");
    const closeOnDesktop = () => {
      if (desktop.matches && dialog.current?.open) dialog.current.close();
    };
    desktop.addEventListener("change", closeOnDesktop);
    return () => desktop.removeEventListener("change", closeOnDesktop);
  }, []);

  return (
    <>
      <button
        type="button"
        className={styles.menuTrigger}
        aria-label="Open menu"
        aria-haspopup="dialog"
        aria-controls="ajowa-menu"
        onClick={() => dialog.current?.showModal()}
      >
        <Image src="/images/menu.svg" alt="" width={24} height={24} />
      </button>

      <dialog ref={dialog} id="ajowa-menu" className={styles.menuOverlay} aria-label="Ajowa menu">
        <div className={styles.menuHeader}>
          <a href="/" aria-label="Ajowa home">
            <Image src="/images/ajowa-logo.svg" alt="" width={152} height={40} />
          </a>
          <button
            type="button"
            className={styles.menuClose}
            aria-label="Close menu"
            autoFocus
            onClick={() => dialog.current?.close()}
          >
            <span aria-hidden="true" />
          </button>
        </div>
        <nav className={styles.menuLinks} aria-label="Mobile navigation">
          {navigation.map(({ label, href }) => (
            <a key={label} href={href} aria-current={href === currentPage ? "page" : undefined} onClick={() => dialog.current?.close()}>{label}</a>
          ))}
        </nav>
      </dialog>
    </>
  );
}
