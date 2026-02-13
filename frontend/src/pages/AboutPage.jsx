import React from 'react';
import { Link } from 'react-router-dom';
import { useTranslation } from 'react-i18next';

const AboutPage = () => {
  const { t } = useTranslation();
  
  return (
    <div className="min-h-screen bg-gray-50 dark:bg-gray-900 transition-colors duration-300">
      {/* Hero Section */}
      <div className="bg-gradient-to-br from-tea-600 to-tea-800 text-white py-20 px-4">
        <div className="container mx-auto text-center animate-fade-in">
          <h1 className="text-4xl md:text-5xl font-bold mb-6">{t('about.title')}</h1>
          <p className="text-xl md:text-2xl text-tea-100 max-w-3xl mx-auto">
            {t('about.subtitle')}
          </p>
        </div>
      </div>

      {/* Mission & Vision */}
      <div className="container mx-auto px-4 py-16">
        <div className="grid grid-cols-1 md:grid-cols-2 gap-12">
          <div className="bg-white dark:bg-gray-800 p-8 rounded-2xl shadow-sm border border-gray-100 dark:border-gray-700 animate-slide-up" style={{ animationDelay: '0.1s' }}>
            <div className="w-12 h-12 bg-tea-100 text-tea-600 rounded-xl flex items-center justify-center text-2xl mb-6">
              🎯
            </div>
            <h2 className="text-2xl font-bold text-gray-900 dark:text-white mb-4">{t('about.mission')}</h2>
            <p className="text-gray-600 dark:text-gray-300 leading-relaxed">
              {t('about.missionDesc')}
            </p>
          </div>

          <div className="bg-white dark:bg-gray-800 p-8 rounded-2xl shadow-sm border border-gray-100 dark:border-gray-700 animate-slide-up" style={{ animationDelay: '0.2s' }}>
            <div className="w-12 h-12 bg-sky-100 text-sky-600 rounded-xl flex items-center justify-center text-2xl mb-6">
              👁️
            </div>
            <h2 className="text-2xl font-bold text-gray-900 dark:text-white mb-4">{t('about.vision')}</h2>
            <p className="text-gray-600 dark:text-gray-300 leading-relaxed">
              {t('about.visionDesc')}
            </p>
          </div>
        </div>
      </div>

      {/* Stats Section */}
      <div className="bg-white dark:bg-gray-800 py-16">
        <div className="container mx-auto px-4">
          <div className="grid grid-cols-2 md:grid-cols-4 gap-8 text-center">
            <div className="space-y-2">
              <div className="text-4xl font-bold text-tea-600">2026</div>
              <div className="text-gray-500 dark:text-gray-400">{t('common.active')}</div>
            </div>
            <div className="space-y-2">
              <div className="text-4xl font-bold text-sky-600">500+</div>
              <div className="text-gray-500 dark:text-gray-400">{t('hero.stats_employers')}</div>
            </div>
            <div className="space-y-2">
              <div className="text-4xl font-bold text-tea-600">1.2k+</div>
              <div className="text-gray-500 dark:text-gray-400">{t('hero.stats_workers')}</div>
            </div>
            <div className="space-y-2">
              <div className="text-4xl font-bold text-amber-500">81</div>
              <div className="text-gray-500 dark:text-gray-400">{t('about.team')}</div>
            </div>
          </div>
        </div>
      </div>

      {/* Team / Founder */}
      <div className="container mx-auto px-4 py-16 text-center">
        <h2 className="text-3xl font-bold text-gray-900 dark:text-white mb-12">{t('about.team')}</h2>
        <div className="flex justify-center">
          <div className="bg-white dark:bg-gray-800 p-6 rounded-2xl shadow-lg border border-gray-100 dark:border-gray-700 max-w-sm w-full mx-auto hover:-translate-y-2 transition-transform duration-300">
            <div className="w-32 h-32 mx-auto bg-gradient-to-br from-tea-400 to-sky-400 rounded-full mb-6 flex items-center justify-center text-4xl text-white shadow-inner">
              👨‍💻
            </div>
            <h3 className="text-xl font-bold text-gray-900 dark:text-white">Fatih H.</h3>
            <p className="text-tea-600 font-medium mb-4">Founder & Developer</p>
            <div className="flex justify-center gap-4">
              <a href="#" className="text-gray-400 hover:text-tea-600 transition-colors">LinkedIn</a>
              <a href="#" className="text-gray-400 hover:text-tea-600 transition-colors">GitHub</a>
              <a href="#" className="text-gray-400 hover:text-tea-600 transition-colors">Twitter</a>
            </div>
          </div>
        </div>
      </div>

      {/* Call to Action */}
      <div className="bg-tea-50 dark:bg-tea-900/20 py-16">
        <div className="container mx-auto px-4 text-center">
          <h2 className="text-3xl font-bold text-gray-900 dark:text-white mb-6">{t('about.contactUs')}</h2>
          <p className="text-gray-600 dark:text-gray-300 mb-8 max-w-2xl mx-auto">
            {t('contact.subtitle')}
          </p>
          <div className="flex justify-center gap-4">
            <Link to="/register" className="bg-tea-600 hover:bg-tea-700 text-white font-bold py-3 px-8 rounded-xl transition-colors shadow-lg shadow-tea-600/20">
              {t('navbar.register')}
            </Link>
            <Link to="/contact" className="bg-white dark:bg-gray-800 hover:bg-gray-50 dark:hover:bg-gray-700 text-gray-900 dark:text-white font-bold py-3 px-8 rounded-xl border border-gray-200 dark:border-gray-700 transition-colors">
              {t('navbar.contact')}
            </Link>
          </div>
        </div>
      </div>
    </div>
  );
};

export default AboutPage;
