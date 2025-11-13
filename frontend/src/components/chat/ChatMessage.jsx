import React from 'react';
import { AlertCircle } from 'lucide-react';
import { formatDate } from '../../utils/formatters';

const ChatMessage = ({ message }) => {
  return (
    <div className="bg-white rounded-xl p-6 shadow-sm border border-gray-100">
      <div className="mb-4">
        <div className="flex items-start justify-between">
          <h4 className="text-sm font-semibold text-gray-900">
            Q: {message.question}
          </h4>
          <span className="text-xs text-gray-400">
            {formatDate(message.timestamp)}
          </span>
        </div>
      </div>

      {message.error ? (
        <div className="flex items-center gap-2 p-4 bg-red-50 border border-red-200 rounded-lg">
          <AlertCircle className="w-5 h-5 text-red-600" />
          <p className="text-sm text-red-800">{message.error}</p>
        </div>
      ) : (
        <div className="space-y-4">
          {/* SQL Query */}
          {message.sql && (
            <div>
              <p className="text-xs font-medium text-gray-700 mb-2">
                Generated SQL:
              </p>
              <pre className="bg-gray-50 p-3 rounded-lg text-xs overflow-x-auto border border-gray-200">
                <code className="text-gray-800">{message.sql}</code>
              </pre>
            </div>
          )}

          {/* Results */}
          {message.data && message.data.length > 0 && (
            <div>
              <p className="text-xs font-medium text-gray-700 mb-2">
                Results ({message.data.length} rows):
              </p>
              <div className="overflow-auto max-h-96 border border-gray-200 rounded-lg">
                <table className="w-full text-xs">
                  <thead className="bg-gray-50 sticky top-0">
                    <tr>
                      {Object.keys(message.data[0]).map((key) => (
                        <th
                          key={key}
                          className="px-3 py-2 text-left font-semibold text-gray-700 border-b border-gray-200"
                        >
                          {key}
                        </th>
                      ))}
                    </tr>
                  </thead>
                  <tbody>
                    {message.data.map((row, rowIndex) => (
                      <tr
                        key={rowIndex}
                        className="hover:bg-gray-50 border-b border-gray-100"
                      >
                        {Object.values(row).map((value, cellIndex) => (
                          <td
                            key={cellIndex}
                            className="px-3 py-2 text-gray-800"
                          >
                            {typeof value === 'number'
                              ? value.toLocaleString()
                              : String(value)}
                          </td>
                        ))}
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
            </div>
          )}

          {message.data && message.data.length === 0 && !message.error && (
            <div className="p-4 bg-gray-50 border border-gray-200 rounded-lg">
              <p className="text-sm text-gray-600">No results found.</p>
            </div>
          )}
        </div>
      )}
    </div>
  );
};

export default ChatMessage;