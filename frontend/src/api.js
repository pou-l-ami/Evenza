import axios from 'axios';

// Get API base URL from .env (fallback to localhost if not set)
const API_BASE = import.meta.env.VITE_API_URL || "http://localhost:5000/api";

// Create axios instance
export const api = axios.create({
  baseURL: API_BASE,
  headers: { 'Content-Type': 'application/json' },
});

// Endpoint helpers
export const postEvent = (payload) => api.post('/events', payload);
export const getProducts = (params) => api.get('/products', { params });
export const postRecommendations = (payload) => api.post('/recommendations', payload);
export const postCheckout = (payload) => api.post('/checkout', payload);
