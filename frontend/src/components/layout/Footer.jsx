import React from 'react';
import { useTranslation } from 'react-i18next';

const Footer = () => {
  const { t } = useTranslation();
  
  return (
    <footer className="bg-white dark:bg-gray-900 border-t border-gray-100 dark:border-gray-800 py-12 transition-colors duration-300">
      <div className="container mx-auto px-4">
        <div className="grid grid-cols-1 md:grid-cols-4 gap-8 mb-8">
          <div className="col-span-1 md:col-span-2">
            <div className="flex items-center gap-2 mb-4">
              <span className="text-2xl">🍃</span>
              <span className="text-xl font-bold text-gray-900 dark:text-white">
                Bico<span className="text-tea-600">App</span>
              </span>
            </div>
            <p className="text-gray-500 dark:text-gray-400 max-w-sm">
              {t('footer.description')}
            </p>
          </div>
          
          <div>
            <h4 className="font-semibold text-gray-900 dark:text-white mb-4">{t('footer.quickLinks')}</h4>
            <ul className="space-y-2">
              <li><a href="/about" className="text-gray-500 dark:text-gray-400 hover:text-tea-600 dark:hover:text-tea-400 transition-colors">{t('navbar.about')}</a></li>
              <li><a href="/faq" className="text-gray-500 dark:text-gray-400 hover:text-tea-600 dark:hover:text-tea-400 transition-colors">{t('faq.title')}</a></li>
              <li><a href="/contact" className="text-gray-500 dark:text-gray-400 hover:text-tea-600 dark:hover:text-tea-400 transition-colors">{t('navbar.contact')}</a></li>
            </ul>
          </div>
          
          <div>
            <h4 className="font-semibold text-gray-900 dark:text-white mb-4">{t('footer.legal')}</h4>
            <ul className="space-y-2">
              <li><a href="#" className="text-gray-500 dark:text-gray-400 hover:text-tea-600 dark:hover:text-tea-400 transition-colors">{t('footer.terms')}</a></li>
              <li><a href="#" className="text-gray-500 dark:text-gray-400 hover:text-tea-600 dark:hover:text-tea-400 transition-colors">{t('footer.privacy')}</a></li>
              <li><a href="#" className="text-gray-500 dark:text-gray-400 hover:text-tea-600 dark:hover:text-tea-400 transition-colors">{t('footer.cookies')}</a></li>
            </ul>
          </div>
        </div>
        
        <div className="pt-8 border-t border-gray-100 dark:border-gray-800 text-center text-gray-400 text-sm">
          &copy; {new Date().getFullYear()} BicoApp. {t('footer.copyright')} 💚
        </div>
      </div>
    </footer>
  );
};

export default Footer;
