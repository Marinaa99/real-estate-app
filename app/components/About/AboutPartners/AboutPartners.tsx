import { properties } from "@/app/data/properties";
import Reveal from "../../Reveal/Reveal";
import styles from "./AboutPartners.module.scss";

const partners = Array.from(
  new Set(
    properties
      .map((property) => property.specs.find((spec) => spec.label === "Architecture")?.value)
      .filter((value): value is string => Boolean(value))
  )
);

export default function AboutPartners() {
  return (
    <section className={styles.partners}>
      <p className={styles.label}>Architecture partners</p>

      <ul className={styles.list}>
        {partners.map((partner, i) => (
          <li key={partner}>
            <Reveal delay={i * 0.08}>{partner}</Reveal>
          </li>
        ))}
      </ul>
    </section>
  );
}
