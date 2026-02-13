import React, { useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { useTranslation } from 'react-i18next';
import { useAuth } from '../../context/AuthContext';
import { useToast } from '../../context/ToastContext';
import { useFormValidation } from '../../hooks/useFormValidation';
import Button from '../../components/ui/Button';
import Input from '../../components/ui/Input';

const LoginPage = () => {
  const { t } = useTranslation();
  const [isLoading, setIsLoading] = useState(false);
  const [rememberMe, setRememberMe] = useState(false);
  const { login } = useAuth();
  const { toast } = useToast();
  const navigate = useNavigate();

  // Validation kuralları
  const validationRules = {
    email: {
      required: true,
      label: t('auth.email'),
      email: true,
      emailMessage: t('validation.email'),
    },
    password: {
      required: true,
      label: t('auth.password'),
      minLength: 1,
      requiredMessage: t('validation.required'),
    },
  };

  const {
    values,
    handleChange,
    handleBlur,
    validateForm,
    getFieldError,
  } = useFormValidation(
    {
      email: '',
      password: '',
    },
    validationRules
  );

  const handleSubmit = async (e) => {
    e.preventDefault();

    if (!validateForm()) {
      toast.error(t('validation.required'));
      return;
    }

    setIsLoading(true);

    try {
      await login(values.email, values.password, rememberMe);
      toast.success(t('common.success'));
      navigate('/dashboard');
    } catch (err) {
      toast.error(err.response?.data?.message || t('errors.loginFailed'));
    } finally {
      setIsLoading(false);
    }
  };

  return (
    <div className="min-h-screen flex items-center justify-center bg-gray-50 dark:bg-gray-900 py-12 px-4 sm:px-6 lg:px-8">
      <div className="max-w-md w-full space-y-8 animate-fade-in">
        <div className="text-center">
          <Link to="/" className="inline-flex items-center gap-2 mb-6">
            <span className="text-3xl">🍃</span>
            <span className="text-3xl font-bold text-gray-900 dark:text-white">
              Bico<span className="text-tea-600">App</span>
            </span>
          </Link>
          <h2 className="text-3xl font-bold text-gray-900 dark:text-white">{t('auth.welcome')}</h2>
          <p className="mt-2 text-gray-600 dark:text-gray-400">{t('auth.loginToAccount')}</p>
        </div>

        <div className="bg-white dark:bg-gray-800 p-8 rounded-2xl shadow-sm border border-gray-100 dark:border-gray-700">
          <form className="space-y-6" onSubmit={handleSubmit} noValidate>

            <Input
              label={t('auth.email')}
              type="email"
              name="email"
              value={values.email}
              onChange={handleChange}
              onBlur={handleBlur}
              error={getFieldError('email')}
              placeholder={t('auth.emailPlaceholder')}
            />

            <Input
              label={t('auth.password')}
              type="password"
              name="password"
              value={values.password}
              onChange={handleChange}
              onBlur={handleBlur}
              error={getFieldError('password')}
              placeholder={t('auth.passwordPlaceholder')}
            />

            <div className="flex items-center justify-between">
              <div className="flex items-center">
                <input
                  id="remember-me"
                  name="remember-me"
                  type="checkbox"
                  checked={rememberMe}
                  onChange={(e) => setRememberMe(e.target.checked)}
                  className="h-4 w-4 text-tea-600 focus:ring-tea-500 border-gray-300 rounded cursor-pointer"
                />
                <label htmlFor="remember-me" className="ml-2 block text-sm text-gray-900 dark:text-gray-300 cursor-pointer">
                  {t('auth.rememberMe')}
                </label>
              </div>

              <div className="text-sm">
                <Link to="/forgot-password" className="font-medium text-tea-600 hover:text-tea-500">
                  {t('auth.forgotPassword')}
                </Link>
              </div>
            </div>

            <Button type="submit" className="w-full" isLoading={isLoading}>
              {t('auth.loginButton')}
            </Button>
          </form>

          <div className="mt-6 text-center text-sm">
            <span className="text-gray-600 dark:text-gray-400">{t('auth.noAccount')} </span>
            <Link to="/register" className="font-medium text-tea-600 hover:text-tea-500">
              {t('auth.registerNow')}
            </Link>
          </div>
        </div>
        <div className="text-center mt-8 pt-6 border-t border-gray-100 dark:border-gray-800">
           <p className="text-sm text-gray-500 dark:text-gray-400 mb-3">{t('auth.portfolioReview')}</p>
           <button
             type="button"
             onClick={() => {
               const mockAdmin = {
                 id: 999,
                 fullName: 'Demo Admin',
                 email: 'admin@bicoapp.com',
                 role: 'ADMIN',
                 location: 'Rize, Merkez'
               };
               localStorage.setItem('user', JSON.stringify(mockAdmin));
               localStorage.setItem('token', 'mock-admin-token');
               window.location.href = '/admin';
             }}
             className="text-xs bg-slate-800 text-white px-4 py-2 rounded-full hover:bg-slate-700 transition-colors"
           >
             🛡️ {t('auth.demoAdmin')}
           </button>
        </div>
      </div>
    </div>
  );
};

export default LoginPage;
