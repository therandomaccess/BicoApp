import React, { useState, useEffect } from 'react';
import { useTranslation } from 'react-i18next';
import { useAuth } from '../../context/AuthContext';
import { useToast } from '../../context/ToastContext';
import jobService from '../../services/jobService';
import applicationService from '../../services/applicationService';
import Button from '../../components/ui/Button';
import Input from '../../components/ui/Input';
import Modal from '../../components/ui/Modal';
import ConfirmDialog from '../../components/ui/ConfirmDialog';

const IsciDashboard = () => {
  const { t } = useTranslation();
  const { user } = useAuth();
  const { toast } = useToast();
  const [activeTab, setActiveTab] = useState('jobs');
  const [jobs, setJobs] = useState([]);
  const [myApplications, setMyApplications] = useState([]);
  const [completedJobs, setCompletedJobs] = useState([]);
  const [loading, setLoading] = useState(true);
  
  const [filters, setFilters] = useState({
    location: '',
    minWage: ''
  });

  const [selectedJob, setSelectedJob] = useState(null);
  const [applyMessage, setApplyMessage] = useState('');
  const [isApplying, setIsApplying] = useState(false);
  const [withdrawConfirm, setWithdrawConfirm] = useState({ isOpen: false, appId: null });

  useEffect(() => {
    if (activeTab === 'jobs') {
      fetchJobs();
    } else if (activeTab === 'applications') {
      fetchMyApplications();
    } else if (activeTab === 'history') {
      setLoading(true);
      setTimeout(() => {
        setCompletedJobs([
          {
            id: 101,
            title: 'Çay Toplama - Çayeli Merkez',
            owner_name: 'Ahmet Yılmaz',
            daily_wage: 1500,
            start_date: '2023-05-15',
            end_date: '2023-05-20',
            rating: 5,
            comment: 'Çok çalışkan bir arkadaştı, teşekkürler.',
            total_earnings: 7500
          },
          {
            id: 102,
            title: 'Filiz Çay Hasadı',
            owner_name: 'Mehmet Demir',
            daily_wage: 1400,
            start_date: '2023-06-01',
            end_date: '2023-06-05',
            rating: 4,
            comment: 'İyi iş çıkardı.',
            total_earnings: 5600
          }
        ]);
        setLoading(false);
      }, 500);
    }
  }, [activeTab]);

  const fetchJobs = async () => {
    setLoading(true);
    try {
      const params = {};
      if (filters.location) params.location = filters.location;
      if (filters.minWage) params.minWage = filters.minWage;

      const response = await (Object.keys(params).length > 0 
        ? jobService.searchJobs(params) 
        : jobService.getOpenJobs());
        
      setJobs(response.content || []);
    } catch (error) {
      console.error('Jobs fetch error:', error);
      toast.error(t('common.error'));
    } finally {
      setLoading(false);
    }
  };

  const fetchMyApplications = async () => {
    setLoading(true);
    try {
      const response = await applicationService.getMyApplications();
      setMyApplications(response.content || []);
    } catch (error) {
       console.error('Applications fetch error:', error);
       toast.error(t('common.error'));
    } finally {
      setLoading(false);
    }
  };

  const handleApply = async (e) => {
    e.preventDefault();
    if (!selectedJob) return;
    
    setIsApplying(true);
    try {
      await applicationService.applyToJob(selectedJob.id, applyMessage);
      toast.success(t('common.success'));
      setSelectedJob(null);
      setApplyMessage('');
      setActiveTab('applications');
    } catch (error) {
      console.error('Apply error:', error);
      toast.error(error.response?.data?.message || t('common.error'));
    } finally {
      setIsApplying(false);
    }
  };
  
  const handleWithdrawClick = (appId) => {
    setWithdrawConfirm({ isOpen: true, appId });
  };

  const handleWithdrawConfirm = async () => {
    const appId = withdrawConfirm.appId;
    try {
      await applicationService.withdrawApplication(appId);
      setMyApplications(prev => prev.filter(app => app.id !== appId));
      toast.success(t('common.success'));
    } catch (error) {
      console.error('Withdraw error:', error);
      toast.error(t('common.error'));
    }
  };

  const getStatusBadge = (status) => {
    switch (status) {
      case 'ACCEPTED':
        return <span className="bg-tea-100 text-tea-700 px-3 py-1 rounded-full text-xs font-bold">✅ {t('common.accepted')}</span>;
      case 'REJECTED':
        return <span className="bg-red-100 text-red-700 px-3 py-1 rounded-full text-xs font-bold">❌ {t('common.rejected')}</span>;
      case 'WITHDRAWN':
        return <span className="bg-gray-100 text-gray-500 px-3 py-1 rounded-full text-xs font-bold">🚫 {t('common.cancel')}</span>;
      default:
        return <span className="bg-amber-100 text-amber-700 px-3 py-1 rounded-full text-xs font-bold">⏳ {t('common.pending')}</span>;
    }
  };

  return (
    <div className="space-y-8 animate-fade-in max-w-6xl mx-auto">
      {/* Header & Tabs */}
      <div className="bg-white dark:bg-gray-800 p-8 rounded-3xl shadow-sm border border-gray-100 dark:border-gray-700 flex flex-col md:flex-row justify-between items-center gap-6">
        <div>
          <h1 className="text-3xl font-bold text-gray-900 dark:text-white">{t('dashboard.workerAccount')}</h1>
          <p className="text-gray-500 dark:text-gray-400 text-lg">{t('dashboard.hello')}, {user?.fullName}</p>
        </div>
        {/* Tabs */}
        <div className="flex space-x-4 border-b border-gray-100 dark:border-gray-700 overflow-x-auto">
          <button
            onClick={() => setActiveTab('jobs')}
            className={`pb-4 px-2 text-sm font-medium transition-colors whitespace-nowrap ${
              activeTab === 'jobs'
                ? 'border-b-2 border-tea-600 text-tea-600 dark:text-tea-400'
                : 'text-gray-500 hover:text-gray-700 dark:text-gray-400 dark:hover:text-gray-300'
            }`}
          >
            📋 {t('dashboard.activeJobs')}
          </button>
          <button
            onClick={() => setActiveTab('applications')}
            className={`pb-4 px-2 text-sm font-medium transition-colors whitespace-nowrap ${
              activeTab === 'applications'
                ? 'border-b-2 border-tea-600 text-tea-600 dark:text-tea-400'
                : 'text-gray-500 hover:text-gray-700 dark:text-gray-400 dark:hover:text-gray-300'
            }`}
          >
            📨 {t('dashboard.myApplications')}
          </button>
          <button
            onClick={() => setActiveTab('history')}
            className={`pb-4 px-2 text-sm font-medium transition-colors whitespace-nowrap ${
              activeTab === 'history'
                ? 'border-b-2 border-tea-600 text-tea-600 dark:text-tea-400'
                : 'text-gray-500 hover:text-gray-700 dark:text-gray-400 dark:hover:text-gray-300'
            }`}
          >
            📜 {t('dashboard.completedJobs')}
          </button>
        </div>
      </div>

      {/* Content */}
      <div className="min-h-[400px]">
        {activeTab === 'jobs' ? (
          <div className="space-y-8">
            {/* Filters */}
            <div className="bg-white dark:bg-gray-800 p-6 rounded-2xl shadow-sm border border-gray-100 dark:border-gray-700 flex flex-col lg:flex-row gap-4 items-end">
               <div className="flex-grow w-full">
                 <label className="text-xs font-bold text-gray-400 uppercase tracking-wider ml-1 mb-2 block">{t('auth.location')}</label>
                 <Input 
                   placeholder={t('jobs.searchPlaceholder')} 
                   value={filters.location}
                   onChange={(e) => setFilters({...filters, location: e.target.value})}
                   className="bg-gray-50 dark:bg-gray-700 border-transparent focus:bg-white dark:focus:bg-gray-600"
                 />
               </div>
               <div className="w-full lg:w-48">
                 <label className="text-xs font-bold text-gray-400 uppercase tracking-wider ml-1 mb-2 block">{t('jobs.minWage')}</label>
                 <Input 
                   placeholder="₺ 0" 
                   type="number"
                   value={filters.minWage}
                   onChange={(e) => setFilters({...filters, minWage: e.target.value})}
                   className="bg-gray-50 dark:bg-gray-700 border-transparent focus:bg-white dark:focus:bg-gray-600"
                 />
               </div>
               <Button onClick={fetchJobs} className="h-[52px] px-8 shadow-lg shadow-tea-100">{t('common.filter')}</Button>
            </div>

            {/* Job List */}
            {loading ? (
               <div className="flex justify-center items-center py-20">
                 <div className="animate-spin rounded-full h-10 w-10 border-b-2 border-tea-600"></div>
               </div>
            ) : jobs.length === 0 ? (
               <div className="text-center py-20 bg-white dark:bg-gray-800 rounded-3xl border border-dashed border-gray-300 dark:border-gray-700">
                  <div className="text-5xl mb-4">🏜️</div>
                  <p className="text-gray-500 dark:text-gray-400 text-lg">{t('jobs.noResultsDesc')}</p>
               </div>
            ) : (
              <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
                {jobs.map(job => (
                  <div key={job.id} className="bg-white dark:bg-gray-800 p-8 rounded-3xl shadow-sm border border-gray-100 dark:border-gray-700 hover:shadow-xl hover:translate-y-[-4px] transition-all duration-300 group">
                    <div className="flex justify-between items-start mb-6">
                      <div className="flex-grow pr-4">
                        <h3 className="text-xl font-bold text-gray-900 dark:text-white group-hover:text-tea-700 transition-colors line-clamp-1">{job.title}</h3>
                        <div className="flex items-center gap-2 mt-2">
                          <span className="text-sm font-medium text-gray-600 dark:text-gray-400">{job.owner_name}</span>
                          <span className="text-xs bg-amber-50 dark:bg-amber-900/30 text-amber-600 px-2 py-0.5 rounded border border-amber-100 dark:border-amber-900 font-bold">
                            ⭐ {(job.owner_rating || 0).toFixed(1)}
                          </span>
                        </div>
                      </div>
                      <div className="text-right">
                        <div className="text-2xl font-black text-tea-600">{job.daily_wage} ₺</div>
                        <div className="text-[10px] font-bold text-gray-400 uppercase tracking-widest mt-1">{t('jobs.daily')}</div>
                      </div>
                    </div>
                    
                    <p className="text-gray-600 dark:text-gray-400 text-sm mb-6 line-clamp-2 leading-relaxed">{job.description}</p>
                    
                    <div className="flex flex-wrap gap-2 text-xs font-semibold mb-8">
                      <span className="bg-gray-50 dark:bg-gray-700 text-gray-600 dark:text-gray-300 px-3 py-2 rounded-xl border border-gray-100 dark:border-gray-600">📍 {job.location}</span>
                      <span className="bg-gray-50 dark:bg-gray-700 text-gray-600 dark:text-gray-300 px-3 py-2 rounded-xl border border-gray-100 dark:border-gray-600">📅 {new Date(job.start_date).toLocaleDateString()}</span>
                    </div>
                    
                    <Button className="w-full py-4 text-base shadow-md hover:shadow-lg" onClick={() => setSelectedJob(job)}>
                      {t('jobs.apply')}
                    </Button>
                  </div>
                ))}
              </div>
            )}
          </div>
        ) : activeTab === 'applications' ? (
          <div className="space-y-6">
            <h2 className="text-2xl font-bold text-gray-800 dark:text-white flex items-center gap-2 mb-2">
              <span>📋</span> {t('dashboard.myApplications')} 
              <span className="bg-gray-100 dark:bg-gray-700 text-gray-600 dark:text-gray-300 text-sm py-1 px-3 rounded-full font-medium">{myApplications.length}</span>
            </h2>

            {loading ? (
              <div className="flex justify-center items-center py-20">
                <div className="animate-spin rounded-full h-10 w-10 border-b-2 border-tea-600"></div>
              </div>
            ) : myApplications.length === 0 ? (
              <div className="text-center py-20 bg-white dark:bg-gray-800 rounded-3xl border border-dashed border-gray-300 dark:border-gray-700">
                <div className="text-5xl mb-4">📮</div>
                <p className="text-gray-500 dark:text-gray-400 text-lg">{t('dashboard.noApplications')}</p>
              </div>
            ) : (
              <div className="grid gap-4">
                {myApplications.map(app => (
                  <div key={app.id} className="bg-white dark:bg-gray-800 p-6 rounded-2xl shadow-sm border border-gray-100 dark:border-gray-700 flex flex-col md:flex-row justify-between items-start md:items-center gap-6 hover:shadow-md transition-shadow">
                     <div className="flex-grow w-full md:w-auto">
                       <h3 className="text-lg font-bold text-gray-900 dark:text-white">{app.job_title}</h3>
                       <div className="flex items-center gap-3 mt-2">
                         {getStatusBadge(app.status)}
                         <span className="text-xs text-gray-400 font-medium">
                           {new Date(app.created_at).toLocaleDateString()}
                         </span>
                       </div>
                     </div>
                     
                     {app.status === 'PENDING' && (
                       <Button variant="outline" className="text-red-500 border-red-200 hover:bg-red-50 hover:border-red-300 w-full md:w-auto" onClick={() => handleWithdrawClick(app.id)}>
                         {t('common.cancel')}
                       </Button>
                     )}
                  </div>
                ))}
              </div>
            )}
          </div>
        ) : (
          <div className="space-y-6">
            <h2 className="text-2xl font-bold text-gray-800 dark:text-white flex items-center gap-2 mb-2">
              <span>📜</span> {t('dashboard.completedJobs')} 
              <span className="bg-gray-100 dark:bg-gray-700 text-gray-600 dark:text-gray-300 text-sm py-1 px-3 rounded-full font-medium">{completedJobs.length}</span>
            </h2>

            {loading ? (
              <div className="flex justify-center items-center py-20">
                <div className="animate-spin rounded-full h-10 w-10 border-b-2 border-tea-600"></div>
              </div>
            ) : (
              <div className="grid gap-6">
                {completedJobs.map(job => (
                  <div key={job.id} className="bg-white dark:bg-gray-800 p-6 rounded-2xl shadow-sm border border-gray-100 dark:border-gray-700 flex flex-col md:flex-row gap-6">
                     <div className="flex-grow">
                       <div className="flex justify-between items-start">
                         <div>
                           <h3 className="text-xl font-bold text-gray-900 dark:text-white">{job.title}</h3>
                           <p className="text-gray-500 dark:text-gray-400 text-sm mt-1">{job.owner_name}</p>
                         </div>
                         <div className="text-right">
                           <div className="text-xl font-bold text-tea-600 dark:text-tea-500">+{job.total_earnings} ₺</div>
                         </div>
                       </div>
                       
                       <div className="mt-4 flex flex-wrap gap-4 text-sm text-gray-600 dark:text-gray-300">
                         <div className="bg-gray-50 dark:bg-gray-700/50 px-3 py-1 rounded-lg border border-gray-100 dark:border-gray-700">
                           📅 {new Date(job.start_date).toLocaleDateString()} - {new Date(job.end_date).toLocaleDateString()}
                         </div>
                         <div className="bg-gray-50 dark:bg-gray-700/50 px-3 py-1 rounded-lg border border-gray-100 dark:border-gray-700">
                           💰 {t('jobs.daily')}: {job.daily_wage} ₺
                         </div>
                       </div>

                       <div className="mt-4 bg-tea-50 dark:bg-tea-900/10 p-4 rounded-xl border border-tea-100 dark:border-tea-900/20">
                         <div className="flex items-center gap-2 mb-2">
                           <span className="font-bold text-tea-700 dark:text-tea-400">{t('dashboard.rating')}:</span>
                           <div className="flex text-amber-400">
                             {'⭐'.repeat(job.rating)}
                           </div>
                         </div>
                         <p className="text-gray-600 dark:text-gray-300 italic">"{job.comment}"</p>
                       </div>
                     </div>
                  </div>
                ))}
              </div>
            )}
          </div>
        )}
      </div>

      {/* Apply Modal */}
      <Modal
        isOpen={!!selectedJob}
        onClose={() => setSelectedJob(null)}
        title={selectedJob ? `"${selectedJob.title}" - ${t('jobs.apply')}` : ''}
      >
        <form onSubmit={handleApply} className="space-y-6">
          <div className="bg-tea-50 dark:bg-tea-900/20 p-4 rounded-2xl border border-tea-100 dark:border-tea-900">
            <p className="text-tea-800 dark:text-tea-300 text-sm leading-relaxed">
               {t('dashboard.pendingReview')}
            </p>
          </div>
          
          <div className="space-y-2">
             <label className="text-sm font-bold text-gray-700 dark:text-gray-300 ml-1 uppercase tracking-wider">{t('contact.message')}</label>
             <textarea 
               className="w-full px-5 py-4 rounded-2xl bg-gray-50 dark:bg-gray-700 border-transparent focus:bg-white dark:focus:bg-gray-800 focus:ring-2 focus:ring-tea-500 focus:outline-none transition-all outline-none text-gray-900 dark:text-white placeholder-gray-400 dark:placeholder-gray-500"
               rows="4"
               placeholder={t('contact.message')}
               value={applyMessage}
               onChange={e => setApplyMessage(e.target.value)}
             ></textarea>
          </div>
          
          <div className="pt-2">
            <Button type="submit" className="w-full py-4 text-lg shadow-xl shadow-tea-100" isLoading={isApplying}>
              {t('common.submit')}
            </Button>
          </div>
        </form>
      </Modal>

      {/* Withdraw Confirm Dialog */}
      <ConfirmDialog
        isOpen={withdrawConfirm.isOpen}
        onClose={() => setWithdrawConfirm({ isOpen: false, appId: null })}
        onConfirm={handleWithdrawConfirm}
        title={t('common.confirm')}
        message={t('common.cancel') + '?'}
        confirmText={t('common.yes')}
        cancelText={t('common.no')}
        variant="warning"
      />
    </div>
  );
};

export default IsciDashboard;
