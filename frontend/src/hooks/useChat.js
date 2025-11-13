import { useState } from 'react';
import { chatWithData } from '../services/api';

export const useChat = () => {
  const [messages, setMessages] = useState([]);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState(null);

  const sendMessage = async (query) => {
    if (!query.trim()) return;

    setLoading(true);
    setError(null);

    try {
      const response = await chatWithData(query);

      const newMessage = {
        id: Date.now(),
        question: query,
        sql: response.data.sql || '',
        data: response.data.data || [],
        error: response.data.error || null,
        timestamp: new Date(),
      };

      setMessages((prev) => [...prev, newMessage]);
    } catch (err) {
      console.error('Error sending message:', err);
      setError('Failed to process your query. Please try again.');
      
      const errorMessage = {
        id: Date.now(),
        question: query,
        sql: '',
        data: [],
        error: 'Failed to process query',
        timestamp: new Date(),
      };

      setMessages((prev) => [...prev, errorMessage]);
    } finally {
      setLoading(false);
    }
  };

  const clearMessages = () => {
    setMessages([]);
    setError(null);
  };

  return { messages, loading, error, sendMessage, clearMessages };
};