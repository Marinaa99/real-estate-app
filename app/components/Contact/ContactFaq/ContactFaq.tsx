import { faqs } from "@/app/data/contact";
import SectionHeading from "../../SectionHeading/SectionHeading";
import Reveal from "../../Reveal/Reveal";
import styles from "./ContactFaq.module.scss";

export default function ContactFaq() {
  return (
    <section className={styles.faq}>
      <Reveal>
        <SectionHeading label="Questions" title="Before you get in touch" />
      </Reveal>

      <div className={styles.list}>
        {faqs.map((faq, i) => (
          <Reveal key={faq.question} delay={i * 0.08}>
            <details className={styles.item}>
              <summary className={styles.question}>
                {faq.question}
                <span className={styles.icon} aria-hidden="true" />
              </summary>
              <p className={styles.answer}>{faq.answer}</p>
            </details>
          </Reveal>
        ))}
      </div>
    </section>
  );
}
