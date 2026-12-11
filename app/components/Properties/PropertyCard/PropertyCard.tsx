import Image from "next/image";
import Link from "next/link";
import type { Property } from "@/app/data/properties";
import { formatPrice, pad } from "@/app/lib/format";
import styles from "./PropertyCard.module.scss";

type Props = {
  property: Property;
  index: number;
};

export default function PropertyCard({ property, index }: Props) {
  const interior = property.specs.find((spec) => spec.label === "Interior")?.value;

  return (
    <Link href={`/properties/${property.slug}`} className={styles.card}>
      <div className={styles.media}>
        <Image
          src={property.images[0]}
          alt={property.name}
          fill
          sizes="(max-width: 900px) 100vw, (max-width: 1200px) 50vw, 33vw"
          className={styles.image}
        />
        <span className={styles.status}>{property.status}</span>
        <span className={styles.index}>{pad(index + 1)}</span>
      </div>

      <div className={styles.top}>
        <h2 className={styles.name}>{property.name}</h2>
        <span className={styles.price}>{formatPrice(property.price)}</span>
      </div>
      <p className={styles.location}>{property.location}</p>

      <div className={styles.meta}>
        <span>{property.type}</span>
        {interior && <span>{interior}</span>}
        <span className={styles.more}>View residence →</span>
      </div>
    </Link>
  );
}
