import { offices } from "@/app/data/contact";
import SectionHeading from "../../SectionHeading/SectionHeading";
import Reveal from "../../Reveal/Reveal";
import styles from "./ContactOffices.module.scss";

export default function ContactOffices() {
  return (
    <section className={styles.offices}>
      <Reveal>
        <SectionHeading label="Our offices" title="Visit us in person" />
      </Reveal>

      <div className={styles.grid}>
        {offices.map((office, i) => (
          <Reveal key={office.city} delay={i * 0.12} className={styles.office}>
            <h3 className={styles.city}>{office.city}</h3>
            <p className={styles.country}>{office.country}</p>
            <address className={styles.address}>
              {office.address}
              <br />
              <a href={`tel:${office.phone.replace(/\s/g, "")}`}>{office.phone}</a>
            </address>
            <span className={styles.coordinates}>{office.coordinates}</span>
          </Reveal>
        ))}
      </div>
    </section>
  );
}
