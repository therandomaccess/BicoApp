import api from './api';

const adminService = {
  // Sistem İstatistiklerini Getir
  getStats: async () => {
    try {
      const response = await api.get('/admin/stats');
      return response.data.data;
    } catch (error) {
      // Demo modundaysak veya hata varsa mock veri dön
      console.warn('Admin API erişilemedi, mock veri kullanılıyor:', error);
      return {
        totalUsers: 1500, // Mock
        activeJobs: 45,
        completedJobs: 120,
        totalApplications: 350
      };
    }
  },

  // Tüm Kullanıcıları Getir
  getAllUsers: async () => {
    try {
      const response = await api.get('/admin/users');
      return response.data.data;
    } catch (error) {
      console.error('Kullanıcılar getirilemedi:', error);
      // Fallback mock data for demo
      return [
        { id: 1, fullName: 'Ahmet Yılmaz', email: 'ahmet@test.com', role: 'MUSTAHSIL', active: true, location: 'Çayeli' },
        { id: 2, fullName: 'Mehmet Demir', email: 'mehmet@test.com', role: 'ISCI', active: false, location: 'Pazar' },
      ];
    }
  },

  // Kullanıcı Durumunu Değiştir (Ban/Unban)
  toggleUserStatus: async (userId, isActive) => {
    const response = await api.patch(`/admin/users/${userId}/status`, { active: isActive });
    return response.data.data;
  },

  // İlanı Sil (Admin Yetkisiyle)
  deleteJob: async (jobId) => {
    const response = await api.delete(`/admin/jobs/${jobId}`);
    return response.data.data;
  }
};

export default adminService;
