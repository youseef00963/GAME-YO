import axios from 'axios';

// إعداد الـ base URL للـ API
const API_BASE_URL = 'http://localhost:8000/api';

// إنشاء instance من axios
const api = axios.create({
  baseURL: API_BASE_URL,
  headers: {
    'Content-Type': 'application/json',
    'Accept': 'application/json',
  },
});

// إضافة interceptor للـ requests لإضافة token
api.interceptors.request.use(
  (config) => {
    const token = localStorage.getItem('auth_token');
    if (token) {
      config.headers.Authorization = `Bearer ${token}`;
    }
    return config;
  },
  (error) => Promise.reject(error)
);

// إضافة interceptor للـ responses للتعامل مع الأخطاء
api.interceptors.response.use(
  (response) => response,
  (error) => {
    if (error.response?.status === 401) {
      localStorage.removeItem('auth_token');
      localStorage.removeItem('user_data');
      window.location.href = '/login';
    }
    return Promise.reject(error);
  }
);

// خدمات المصادقة
export const authAPI = {
  login: async (credentials) => (await api.post('/auth/login', credentials)).data,
  register: async (userData) => (await api.post('/auth/register', userData)).data,
  logout: async () => (await api.post('/auth/logout')).data,
  getUser: async () => (await api.get('/auth/user')).data,
  updateProfile: async (userData) => (await api.put('/auth/profile', userData)).data,
};

// خدمات المنتجات
export const productsAPI = {
  getAll: async (params = {}) => (await api.get('/products', { params })).data,
  getById: async (id) => (await api.get(`/products/${id}`)).data,
  getCategories: async () => (await api.get('/products/categories')).data,
  create: async (productData) => (await api.post('/products', productData)).data,
  update: async (id, productData) => (await api.put(`/products/${id}`, productData)).data,
  delete: async (id) => (await api.delete(`/products/${id}`)).data,
};

// خدمات الطلبات
export const ordersAPI = {
  getAll: async (params = {}) => (await api.get('/orders', { params })).data,
  getById: async (id) => (await api.get(`/orders/${id}`)).data,
  create: async (orderData) => (await api.post('/orders', orderData)).data,
  update: async (id, orderData) => (await api.put(`/orders/${id}`, orderData)).data,
  delete: async (id) => (await api.delete(`/orders/${id}`)).data,
  getStatistics: async () => (await api.get('/orders/statistics')).data,
  updateStatus: async (orderId, payload) => (await api.put(`/orders/${orderId}`, payload)).data,
};

// خدمات المدفوعات
export const paymentsAPI = {
  getAll: async (params = {}) => (await api.get('/payments', { params })).data,
  getById: async (id) => (await api.get(`/payments/${id}`)).data,
  create: async (paymentData) => (await api.post('/payments', paymentData)).data,
  update: async (id, paymentData) => (await api.put(`/payments/${id}`, paymentData)).data,
  delete: async (id) => (await api.delete(`/payments/${id}`)).data,
  getStatistics: async () => (await api.get('/payments/statistics')).data,
};

// خدمات لوحة التحكم
export const dashboardAPI = {
  getStats: async () => (await api.get('/dashboard/stats')).data,
  getRecentOrders: async (limit = 10) => (await api.get('/dashboard/recent-orders', { params: { limit } })).data,
  getTopProducts: async (limit = 10) => (await api.get('/dashboard/top-products', { params: { limit } })).data,
  getRevenueChart: async (period = 'week') => (await api.get('/dashboard/revenue-chart', { params: { period } })).data,
};

// خدمات المستخدمين
export const usersAPI = {
  getAll: async (params = {}) => (await api.get('/users', { params })).data,
  getById: async (id) => (await api.get(`/users/${id}`)).data,
  create: async (userData) => (await api.post('/users', userData)).data,
  update: async (id, userData) => (await api.put(`/users/${id}`, userData)).data,
  delete: async (id) => (await api.delete(`/users/${id}`)).data,
  sendNotification: async (userId, message) => (await api.post(`/users/${userId}/notify`, { message })).data,
};

export default api;
