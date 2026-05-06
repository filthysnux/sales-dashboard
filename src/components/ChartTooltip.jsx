import { fmtRevenue } from '../utils/dataUtils';
import styles from './ChartTooltip.module.css';

export default function ChartTooltip({ active, payload, label }) {
  if (!active || !payload?.length) return null;
  return (
    <div className={styles.box}>
      <p className={styles.label}>{label}</p>
      {payload.map((p) => (
        <p key={p.name} className={styles.row} style={{ color: p.color }}>
          {p.name}:{' '}
          <strong>
            {p.name === 'Revenue' || p.name === 'AOV'
              ? fmtRevenue(p.value)
              : p.value?.toLocaleString()}
          </strong>
        </p>
      ))}
    </div>
  );
}
