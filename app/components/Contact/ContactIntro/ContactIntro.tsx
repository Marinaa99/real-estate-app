import Image from "next/image";
import { contactDetails } from "@/app/data/contact";
import ContactForm from "../ContactForm/ContactForm";
import styles from "./ContactIntro.module.scss";

type Props = {
  defaultProperty?: string;
};

export default function ContactIntro({ defaultProperty }: Props) {
  return (
    <section className={styles.intro}>
      <Image
        src="/images/residences-08/01.jpg"
        alt=""
        fill
        priority
        sizes="100vw"
        className={styles.bg}
      />

      <div className={styles.panel}>
        <p className={styles.label}>Contact</p>

        <h1 className={styles.title}>
          Book a
          <br />
          private viewing.
        </h1>

        <p className={styles.text}>
          Tell us what you are looking for and our team will prepare a short,
          personal selection of residences for you.
        </p>

        <dl className={styles.details}>
          {contactDetails.map((detail) => (
            <div key={detail.label} className={styles.row}>
              <dt>{detail.label}</dt>
              <dd>
                {detail.href ? <a href={detail.href}>{detail.value}</a> : detail.value}
              </dd>
            </div>
          ))}
        </dl>
      </div>

      <div className={styles.formArea}>
        <div className={styles.card}>
          <ContactForm defaultProperty={defaultProperty} />
        </div>
      </div>
    </section>
  );
}
