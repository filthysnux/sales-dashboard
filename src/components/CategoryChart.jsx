import {
  BarChart, Bar, XAxis, YAxis, CartesianGrid,
  Tooltip, ResponsiveContainer, Cell,
} from 'recharts';
import ChartTooltip from './ChartTooltip';
import { CAT_COLORS } from '../data/salesData';
import { fmtRevenue } from '../utils/dataUtils';
import styles from './ChartCard.module.css';

export default function CategoryChart({ data }) {
  if (!data.length) return <div className={styles.card}><p className={styles.empty}>No data</p></div>;

  return (
    <div className={styles.card}>
      <p className={styles.title}>Revenue by Category</p>
      <ResponsiveContainer width="100%" height={220}>
        <BarChart
          data={data}
          layout="vertical"
          barSize={16}
          margin={{ top: 10, right: 10, left: 0, bottom: 0 }}
        >
          <CartesianGrid stroke="#1e2433" strokeDasharray="3 3" horizontal={false} />
          <XAxis
            type="number"
            tickFormatter={(v) => fmtRevenue(v)}
            tick={{ fill: '#475569', fontSize: 11 }}
            axisLine={false}
            tickLine={false}
          />
          <YAxis
            type="category"
            dataKey="name"
            tick={{ fill: '#94a3b8', fontSize: 11 }}
            axisLine={false}
            tickLine={false}
            width={84}
          />
          <Tooltip content={<ChartTooltip />} />
          <Bar dataKey="Revenue" radius={[0, 4, 4, 0]}>
            {data.map((entry) => (
              <Cell key={entry.name} fill={CAT_COLORS[entry.name] ?? '#64748b'} />
            ))}
          </Bar>
        </BarChart>
      </ResponsiveContainer>
    </div>
  );
}
