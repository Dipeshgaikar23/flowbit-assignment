import React from 'react';
import { formatCurrency } from '../../utils/formatters';

const TopVendorsChart = ({ data }) => {
  const maxSpend = data[0]?.totalSpend || 1;

  const vendorData = data.map((vendor) => ({
    name: vendor.name,
    percentage: Math.round((vendor.totalSpend / maxSpend) * 100),
    amount: vendor.totalSpend,
  }));

  const colors = [
    'bg-blue-900',
    'bg-purple-300',
    'bg-purple-400',
    'bg-purple-500',
    'bg-purple-400',
    'bg-purple-300',
  ];

  return (
    <div className="bg-white rounded-xl p-6 border border-gray-100 shadow-card">
      <div className="mb-4">
        <h3 className="text-sm font-semibold text-gray-900 mb-1">
          Spend by Vendor (Top 6)
        </h3>
        <p className="text-xs text-gray-500">Vendor spend distribution.</p>
      </div>
      <div className="flex flex-col gap-3 mb-4">
        {vendorData.map((vendor, idx) => (
          <div key={idx}>
            <div className="flex justify-between items-center mb-1.5">
              <span className="text-xs text-gray-600 font-medium truncate pr-2">
                {vendor.name}
              </span>
              <span className="text-xs font-semibold text-gray-900 whitespace-nowrap">
                {formatCurrency(vendor.amount)}
              </span>
            </div>
            <div className="w-full bg-gray-100 rounded-full h-2.5">
              <div
                className={`h-2.5 rounded-full transition-base ${colors[idx]}`}
                style={{ width: `${vendor.percentage}%` }}
              ></div>
            </div>
          </div>
        ))}
      </div>
      <div className="flex justify-between text-xs text-gray-400 font-medium pt-2 border-t border-gray-100">
        <span>0%</span>
        <span>50%</span>
        <span>100%</span>
      </div>
    </div>
  );
};

export default TopVendorsChart;