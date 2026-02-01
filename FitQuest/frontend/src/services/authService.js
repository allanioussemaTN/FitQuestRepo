import api from './api';

export const authService = {
  async getCSRFToken() {
    const response = await api.get('/auth/csrf/');
    return response.data.csrfToken;
  },

  async login(username, password) {
    const response = await api.post('/auth/login/', { username, password });
    return response.data;
  },

  async logout() {
    const response = await api.post('/auth/logout/');
    return response.data;
  },

  async getCurrentUser() {
    const response = await api.get('/auth/user/');
    return response.data;
  },
};

export default authService;
