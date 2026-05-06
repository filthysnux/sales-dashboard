import {
  PieChart, Pie, Cell, Tooltip, Legend, ResponsiveContainer,
} from 'recharts';
import { CAT_COLORS } from '../data/salesData';
import { fmtRevenue } from '../utils/dataUtils';
import styles from './ChartCard.module.css';

const renderLegend = (props) => {
  const { payload } = props;
  return (
    <ul className={styles.legend}>
      {payload.map((entry) => (
        <li key={entry.value} className={styles.legendItem}>
          <span className={styles.legendDot} style={{ background: entry.color }} />
          <span style={{ color: '#94a3b8', fontSize: 11 }}>{entry.value}</span>
        </li>
      ))}
    </ul>
  );
};

export default function RevenueShareChart({ data }) {
  if (!data.length) return <div className={styles.card}><p className={styles.empty}>No data</p></div>;

  return (
    <div className={styles.card}>
      <p className={styles.title}>Revenue Share</p>
      <ResponsiveContainer width="100%" height={220}>
        <PieChart>
          <Pie
            data={data}
            dataKey="Revenue"
            nameKey="name"
            cx="50%"
            cy="45%"
            outerRadius={80}
            innerRadius={44}
            paddingAngle={3}
          >
            {data.map((entry) => (
              <Cell key={entry.name} fill={CAT_COLORS[entry.name] ?? '#64748b'} />
            ))}
          </Pie>
          <Tooltip formatter={(v) => fmtRevenue(v)} contentStyle={{ background: '#0f1117', border: '1px solid #1e2433', borderRadius: 8, fontSize: 12 }} />
          <Legend content={renderLegend} />
        </PieChart>
      </ResponsiveContainer>
    </div>
  );
}
