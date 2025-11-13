import React from 'react';
import { TrendingUp, TrendingDown } from 'lucide-react';

const StatCard = ({ title, value, subtitle, trend, icon: Icon }) => {
  const isPositive = trend && trend.startsWith('+');

  return (
    <div className="bg-white rounded-xl p-6 border border-gray-100 shadow-card">
      <div className="flex justify-between items-start mb-2">
        <p className="text-xs font-semibold text-gray-500 uppercase tracking-wide">
          {title}
        </p>
        {subtitle && (
          <span className="text-xs text-gray-400 font-medium">{subtitle}</span>
        )}
      </div>
      <div className="flex items-end justify-between mt-4">
        <div>
          <h2 className="text-2xl font-bold text-gray-900">{value}</h2>
          {trend && (
            <p className={`text-xs flex items-center mt-2 ${isPositive ? 'text-green-600' : 'text-red-600'}`}>
              {isPositive ? (
                <TrendingUp className="w-3 h-3 mr-1" />
              ) : (
                <TrendingDown className="w-3 h-3 mr-1" />
              )}
              {trend}
            </p>
          )}
        </div>
        {Icon && (
          <div className={`mb-2 ${isPositive ? 'text-green-500' : 'text-blue-500'}`}>
            <svg className="w-16 h-10" viewBox="0 0 64 40" fill="none">
              <path
                d={isPositive
                  ? 'M0 35 L10 28 L20 30 L30 22 L40 18 L50 12 L64 8'
                  : 'M0 20 L10 18 L20 22 L30 20 L40 16 L50 14 L64 12'}
                stroke="currentColor"
                strokeWidth="2.5"
                fill="none"
              />
            </svg>
          </div>
        )}
      </div>
    </div>
  );
};

export default StatCard;