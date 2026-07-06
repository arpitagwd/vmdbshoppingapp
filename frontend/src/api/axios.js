import axios from 'axios';

// Central axios instance. Base URL "/api" works with the Vite dev proxy
// and with same-origin deployment behind a reverse proxy (e.g. Nginx).
const API = axios.create({
  baseURL: '/api',
});

// Attach token automatically if user is logged in
API.interceptors.request.use((config) => {
  const userInfo = localStorage.getItem('userInfo');
  if (userInfo) {
    const { token } = JSON.parse(userInfo);
    if (token) {
      config.headers.Authorization = `Bearer ${token}`;
    }
  }
  return config;
});

export default API;
