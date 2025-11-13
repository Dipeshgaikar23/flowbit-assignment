import React from 'react';
import { formatCurrency, formatDate } from '../../utils/formatters';

const RecentInvoicesTable = ({ invoices }) => {
  return (
    <div className="bg-white rounded-xl p-6 border border-gray-100 shadow-card">
      <div className="mb-4">
        <h3 className="text-sm font-semibold text-gray-900 mb-1">
          Recent Invoices
        </h3>
        <p className="text-xs text-gray-500">Latest invoices by vendor.</p>
      </div>
      <div className="overflow-hidden">
        <table className="w-full">
          <thead>
            <tr className="border-b border-gray-200">
              <th className="text-left py-2.5 text-xs font-semibold text-gray-600">
                Vendor
              </th>
              <th className="text-right py-2.5 text-xs font-semibold text-gray-600">
                Amount
              </th>
            </tr>
          </thead>
          <tbody>
            {invoices.length === 0 ? (
              <tr>
                <td colSpan="2" className="text-center py-4 text-sm text-gray-500">
                  No invoices found
                </td>
              </tr>
            ) : (
              invoices.map((invoice, idx) => (
                <tr key={idx} className="border-b border-gray-100">
                  <td className="py-3">
                    <div className="text-xs font-medium text-gray-900 truncate">
                      {invoice.vendor.name}
                    </div>
                    <div className="text-xs text-gray-500 mt-0.5">
                      {formatDate(invoice.issueDate)}
                    </div>
                  </td>
                  <td className="py-3 text-right text-xs font-semibold text-gray-900">
                    {formatCurrency(invoice.totalAmount)}
                  </td>
                </tr>
              ))
            )}
          </tbody>
        </table>
      </div>
    </div>
  );
};

export default RecentInvoicesTable;