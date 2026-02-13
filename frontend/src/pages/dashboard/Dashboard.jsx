import React from 'react';
import { useTranslation } from 'react-i18next';
import { useAuth } from '../../context/AuthContext';
import MustahsilDashboard from './MustahsilDashboard';
import IsciDashboard from './IsciDashboard';

const Dashboard = () => {
  const { t } = useTranslation();
  const { user } = useAuth();
  
  if (!user) return null;

  return (
    <div className="container mx-auto px-4 py-8">
      {/* Üst Bilgi Barı */}
      <div className="flex flex-col sm:flex-row justify-between items-center mb-8 gap-4 bg-gradient-to-r from-tea-50 to-white dark:from-gray-800 dark:to-gray-900 p-6 rounded-2xl border border-tea-100 dark:border-gray-700">
        <div className="flex items-center gap-4">
           <div className={`h-12 w-12 rounded-full flex items-center justify-center text-2xl shadow-sm ${
             user.role === 'MUSTAHSIL' ? 'bg-tea-100 text-tea-700' : 'bg-earth-100 text-earth-700'
           }`}>
             {user.role === 'MUSTAHSIL' ? '🌱' : '👷'}
           </div>
           <div>
             <h1 className="text-xl font-bold text-gray-900 dark:text-white">
               {t('dashboard.hello')}, {user.fullName}
             </h1>
             <p className="text-sm text-gray-500 dark:text-gray-400">
               {user.role === 'MUSTAHSIL' ? t('dashboard.producerAccount') : t('dashboard.workerAccount')} • {user.email}
             </p>
           </div>
        </div>
        
        <div className="flex items-center gap-3">
           <div className="bg-white dark:bg-gray-800 px-4 py-2 rounded-xl shadow-sm border border-gray-100 dark:border-gray-700 text-sm">
             ⭐ {t('dashboard.rating')}: <b>{(user.rating || 0).toFixed(1)}</b> <span className="text-gray-400">({user.ratingCount || 0})</span>
           </div>
        </div>
      </div>
      
      {/* Rol Bazlı İçerik */}
      {user.role === 'MUSTAHSIL' ? (
        <MustahsilDashboard />
      ) : (
        <IsciDashboard />
      )}
    </div>
  );
};

export default Dashboard;
