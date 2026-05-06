import { useFilters } from './hooks/useFilters';
import { fmtRevenue, fmtNumber } from './utils/dataUtils';

import KPICard           from './components/KPICard';
import FilterBar         from './components/FilterBar';
import ExportBar         from './components/ExportBar';
import RevenueTrendChart from './components/RevenueTrendChart';
import OrdersChart       from './components/OrdersChart';
import AOVTrendChart     from './components/AOVTrendChart';
import CategoryChart     from './components/CategoryChart';
import RevenueShareChart from './components/RevenueShareChart';
import RegionTable       from './components/RegionTable';

import styles from './App.module.css';

export default function App() {
  const {
    region, setRegion,
    category, setCategory,
    filtered,
    kpis,
    byMonth,
    byCategory,
    byRegion,
    momChange,
  } = useFilters();

  return (
    <div className={styles.root}>
      {/* ── Header ─────────────────────────────────────── */}
      <header className={styles.header}>
        <div>
          <h1 className={styles.title}>Sales Dashboard</h1>
          <p className={styles.subtitle}>E-Commerce · Jan – Dec 2024</p>
        </div>
        <div className={styles.badge}>
          {filtered.length} rows active
        </div>
      </header>

      {/* ── Filters ────────────────────────────────────── */}
      <FilterBar
        region={region}       setRegion={setRegion}
        category={category}   setCategory={setCategory}
      />

      {/* ── Export ─────────────────────────────────────── */}
      <ExportBar byMonth={byMonth} filtered={filtered} />

      {/* ── KPIs ───────────────────────────────────────── */}
      <div className={styles.kpiRow}>
        <KPICard
          label="Total Revenue"
          value={fmtRevenue(kpis.totalRevenue)}
          sub="across all months"
          change={momChange}
          accent="#00e5ff"
        />
        <KPICard
          label="Total Orders"
          value={fmtNumber(kpis.totalOrders)}
          sub="transactions"
          accent="#a78bfa"
        />
        <KPICard
          label="Avg Order Value"
          value={`$${fmtNumber(kpis.aov)}`}
          sub="revenue ÷ orders"
          accent="#34d399"
        />
      </div>

      {/* ── Charts Row 1 ───────────────────────────────── */}
      <div className={styles.grid2}>
        <RevenueTrendChart data={byMonth} />
        <OrdersChart       data={byMonth} />
      </div>

      {/* ── Charts Row 2 ───────────────────────────────── */}
      <div className={styles.grid2}>
        <CategoryChart     data={byCategory} />
        <RevenueShareChart data={byCategory} />
      </div>

      {/* ── AOV Full Width ─────────────────────────────── */}
      <AOVTrendChart data={byMonth} />

      {/* ── Region Table ───────────────────────────────── */}
      <RegionTable data={byRegion} />

      <footer className={styles.footer}>
        Sales Dashboard · React + Recharts · github.com/filthysnux
      </footer>
    </div>
  );
}
