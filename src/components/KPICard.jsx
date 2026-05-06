import styles from './KPICard.module.css';

/**
 * @param {string}  label   - Metric name
 * @param {string}  value   - Formatted value (e.g. "$42.3k")
 * @param {string}  sub     - Subtitle / context line
 * @param {{ val: string, up: boolean } | null} change - MoM % change
 * @param {string}  accent  - CSS hex color for the accent ring
 */
export default function KPICard({ label, value, sub, change, accent }) {
  return (
    <div className={styles.card} style={{ '--accent': accent }}>
      <div className={styles.glow} />
      <p className={styles.label}>{label}</p>
      <p className={styles.value}>{value}</p>
      <p className={styles.sub}>{sub}</p>
      {change && (
        <span
          className={styles.change}
          style={{ color: change.up ? '#34d399' : '#f87171' }}
        >
          {change.up ? '▲' : '▼'} {change.val}% MoM
        </span>
      )}
    </div>
  );
}
