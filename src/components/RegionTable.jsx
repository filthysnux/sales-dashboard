import { REGION_COLORS } from '../data/salesData';
import { fmtRevenue, fmtNumber } from '../utils/dataUtils';
import styles from './RegionTable.module.css';

const HEADERS = ['Region', 'Revenue', 'Orders', 'AOV'];

export default function RegionTable({ data }) {
  return (
    <div className={styles.card}>
      <p className={styles.title}>Region Breakdown</p>
      {data.length === 0 ? (
        <p className={styles.empty}>No data for selected filters</p>
      ) : (
        <table className={styles.table}>
          <thead>
            <tr>
              {HEADERS.map((h) => (
                <th key={h} className={styles.th} style={{ textAlign: h === 'Region' ? 'left' : 'right' }}>
                  {h}
                </th>
              ))}
            </tr>
          </thead>
          <tbody>
            {data.map((row, i) => (
              <tr key={row.region} className={styles.tr}>
                <td className={styles.td}>
                  <span className={styles.dot} style={{ background: REGION_COLORS[i] }} />
                  {row.region}
                </td>
                <td className={`${styles.td} ${styles.right} ${styles.cyan}`}>
                  {fmtRevenue(row.revenue)}
                </td>
                <td className={`${styles.td} ${styles.right} ${styles.muted}`}>
                  {fmtNumber(row.orders)}
                </td>
                <td className={`${styles.td} ${styles.right} ${styles.green}`}>
                  ${fmtNumber(row.aov)}
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      )}
    </div>
  );
}
