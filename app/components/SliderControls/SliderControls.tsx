import styles from "./SliderControls.module.scss";

type Props = {
  current: number;
  total: number;
  onPrev: () => void;
  onNext: () => void;
};

const pad = (n: number) => String(n).padStart(2, "0"); 

export default function SliderControls({ current, total, onPrev, onNext }: Props) {
  return (
    <div className={styles.controls}>
      <button onClick={onPrev} aria-label="Previous property">←</button>
      <span>
        {pad(current + 1)} / {pad(total)}
      </span>
      <button onClick={onNext} aria-label="Next property">→</button>
    </div>
  );
}