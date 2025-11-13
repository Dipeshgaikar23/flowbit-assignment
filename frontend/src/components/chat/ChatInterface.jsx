import React from 'react';
import { useChat } from '../../hooks/useChat';
import QueryInput from './QueryInput';
import ChatMessage from './ChatMessage';
import { Trash2 } from 'lucide-react';

const ChatInterface = () => {
  const { messages, loading, error, sendMessage, clearMessages } = useChat();

  return (
    <div className="p-8">
      <div className="max-w-5xl mx-auto">
        <div className="flex items-center justify-between mb-6">
          <div>
            <h2 className="text-2xl font-bold text-gray-900">Chat with Data</h2>
            <p className="text-sm text-gray-500 mt-1">
              Ask questions and get insights from your invoice data
            </p>
          </div>
          {messages.length > 0 && (
            <button
              onClick={clearMessages}
              className="flex items-center gap-2 px-4 py-2 text-sm text-red-600 hover:bg-red-50 rounded-lg transition-colors"
            >
              <Trash2 className="w-4 h-4" />
              Clear History
            </button>
          )}
        </div>

        <QueryInput onSubmit={sendMessage} loading={loading} />

        {error && (
          <div className="mb-6 p-4 bg-red-50 border border-red-200 rounded-lg">
            <p className="text-sm text-red-800">{error}</p>
          </div>
        )}

        <div className="space-y-4">
          {messages.length === 0 && (
            <div className="text-center py-12">
              <div className="w-16 h-16 bg-blue-100 rounded-full flex items-center justify-center mx-auto mb-4">
                <span className="text-3xl">💬</span>
              </div>
              <h3 className="text-lg font-semibold text-gray-900 mb-2">
                No messages yet
              </h3>
              <p className="text-sm text-gray-500">
                Start by asking a question about your invoice data
              </p>
            </div>
          )}

          {messages.map((message) => (
            <ChatMessage key={message.id} message={message} />
          ))}
        </div>
      </div>
    </div>
  );
};

export default ChatInterface;