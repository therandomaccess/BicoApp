import api from './api';

/**
 * Başvuru Servisi
 */
const applicationService = {
  // İlana başvur
  applyToJob: async (jobId, message) => {
    const response = await api.post(`/applications/job/${jobId}`, { message });
    return response.data.data;
  },

  // Kendi başvurularım
  getMyApplications: async () => {
    const response = await api.get('/applications/my');
    return response.data.data;
  },

  // İlana gelen başvurular
  getJobApplications: async (jobId) => {
    const response = await api.get(`/applications/job/${jobId}`);
    return response.data.data;
  },

  // Başvuru durumu güncelle (Kabul/Red)
  updateStatus: async (applicationId, status) => {
    const response = await api.put(`/applications/${applicationId}/status`, null, {
      params: { status }
    });
    return response.data.data;
  },

  // Başvuruyu geri çek
  withdrawApplication: async (applicationId) => {
    const response = await api.delete(`/applications/${applicationId}`);
    return response.data.data;
  }
};

export default applicationService;
