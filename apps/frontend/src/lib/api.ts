import axios from 'axios';
import { useAuthStore } from '@/store/authStore';

const isProduction = process.env.NODE_ENV === 'production';
const defaultBaseURL = isProduction 
  ? 'https://vardhmaan-online-erp-backend.vercel.app/api' 
  : 'http://localhost:5000/api';

const api = axios.create({
  baseURL: process.env.NEXT_PUBLIC_API_URL || defaultBaseURL,
});

api.interceptors.request.use((config) => {
  const user = useAuthStore.getState().user;
  if (user?.token) {
    config.headers.Authorization = `Bearer ${user.token}`;
  }
  return config;
});

api.interceptors.response.use(
  (response) => response,
  (error) => {
    if (error.response?.status === 401) {
      useAuthStore.getState().logout();
      if (typeof window !== 'undefined') {
        window.location.href = '/login';
      }
    }
    return Promise.reject(error);
  }
);

export default api;
