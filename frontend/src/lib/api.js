import axios from 'axios';

const API_BASE_URL = import.meta.env.VITE_API_URL || 'http://localhost:8001/api';

const api = axios.create({
  baseURL: API_BASE_URL,
  headers: {
    'Content-Type': 'application/json',
  },
});

// Request interceptor
api.interceptors.request.use((config) => {
  const token = localStorage.getItem('token');
  if (token) {
    config.headers.Authorization = `Bearer ${token}`;
  }
  return config;
});

// Response interceptor
api.interceptors.response.use(
  (response) => response,
  (error) => {
    if (error.response?.status === 401) {
      localStorage.removeItem('token');
      localStorage.removeItem('user');
      window.location.href = '/admin/login';
    }
    return Promise.reject(error);
  }
);

export const authAPI = {
  login: (username, password) => api.post('/auth/login', { username, password }),
  getMe: () => api.get('/auth/me'),
};

export const doctorAPI = {
  getAll: (specialization, search) => 
    api.get('/doctors', { params: { specialization, search } }),
  getById: (id) => api.get(`/doctors/${id}`),
  create: (data) => api.post('/doctors', data),
  update: (id, data) => api.put(`/doctors/${id}`, data),
  delete: (id) => api.delete(`/doctors/${id}`),
  adminGetAll: () => api.get('/admin/doctors'),
};

export const serviceAPI = {
  getAll: (category) => api.get('/services', { params: { category } }),
  create: (data) => api.post('/services', data),
  update: (id, data) => api.put(`/services/${id}`, data),
  delete: (id) => api.delete(`/services/${id}`),
  adminGetAll: () => api.get('/admin/services'),
};

export const articleAPI = {
  getAll: (category, search) => 
    api.get('/articles', { params: { category, search } }),
  getById: (id) => api.get(`/articles/${id}`),
  create: (data) => api.post('/articles', data),
  update: (id, data) => api.put(`/articles/${id}`, data),
  delete: (id) => api.delete(`/articles/${id}`),
  adminGetAll: () => api.get('/admin/articles'),
};

export const faqAPI = {
  getAll: () => api.get('/faq'),
  create: (data) => api.post('/faq', data),
  update: (id, data) => api.put(`/faq/${id}`, data),
  delete: (id) => api.delete(`/faq/${id}`),
  adminGetAll: () => api.get('/admin/faq'),
};

export const galleryAPI = {
  getAll: (category) => api.get('/gallery', { params: { category } }),
  create: (data) => api.post('/gallery', data),
  update: (id, data) => api.put(`/gallery/${id}`, data),
  delete: (id) => api.delete(`/gallery/${id}`),
  adminGetAll: () => api.get('/admin/gallery'),
};

export const contactAPI = {
  get: () => api.get('/contact'),
  update: (data) => api.put('/contact', data),
};

export const csrAPI = {
  getAll: () => api.get('/csr'),
  create: (data) => api.post('/csr', data),
  update: (id, data) => api.put(`/csr/${id}`, data),
  delete: (id) => api.delete(`/csr/${id}`),
};

export const profileAPI = {
  get: () => api.get('/profile'),
  update: (data) => api.put('/profile', data),
};

export const emergencyBannerAPI = {
  get: () => api.get('/emergency-banner'),
  update: (data) => api.put('/emergency-banner', data),
};

export const registrationAPI = {
  create: (data) => api.post('/patient-registration', data),
  getAll: () => api.get('/patient-registrations'),
};

export const statsAPI = {
  getAdminStats: () => api.get('/admin/stats'),
};

export const seedAPI = {
  seed: () => api.post('/seed'),
};

export default api;
