import {
  BarChart, Bar, XAxis, YAxis, CartesianGrid,
  Tooltip, ResponsiveContainer,
} from 'recharts';
import ChartTooltip from './ChartTooltip';
import styles from './ChartCard.module.css';

export default function OrdersChart({ data }) {
  return (
    <div className={styles.card}>
      <p className={styles.title}>Orders by Month</p>
      <ResponsiveContainer width="100%" height={220}>
        <BarChart data={data} barSize={18} margin={{ top: 10, right: 10, left: 0, bottom: 0 }}>
          <CartesianGrid stroke="#1e2433" strokeDasharray="3 3" />
          <XAxis
            dataKey="month"
            tick={{ fill: '#475569', fontSize: 11 }}
            axisLine={false}
            tickLine={false}
          />
          <YAxis
            tick={{ fill: '#475569', fontSize: 11 }}
            axisLine={false}
            tickLine={false}
          />
          <Tooltip content={<ChartTooltip />} />
          <Bar dataKey="Orders" fill="#a78bfa" radius={[4, 4, 0, 0]} />
        </BarChart>
      </ResponsiveContainer>
    </div>
  );
}
