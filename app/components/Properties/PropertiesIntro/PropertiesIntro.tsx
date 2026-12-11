import styles from "./PropertiesIntro.module.scss";

type Props = {
  count: number;
};

export default function PropertiesIntro({ count }: Props) {
  return (
    <section className={styles.intro}>
      <div>
        <p className={styles.label}>Properties</p>
        <h1 className={styles.title}>Residences</h1>
      </div>

      <div className={styles.side}>
        <p className={styles.text}>
          A curated collection of architectural homes, each selected for its
          design, setting and the way it lives with the landscape around it.
        </p>
        <span className={styles.count}>
          {count} residences available
        </span>
      </div>
    </section>
  );
}
