import React from 'react';
import { PieChart, Pie, Cell, ResponsiveContainer } from 'recharts';
import { formatCurrency } from '../../utils/formatters';
import { CATEGORY_COLORS } from '../../utils/constants';

const CategorySpendChart = ({ data }) => {
  const chartData = data.map((item, index) => ({
    name: item.category,
    value: item.spend,
    color: CATEGORY_COLORS[index % CATEGORY_COLORS.length],
  }));

  return (
    <div className="bg-white rounded-xl p-6 border border-gray-100 shadow-card">
      <div className="mb-4">
        <h3 className="text-sm font-semibold text-gray-900 mb-1">
          Spend by Category
        </h3>
        <p className="text-xs text-gray-500">Distribution across categories.</p>
      </div>
      <div className="flex items-center justify-center mb-6">
        <div className="relative">
          <ResponsiveContainer width={200} height={200}>
            <PieChart>
              <Pie
                data={chartData}
                cx="50%"
                cy="50%"
                innerRadius={65}
                outerRadius={90}
                paddingAngle={3}
                dataKey="value"
              >
                {chartData.map((entry, index) => (
                  <Cell key={`cell-${index}`} fill={entry.color} />
                ))}
              </Pie>
            </PieChart>
          </ResponsiveContainer>
          <div className="absolute inset-0 flex items-center justify-center">
            <div className="flex items-center gap-1.5">
              <div className="w-5 h-5 bg-blue-600 rounded flex items-center justify-center">
                <span className="text-white text-xs">⚡</span>
              </div>
              <span className="text-xs font-semibold text-gray-900">Flowbit</span>
            </div>
          </div>
        </div>
      </div>
      <div className="flex flex-col gap-2.5">
        {chartData.map((cat, idx) => (
          <div key={idx} className="flex justify-between items-center">
            <div className="flex items-center">
              <div
                className="w-3 h-3 rounded-full mr-2.5"
                style={{ backgroundColor: cat.color }}
              ></div>
              <span className="text-xs text-gray-700 font-medium">{cat.name}</span>
            </div>
            <span className="text-xs font-semibold text-gray-900">
              {formatCurrency(cat.value)}
            </span>
          </div>
        ))}
      </div>
    </div>
  );
};

export default CategorySpendChart;