import React from 'react';
import { Navigate } from 'react-router-dom';
import { useTranslation } from 'react-i18next';
import { useAuth } from '../context/AuthContext';
import LoadingSpinner from '../components/ui/LoadingSpinner';

/**
 * HomePage Component
 * Landing page - redirects authenticated users to dashboard
 */
const HomePage = () => {
  const { user, loading } = useAuth();
  const { t } = useTranslation();
  
  if (loading) {
    return <LoadingSpinner />;
  }
  
  if (user) {
    return <Navigate to="/dashboard" replace />;
  }
  
  return (
    <div className="min-h-screen bg-gradient-to-br from-tea-50 via-white to-sky-50 dark:from-gray-900 dark:via-gray-900 dark:to-gray-800 transition-colors duration-300">
      <div className="container mx-auto px-4 py-16">
        <div className="text-center animate-fade-in">
          <div className="mb-8">
            <span className="inline-block px-4 py-2 bg-tea-100 text-tea-700 dark:bg-tea-900/30 dark:text-tea-300 rounded-full text-sm font-medium mb-6">
              🍃 {t('hero.badge')}
            </span>
          </div>
          
          <h1 className="text-5xl md:text-6xl font-bold text-gray-900 dark:text-white mb-6">
             <span className="text-tea-600">Bico</span>App
          </h1>
          
          <p className="text-xl text-gray-600 dark:text-gray-300 max-w-2xl mx-auto mb-12">
            {t('hero.subtitle')}
          </p>
          
          <div className="flex flex-col sm:flex-row gap-4 justify-center mb-16">
            <a href="/register" className="btn-primary text-lg px-8 py-4 no-underline">
              🌱 {t('hero.cta_worker')}
            </a>
            <a href="/jobs" className="btn-secondary text-lg px-8 py-4 no-underline">
              🔎 {t('hero.cta_employer')}
            </a>
          </div>
          
          {/* Stats */}
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8 max-w-3xl mx-auto">
            <div className="card p-6 animate-slide-up" style={{ animationDelay: '0.1s' }}>
              <div className="text-3xl font-bold text-tea-600 mb-2">500+</div>
              <div className="text-gray-600 dark:text-gray-400">{t('hero.stats_employers')}</div>
            </div>
            <div className="card p-6 animate-slide-up" style={{ animationDelay: '0.2s' }}>
              <div className="text-3xl font-bold text-sky-600 mb-2">1,200+</div>
              <div className="text-gray-600 dark:text-gray-400">{t('hero.stats_workers')}</div>
            </div>
            <div className="card p-6 animate-slide-up" style={{ animationDelay: '0.3s' }}>
              <div className="text-3xl font-bold text-tea-600 mb-2">3,000+</div>
              <div className="text-gray-600 dark:text-gray-400">{t('hero.stats_active_jobs')}</div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default HomePage;
