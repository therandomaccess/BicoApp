import React, { useState } from 'react';
import { Link, useLocation } from 'react-router-dom';
import { useTranslation } from 'react-i18next';
import { useAuth } from '../../context/AuthContext';
import ThemeToggle from '../ui/ThemeToggle';

import Button from '../ui/Button';
import NotificationBell from '../ui/NotificationBell';

const Navbar = () => {
  const { t, i18n } = useTranslation();
  const [isOpen, setIsOpen] = useState(false);
  const location = useLocation();
  const { user, logout } = useAuth(); // Context'ten kullanıcı bilgisini al

  const navLinks = [
    { name: t('navbar.home'), path: '/' },
    { name: t('navbar.jobs'), path: '/jobs' },
    { name: t('navbar.about'), path: '/about' },
    { name: t('navbar.contact'), path: '/contact' },
  ];

  // Auth sayfalarında Navbar'ı farklı gösterebiliriz veya tamamen gizleyebiliriz
  // Şimdilik sadece butonları değiştirelim

  return (
    <nav className="sticky top-0 z-50 bg-white/80 dark:bg-gray-900/80 backdrop-blur-lg border-b border-gray-100 dark:border-gray-800 transition-colors duration-300">
      <div className="container mx-auto px-4">
        <div className="flex items-center justify-between h-20">
          {/* Logo */}
          <Link to="/" className="flex items-center gap-2 group">
            <span className="text-2xl">🍃</span>
            <span className="text-2xl font-bold text-gray-900 dark:text-white group-hover:text-tea-600 transition-colors">
              Bico<span className="text-tea-600">App</span>
            </span>
          </Link>

          {/* Desktop Nav */}
          <div className="hidden md:flex items-center gap-6">
            {/* Nav Links */}
            <div className="flex gap-6">
              {navLinks.map((link) => (
                <Link
                  key={link.path}
                  to={link.path}
                  className={`text-sm font-medium transition-colors hover:text-tea-600 ${
                    location.pathname === link.path ? 'text-tea-600' : 'text-gray-600 dark:text-gray-300'
                  }`}
                >
                  {link.name}
                </Link>
              ))}
            </div>

            {/* Divider */}
            <div className="h-6 w-px bg-gray-200 dark:bg-gray-700" />

            {/* Auth Section */}
            <div className="flex items-center gap-3">
              {user ? (
                <div className="flex items-center gap-4">
                  {user.role === 'MUSTAHSIL' && (
                     <Link to="/dashboard">
                      <Button size="sm" className="hidden lg:flex bg-tea-100 text-tea-700 hover:bg-tea-200 border-tea-200">
                         + {t('navbar.postJob') || 'İlan Ver'}
                      </Button>
                    </Link>
                  )}
                  {user.role === 'ISCI' && (
                    <Link to="/jobs">
                      <Button size="sm" variant="outline" className="hidden lg:flex">
                        🔍 {t('navbar.findJob') || 'İş Bul'}
                      </Button>
                    </Link>
                  )}
                  
                  {/* Notifications */}
                  <NotificationBell />
                  
                  <Link to="/dashboard" className="flex items-center gap-2 group">
                    <div className="w-8 h-8 rounded-full bg-gradient-to-br from-tea-400 to-tea-600 flex items-center justify-center text-white font-bold text-xs uppercase shadow-md group-hover:scale-105 transition-transform">
                      {user.fullName.substring(0, 2)}
                    </div>
                    <span className="text-sm font-medium text-gray-700 dark:text-gray-300 group-hover:text-tea-600 transition-colors hidden xl:block">
                      {user.fullName}
                    </span>
                  </Link>
                  <Link to="/profile">
                    <Button variant="ghost" size="sm" className="text-gray-400 hover:text-tea-600">
                      <svg className="w-5 h-5" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M10.325 4.317c.426-1.756 2.924-1.756 3.35 0a1.724 1.724 0 002.573 1.066c1.543-.94 3.31.826 2.37 2.37a1.724 1.724 0 001.065 2.572c1.756.426 1.756 2.924 0 3.35a1.724 1.724 0 00-1.066 2.573c.94 1.543-.826 3.31-2.37 2.37a1.724 1.724 0 00-2.572 1.065c-.426 1.756-2.924 1.756-3.35 0a1.724 1.724 0 00-2.573-1.066c-1.543.94-3.31-.826-2.37-2.37a1.724 1.724 0 00-1.065-2.572c-1.756-.426-1.756-2.924 0-3.35a1.724 1.724 0 001.066-2.573c-.94-1.543.826-3.31 2.37-2.37.996.608 2.296.07 2.572-1.065z" />
                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15 12a3 3 0 11-6 0 3 3 0 016 0z" />
                      </svg>
                    </Button>
                  </Link>
                  <Button variant="ghost" size="sm" onClick={logout} className="text-gray-400 hover:text-red-500">
                    <svg className="w-5 h-5" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M17 16l4-4m0 0l-4-4m4 4H7m6 4v1a3 3 0 01-3 3H6a3 3 0 01-3-3V7a3 3 0 013-3h4a3 3 0 013 3v1" />
                    </svg>
                  </Button>
                </div>
              ) : (
                <>
                  <Link to="/login">
                    <Button variant="ghost" size="sm">{t('navbar.login')}</Button>
                  </Link>
                  <Link to="/register">
                    <Button size="sm">{t('navbar.register')}</Button>
                  </Link>
                </>
              )}
            </div>

            {/* Divider */}
            <div className="h-6 w-px bg-gray-200 dark:bg-gray-700" />

            {/* Theme & Language (END OF NAVBAR) */}
            <div className="flex items-center gap-3">
              <ThemeToggle />
              
              {i18n && (
                <div className="flex items-center gap-1 bg-gray-100 dark:bg-gray-800 rounded-lg p-1">
                  <button 
                    onClick={() => i18n.changeLanguage('tr')} 
                    className={`text-lg p-1 rounded transition-all ${i18n.language === 'tr' ? 'bg-white dark:bg-gray-700 shadow-sm scale-110' : 'opacity-60 hover:opacity-100'}`} 
                    title="Türkçe"
                  >🇹🇷</button>
                  <button 
                    onClick={() => i18n.changeLanguage('en')} 
                    className={`text-lg p-1 rounded transition-all ${i18n.language === 'en' ? 'bg-white dark:bg-gray-700 shadow-sm scale-110' : 'opacity-60 hover:opacity-100'}`} 
                    title="English"
                  >🇬🇧</button>
                  <button 
                    onClick={() => i18n.changeLanguage('ka')} 
                    className={`text-lg p-1 rounded transition-all ${i18n.language === 'ka' ? 'bg-white dark:bg-gray-700 shadow-sm scale-110' : 'opacity-60 hover:opacity-100'}`} 
                    title="ქართული"
                  >🇬🇪</button>
                </div>
              )}
            </div>
          </div>

          {/* Mobile Menu Button */}
          <button
            onClick={() => setIsOpen(!isOpen)}
            className="md:hidden p-2 rounded-lg text-gray-600 hover:bg-gray-100"
          >
            <svg
              className="w-6 h-6"
              fill="none"
              stroke="currentColor"
              viewBox="0 0 24 24"
            >
              {isOpen ? (
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M6 18L18 6M6 6l12 12" />
              ) : (
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M4 6h16M4 12h16M4 18h16" />
              )}
            </svg>
          </button>
        </div>
      </div>

      {/* Mobile Menu */}
      {isOpen && (
        <div className="md:hidden border-t border-gray-100 dark:border-gray-800 bg-white dark:bg-gray-900 animate-fade-in">
          <div className="p-4 space-y-4">
            {navLinks.map((link) => (
              <Link
                key={link.path}
                to={link.path}
                onClick={() => setIsOpen(false)}
                className={`block text-base font-medium ${
                  location.pathname === link.path ? 'text-tea-600' : 'text-gray-600 dark:text-gray-300'
                }`}
              >
                {link.name}
              </Link>
            ))}
            
            {user && (
              <div className="flex items-center justify-between py-2 border-t border-gray-50 dark:border-gray-800">
                <span className="text-gray-600 dark:text-gray-300 font-medium">{t('navbar.notifications') || 'Bildirimler'}</span>
                <NotificationBell />
              </div>
            )}

            <div className="pt-4 border-t border-gray-100 dark:border-gray-800 space-y-3">
              {user ? (
                <>
                  <Link to="/dashboard" onClick={() => setIsOpen(false)} className="block font-medium text-tea-600">
                    {t('navbar.myAccount') || 'Hesabım'} ({user.fullName})
                  </Link>
                  <Link to="/profile" onClick={() => setIsOpen(false)} className="block font-medium text-gray-600 dark:text-gray-300">
                    {t('navbar.profileSettings') || 'Profil Ayarları'}
                  </Link>
                  <Button variant="secondary" className="w-full" onClick={() => { logout(); setIsOpen(false); }}>
                    {t('navbar.logout')}
                  </Button>
                </>
              ) : (
                <>
                  <Link to="/login" onClick={() => setIsOpen(false)} className="block">
                    <Button variant="secondary" className="w-full">{t('navbar.login')}</Button>
                  </Link>
                  <Link to="/register" onClick={() => setIsOpen(false)} className="block">
                    <Button className="w-full">{t('navbar.register')}</Button>
                  </Link>
                </>
              )}
            </div>

            {/* Theme & Language - Mobile */}
            <div className="pt-4 border-t border-gray-100 dark:border-gray-800">
              <div className="flex items-center justify-between mb-3">
                <span className="text-gray-600 dark:text-gray-300 font-medium">{t('navbar.theme') || 'Tema'}</span>
                <ThemeToggle />
              </div>
              <div className="flex items-center justify-between">
                <span className="text-gray-600 dark:text-gray-300 font-medium">{t('navbar.language') || 'Dil'}</span>
                {i18n && (
                  <div className="flex items-center gap-1 bg-gray-100 dark:bg-gray-800 rounded-lg p-1">
                    <button onClick={() => i18n.changeLanguage('tr')} className={`text-lg p-1 rounded transition-all ${i18n.language === 'tr' ? 'bg-white dark:bg-gray-700 shadow-sm' : 'opacity-60'}`}>🇹🇷</button>
                    <button onClick={() => i18n.changeLanguage('en')} className={`text-lg p-1 rounded transition-all ${i18n.language === 'en' ? 'bg-white dark:bg-gray-700 shadow-sm' : 'opacity-60'}`}>🇬🇧</button>
                    <button onClick={() => i18n.changeLanguage('ka')} className={`text-lg p-1 rounded transition-all ${i18n.language === 'ka' ? 'bg-white dark:bg-gray-700 shadow-sm' : 'opacity-60'}`}>🇬🇪</button>
                  </div>
                )}
              </div>
            </div>
          </div>
        </div>
      )}
    </nav>
  );
};

export default Navbar;
