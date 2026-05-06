# 📊 Sales Dashboard

An interactive e-commerce sales dashboard built with **React + Recharts**.  
Covers all three KPIs from the project spec — **Revenue, Orders, and AOV** — with live filters and CSV export.

---

## Features

- **KPI Cards** — Total Revenue, Total Orders, Average Order Value with MoM % change
- **Filters** — Region (North/South/East/West) and Category (Electronics/Clothing/Home/Sports)
- **Charts**
  - Revenue Trend (line) — 12 months with peak reference line
  - Orders by Month (bar)
  - Revenue by Category (horizontal bar)
  - Revenue Share (donut pie)
  - AOV Trend (area)
- **Region Breakdown Table** — Revenue, Orders, AOV per region
- **CSV Export** — Monthly summary and full detail exports via PapaParse

---

## Tech Stack

| Tool | Purpose |
|------|---------|
| React 18 | UI framework |
| Vite | Build tool / dev server |
| Recharts | Charts |
| PapaParse | CSV serialisation |
| CSS Modules | Scoped styling |

---

## Getting Started

```bash
# 1. Install dependencies
npm install

# 2. Start dev server
npm run dev

# 3. Open http://localhost:5173
```

---

## Project Structure

```
src/
├── data/
│   └── salesData.js        # 72-row e-commerce dataset + constants
├── utils/
│   └── dataUtils.js        # Formatters, aggregators, CSV export
├── hooks/
│   └── useFilters.js       # Central filter state + derived data
├── components/
│   ├── KPICard.jsx/.css
│   ├── FilterBar.jsx/.css
│   ├── ExportBar.jsx/.css
│   ├── ChartTooltip.jsx/.css
│   ├── RevenueTrendChart.jsx
│   ├── OrdersChart.jsx
│   ├── AOVTrendChart.jsx
│   ├── CategoryChart.jsx
│   ├── RevenueShareChart.jsx
│   └── RegionTable.jsx/.css
├── App.jsx
├── App.module.css
├── main.jsx
└── index.css
```

---

## CSV Export

Click **↓ Monthly Summary CSV** or **↓ Full Detail CSV** in the dashboard header.  
Exports respect the active Region + Category filters.

---

## Dataset

72 rows across 12 months × 4 regions × 4 categories.  
Modify `src/data/salesData.js` to plug in real data.

---

*Built as a portfolio project · [@filthysnux](https://github.com/filthysnux)*
