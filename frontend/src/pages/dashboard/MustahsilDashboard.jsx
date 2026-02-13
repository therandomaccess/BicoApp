import React, { useState, useEffect } from 'react';
import { useTranslation } from 'react-i18next';
import { useAuth } from '../../context/AuthContext';
import { useToast } from '../../context/ToastContext';
import jobService from '../../services/jobService';
import Button from '../../components/ui/Button';
import ConfirmDialog from '../../components/ui/ConfirmDialog';
import CreateJobModal from '../../components/dashboard/CreateJobModal';
import JobApplicationsModal from '../../components/dashboard/JobApplicationsModal';
import StatsCard from '../../components/dashboard/StatsCard';

const MustahsilDashboard = () => {
  const { t } = useTranslation();
  const { user } = useAuth();
  const { toast } = useToast();
  const [jobs, setJobs] = useState([]);
  const [loading, setLoading] = useState(true);
  
  // Modals State
  const [isCreateModalOpen, setIsCreateModalOpen] = useState(false);
  const [selectedJob, setSelectedJob] = useState(null);
  
  // Delete Confirm Dialog
  const [deleteConfirm, setDeleteConfirm] = useState({ isOpen: false, jobId: null, jobTitle: '' });

  useEffect(() => {
    fetchMyJobs();
  }, []);

  const fetchMyJobs = async () => {
    try {
      const response = await jobService.getMyJobs();
      setJobs(response.content);
    } catch (error) {
      console.error('Error loading jobs:', error);
    } finally {
      setLoading(false);
    }
  };

  const handleDeleteClick = (job) => {
    setDeleteConfirm({ isOpen: true, jobId: job.id, jobTitle: job.title });
  };

  const handleDeleteConfirm = async () => {
    const id = deleteConfirm.jobId;
    try {
      await jobService.deleteJob(id);
      setJobs(jobs.filter(job => job.id !== id));
      toast.success(t('common.success'));
    } catch (error) {
      console.error('Delete failed:', error);
      toast.error(t('common.error'));
    }
  };

  if (loading) {
    return (
      <div className="flex justify-center items-center py-12">
        <div className="animate-spin rounded-full h-8 w-8 border-b-2 border-tea-600"></div>
      </div>
    );
  }

  return (
    <div className="space-y-8 animate-fade-in max-w-5xl mx-auto">
      {/* Header */}
      <div className="bg-gradient-to-r from-tea-50 to-white dark:from-gray-800 dark:to-gray-900 p-8 rounded-3xl shadow-sm border border-tea-100 dark:border-gray-700 flex flex-col md:flex-row justify-between items-center gap-4">
        <div>
          <h1 className="text-3xl font-bold text-gray-900 dark:text-white mb-2">{t('dashboard.hello')}, {user?.fullName} 👋</h1>
          <p className="text-gray-600 dark:text-gray-400 text-lg">{t('dashboard.myJobs')}</p>
        </div>
        <Button 
          onClick={() => setIsCreateModalOpen(true)}
          className="shadow-lg shadow-tea-200 hover:shadow-xl hover:translate-y-[-2px] transition-all py-3 px-6 text-lg"
        >
          <span className="mr-2">📝</span> {t('dashboard.createJob')}
        </Button>
      </div>

      {/* Stats Grid */}
      <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
        <StatsCard 
          title={t('dashboard.activeJobs')} 
          value={jobs.filter(j => j.status === 'OPEN').length} 
          icon="📝" 
          color="tea"
          subtitle={t('common.active')}
        />
        <StatsCard 
          title={t('dashboard.totalApplications')} 
          value={jobs.reduce((acc, j) => acc + (j.application_count || 0), 0)} 
          icon="📨" 
          color="blue"
          subtitle={t('dashboard.myJobs')}
        />
        <StatsCard 
          title={t('dashboard.pendingApplications')} 
          value={jobs.reduce((acc, j) => acc + (j.pending_count || 0), 0)} 
          icon="⏳" 
          color="amber"
          subtitle={t('common.pending')}
        />
        <StatsCard 
          title={t('dashboard.rating')} 
          value={(user?.rating || 4.5).toFixed(1)} 
          icon="⭐" 
          color="earth"
          subtitle={t('dashboard.rating')}
        />
      </div>

      <div className="space-y-6">
        <h2 className="text-2xl font-bold text-gray-800 dark:text-white flex items-center gap-2">
          <span>📋</span> {t('dashboard.myJobs')} 
          <span className="bg-gray-100 dark:bg-gray-700 text-gray-600 dark:text-gray-300 text-sm py-1 px-3 rounded-full font-medium">{jobs.length}</span>
        </h2>
        
        {jobs.length === 0 ? (
          <div className="text-center py-16 bg-white dark:bg-gray-800 rounded-3xl border-2 border-dashed border-gray-200 dark:border-gray-700 text-gray-400 hover:border-tea-300 transition-colors group cursor-pointer" onClick={() => setIsCreateModalOpen(true)}>
            <div className="text-5xl mb-4 group-hover:scale-110 transition-transform">🌱</div>
            <p className="text-lg">{t('dashboard.noJobs')}</p>
            <p className="text-sm mt-2 font-medium text-tea-600">{t('dashboard.createFirstJob')}</p>
          </div>
        ) : (
          <div className="grid gap-6">
            {jobs.map(job => (
              <div key={job.id} className="bg-white dark:bg-gray-800 p-6 rounded-2xl shadow-sm border border-gray-100 dark:border-gray-700 hover:shadow-md transition-all group">
                <div className="flex flex-col md:flex-row justify-between items-start gap-4">
                  <div className="flex-grow">
                    <div className="flex items-center gap-3 mb-2">
                      <h3 className="text-xl font-bold text-gray-900 dark:text-white group-hover:text-tea-700 transition-colors">{job.title}</h3>
                      <span className={`px-3 py-1 rounded-full text-xs font-bold uppercase tracking-wide ${
                        job.status === 'OPEN' ? 'bg-tea-100 text-tea-700' : 'bg-gray-100 text-gray-600'
                      }`}>
                        {job.status === 'OPEN' ? t('common.active') : t('common.completed')}
                      </span>
                    </div>
                    
                    <p className="text-gray-600 dark:text-gray-400 mb-4 line-clamp-2">{job.description}</p>
                    
                    <div className="flex flex-wrap gap-3">
                      <div className="flex items-center gap-1.5 bg-gray-50 dark:bg-gray-700 px-3 py-1.5 rounded-lg text-sm text-gray-700 dark:text-gray-300 border border-gray-100 dark:border-gray-600">
                        <span>💰</span>
                        <span className="font-semibold">{job.daily_wage} ₺</span>
                        <span className="text-xs text-gray-500">/ {t('jobs.daily')}</span>
                      </div>
                      <div className="flex items-center gap-1.5 bg-gray-50 dark:bg-gray-700 px-3 py-1.5 rounded-lg text-sm text-gray-700 dark:text-gray-300 border border-gray-100 dark:border-gray-600">
                        <span>👥</span>
                        <span className="font-semibold">{job.worker_count}</span>
                      </div>
                      <div className="flex items-center gap-1.5 bg-gray-50 dark:bg-gray-700 px-3 py-1.5 rounded-lg text-sm text-gray-700 dark:text-gray-300 border border-gray-100 dark:border-gray-600">
                        <span>📍</span>
                        <span>{job.location}</span>
                      </div>
                    </div>
                  </div>
                  
                  <div className="flex flex-row md:flex-col gap-3 w-full md:w-auto mt-4 md:mt-0">
                    <Button 
                      onClick={() => setSelectedJob({ id: job.id, title: job.title })}
                      className="whitespace-nowrap bg-tea-50 text-tea-700 hover:bg-tea-100 border border-tea-200 w-full md:w-auto justify-center"
                    >
                      {t('jobs.viewApplications')} ({job.application_count || 0})
                    </Button>
                    <button 
                      onClick={() => handleDeleteClick(job)}
                      className="px-4 py-2 rounded-xl text-red-500 hover:bg-red-50 hover:text-red-700 font-medium text-sm transition-colors border border-transparent hover:border-red-100 w-full md:w-auto"
                    >
                      {t('common.delete')}
                    </button>
                  </div>
                </div>
              </div>
            ))}
          </div>
        )}
      </div>

      {/* Modals */}
      <CreateJobModal 
        isOpen={isCreateModalOpen} 
        onClose={() => setIsCreateModalOpen(false)}
        onSuccess={fetchMyJobs}
      />
      
      <JobApplicationsModal
        isOpen={!!selectedJob}
        onClose={() => setSelectedJob(null)}
        jobId={selectedJob?.id}
        jobTitle={selectedJob?.title}
      />

      {/* Delete Confirm Dialog */}
      <ConfirmDialog
        isOpen={deleteConfirm.isOpen}
        onClose={() => setDeleteConfirm({ isOpen: false, jobId: null, jobTitle: '' })}
        onConfirm={handleDeleteConfirm}
        title={t('common.confirm')}
        message={`"${deleteConfirm.jobTitle}" - ${t('common.delete')}?`}
        confirmText={t('common.yes')}
        cancelText={t('common.cancel')}
        variant="danger"
      />
    </div>
  );
};

export default MustahsilDashboard;
