import { exportToCSV, buildSummaryExport, buildDetailExport } from '../utils/dataUtils';
import styles from './ExportBar.module.css';

/**
 * @param {object[]} byMonth   - Month-aggregated rows (for summary export)
 * @param {object[]} filtered  - Raw filtered rows (for detail export)
 */
export default function ExportBar({ byMonth, filtered }) {
  const handleSummary = () => {
    const rows = buildSummaryExport(byMonth);
    exportToCSV(rows, 'sales_summary.csv');
  };

  const handleDetail = () => {
    const rows = buildDetailExport(filtered);
    exportToCSV(rows, 'sales_detail.csv');
  };

  return (
    <div className={styles.bar}>
      <span className={styles.label}>Export</span>
      <button className={styles.btn} onClick={handleSummary}>
        ↓ Monthly Summary CSV
      </button>
      <button className={styles.btn} onClick={handleDetail}>
        ↓ Full Detail CSV
      </button>
    </div>
  );
}
