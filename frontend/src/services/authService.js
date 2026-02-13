import api from './api';

/**
 * Kimlik Doğrulama Servisi
 */
const authService = {
  // Giriş yap
  login: async (email, password) => {
    const response = await api.post('/auth/login', { email, password });
    return response.data.data;
  },

  // Kayıt ol
  register: async (userData) => {
    const payload = {
      full_name: userData.fullName,
      email: userData.email,
      phone: userData.phone,
      password: userData.password,
      role: userData.role,
      location: userData.location,
    };
    const response = await api.post('/auth/register', payload);
    return response.data.data;
  },

  // Mevcut kullanıcıyı doğrula
  getMe: async () => {
    const response = await api.get('/auth/me');
    return response.data.data;
  }
};

export default authService;
