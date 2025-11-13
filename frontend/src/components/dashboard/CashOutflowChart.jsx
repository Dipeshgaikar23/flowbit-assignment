import React from 'react';
import {
  BarChart,
  Bar,
  XAxis,
  YAxis,
  CartesianGrid,
  Tooltip,
  ResponsiveContainer,
} from 'recharts';
import { formatCurrency } from '../../utils/formatters';

const CashOutflowChart = ({ data }) => {
  return (
    <div className="bg-white rounded-xl p-6 border border-gray-100 shadow-card">
      <div className="mb-4">
        <h3 className="text-sm font-semibold text-gray-900 mb-1">
          Cash Outflow Forecast
        </h3>
        <p className="text-xs text-gray-500">Expected payment obligations.</p>
      </div>
      <ResponsiveContainer width="100%" height={220}>
        <BarChart data={data} margin={{ top: 5, right: 5, left: -20, bottom: 5 }}>
          <CartesianGrid strokeDasharray="0" stroke="#f0f0f0" vertical={false} />
          <XAxis
            dataKey="month"
            tick={{ fontSize: 10, fill: '#9ca3af' }}
            axisLine={{ stroke: '#e5e7eb' }}
            tickLine={false}
          />
          <YAxis
            tick={{ fontSize: 10, fill: '#9ca3af' }}
            axisLine={{ stroke: '#e5e7eb' }}
            tickLine={false}
          />
          <Tooltip formatter={(value) => formatCurrency(value)} />
          <Bar dataKey="amount" fill="#1e3a8a" radius={[6, 6, 0, 0]} barSize={40} />
        </BarChart>
      </ResponsiveContainer>
    </div>
  );
};

export default CashOutflowChart;