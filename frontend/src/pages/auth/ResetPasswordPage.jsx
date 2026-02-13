import React, { useState, useEffect } from 'react';
import { Link, useNavigate, useSearchParams } from 'react-router-dom';
import { useTranslation } from 'react-i18next';
import { useToast } from '../../context/ToastContext';
import userService from '../../services/userService';
import Button from '../../components/ui/Button';
import Input from '../../components/ui/Input';

const ResetPasswordPage = () => {
  const { t } = useTranslation();
  const [searchParams] = useSearchParams();
  const [token, setToken] = useState('');
  const [newPassword, setNewPassword] = useState('');
  const [confirmPassword, setConfirmPassword] = useState('');
  const [isLoading, setIsLoading] = useState(false);
  const { toast } = useToast();
  const navigate = useNavigate();

  useEffect(() => {
    const urlToken = searchParams.get('token');
    if (urlToken) {
      setToken(urlToken);
    }
  }, [searchParams]);

  const handleSubmit = async (e) => {
    e.preventDefault();
    if (!token || !newPassword || !confirmPassword) {
      toast.error(t('validation.required'));
      return;
    }

    if (newPassword !== confirmPassword) {
      toast.error(t('validation.passwordMatch'));
      return;
    }

    if (newPassword.length < 6) {
      toast.error(t('validation.minLength', { count: 6 }));
      return;
    }

    setIsLoading(true);
    try {
      await userService.resetPassword(token, newPassword);
      toast.success(t('common.success'));
      navigate('/login');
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
          <h2 className="text-3xl font-bold text-gray-900 dark:text-white">{t('auth.setNewPassword')}</h2>
          <p className="mt-2 text-gray-600 dark:text-gray-400">{t('auth.newPassword')}</p>
        </div>

        <div className="bg-white dark:bg-gray-800 p-8 rounded-2xl shadow-sm border border-gray-100 dark:border-gray-700">
          <form className="space-y-6" onSubmit={handleSubmit}>
            <Input
              label="Token"
              type="text"
              value={token}
              onChange={(e) => setToken(e.target.value)}
              placeholder="Token"
              disabled={!!searchParams.get('token')}
            />

            <Input
              label={t('auth.newPassword')}
              type="password"
              value={newPassword}
              onChange={(e) => setNewPassword(e.target.value)}
              placeholder={t('auth.passwordPlaceholder')}
            />

            <Input
              label={t('auth.confirmPassword')}
              type="password"
              value={confirmPassword}
              onChange={(e) => setConfirmPassword(e.target.value)}
              placeholder={t('auth.passwordPlaceholder')}
            />

            <Button type="submit" className="w-full" isLoading={isLoading}>
              {t('profile.updatePassword')}
            </Button>

            <div className="text-center">
              <Link to="/login" className="text-sm font-medium text-tea-600 hover:text-tea-500">
                {t('auth.backToLogin')}
              </Link>
            </div>
          </form>
        </div>
      </div>
    </div>
  );
};

export default ResetPasswordPage;
