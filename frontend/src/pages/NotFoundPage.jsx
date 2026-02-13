import React from 'react';
import { Link } from 'react-router-dom';
import { useTranslation } from 'react-i18next';
import Button from '../components/ui/Button';

const NotFoundPage = () => {
  const { t } = useTranslation();
  
  return (
    <div className="min-h-[80vh] flex flex-col items-center justify-center px-4 animate-fade-in">
      {/* Illustration */}
      <div className="relative mb-8">
        <div className="text-[150px] font-bold text-gray-100 dark:text-gray-800 select-none">
          404
        </div>
        <div className="absolute inset-0 flex items-center justify-center">
          <div className="text-8xl animate-bounce-in">🍃</div>
        </div>
      </div>

      {/* Text Content */}
      <div className="text-center max-w-md">
        <h1 className="text-3xl font-bold text-gray-900 dark:text-white mb-4">
          {t('errors.notFound')}
        </h1>
        <p className="text-gray-600 dark:text-gray-400 mb-8">
          {t('errors.notFoundDesc')}
        </p>

        {/* Actions */}
        <div className="flex flex-col sm:flex-row gap-4 justify-center">
          <Link to="/">
            <Button className="w-full sm:w-auto">
              🏠 {t('errors.goHome')}
            </Button>
          </Link>
          <Link to="/jobs">
            <Button variant="secondary" className="w-full sm:w-auto">
              🔍 {t('navbar.jobs')}
            </Button>
          </Link>
        </div>
      </div>

      {/* Decorative Elements */}
      <div className="mt-16 flex gap-8 text-4xl opacity-20">
        <span className="animate-bounce" style={{ animationDelay: '0s' }}>🌿</span>
        <span className="animate-bounce" style={{ animationDelay: '0.1s' }}>🍵</span>
        <span className="animate-bounce" style={{ animationDelay: '0.2s' }}>🌱</span>
      </div>
    </div>
  );
};

export default NotFoundPage;
