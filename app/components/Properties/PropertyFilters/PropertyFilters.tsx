import type { PropertyType } from "@/app/data/properties";
import { formatPrice } from "@/app/lib/format";
import styles from "./PropertyFilters.module.scss";

export type Filters = {
  location: string;
  type: PropertyType | "";
  maxPrice: number | "";
};

const priceOptions = [2000000, 5000000, 10000000];

type Props = {
  filters: Filters;
  types: PropertyType[];
  count: number;
  onChange: (filters: Filters) => void;
  onReset: () => void;
};

export default function PropertyFilters({ filters, types, count, onChange, onReset }: Props) {
  const isFiltered = filters.location !== "" || filters.type !== "" || filters.maxPrice !== "";

  return (
    <form className={styles.filters} role="search" onSubmit={(event) => event.preventDefault()}>
      <label className={`${styles.field} ${styles.search}`}>
        <span className={styles.label}>Location</span>
        <input
          type="search"
          placeholder="City, country or residence"
          value={filters.location}
          onChange={(event) => onChange({ ...filters, location: event.target.value })}
          className={styles.input}
        />
      </label>

      <label className={styles.field}>
        <span className={styles.label}>Property type</span>
        <select
          value={filters.type}
          onChange={(event) =>
            onChange({ ...filters, type: event.target.value as PropertyType | "" })
          }
          className={styles.input}
        >
          <option value="">All types</option>
          {types.map((type) => (
            <option key={type} value={type}>
              {type}
            </option>
          ))}
        </select>
      </label>

      <label className={styles.field}>
        <span className={styles.label}>Maximum price</span>
        <select
          value={filters.maxPrice}
          onChange={(event) =>
            onChange({
              ...filters,
              maxPrice: event.target.value === "" ? "" : Number(event.target.value),
            })
          }
          className={styles.input}
        >
          <option value="">Any price</option>
          {priceOptions.map((price) => (
            <option key={price} value={price}>
              Up to {formatPrice(price)}
            </option>
          ))}
        </select>
      </label>

      <div className={styles.summary}>
        <span aria-live="polite">
          {count} {count === 1 ? "residence" : "residences"}
        </span>
        <button type="button" className={styles.reset} onClick={onReset} disabled={!isFiltered}>
          Reset
        </button>
      </div>
    </form>
  );
}
