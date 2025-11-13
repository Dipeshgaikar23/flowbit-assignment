import { useState, useEffect } from 'react';
import {
  fetchStats,
  fetchInvoiceTrends,
  fetchTopVendors,
  fetchCategorySpend,
  fetchCashOutflow,
  fetchInvoices,
} from '../services/api';

export const useDashboardData = () => {
  const [data, setData] = useState({
    stats: null,
    trends: [],
    vendors: [],
    categories: [],
    outflow: [],
    recentInvoices: [],
  });
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);

  useEffect(() => {
    loadDashboardData();
  }, []);

  const loadDashboardData = async () => {
    try {
      setLoading(true);
      setError(null);

      const [stats, trends, vendors, categories, outflow, invoices] = await Promise.all([
        fetchStats(),
        fetchInvoiceTrends(),
        fetchTopVendors(6),
        fetchCategorySpend(),
        fetchCashOutflow(),
        fetchInvoices({ limit: 6 }),
      ]);

      setData({
        stats: stats.data,
        trends: trends.data,
        vendors: vendors.data,
        categories: categories.data,
        outflow: outflow.data,
        recentInvoices: invoices.data.invoices,
      });
    } catch (err) {
      console.error('Error loading dashboard data:', err);
      setError('Failed to load dashboard data. Please try again.');
    } finally {
      setLoading(false);
    }
  };

  return { data, loading, error, refetch: loadDashboardData };
};