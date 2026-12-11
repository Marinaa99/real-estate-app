import { stats } from "@/app/data/about";
import CountUp from "../../CountUp/CountUp";
import styles from "./AboutStats.module.scss";

export default function AboutStats() {
  return (
    <section className={styles.stats}>
      {stats.map((stat) => (
        <div key={stat.label} className={styles.item}>
          <span className={styles.number}>
            <CountUp
              value={stat.value}
              decimals={stat.decimals}
              prefix={stat.prefix}
              suffix={stat.suffix}
            />
          </span>
          <span className={styles.label}>{stat.label}</span>
        </div>
      ))}
    </section>
  );
}
