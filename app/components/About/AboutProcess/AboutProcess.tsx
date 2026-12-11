import { steps } from "@/app/data/about";
import SectionHeading from "../../SectionHeading/SectionHeading";
import Reveal from "../../Reveal/Reveal";
import styles from "./AboutProcess.module.scss";

const pad = (n: number) => String(n).padStart(2, "0");

export default function AboutProcess() {
  return (
    <section className={styles.process}>
      <Reveal>
        <SectionHeading label="How we work" title="From first call to your keys" />
      </Reveal>

      <ol className={styles.timeline}>
        {steps.map((step, i) => (
          <li key={step.title} className={styles.step}>
            <Reveal delay={i * 0.12}>
              <span className={styles.index}>{pad(i + 1)}</span>
              <h3 className={styles.title}>{step.title}</h3>
              <p className={styles.text}>{step.text}</p>
            </Reveal>
          </li>
        ))}
      </ol>
    </section>
  );
}
