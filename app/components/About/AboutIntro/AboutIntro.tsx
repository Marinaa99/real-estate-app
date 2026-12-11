import Image from "next/image";
import styles from "./AboutIntro.module.scss";

export default function AboutIntro() {
  return (
    <section className={styles.intro}>
      <Image
        src="/images/villa-aurelia/01.jpg"
        alt="Interior of a Cala Mira residence"
        fill
        priority
        sizes="100vw"
        className={styles.bg}
      />

      <div className={styles.panel}>
        <p className={styles.label}>About us · Est. 2008</p>

        <h1 className={styles.title}>
          Architecture
          <br />
          first.
        </h1>

        <p className={styles.text}>
          Cala Mira represents a curated collection of architectural residences
          in the world&apos;s most remarkable locations. We work with leading
          studios to bring homes of lasting design to a small number of
          discerning clients.
        </p>

        <span className={styles.scroll}>Scroll ↓</span>
      </div>

      <span className={styles.caption}>Studio Forma · Marbella, 2025</span>
    </section>
  );
}