"use client";

import { useEffect, useState } from "react";
import Image from "next/image";
import type { Property } from "@/app/data/properties";
import InfoPanel from "../InfoPanel/InfoPanel";
import SliderControls from "../SliderControls/SliderControls";
import { useBooking } from "../Booking/BookingProvider/BookingProvider";
import styles from "./Showcase.module.scss";

export default function Showcase({ properties }: { properties: Property[] }) {
  const [current, setCurrent] = useState(0);
  const total = properties.length;
  const property = properties[current]; 

  const { setActiveProperty } = useBooking();

  useEffect(() => {
    setActiveProperty(property.slug);
  }, [property.slug, setActiveProperty]);

  useEffect(() => {
    return () => setActiveProperty(undefined);
  }, [setActiveProperty]);

  const next = () => setCurrent((i) => (i + 1) % total);
  const prev = () => setCurrent((i) => (i - 1 + total) % total);


  useEffect(() => {
    const id = setInterval(() => setCurrent((i) => (i + 1) % total), 6000);
    return () => clearInterval(id);
  }, [current, total]);

  return (
    <section className={styles.showcase}>
      <div className={styles.slides}>
        {properties.map((p, i) => (
          <Image
            key={p.slug}
            src={p.images[0]}
            alt={p.name}
            fill
            sizes="100vw"
            priority={i === 0}
            className={`${styles.slide} ${i === current ? styles.active : ""}`}
          />
        ))}
      </div>

      <InfoPanel key={property.slug} property={property} />

      <div className={styles.stage}>
        <div className={styles.bottomBar}>
          <span>{property.location}</span>
          {total > 1 ? (
            <SliderControls
              current={current}
              total={total}
              onPrev={prev}
              onNext={next}
            />
          ) : (
            <span />
          )}
          <span className={styles.coords}>{property.coordinates}</span>
        </div>
      </div>
    </section>
  );
}