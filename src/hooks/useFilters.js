import { useState, useMemo } from 'react';
import { RAW_DATA, MONTHS } from '../data/salesData';
import {
  filterData,
  aggregateByMonth,
  aggregateByCategory,
  aggregateByRegion,
  computeKPIs,
  fmtPct,
} from '../utils/dataUtils';

/**
 * Central state + derived data for the dashboard.
 * Keeps App.jsx clean — all filter logic lives here.
 */
export function useFilters() {
  const [region, setRegion]     = useState('All');
  const [category, setCategory] = useState('All');

  const filtered = useMemo(
    () => filterData(RAW_DATA, region, category),
    [region, category]
  );

  const kpis       = useMemo(() => computeKPIs(filtered), [filtered]);
  const byMonth    = useMemo(() => aggregateByMonth(filtered, MONTHS), [filtered]);
  const byCategory = useMemo(() => aggregateByCategory(filtered), [filtered]);
  const byRegion   = useMemo(() => aggregateByRegion(filtered), [filtered]);

  // Month-over-month revenue change (Nov → Dec as the "latest" pair)
  const momChange = useMemo(() => {
    const nov = filtered.filter((d) => d.month === 'Nov').reduce((s, d) => s + d.revenue, 0);
    const dec = filtered.filter((d) => d.month === 'Dec').reduce((s, d) => s + d.revenue, 0);
    return fmtPct(dec, nov);
  }, [filtered]);

  return {
    // Filter state
    region, setRegion,
    category, setCategory,
    // Derived
    filtered,
    kpis,
    byMonth,
    byCategory,
    byRegion,
    momChange,
  };
}
