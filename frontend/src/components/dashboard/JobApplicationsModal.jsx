import React, { useState, useEffect } from 'react';
import { useToast } from '../../context/ToastContext';
import applicationService from '../../services/applicationService';
import Modal from '../../components/ui/Modal';
import Button from '../../components/ui/Button';

const JobApplicationsModal = ({ jobId, jobTitle, isOpen, onClose }) => {
  const { toast } = useToast();
  const [applications, setApplications] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    if (isOpen && jobId) {
      loadApplications();
    }
  }, [isOpen, jobId]);

  const loadApplications = async () => {
    setLoading(true);
    try {
      const response = await applicationService.getJobApplications(jobId);
      setApplications(response || []); 
    } catch (error) {
      console.error('Başvurular yüklenirken hata:', error);
      toast.error('Başvurular yüklenemedi');
    } finally {
      setLoading(false);
    }
  };

  const handleStatusUpdate = async (appId, newStatus) => {
    try {
      await applicationService.updateStatus(appId, newStatus);
      
      setApplications(prev => prev.map(app => 
        app.id === appId ? { ...app, status: newStatus } : app
      ));
      
      const message = newStatus === 'ACCEPTED' ? 'Başvuru onaylandı ✅' : 'Başvuru reddedildi ❌';
      toast.success(message);
    } catch (error) {
      console.error('Güncelleme hatası:', error);
      toast.error('İşlem başarısız');
    }
  };

  const getStatusBadge = (status) => {
    switch (status) {
      case 'ACCEPTED':
        return <span className="bg-tea-100 text-tea-700 px-3 py-1 rounded-full text-xs font-bold">Onaylandı</span>;
      case 'REJECTED':
        return <span className="bg-red-100 text-red-700 px-3 py-1 rounded-full text-xs font-bold">Reddedildi</span>;
      default:
        return <span className="bg-amber-100 text-amber-700 px-3 py-1 rounded-full text-xs font-bold">Bekliyor</span>;
    }
  };

  return (
    <Modal isOpen={isOpen} onClose={onClose} title={`Başvurular: ${jobTitle}`}>
      <div className="min-h-[300px] max-h-[60vh] overflow-y-auto pr-2">
        {loading ? (
          <div className="flex justify-center py-10">
            <div className="animate-spin rounded-full h-8 w-8 border-b-2 border-tea-600"></div>
          </div>
        ) : applications.length === 0 ? (
          <div className="text-center py-12 border-2 border-dashed border-gray-100 rounded-xl">
            <div className="text-4xl mb-3">📭</div>
            <p className="text-gray-500">Henüz başvuru yok.</p>
          </div>
        ) : (
          <div className="space-y-4">
            {applications.map((app) => (
              <div 
                key={app.id} 
                className="bg-white border border-gray-100 p-4 rounded-xl shadow-sm hover:shadow-md transition-shadow flex flex-col sm:flex-row justify-between items-start sm:items-center gap-4"
              >
                <div>
                  <div className="flex items-center gap-2 mb-1">
                    <h4 className="font-bold text-gray-900 text-lg">{app.applicant_name}</h4>
                    {app.applicant_rating && (
                      <span className="text-xs bg-amber-50 text-amber-600 px-2 py-0.5 rounded border border-amber-100">
                        ⭐ {app.applicant_rating.toFixed(1)}
                      </span>
                    )}
                  </div>
                  
                  <div className="text-sm text-gray-500 flex items-center gap-2 mb-2">
                    <span>📍 {app.applicant_location || 'Konum belirtilmemiş'}</span>
                    <span>•</span>
                    <span>{new Date(app.created_at).toLocaleDateString('tr-TR')}</span>
                  </div>

                  {app.message && (
                    <div className="bg-gray-50 p-3 rounded-lg text-sm text-gray-700 italic border-l-4 border-tea-200">
                      "{app.message}"
                    </div>
                  )}
                </div>

                <div className="flex flex-col items-end gap-3 min-w-[140px]">
                  {getStatusBadge(app.status)}
                  
                  {app.status === 'PENDING' && (
                    <div className="flex gap-2 w-full">
                      <Button 
                        size="sm" 
                        variant="danger" // Kırmızı buton için varsayım
                        className="flex-1 bg-red-50 text-red-600 hover:bg-red-100 border-red-200"
                        onClick={() => handleStatusUpdate(app.id, 'REJECTED')}
                      >
                        Reddet
                      </Button>
                      <Button 
                        size="sm" 
                        className="flex-1 bg-tea-50 text-tea-600 hover:bg-tea-100 border-tea-200"
                        onClick={() => handleStatusUpdate(app.id, 'ACCEPTED')}
                      >
                        Onayla
                      </Button>
                    </div>
                  )}
                </div>
              </div>
            ))}
          </div>
        )}
      </div>
    </Modal>
  );
};

export default JobApplicationsModal;
