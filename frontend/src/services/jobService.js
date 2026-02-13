import api from './api';

/**
 * İş İlanları Servisi
 * Backend ile olan tüm job-related iletişimi yönetir.
 */
const jobService = {
  // Açık ilanları listele
  getOpenJobs: async (params) => {
    const response = await api.get('/jobs', { params });
    return response.data.data;
  },

  // İlan ara
  searchJobs: async (params) => {
    const response = await api.get('/jobs/search', { params });
    return response.data.data;
  },

  // İlan detayı
  getJobById: async (id) => {
    const response = await api.get(`/jobs/${id}`);
    return response.data.data;
  },

  // Kendi ilanlarımı listele (Müstahsil)
  getMyJobs: async () => {
    const response = await api.get('/jobs/my');
    return response.data.data;
  },

  // Yeni ilan oluştur
  createJob: async (jobData) => {
    const response = await api.post('/jobs', jobData);
    return response.data.data;
  },

  // İlan durumunu güncelle
  updateJobStatus: async (id, status) => {
    const response = await api.patch(`/jobs/${id}/status`, null, {
      params: { status }
    });
    return response.data.data;
  },

  // İlan sil
  deleteJob: async (id) => {
    const response = await api.delete(`/jobs/${id}`);
    return response.data.data;
  }
};

export default jobService;
