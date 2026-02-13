import React, { useState, useEffect } from 'react';
import { useTranslation } from 'react-i18next';
import { useAuth } from '../../context/AuthContext';
import adminService from '../../services/adminService';

const AdminDashboard = () => {
  const { t } = useTranslation();
  const { user } = useAuth();
  const [stats, setStats] = useState({
    totalUsers: 0,
    activeJobs: 0,
    completedJobs: 0,
    totalApplications: 0,
    totalRevenue: 45200
  });
  
  useEffect(() => {
    const fetchStats = async () => {
      try {
        const data = await adminService.getStats();
        setStats(prev => ({ 
          ...prev, 
          totalUsers: data.totalUsers,
          activeJobs: data.activeJobs,
          completedJobs: data.completedJobs,
        }));
      } catch (error) {
        console.error("Failed to fetch admin stats", error);
      }
    };
    fetchStats();
  }, []);

  return (
    <div className="space-y-8 animate-fade-in">
      <div className="flex justify-between items-center">
        <div>
           <h1 className="text-3xl font-bold text-gray-900 dark:text-white">{t('admin.overview')}</h1>
           <p className="text-gray-500 dark:text-gray-400">{t('dashboard.hello')}, {user?.fullName}</p>
        </div>
        <span className="bg-green-100 text-green-700 px-4 py-2 rounded-full text-sm font-bold animate-pulse">
           🟢 {t('admin.systemOnline')}
        </span>
      </div>

      {/* Stats Cards */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
        <div className="bg-white dark:bg-gray-800 p-6 rounded-2xl shadow-sm border border-gray-100 dark:border-gray-700">
           <div className="text-gray-500 dark:text-gray-400 text-sm font-medium mb-1">{t('admin.totalUsers')}</div>
           <div className="text-4xl font-bold text-gray-900 dark:text-white">{stats.totalUsers.toLocaleString()}</div>
           <div className="text-green-500 text-xs font-bold mt-2">↑ +12%</div>
        </div>
        
        <div className="bg-white dark:bg-gray-800 p-6 rounded-2xl shadow-sm border border-gray-100 dark:border-gray-700">
           <div className="text-gray-500 dark:text-gray-400 text-sm font-medium mb-1">{t('dashboard.activeJobs')}</div>
           <div className="text-4xl font-bold text-tea-600 dark:text-tea-400">{stats.activeJobs}</div>
           <div className="text-tea-500 text-xs font-bold mt-2">Rize</div>
        </div>
        
        <div className="bg-white dark:bg-gray-800 p-6 rounded-2xl shadow-sm border border-gray-100 dark:border-gray-700">
           <div className="text-gray-500 dark:text-gray-400 text-sm font-medium mb-1">{t('admin.revenue')}</div>
           <div className="text-4xl font-bold text-gray-900 dark:text-white">₺{stats.totalRevenue.toLocaleString()}</div>
           <div className="text-gray-400 text-xs mt-2">{t('common.period')}</div>
        </div>
      </div>

      {/* Recent Activity */}
      <div className="bg-white dark:bg-gray-800 p-8 rounded-2xl shadow-sm border border-gray-100 dark:border-gray-700">
         <h2 className="text-xl font-bold text-gray-900 dark:text-white mb-6">{t('admin.recentActivity')}</h2>
         <div className="space-y-6">
            {[1, 2, 3, 4].map((item, index) => (
              <div key={index} className="flex gap-4 pb-6 border-b border-gray-50 dark:border-gray-700 last:pb-0 last:border-0">
                 <div className="w-10 h-10 rounded-full bg-gray-100 dark:bg-gray-700 flex items-center justify-center text-lg">
                    {index % 2 === 0 ? '👤' : '📝'}
                 </div>
                 <div>
                    <p className="text-gray-900 dark:text-white font-medium">
                       {index % 2 === 0 ? t('admin.newUser') : t('admin.newJob')}
                    </p>
                    <p className="text-gray-500 dark:text-gray-400 text-sm">
                       {index * 15 + 2} min
                    </p>
                 </div>
              </div>
            ))}
         </div>
      </div>
    </div>
  );
};

export default AdminDashboard;
