import Papa from 'papaparse';

// ── Number Formatters ──────────────────────────────────────────────────────────

export const fmtRevenue = (n) => {
  if (n >= 1_000_000) return `$${(n / 1_000_000).toFixed(2)}M`;
  if (n >= 1_000)     return `$${(n / 1_000).toFixed(1)}k`;
  return `$${n}`;
};

export const fmtNumber = (n) => n?.toLocaleString() ?? '0';

export const fmtPct = (a, b) => {
  if (!b || b === 0) return null;
  const diff = ((a - b) / b) * 100;
  return { val: Math.abs(diff).toFixed(1), up: diff >= 0 };
};

// ── Data Aggregators ───────────────────────────────────────────────────────────

/**
 * Filter raw rows by region + category selections.
 */
export const filterData = (data, region, category) =>
  data.filter(
    (d) =>
      (region === 'All' || d.region === region) &&
      (category === 'All' || d.category === category)
  );

/**
 * Aggregate filtered rows by month → [{month, Revenue, Orders, AOV}]
 */
export const aggregateByMonth = (filtered, months) =>
  months.map((m) => {
    const rows = filtered.filter((d) => d.month === m);
    const revenue = rows.reduce((s, d) => s + d.revenue, 0);
    const orders  = rows.reduce((s, d) => s + d.orders, 0);
    return {
      month: m,
      Revenue: revenue,
      Orders: orders,
      AOV: orders ? Math.round(revenue / orders) : 0,
    };
  });

/**
 * Aggregate by category → [{name, Revenue, Orders, AOV}]
 */
export const aggregateByCategory = (filtered) => {
  const cats = ['Electronics', 'Clothing', 'Home', 'Sports'];
  return cats
    .map((c) => {
      const rows = filtered.filter((d) => d.category === c);
      const revenue = rows.reduce((s, d) => s + d.revenue, 0);
      const orders  = rows.reduce((s, d) => s + d.orders, 0);
      return { name: c, Revenue: revenue, Orders: orders, AOV: orders ? Math.round(revenue / orders) : 0 };
    })
    .filter((d) => d.Revenue > 0);
};

/**
 * Aggregate by region → [{region, revenue, orders, aov}] sorted desc
 */
export const aggregateByRegion = (filtered) => {
  const regions = ['North', 'South', 'East', 'West'];
  return regions
    .map((r) => {
      const rows = filtered.filter((d) => d.region === r);
      const revenue = rows.reduce((s, d) => s + d.revenue, 0);
      const orders  = rows.reduce((s, d) => s + d.orders, 0);
      return { region: r, revenue, orders, aov: orders ? Math.round(revenue / orders) : 0 };
    })
    .filter((r) => r.revenue > 0)
    .sort((a, b) => b.revenue - a.revenue);
};

/**
 * Top-level KPIs from filtered rows.
 */
export const computeKPIs = (filtered) => {
  const totalRevenue = filtered.reduce((s, d) => s + d.revenue, 0);
  const totalOrders  = filtered.reduce((s, d) => s + d.orders, 0);
  const aov = totalOrders ? Math.round(totalRevenue / totalOrders) : 0;
  return { totalRevenue, totalOrders, aov };
};

// ── CSV Export ─────────────────────────────────────────────────────────────────

/**
 * Download a CSV file from an array of objects.
 * @param {object[]} rows
 * @param {string}   filename
 */
export const exportToCSV = (rows, filename = 'sales_data.csv') => {
  const csv = Papa.unparse(rows);
  const blob = new Blob([csv], { type: 'text/csv;charset=utf-8;' });
  const url  = URL.createObjectURL(blob);
  const link = document.createElement('a');
  link.href = url;
  link.setAttribute('download', filename);
  document.body.appendChild(link);
  link.click();
  document.body.removeChild(link);
  URL.revokeObjectURL(url);
};

/**
 * Build a "summary" export: one row per month with aggregated KPIs.
 */
export const buildSummaryExport = (byMonth) =>
  byMonth.map((row) => ({
    Month: row.month,
    'Total Revenue ($)': row.Revenue,
    'Total Orders': row.Orders,
    'AOV ($)': row.AOV,
  }));

/**
 * Build a "detail" export: the raw filtered rows, enriched with AOV.
 */
export const buildDetailExport = (filtered) =>
  filtered.map((d) => ({
    Month:    d.month,
    Region:   d.region,
    Category: d.category,
    'Revenue ($)': d.revenue,
    Orders:   d.orders,
    'AOV ($)': Math.round(d.revenue / d.orders),
  }));
