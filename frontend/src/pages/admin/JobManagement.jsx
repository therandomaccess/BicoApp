import React, { useState, useEffect } from 'react';
import { useTranslation } from 'react-i18next';
import jobService from '../../services/jobService';
import { useToast } from '../../context/ToastContext';
import Button from '../../components/ui/Button';

const JobManagement = () => {
  const { t } = useTranslation();
  const [jobs, setJobs] = useState([]);
  const [loading, setLoading] = useState(true);
  const { toast } = useToast();

  useEffect(() => {
    fetchJobs();
  }, []);

  const fetchJobs = async () => {
    try {
      const data = await jobService.searchJobs({});
      setJobs(data.content || []);
    } catch (error) {
      console.error("Failed to fetch jobs", error);
      toast.error(t('common.error'));
    } finally {
      setLoading(false);
    }
  };

  const handleApprove = (id) => {
    toast.success(t('common.success'));
  };

  const handleDelete = (id) => {
    if (window.confirm(t('common.confirm') + '?')) {
      toast.success(t('common.success'));
      setJobs(jobs.filter(job => job.id !== id));
    }
  };

  return (
    <div className="space-y-6 animate-fade-in">
       <div className="flex justify-between items-center">
         <h1 className="text-2xl font-bold text-gray-900 dark:text-white">{t('admin.jobManagement')}</h1>
         <Button onClick={fetchJobs} variant="outline" size="sm">{t('common.refresh')}</Button>
       </div>

       <div className="bg-white dark:bg-gray-800 rounded-2xl shadow-sm border border-gray-100 dark:border-gray-700 overflow-hidden">
          {loading ? (
             <div className="p-8 text-center text-gray-500">{t('common.loading')}</div>
          ) : (
            <div className="overflow-x-auto">
             <table className="w-full text-left border-collapse">
               <thead>
                 <tr className="bg-gray-50 dark:bg-gray-700/50 text-gray-600 dark:text-gray-300 text-xs uppercase tracking-wider">
                   <th className="p-4 font-semibold">{t('jobs.title')}</th>
                   <th className="p-4 font-semibold">{t('auth.roleProducer')}</th>
                   <th className="p-4 font-semibold">{t('auth.location')}</th>
                   <th className="p-4 font-semibold">{t('jobs.dailyWage')}</th>
                   <th className="p-4 font-semibold text-right">{t('common.actions')}</th>
                 </tr>
               </thead>
               <tbody className="divide-y divide-gray-100 dark:divide-gray-700">
                 {jobs.map(job => (
                   <tr key={job.id} className="hover:bg-gray-50 dark:hover:bg-gray-700/30 transition-colors">
                     <td className="p-4">
                       <div className="font-medium text-gray-900 dark:text-white">{job.title}</div>
                       <div className="text-xs text-gray-500">{new Date(job.created_at || Date.now()).toLocaleDateString()}</div>
                     </td>
                     <td className="p-4 text-gray-700 dark:text-gray-300">{job.owner_name}</td>
                     <td className="p-4 text-gray-600 dark:text-gray-400">{job.location}</td>
                     <td className="p-4 font-bold text-tea-600 dark:text-tea-400">{job.daily_wage} ₺</td>
                     <td className="p-4 text-right space-x-2 flex justify-end">
                       <button 
                         onClick={() => handleApprove(job.id)}
                         className="p-1 px-3 bg-green-100 text-green-700 rounded-full text-xs font-bold hover:bg-green-200"
                       >
                         {t('common.approve')}
                       </button>
                       <button 
                         onClick={() => handleDelete(job.id)}
                         className="p-1 px-3 bg-red-100 text-red-700 rounded-full text-xs font-bold hover:bg-red-200"
                       >
                         {t('common.delete')}
                       </button>
                     </td>
                   </tr>
                 ))}
                 {jobs.length === 0 && (
                   <tr>
                     <td colSpan="5" className="p-8 text-center text-gray-500">{t('jobs.noJobs')}</td>
                   </tr>
                 )}
               </tbody>
             </table>
            </div>
          )}
       </div>
    </div>
  );
};

export default JobManagement;
