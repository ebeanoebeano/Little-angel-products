import axios, { AxiosResponse } from 'axios';

// Get base URL from environment or default to localhost
const API_BASE_URL = 'https://custom-ecommerce-backend.vercel.app/api';

// Create axios instance
const api = axios.create({
  baseURL: API_BASE_URL,
  timeout: 30000,
});

// Request interceptor to add auth token
api.interceptors.request.use(
  (config) => {
    const token = localStorage.getItem('app_token');
    if (token) {
      config.headers.Authorization = `Bearer ${token}`;
    }
    return config;
  },
  (error) => Promise.reject(error)
);

// Response interceptor for error handling
api.interceptors.response.use(
  (response: AxiosResponse) => response,
  (error) => {
    if (error.response?.status === 401) {
      // Clear token and redirect to login
      localStorage.removeItem('app_token');
      window.location.href = '/auth/login';
    }
    return Promise.reject(error);
  }
);

// Generic API wrapper
export const apiFetch = {
  get: <T>(url: string) => api.get<T>(url).then(res => res.data),
  post: <T>(url: string, data?: any) => api.post<T>(url, data).then(res => res.data),
  put: <T>(url: string, data?: any) => api.put<T>(url, data).then(res => res.data),
  patch: <T>(url: string, data?: any) => api.patch<T>(url, data).then(res => res.data),
  delete: <T>(url: string) => api.delete<T>(url).then(res => res.data),
  postFormData: <T>(url: string, formData: FormData) => 
    api.post<T>(url, formData, {
      headers: { 'Content-Type': 'multipart/form-data' }
    }).then(res => res.data),
  patchFormData: <T>(url: string, formData: FormData) =>
    api.patch<T>(url, formData, {
      headers: { 'Content-Type': 'multipart/form-data' }
    }).then(res => res.data),
};

export default api;
