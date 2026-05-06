import styles from './FilterBar.module.css';
import { REGIONS, CATEGORIES } from '../data/salesData';

function Pill({ label, active, onClick, color }) {
  return (
    <button
      className={styles.pill}
      onClick={onClick}
      style={{
        borderColor: active ? color : '#1e2433',
        background: active ? `color-mix(in srgb, ${color} 12%, transparent)` : 'transparent',
        color: active ? color : '#64748b',
      }}
    >
      {label}
    </button>
  );
}

/**
 * @param {string}   region       - Active region filter
 * @param {function} setRegion
 * @param {string}   category     - Active category filter
 * @param {function} setCategory
 */
export default function FilterBar({ region, setRegion, category, setCategory }) {
  return (
    <div className={styles.wrapper}>
      <div className={styles.group}>
        <span className={styles.groupLabel}>Region</span>
        <div className={styles.pills}>
          {REGIONS.map((r) => (
            <Pill
              key={r}
              label={r}
              active={region === r}
              onClick={() => setRegion(r)}
              color="#00e5ff"
            />
          ))}
        </div>
      </div>

      <div className={styles.group}>
        <span className={styles.groupLabel}>Category</span>
        <div className={styles.pills}>
          {CATEGORIES.map((c) => (
            <Pill
              key={c}
              label={c}
              active={category === c}
              onClick={() => setCategory(c)}
              color="#a78bfa"
            />
          ))}
        </div>
      </div>
    </div>
  );
}
