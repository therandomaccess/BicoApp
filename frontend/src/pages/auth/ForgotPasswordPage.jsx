import React, { useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { useTranslation } from 'react-i18next';
import { useToast } from '../../context/ToastContext';
import userService from '../../services/userService';
import Button from '../../components/ui/Button';
import Input from '../../components/ui/Input';

const ForgotPasswordPage = () => {
  const { t } = useTranslation();
  const [email, setEmail] = useState('');
  const [isLoading, setIsLoading] = useState(false);
  const [isSent, setIsSent] = useState(false);
  const { toast } = useToast();
  const navigate = useNavigate();

  const handleSubmit = async (e) => {
    e.preventDefault();
    if (!email) {
      toast.error(t('validation.required'));
      return;
    }

    setIsLoading(true);
    try {
      await userService.forgotPassword(email);
      setIsSent(true);
      toast.success(t('common.success'));
    } catch (error) {
      toast.error(error.response?.data?.message || t('common.error'));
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
          <h2 className="text-3xl font-bold text-gray-900 dark:text-white">{t('auth.resetPassword')}</h2>
          <p className="mt-2 text-gray-600 dark:text-gray-400">
            {!isSent 
              ? t('auth.resetPasswordDesc')
              : t('common.success')}
          </p>
        </div>

        <div className="bg-white dark:bg-gray-800 p-8 rounded-2xl shadow-sm border border-gray-100 dark:border-gray-700">
          {!isSent ? (
            <form className="space-y-6" onSubmit={handleSubmit}>
              <Input
                label={t('auth.email')}
                type="email"
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                placeholder={t('auth.emailPlaceholder')}
              />

              <Button type="submit" className="w-full" isLoading={isLoading}>
                {t('auth.sendResetLink')}
              </Button>

              <div className="text-center">
                <Link to="/login" className="text-sm font-medium text-tea-600 hover:text-tea-500">
                  {t('auth.backToLogin')}
                </Link>
              </div>
            </form>
          ) : (
            <div className="text-center space-y-6">
              <div className="bg-tea-50 dark:bg-tea-900/20 p-4 rounded-xl text-tea-700 dark:text-tea-300 text-sm">
                <p>
                  <strong>{email}</strong> - {t('common.success')}
                </p>
              </div>

              <Button 
                variant="outline" 
                className="w-full"
                onClick={() => setIsSent(false)}
              >
                {t('common.back')}
              </Button>
              
              <div className="pt-4 border-t border-gray-100 dark:border-gray-700">
                <Link to="/login" className="text-sm font-medium text-tea-600 hover:text-tea-500">
                  {t('navbar.login')}
                </Link>
              </div>
            </div>
          )}
        </div>
      </div>
    </div>
  );
};

export default ForgotPasswordPage;
