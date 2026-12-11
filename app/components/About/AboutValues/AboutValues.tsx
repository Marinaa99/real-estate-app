import { values } from "@/app/data/about";
import SectionHeading from "../../SectionHeading/SectionHeading";
import Reveal from "../../Reveal/Reveal";
import styles from "./AboutValues.module.scss";

const pad = (n: number) => String(n).padStart(2, "0");

export default function AboutValues() {
  return (
    <section className={styles.values}>
      <Reveal>
        <SectionHeading label="Our philosophy" title="What guides us" />
      </Reveal>

      <div className={styles.grid}>
        {values.map((value, i) => (
          <Reveal key={value.title} delay={i * 0.15} className={styles.item}>
            <span className={styles.index}>{pad(i + 1)}</span>
            <h3 className={styles.title}>{value.title}</h3>
            <p className={styles.text}>{value.text}</p>
          </Reveal>
        ))}
      </div>
    </section>
  );
}
