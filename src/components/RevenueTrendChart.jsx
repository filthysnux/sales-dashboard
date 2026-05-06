import {
  LineChart, Line, XAxis, YAxis, CartesianGrid,
  Tooltip, ResponsiveContainer, ReferenceLine,
} from 'recharts';
import ChartTooltip from './ChartTooltip';
import { fmtRevenue } from '../utils/dataUtils';
import styles from './ChartCard.module.css';

export default function RevenueTrendChart({ data }) {
  const maxMonth = data.reduce((best, d) => (d.Revenue > best.Revenue ? d : best), data[0]);

  return (
    <div className={styles.card}>
      <p className={styles.title}>Revenue Trend (12 Months)</p>
      <ResponsiveContainer width="100%" height={220}>
        <LineChart data={data} margin={{ top: 10, right: 10, left: 0, bottom: 0 }}>
          <CartesianGrid stroke="#1e2433" strokeDasharray="3 3" />
          <XAxis
            dataKey="month"
            tick={{ fill: '#475569', fontSize: 11 }}
            axisLine={false}
            tickLine={false}
          />
          <YAxis
            tickFormatter={(v) => fmtRevenue(v)}
            tick={{ fill: '#475569', fontSize: 11 }}
            axisLine={false}
            tickLine={false}
            width={52}
          />
          <Tooltip content={<ChartTooltip />} />
          {maxMonth && (
            <ReferenceLine
              x={maxMonth.month}
              stroke="#00e5ff33"
              strokeDasharray="4 4"
              label={{ value: 'Peak', fill: '#00e5ff', fontSize: 10, position: 'top' }}
            />
          )}
          <Line
            type="monotone"
            dataKey="Revenue"
            stroke="#00e5ff"
            strokeWidth={2.5}
            dot={{ fill: '#00e5ff', r: 3 }}
            activeDot={{ r: 5, stroke: '#080b12', strokeWidth: 2 }}
          />
        </LineChart>
      </ResponsiveContainer>
    </div>
  );
}
