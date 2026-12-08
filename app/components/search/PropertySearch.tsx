import styles from "./PropertySearch.module.scss";


export default function PropertySearch () {
    return (
 <form className={styles.search}>
      <div className={styles.field}>
        <label htmlFor="location">Location</label>
        <input
          id="location"
          type="text"
          placeholder="Enter a city or location"
        />
      </div>

      <div className={styles.field}>
        <label htmlFor="type">Property type</label>
        <select id="type" defaultValue="">
          <option value="" disabled>
            Select property type
          </option>
          <option value="apartment">Apartment</option>
          <option value="house">House</option>
          <option value="villa">Villa</option>
        </select>
      </div>

      <div className={styles.field}>
        <label htmlFor="price">Maximum price</label>
        <select id="price" defaultValue="">
          <option value="" disabled>
            Select maximum price
          </option>
          <option value="100000">€100,000</option>
          <option value="200000">€200,000</option>
          <option value="300000">€300,000</option>
          <option value="500000">€500,000</option>
        </select>
      </div>

      <button type="submit" className={styles.button}>
        Search properties
      </button>
    </form>
    );
}