import React, { useState } from 'react';
import { useTranslation } from 'react-i18next';
import { useAuth } from '../../context/AuthContext';
import { useToast } from '../../context/ToastContext';
import { useFormValidation } from '../../hooks/useFormValidation';
import jobService from '../../services/jobService';
import Button from '../../components/ui/Button';
import Input from '../../components/ui/Input';
import Modal from '../../components/ui/Modal';

const CreateJobModal = ({ isOpen, onClose, onSuccess }) => {
  const { t } = useTranslation();
  const { user } = useAuth();
  const { toast } = useToast();
  const [isSubmitting, setIsSubmitting] = useState(false);

  // Validation rules with i18n
  const jobValidationRules = {
    title: {
      required: true,
      label: t('createJob.title'),
      minLength: 10,
      minLengthMessage: t('validation.minLength', { count: 10 }),
      maxLength: 200,
    },
    description: {
      required: true,
      label: t('createJob.description'),
      minLength: 20,
      minLengthMessage: t('validation.minLength', { count: 20 }),
    },
    location: {
      required: true,
      label: t('auth.location'),
    },
    dailyWage: {
      required: true,
      label: t('createJob.dailyWage'),
      min: 100,
      minMessage: t('validation.min', { count: 100 }),
    },
    startDate: {
      required: true,
      label: t('createJob.startDate'),
      validate: (value) => {
        const selected = new Date(value);
        const today = new Date();
        today.setHours(0, 0, 0, 0);
        if (selected < today) return t('validation.futureDate');
        return null;
      }
    },
    workerCount: {
      required: true,
      label: t('createJob.workerCount'),
      min: 1,
    }
  };

  const {
    values,
    handleChange,
    handleBlur,
    validateForm,
    getFieldError,
    resetForm,
    setValues
  } = useFormValidation({
    title: '',
    description: '',
    location: user?.location || '',
    dailyWage: '',
    startDate: '',
    endDate: '',
    workerCount: 1,
    includesMeal: false,
    includesAccommodation: false,
    includesTransport: false
  }, jobValidationRules);

  const handleSubmit = async (e) => {
    e.preventDefault();
    
    if (!validateForm()) {
      toast.error(t('validation.checkForm'));
      return;
    }

    setIsSubmitting(true);
    try {
      await jobService.createJob({
        ...values,
        daily_wage: values.dailyWage,
        start_date: values.startDate,
        end_date: values.endDate,
        worker_count: values.workerCount,
        includes_meal: values.includesMeal,
        includes_accommodation: values.includesAccommodation,
        includes_transport: values.includesTransport
      });
      
      onSuccess();
      resetForm();
      if (user?.location) {
        setValues(prev => ({ ...prev, location: user.location }));
      }
      toast.success(t('common.success'));
      onClose();
    } catch (error) {
      console.error('Job creation error:', error);
      
      if (error.response?.data?.errors) {
        const backendErrors = error.response.data.errors;
        const msg = Object.values(backendErrors).join(', ');
        toast.error(msg);
      } else {
        toast.error(error.response?.data?.message || t('common.error'));
      }
    } finally {
      setIsSubmitting(false);
    }
  };

  return (
    <Modal 
      isOpen={isOpen} 
      onClose={onClose}
      title={t('createJob.modalTitle')}
    >
      <form id="create-job-form" onSubmit={handleSubmit} className="space-y-4">
        <Input
          label={t('createJob.title')}
          name="title"
          value={values.title}
          onChange={handleChange}
          onBlur={handleBlur}
          error={getFieldError('title')}
          placeholder={t('createJob.titlePlaceholder')}
        />
        
        <div className="space-y-1">
          <label className="block text-sm font-medium text-gray-700 dark:text-gray-300 ml-1">{t('createJob.description')}</label>
          <textarea
            name="description"
            className={`w-full px-4 py-3 rounded-xl bg-white dark:bg-gray-800 border focus:ring-2 focus:ring-tea-500 focus:outline-none transition-all text-gray-900 dark:text-white placeholder-gray-400 dark:placeholder-gray-500 ${
              getFieldError('description') ? 'border-red-300 focus:ring-red-200' : 'border-gray-200 dark:border-gray-700'
            }`}
            rows="3"
            value={values.description}
            onChange={handleChange}
            onBlur={handleBlur}
            placeholder={t('createJob.descriptionPlaceholder')}
          ></textarea>
          {getFieldError('description') && (
            <p className="mt-1 ml-1 text-sm text-red-500 animate-fade-in flex items-center">
              <svg className="w-4 h-4 mr-1" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 8v4m0 4h.01M21 12a9 9 0 11-18 0 9 9 0 0118 0z" />
              </svg>
              {getFieldError('description')}
            </p>
          )}
        </div>

        <div className="grid grid-cols-2 gap-4">
          <Input
            label={t('createJob.dailyWage')}
            type="number"
            name="dailyWage"
            value={values.dailyWage}
            onChange={handleChange}
            onBlur={handleBlur}
            error={getFieldError('dailyWage')}
            placeholder="1500"
          />
          <Input
            label={t('auth.location')}
            name="location"
            value={values.location}
            onChange={handleChange}
            onBlur={handleBlur}
            error={getFieldError('location')}
          />
        </div>

        <div className="grid grid-cols-2 gap-4">
          <Input
            label={t('createJob.startDate')}
            type="date"
            name="startDate"
            value={values.startDate}
            onChange={handleChange}
            onBlur={handleBlur}
            error={getFieldError('startDate')}
          />
          <Input
            label={t('createJob.workerCount')}
            type="number"
            min="1"
            name="workerCount"
            value={values.workerCount}
            onChange={handleChange}
            onBlur={handleBlur}
            error={getFieldError('workerCount')}
          />
        </div>

        <div className="space-y-2 pt-2">
          <label className="font-medium text-sm text-gray-700 dark:text-gray-300">{t('createJob.amenities')}</label>
          <div className="flex flex-wrap gap-4">
            <label className="flex items-center gap-2 cursor-pointer">
              <input 
                type="checkbox" 
                name="includesMeal"
                checked={values.includesMeal}
                onChange={handleChange}
                className="rounded text-tea-600 focus:ring-tea-500" 
              />
              <span className="text-sm text-gray-700 dark:text-gray-300">{t('createJob.includesMeal')}</span>
            </label>
            <label className="flex items-center gap-2 cursor-pointer">
              <input 
                type="checkbox" 
                name="includesTransport"
                checked={values.includesTransport}
                onChange={handleChange}
                className="rounded text-tea-600 focus:ring-tea-500" 
              />
              <span className="text-sm text-gray-700 dark:text-gray-300">{t('createJob.includesTransport')}</span>
            </label>
             <label className="flex items-center gap-2 cursor-pointer">
              <input 
                type="checkbox" 
                name="includesAccommodation"
                checked={values.includesAccommodation}
                onChange={handleChange}
                className="rounded text-tea-600 focus:ring-tea-500" 
              />
              <span className="text-sm text-gray-700 dark:text-gray-300">{t('createJob.includesAccommodation')}</span>
            </label>
          </div>
        </div>

        <div className="pt-4">
          <Button type="submit" className="w-full" isLoading={isSubmitting}>
            {t('createJob.publish')}
          </Button>
        </div>
      </form>
    </Modal>
  );
};

export default CreateJobModal;
