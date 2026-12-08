import type { Property } from "@/app/data/properties";
import FloorPlan from "../FloorPlan/FloorPlan";
import styles from "./InfoPanel.module.scss";

export default function InfoPanel({ property }: { property: Property }) {
  return (
    <aside className={styles.panel}>
      <div className={styles.info}>
        <p className={styles.status}>{property.status}</p>
        <h1 className={styles.title}>{property.name}</h1>
        <p className={styles.description}>{property.description}</p>

        <dl className={styles.specs}>
          {property.specs.map((spec) => (
            <div key={spec.label} className={styles.row}>
              <dt>{spec.label}</dt>
              <dd>{spec.value}</dd>
            </div>
          ))}
        </dl>
      </div>

      <FloorPlan plans={property.floorPlans} />
    </aside>
  );
}