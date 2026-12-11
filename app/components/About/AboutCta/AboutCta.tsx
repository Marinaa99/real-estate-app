import Image from "next/image";
import Reveal from "../../Reveal/Reveal";
import BookingButton from "../../Booking/BookingButton/BookingButton";
import styles from "./AboutCta.module.scss";

export default function AboutCta() {
  return (
    <section className={styles.cta}>
      <Image
        src="/images/casa-lumen/01.jpg"
        alt=""
        fill
        sizes="100vw"
        className={styles.bg}
      />

      <Reveal className={styles.content}>
        <p className={styles.label}>Private viewings available</p>
        <h2 className={styles.title}>Find your next residence</h2>
        <BookingButton className={styles.button}>Book Viewing</BookingButton>
      </Reveal>
    </section>
  );
}
