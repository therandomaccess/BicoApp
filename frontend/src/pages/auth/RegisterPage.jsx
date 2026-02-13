import React, { useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { useTranslation } from 'react-i18next';
import { useAuth } from '../../context/AuthContext';
import { useToast } from '../../context/ToastContext';
import { useFormValidation } from '../../hooks/useFormValidation';
import Button from '../../components/ui/Button';
import Input from '../../components/ui/Input';

const RegisterPage = () => {
  const { t } = useTranslation();
  const [role, setRole] = useState('ISCI');
  const [location, setLocation] = useState('');
  const [isLoading, setIsLoading] = useState(false);
  
  const { register } = useAuth();
  const { toast } = useToast();
  const navigate = useNavigate();

  // Validation kuralları
  const validationRules = {
    fullName: {
      required: true,
      label: t('auth.fullName'),
      minLength: 2,
      minLengthMessage: t('validation.minLength', { count: 2 }),
    },
    email: {
      required: true,
      label: t('auth.email'),
      email: true,
      emailMessage: t('validation.email'),
    },
    phone: {
      required: true,
      label: t('auth.phone'),
      phone: true,
    },
    password: {
      required: true,
      label: t('auth.password'),
      minLength: 6,
      minLengthMessage: t('validation.minLength', { count: 6 }),
    },
    confirmPassword: {
      required: true,
      label: t('auth.confirmPassword'),
      validate: (value, values) => {
        if (value !== values.password) {
          return t('validation.passwordMatch');
        }
        return null;
      },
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
      fullName: '',
      email: '',
      phone: '',
      password: '',
      confirmPassword: '',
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
      await register({
        fullName: values.fullName,
        email: values.email,
        phone: values.phone,
        password: values.password,
        role,
        location,
      });
      toast.success(t('common.success'));
      navigate('/dashboard');
    } catch (err) {
      toast.error(err.response?.data?.message || t('errors.registerFailed'));
    } finally {
      setIsLoading(false);
    }
  };

  return (
    <div className="min-h-screen flex items-center justify-center bg-gray-50 dark:bg-gray-900 py-12 px-4 sm:px-6 lg:px-8">
      <div className="max-w-xl w-full space-y-8 animate-fade-in">
        <div className="text-center">
          <Link to="/" className="inline-flex items-center gap-2 mb-6">
            <span className="text-3xl">🍃</span>
            <span className="text-3xl font-bold text-gray-900 dark:text-white">
              Bico<span className="text-tea-600">App</span>
            </span>
          </Link>
          <h2 className="text-3xl font-bold text-gray-900 dark:text-white">{t('auth.createAccount')}</h2>
          <p className="mt-2 text-gray-600 dark:text-gray-400">{t('auth.joinPlatform')}</p>
        </div>

        <div className="bg-white dark:bg-gray-800 p-8 rounded-2xl shadow-sm border border-gray-100 dark:border-gray-700">
          <form className="space-y-6" onSubmit={handleSubmit} noValidate>
            {/* Rol Seçimi */}
            <div className="grid grid-cols-2 gap-4 mb-6">
              <button
                type="button"
                onClick={() => setRole('MUSTAHSIL')}
                className={`p-4 rounded-xl border-2 transition-all ${
                  role === 'MUSTAHSIL'
                    ? 'border-tea-600 bg-tea-50 dark:bg-tea-900/30 text-tea-700 dark:text-tea-400'
                    : 'border-gray-200 dark:border-gray-600 hover:border-tea-300'
                }`}
              >
                <div className="text-2xl mb-2">🌱</div>
                <div className="font-semibold text-gray-900 dark:text-white">{t('auth.roleProducer')}</div>
                <div className="text-xs text-gray-500 dark:text-gray-400 mt-1">{t('navbar.postJob')}</div>
              </button>

              <button
                type="button"
                onClick={() => setRole('ISCI')}
                className={`p-4 rounded-xl border-2 transition-all ${
                  role === 'ISCI'
                    ? 'border-earth-600 bg-earth-50 dark:bg-earth-900/30 text-earth-700 dark:text-earth-400'
                    : 'border-gray-200 dark:border-gray-600 hover:border-earth-300'
                }`}
              >
                <div className="text-2xl mb-2">👷</div>
                <div className="font-semibold text-gray-900 dark:text-white">{t('auth.roleWorker')}</div>
                <div className="text-xs text-gray-500 dark:text-gray-400 mt-1">{t('navbar.findJob')}</div>
              </button>
            </div>

            <Input
              label={t('auth.fullName')}
              name="fullName"
              value={values.fullName}
              onChange={handleChange}
              onBlur={handleBlur}
              error={getFieldError('fullName')}
              placeholder={t('auth.fullName')}
            />

            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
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
                label={t('auth.phone')}
                name="phone"
                value={values.phone}
                onChange={handleChange}
                onBlur={handleBlur}
                error={getFieldError('phone')}
                placeholder="05XXXXXXXXX"
              />
            </div>

            <Input
              label={t('auth.location')}
              name="location"
              value={location}
              onChange={(e) => setLocation(e.target.value)}
              placeholder={t('jobs.searchPlaceholder')}
            />

            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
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
              <Input
                label={t('auth.confirmPassword')}
                type="password"
                name="confirmPassword"
                value={values.confirmPassword}
                onChange={handleChange}
                onBlur={handleBlur}
                error={getFieldError('confirmPassword')}
                placeholder={t('auth.passwordPlaceholder')}
              />
            </div>

            <Button type="submit" className="w-full" isLoading={isLoading}>
              {t('auth.registerButton')}
            </Button>
          </form>

          <div className="mt-6 text-center text-sm">
            <span className="text-gray-600 dark:text-gray-400">{t('auth.hasAccount')} </span>
            <Link to="/login" className="font-medium text-tea-600 hover:text-tea-500">
              {t('auth.loginNow')}
            </Link>
          </div>
        </div>
      </div>
    </div>
  );
};

export default RegisterPage;
