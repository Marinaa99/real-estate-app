"use client";

import { useMemo, useState } from "react";
import type { Property } from "@/app/data/properties";
import PropertyFilters, { type Filters } from "../PropertyFilters/PropertyFilters";
import PropertyCard from "../PropertyCard/PropertyCard";
import Reveal from "../../Reveal/Reveal";
import styles from "./PropertyBrowser.module.scss";

const initialFilters: Filters = { location: "", type: "", maxPrice: "" };

export default function PropertyBrowser({ properties }: { properties: Property[] }) {
  const [filters, setFilters] = useState<Filters>(initialFilters);

  const types = useMemo(
    () => Array.from(new Set(properties.map((property) => property.type))),
    [properties]
  );

  const results = useMemo(() => {
    const query = filters.location.trim().toLowerCase();

    return properties.filter((property) => {
      const matchesLocation =
        query === "" ||
        property.location.toLowerCase().includes(query) ||
        property.name.toLowerCase().includes(query);
      const matchesType = filters.type === "" || property.type === filters.type;
      const matchesPrice = filters.maxPrice === "" || property.price <= filters.maxPrice;

      return matchesLocation && matchesType && matchesPrice;
    });
  }, [properties, filters]);

  const reset = () => setFilters(initialFilters);

  return (
    <section className={styles.browser}>
      <PropertyFilters
        filters={filters}
        types={types}
        count={results.length}
        onChange={setFilters}
        onReset={reset}
      />

      {results.length > 0 ? (
        <div className={styles.grid}>
          {results.map((property, i) => (
            <Reveal key={property.slug} delay={(i % 3) * 0.1}>
              <PropertyCard property={property} index={properties.indexOf(property)} />
            </Reveal>
          ))}
        </div>
      ) : (
        <div className={styles.empty}>
          <p>No residences match your search.</p>
          <button type="button" className={styles.reset} onClick={reset}>
            Reset filters
          </button>
        </div>
      )}
    </section>
  );
}
