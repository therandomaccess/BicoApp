import api from './api';

const userService = {
  // Profil Güncelle
  updateProfile: async (data) => {
    const response = await api.put('/users/me', data);
    return response.data.data;
  },

  // Şifre Değiştir
  changePassword: async (data) => {
    const response = await api.put('/users/me/password', {
      current_password: data.currentPassword,
      new_password: data.newPassword
    });
    return response.data.data;
  },

  // Şifremi Unuttum (Email Gönder)
  forgotPassword: async (email) => {
    const response = await api.post('/users/forgot-password', null, {
      params: { email }
    });
    return response.data.data;
  },

  // Şifre Sıfırla (Token ve Yeni Şifre)
  resetPassword: async (token, newPassword) => {
    const response = await api.post('/users/reset-password', null, {
      params: { token, newPassword }
    });
    return response.data.data;
  }
};

export default userService;
