import React from 'react';
import { useDashboardData } from '../../hooks/useDashboardData';
import StatCard from '../dashboard/StatCard';
import InvoiceTrendsChart from '../dashboard/InvoiceTrendsChart';
import TopVendorsChart from '../dashboard/TopVendorsChart';
import CategorySpendChart from '../dashboard/CategorySpentChart';
import CashOutflowChart from '../dashboard/CashOutFlowChart';
import RecentInvoicesTable from '../dashboard/RecentInvoicesTable';
import Loader from '../common/loader';
import ErrorMessage from '../common/ErrorMessege';
import { formatCurrency, formatNumber } from '../../utils/formatters';

const Dashboard = () => {
  const { data, loading, error, refetch } = useDashboardData();

  if (loading) {
    return <Loader message="Loading dashboard data..." />;
  }

  if (error) {
    return <ErrorMessage message={error} onRetry={refetch} />;
  }

  const { stats, trends, vendors, categories, outflow, recentInvoices } = data;

  return (
    <div className="p-8">
      {/* Top Metrics */}
      <div className="grid grid-cols-4 gap-5 mb-6">
        <StatCard
          title="Total Spend"
          value={formatCurrency(stats?.totalSpend || 0)}
          subtitle="YTD"
          trend="+8.2%"
        />
        <StatCard
          title="Total Invoices Processed"
          value={formatNumber(stats?.totalInvoices || 0)}
          trend="+8.2%"
        />
        <StatCard
          title="Documents Uploaded"
          value={formatNumber(stats?.documentsUploaded || 0)}
          subtitle="Total"
          trend="+6.3%"
        />
        <StatCard
          title="Average Invoice Value"
          value={formatCurrency(stats?.avgInvoiceValue || 0)}
          trend="+6.3%"
        />
      </div>

      {/* Charts Row */}
      <div className="grid grid-cols-3 gap-5 mb-6">
        <InvoiceTrendsChart data={trends} />
        <TopVendorsChart data={vendors} />
      </div>

      {/* Bottom Row */}
      <div className="grid grid-cols-3 gap-5">
        <CategorySpendChart data={categories} />
        <CashOutflowChart data={outflow} />
        <RecentInvoicesTable invoices={recentInvoices} />
      </div>
    </div>
  );
};

export default Dashboard;