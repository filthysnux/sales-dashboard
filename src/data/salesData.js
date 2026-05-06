// Full 12-month e-commerce dataset
// Fields: month, region, category, revenue, orders

export const RAW_DATA = [
  // ── January ──────────────────────────────────────────
  { month: "Jan", region: "North", category: "Electronics", revenue: 42000, orders: 310 },
  { month: "Jan", region: "South", category: "Clothing",    revenue: 18500, orders: 210 },
  { month: "Jan", region: "East",  category: "Home",        revenue: 23000, orders: 175 },
  { month: "Jan", region: "West",  category: "Electronics", revenue: 31000, orders: 240 },
  { month: "Jan", region: "North", category: "Sports",      revenue: 9500,  orders: 120 },
  { month: "Jan", region: "South", category: "Home",        revenue: 14000, orders: 105 },

  // ── February ─────────────────────────────────────────
  { month: "Feb", region: "North", category: "Clothing",    revenue: 27000, orders: 300 },
  { month: "Feb", region: "South", category: "Electronics", revenue: 39000, orders: 270 },
  { month: "Feb", region: "East",  category: "Home",        revenue: 21000, orders: 160 },
  { month: "Feb", region: "West",  category: "Sports",      revenue: 14500, orders: 190 },
  { month: "Feb", region: "North", category: "Electronics", revenue: 35000, orders: 255 },
  { month: "Feb", region: "East",  category: "Clothing",    revenue: 16000, orders: 185 },

  // ── March ────────────────────────────────────────────
  { month: "Mar", region: "North", category: "Electronics", revenue: 51000, orders: 390 },
  { month: "Mar", region: "South", category: "Home",        revenue: 29000, orders: 210 },
  { month: "Mar", region: "East",  category: "Clothing",    revenue: 22000, orders: 250 },
  { month: "Mar", region: "West",  category: "Electronics", revenue: 44000, orders: 330 },
  { month: "Mar", region: "South", category: "Sports",      revenue: 17500, orders: 220 },
  { month: "Mar", region: "West",  category: "Clothing",    revenue: 19000, orders: 215 },

  // ── April ────────────────────────────────────────────
  { month: "Apr", region: "North", category: "Sports",      revenue: 16000, orders: 200 },
  { month: "Apr", region: "South", category: "Clothing",    revenue: 24000, orders: 280 },
  { month: "Apr", region: "East",  category: "Electronics", revenue: 38000, orders: 295 },
  { month: "Apr", region: "West",  category: "Home",        revenue: 19500, orders: 160 },
  { month: "Apr", region: "North", category: "Home",        revenue: 21000, orders: 158 },
  { month: "Apr", region: "East",  category: "Sports",      revenue: 12000, orders: 145 },

  // ── May ──────────────────────────────────────────────
  { month: "May", region: "North", category: "Electronics", revenue: 58000, orders: 420 },
  { month: "May", region: "South", category: "Sports",      revenue: 21000, orders: 240 },
  { month: "May", region: "East",  category: "Home",        revenue: 27000, orders: 195 },
  { month: "May", region: "West",  category: "Clothing",    revenue: 32000, orders: 360 },
  { month: "May", region: "South", category: "Clothing",    revenue: 26500, orders: 300 },
  { month: "May", region: "West",  category: "Sports",      revenue: 18000, orders: 210 },

  // ── June ─────────────────────────────────────────────
  { month: "Jun", region: "North", category: "Home",        revenue: 33000, orders: 250 },
  { month: "Jun", region: "South", category: "Electronics", revenue: 47000, orders: 340 },
  { month: "Jun", region: "East",  category: "Sports",      revenue: 18500, orders: 215 },
  { month: "Jun", region: "West",  category: "Electronics", revenue: 52000, orders: 390 },
  { month: "Jun", region: "North", category: "Clothing",    revenue: 28000, orders: 315 },
  { month: "Jun", region: "East",  category: "Electronics", revenue: 41000, orders: 310 },

  // ── July ─────────────────────────────────────────────
  { month: "Jul", region: "North", category: "Sports",      revenue: 24000, orders: 290 },
  { month: "Jul", region: "South", category: "Clothing",    revenue: 31000, orders: 350 },
  { month: "Jul", region: "East",  category: "Electronics", revenue: 44500, orders: 325 },
  { month: "Jul", region: "West",  category: "Home",        revenue: 22500, orders: 175 },
  { month: "Jul", region: "North", category: "Electronics", revenue: 61000, orders: 450 },
  { month: "Jul", region: "South", category: "Home",        revenue: 19000, orders: 140 },

  // ── August ───────────────────────────────────────────
  { month: "Aug", region: "North", category: "Clothing",    revenue: 29500, orders: 330 },
  { month: "Aug", region: "South", category: "Electronics", revenue: 53000, orders: 380 },
  { month: "Aug", region: "East",  category: "Home",        revenue: 25000, orders: 185 },
  { month: "Aug", region: "West",  category: "Sports",      revenue: 20000, orders: 235 },
  { month: "Aug", region: "East",  category: "Clothing",    revenue: 23500, orders: 265 },
  { month: "Aug", region: "West",  category: "Electronics", revenue: 48000, orders: 355 },

  // ── September ────────────────────────────────────────
  { month: "Sep", region: "North", category: "Electronics", revenue: 67000, orders: 490 },
  { month: "Sep", region: "South", category: "Home",        revenue: 32000, orders: 235 },
  { month: "Sep", region: "East",  category: "Clothing",    revenue: 27500, orders: 310 },
  { month: "Sep", region: "West",  category: "Electronics", revenue: 55000, orders: 410 },
  { month: "Sep", region: "North", category: "Sports",      revenue: 19500, orders: 235 },
  { month: "Sep", region: "South", category: "Sports",      revenue: 22000, orders: 260 },

  // ── October ──────────────────────────────────────────
  { month: "Oct", region: "North", category: "Electronics", revenue: 73000, orders: 530 },
  { month: "Oct", region: "South", category: "Clothing",    revenue: 38000, orders: 420 },
  { month: "Oct", region: "East",  category: "Home",        revenue: 31000, orders: 225 },
  { month: "Oct", region: "West",  category: "Sports",      revenue: 26000, orders: 300 },
  { month: "Oct", region: "North", category: "Home",        revenue: 28500, orders: 210 },
  { month: "Oct", region: "East",  category: "Electronics", revenue: 49000, orders: 370 },

  // ── November ─────────────────────────────────────────
  { month: "Nov", region: "North", category: "Electronics", revenue: 95000, orders: 680 },
  { month: "Nov", region: "South", category: "Electronics", revenue: 78000, orders: 560 },
  { month: "Nov", region: "East",  category: "Electronics", revenue: 69000, orders: 500 },
  { month: "Nov", region: "West",  category: "Electronics", revenue: 84000, orders: 610 },
  { month: "Nov", region: "North", category: "Clothing",    revenue: 52000, orders: 580 },
  { month: "Nov", region: "South", category: "Home",        revenue: 41000, orders: 300 },

  // ── December ─────────────────────────────────────────
  { month: "Dec", region: "North", category: "Electronics", revenue: 112000, orders: 810 },
  { month: "Dec", region: "South", category: "Clothing",    revenue: 64000,  orders: 710 },
  { month: "Dec", region: "East",  category: "Home",        revenue: 48000,  orders: 350 },
  { month: "Dec", region: "West",  category: "Electronics", revenue: 98000,  orders: 720 },
  { month: "Dec", region: "North", category: "Sports",      revenue: 31000,  orders: 370 },
  { month: "Dec", region: "West",  category: "Clothing",    revenue: 57000,  orders: 635 },
];

export const MONTHS = ["Jan","Feb","Mar","Apr","May","Jun","Jul","Aug","Sep","Oct","Nov","Dec"];
export const REGIONS = ["All", "North", "South", "East", "West"];
export const CATEGORIES = ["All", "Electronics", "Clothing", "Home", "Sports"];

export const CAT_COLORS = {
  Electronics: "#00e5ff",
  Clothing:    "#ff6b9d",
  Home:        "#a78bfa",
  Sports:      "#34d399",
};

export const REGION_COLORS = ["#00e5ff", "#a78bfa", "#34d399", "#ff6b9d"];
