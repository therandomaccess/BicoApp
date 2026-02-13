import axios from 'axios';
import storageService from './storageService';

// Merkezi Axios yapılandırması
const api = axios.create({
  baseURL: import.meta.env.VITE_API_URL || '/api',
  headers: {
    'Content-Type': 'application/json',
  },
});

// Request Interceptor: Token ekle
api.interceptors.request.use(
  (config) => {
    const token = storageService.getToken();
    if (token) {
      config.headers.Authorization = `Bearer ${token}`;
    }
    return config;
  },
  (error) => Promise.reject(error)
);

// Response Interceptor: Hata yönetimi
api.interceptors.response.use(
  (response) => response,
  (error) => {
    // 401: Unauthorized -> Token geçersiz/süresi dolmuş, logout yap
    if (error.response && error.response.status === 401) {
      // Mevcut sayfada login değilse logout yap
      if (!window.location.pathname.includes('/login')) {
        storageService.clearAuth();
        window.location.href = '/login';
      }
    }
    return Promise.reject(error);
  }
);

export default api;
