import React from 'react';
import {
  LineChart,
  Line,
  XAxis,
  YAxis,
  CartesianGrid,
  Tooltip,
  ResponsiveContainer,
} from 'recharts';
import { formatCurrency, formatShortDate } from '../../utils/formatters';

const InvoiceTrendsChart = ({ data }) => {
  const chartData = data.map((item) => ({
    month: formatShortDate(item.month),
    invoiceCount: item.count,
    totalSpend: item.value / 1000,
  }));

  return (
    <div className="col-span-2 bg-white rounded-xl p-6 border border-gray-100 shadow-card">
      <div className="mb-4">
        <h3 className="text-sm font-semibold text-gray-900 mb-1">
          Invoice Volume + Value Trend
        </h3>
        <p className="text-xs text-gray-500">
          Invoice count and total spend over months.
        </p>
      </div>
      <div className="mb-4 flex items-center justify-between">
        <div className="flex items-center gap-4">
          <div className="flex items-center text-xs text-gray-600">
            <div className="w-3 h-0.5 bg-blue-900 mr-2"></div>
            Invoice count
          </div>
          <div className="flex items-center text-xs text-gray-600">
            <div className="w-3 h-0.5 bg-blue-300 mr-2"></div>
            Total Spend (k€)
          </div>
        </div>
      </div>
      <ResponsiveContainer width="100%" height={240}>
        <LineChart data={chartData} margin={{ top: 5, right: 5, left: -20, bottom: 5 }}>
          <CartesianGrid strokeDasharray="0" stroke="#f0f0f0" vertical={false} />
          <XAxis
            dataKey="month"
            tick={{ fontSize: 11, fill: '#9ca3af' }}
            axisLine={{ stroke: '#e5e7eb' }}
            tickLine={false}
          />
          <YAxis
            tick={{ fontSize: 11, fill: '#9ca3af' }}
            axisLine={{ stroke: '#e5e7eb' }}
            tickLine={false}
          />
          <Tooltip />
          <Line
            type="monotone"
            dataKey="invoiceCount"
            stroke="#1e3a8a"
            strokeWidth={3}
            dot={false}
          />
          <Line
            type="monotone"
            dataKey="totalSpend"
            stroke="#93c5fd"
            strokeWidth={3}
            dot={false}
          />
        </LineChart>
      </ResponsiveContainer>
    </div>
  );
};

export default InvoiceTrendsChart;