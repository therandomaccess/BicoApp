import React, { useState } from 'react';
import { useTranslation } from 'react-i18next';
import { useToast } from '../context/ToastContext';
import Input from '../components/ui/Input';
import Button from '../components/ui/Button';

const ContactPage = () => {
  const { t } = useTranslation();
  const { toast } = useToast();
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    subject: '',
    message: ''
  });
  const [loading, setLoading] = useState(false);

  const handleChange = (e) => {
    const { name, value } = e.target;
    setFormData(prev => ({ ...prev, [name]: value }));
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    setLoading(true);

    setTimeout(() => {
      setLoading(false);
      toast.success(t('common.success'));
      setFormData({ name: '', email: '', subject: '', message: '' });
    }, 1500);
  };

  return (
    <div className="min-h-screen bg-gray-50 dark:bg-gray-900 transition-colors duration-300 py-12 px-4">
      <div className="container mx-auto max-w-6xl animate-fade-in">
        <div className="text-center mb-16">
          <h1 className="text-4xl font-bold text-gray-900 dark:text-white mb-4">{t('contact.title')}</h1>
          <p className="text-xl text-gray-600 dark:text-gray-400">
            {t('contact.subtitle')}
          </p>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12">
          {/* Contact Info */}
          <div className="space-y-8">
            <div className="bg-white dark:bg-gray-800 p-8 rounded-2xl shadow-sm border border-gray-100 dark:border-gray-700">
              <h3 className="text-2xl font-bold text-gray-900 dark:text-white mb-6">{t('contact.title')}</h3>
              
              <div className="space-y-6">
                <div className="flex items-start gap-4">
                  <div className="w-12 h-12 bg-tea-50 dark:bg-tea-900/30 text-tea-600 rounded-lg flex items-center justify-center text-xl shrink-0">
                    📍
                  </div>
                  <div>
                    <h4 className="font-bold text-gray-900 dark:text-white mb-1">{t('contact.address')}</h4>
                    <p className="text-gray-600 dark:text-gray-300">
                      Recep Tayyip Erdoğan Üniversitesi<br />
                      Zihni Derin Yerleşkesi, Teknokent Binası<br />
                      Rize, Türkiye
                    </p>
                  </div>
                </div>

                <div className="flex items-start gap-4">
                  <div className="w-12 h-12 bg-sky-50 dark:bg-sky-900/30 text-sky-600 rounded-lg flex items-center justify-center text-xl shrink-0">
                    📧
                  </div>
                  <div>
                    <h4 className="font-bold text-gray-900 dark:text-white mb-1">{t('contact.email')}</h4>
                    <p className="text-gray-600 dark:text-gray-300">iletisim@bicoapp.com</p>
                    <p className="text-gray-500 text-sm">24/7</p>
                  </div>
                </div>

                <div className="flex items-start gap-4">
                  <div className="w-12 h-12 bg-amber-50 dark:bg-amber-900/30 text-amber-600 rounded-lg flex items-center justify-center text-xl shrink-0">
                    📱
                  </div>
                  <div>
                    <h4 className="font-bold text-gray-900 dark:text-white mb-1">{t('contact.phone')}</h4>
                    <p className="text-gray-600 dark:text-gray-300">+90 (464) 123 45 67</p>
                    <p className="text-gray-500 text-sm">{t('contact.workingHours')}: 09:00 - 18:00</p>
                  </div>
                </div>
              </div>
            </div>

            {/* Map Placeholder */}
            <div className="bg-gray-200 dark:bg-gray-700 h-64 rounded-2xl overflow-hidden relative">
               <div className="absolute inset-0 flex items-center justify-center text-gray-500 dark:text-gray-400">
                  <div className="text-center">
                    <span className="text-4xl block mb-2">🗺️</span>
                    <span>Map</span>
                  </div>
               </div>
            </div>
          </div>

          {/* Contact Form */}
          <div className="bg-white dark:bg-gray-800 p-8 rounded-2xl shadow-lg border border-gray-100 dark:border-gray-700">
            <h3 className="text-2xl font-bold text-gray-900 dark:text-white mb-6">{t('contact.send')}</h3>
            <form onSubmit={handleSubmit} className="space-y-6">
              <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                <Input
                  label={t('contact.name')}
                  name="name"
                  value={formData.name}
                  onChange={handleChange}
                  required
                  placeholder={t('auth.fullName')}
                />
                <Input
                  label={t('contact.email')}
                  type="email"
                  name="email"
                  value={formData.email}
                  onChange={handleChange}
                  required
                  placeholder={t('auth.emailPlaceholder')}
                />
              </div>
              
              <Input
                label={t('contact.subject')}
                name="subject"
                value={formData.subject}
                onChange={handleChange}
                required
                placeholder={t('contact.subject')}
              />

              <div className="space-y-1">
                <label className="block text-sm font-medium text-gray-700 dark:text-gray-300">
                  {t('contact.message')}
                </label>
                <textarea
                  name="message"
                  value={formData.message}
                  onChange={handleChange}
                  required
                  rows="4"
                  className="w-full px-4 py-3 rounded-xl bg-white dark:bg-gray-800 border border-gray-200 dark:border-gray-700 text-gray-900 dark:text-white placeholder-gray-400 dark:placeholder-gray-500 focus:outline-none focus:ring-2 focus:ring-tea-500 focus:border-transparent transition-all"
                  placeholder={t('contact.message')}
                ></textarea>
              </div>

              <Button type="submit" className="w-full" isLoading={loading}>
                {t('contact.send')}
              </Button>
            </form>
          </div>
        </div>
      </div>
    </div>
  );
};

export default ContactPage;
