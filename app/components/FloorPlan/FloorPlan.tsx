"use client";

import { useState } from "react";
import Image from "next/image";
import type { FloorPlan as Plan } from "@/app/data/properties";
import styles from "./FloorPlan.module.scss";

export default function FloorPlan({ plans }: { plans: Plan[] }) {
  const [level, setLevel] = useState(0);
  const plan = plans[level];

  return (
    <div className={styles.floorPlan}>
      <div className={styles.imageWrap}>
        <Image
          src={plan.image}
          key={plan.image} 
          alt={`Floor plan, ${plan.level}`}
          fill
          unoptimized 
          className={styles.image}
        />
      </div>

      <div className={styles.switcher}>
        <button
          onClick={() => setLevel((l) => l - 1)}
          disabled={level === 0}
          aria-label="Previous level"
        >
          ←
        </button>
        <span>{plan.level}</span>
        <button
          onClick={() => setLevel((l) => l + 1)}
          disabled={level === plans.length - 1}
          aria-label="Next level"
        >
          →
        </button>
      </div>
    </div>
  );
}