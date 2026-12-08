import Link from "next/link";
import styles from "./Header.module.scss";

export default function Header() {
  return (
    <header className={styles.header}>
      <Link href="/" className={styles.logo}>
        Cala Mira
      </Link>

      <div className={styles.right}>
        <nav className={styles.nav}>
          <Link href="/properties">Properties</Link>
          <Link href="/about">About</Link>
          <Link href="/contact">Contact</Link>
        </nav>

        <Link href="/contact" className={styles.cta}>
          Book Viewing
        </Link>
      </div>
    </header>
  );
}