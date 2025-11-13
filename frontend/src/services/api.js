import axios from 'axios';
import { API_ENDPOINTS } from '../utils/constants';

const API_BASE_URL = import.meta.env.VITE_API_URL || 'http://localhost:5000/api';

const apiClient = axios.create({
  baseURL: API_BASE_URL,
  headers: {
    'Content-Type': 'application/json',
  },
  timeout: 10000,
});

// Request interceptor
apiClient.interceptors.request.use(
  (config) => {
    // You can add auth tokens here
    return config;
  },
  (error) => {
    return Promise.reject(error);
  }
);

// Response interceptor
apiClient.interceptors.response.use(
  (response) => {
    return response.data;
  },
  (error) => {
    console.error('API Error:', error);
    return Promise.reject(error);
  }
);

// API Functions
export const fetchStats = async () => {
  return await apiClient.get(API_ENDPOINTS.STATS);
};

export const fetchInvoiceTrends = async () => {
  return await apiClient.get(API_ENDPOINTS.INVOICE_TRENDS);
};

export const fetchTopVendors = async (limit = 10) => {
  return await apiClient.get(`${API_ENDPOINTS.TOP_VENDORS}?limit=${limit}`);
};

export const fetchCategorySpend = async () => {
  return await apiClient.get(API_ENDPOINTS.CATEGORY_SPEND);
};

export const fetchCashOutflow = async () => {
  return await apiClient.get(API_ENDPOINTS.CASH_OUTFLOW);
};

export const fetchInvoices = async (params = {}) => {
  return await apiClient.get(API_ENDPOINTS.INVOICES, { params });
};

export const chatWithData = async (query) => {
  return await apiClient.post(API_ENDPOINTS.CHAT, { query });
};

export default apiClient;