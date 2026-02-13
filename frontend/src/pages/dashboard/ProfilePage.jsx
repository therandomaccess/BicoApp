import React, { useState, useEffect } from 'react';
import { useTranslation } from 'react-i18next';
import { useAuth } from '../../context/AuthContext';
import { useToast } from '../../context/ToastContext';
import userService from '../../services/userService';
import { parseApiError } from '../../utils';
import Button from '../../components/ui/Button';
import Input from '../../components/ui/Input';
import StarRating from '../../components/ui/StarRating';

const ProfilePage = () => {
  const { t } = useTranslation();
  const { user, updateUser } = useAuth();
  const { toast } = useToast();
  const [activeTab, setActiveTab] = useState('profile');
  const [isLoading, setIsLoading] = useState(false);

  const [profileData, setProfileData] = useState({
    fullName: '',
    phone: '',
    location: '',
    bio: ''
  });

  const [passwordData, setPasswordData] = useState({
    currentPassword: '',
    newPassword: '',
    confirmPassword: ''
  });

  useEffect(() => {
    if (user) {
      setProfileData({
        fullName: user.fullName || '',
        phone: user.phone || '',
        location: user.location || '',
        bio: user.bio || ''
      });
    }
  }, [user]);

  const handleProfileUpdate = async (e) => {
    e.preventDefault();
    setIsLoading(true);
    try {
      const updatedUser = await userService.updateProfile(profileData);
      updateUser(updatedUser);
      toast.success(t('common.success'));
    } catch (error) {
      toast.error(parseApiError(error, t('common.error')));
    } finally {
      setIsLoading(false);
    }
  };

  const handlePasswordChange = async (e) => {
    e.preventDefault();
    if (passwordData.newPassword !== passwordData.confirmPassword) {
      toast.error(t('validation.passwordMatch'));
      return;
    }
    if (passwordData.newPassword.length < 6) {
      toast.error(t('validation.minLength', { count: 6 }));
      return;
    }

    setIsLoading(true);
    try {
      await userService.changePassword({
        currentPassword: passwordData.currentPassword,
        newPassword: passwordData.newPassword
      });
      toast.success(t('common.success'));
      setPasswordData({ currentPassword: '', newPassword: '', confirmPassword: '' });
    } catch (error) {
      toast.error(parseApiError(error, t('common.error')));
    } finally {
      setIsLoading(false);
    }
  };

  return (
    <div className="max-w-4xl mx-auto space-y-8 animate-fade-in">
      {/* Header Profile Card */}
      <div className="bg-white dark:bg-gray-800 p-8 rounded-3xl shadow-sm border border-gray-100 dark:border-gray-700 flex flex-col md:flex-row items-center gap-8">
        <div className="flex-shrink-0">
          <div className="w-24 h-24 bg-gradient-to-br from-tea-100 to-tea-200 dark:from-tea-800 dark:to-tea-900 rounded-full flex items-center justify-center text-3xl font-bold text-tea-700 dark:text-tea-300 shadow-inner">
            {user?.fullName?.split(' ').map(n => n[0]).join('').slice(0, 2).toUpperCase()}
          </div>
        </div>
        <div className="text-center md:text-left flex-grow">
          <h1 className="text-2xl font-bold text-gray-900 dark:text-white">{user?.fullName}</h1>
          <div className="flex flex-wrap justify-center md:justify-start items-center gap-3 mt-2">
            <span className={`px-3 py-1 rounded-full text-xs font-bold uppercase tracking-wider ${
              user?.role === 'MUSTAHSIL' ? 'bg-tea-50 dark:bg-tea-900/30 text-tea-700 dark:text-tea-400' : 'bg-earth-50 dark:bg-earth-900/30 text-earth-700 dark:text-earth-400'
            }`}>
              {user?.role === 'MUSTAHSIL' ? t('auth.roleProducer') : t('auth.roleWorker')}
            </span>
            <span className="text-gray-500 dark:text-gray-400 text-sm flex items-center gap-1">
              📍 {user?.location || t('auth.location')}
            </span>
          </div>
          {user?.rating !== undefined && (
            <div className="mt-3 inline-flex items-center gap-2 bg-amber-50 dark:bg-amber-900/20 px-3 py-1 rounded-lg border border-amber-100 dark:border-amber-900/30">
              <StarRating rating={user.rating} size="md" />
              <span className="font-bold text-amber-700 dark:text-amber-500">{user.rating.toFixed(1)}</span>
              <span className="text-xs text-amber-600 dark:text-amber-600">({user.ratingCount} {t('dashboard.rating')})</span>
            </div>
          )}
        </div>
      </div>

      {/* Tabs */}
      <div className="bg-white dark:bg-gray-800 rounded-2xl shadow-sm border border-gray-100 dark:border-gray-700 overflow-hidden">
        <div className="flex border-b border-gray-100 dark:border-gray-700">
          <button
            onClick={() => setActiveTab('profile')}
            className={`flex-1 py-4 text-center font-medium text-sm transition-colors ${
              activeTab === 'profile' ? 'bg-tea-50 dark:bg-tea-900/20 text-tea-700 dark:text-tea-400 border-b-2 border-tea-500' : 'text-gray-500 hover:bg-gray-50 dark:hover:bg-gray-700'
            }`}
          >
            👤 {t('profile.personalInfo')}
          </button>
          <button
            onClick={() => setActiveTab('security')}
            className={`flex-1 py-4 text-center font-medium text-sm transition-colors ${
              activeTab === 'security' ? 'bg-tea-50 dark:bg-tea-900/20 text-tea-700 dark:text-tea-400 border-b-2 border-tea-500' : 'text-gray-500 hover:bg-gray-50 dark:hover:bg-gray-700'
            }`}
          >
            🔒 {t('profile.changePassword')}
          </button>
        </div>

        <div className="p-8">
          {activeTab === 'profile' ? (
            <form onSubmit={handleProfileUpdate} className="space-y-6 max-w-2xl mx-auto">
              <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                <Input
                  label={t('auth.fullName')}
                  value={profileData.fullName}
                  onChange={(e) => setProfileData({...profileData, fullName: e.target.value})}
                  placeholder={t('auth.fullName')}
                />
                <Input
                  label={t('auth.phone')}
                  value={profileData.phone}
                  onChange={(e) => setProfileData({...profileData, phone: e.target.value})}
                  placeholder="05XXXXXXXXX"
                />
              </div>
              
              <Input
                label={t('auth.location')}
                value={profileData.location}
                onChange={(e) => setProfileData({...profileData, location: e.target.value})}
                placeholder={t('jobs.searchPlaceholder')}
              />

              <div className="space-y-1">
                <label className="block text-sm font-medium text-gray-700 dark:text-gray-300 ml-1">{t('profile.bio')}</label>
                <textarea
                  className="w-full px-4 py-3 rounded-xl bg-gray-50 dark:bg-gray-700 border border-gray-200 dark:border-gray-600 focus:bg-white dark:focus:bg-gray-600 focus:ring-2 focus:ring-tea-500 focus:outline-none transition-all text-gray-900 dark:text-white"
                  rows="4"
                  value={profileData.bio}
                  onChange={(e) => setProfileData({...profileData, bio: e.target.value})}
                  placeholder={t('profile.bioPlaceholder')}
                ></textarea>
                <p className="text-xs text-gray-400 text-right">{profileData.bio.length}/500</p>
              </div>

              <div className="pt-4 flex justify-end">
                <Button type="submit" isLoading={isLoading} className="px-8">
                  {t('common.save')}
                </Button>
              </div>
            </form>
          ) : (
            <form onSubmit={handlePasswordChange} className="space-y-6 max-w-xl mx-auto">
              <Input
                label={t('profile.currentPassword')}
                type="password"
                value={passwordData.currentPassword}
                onChange={(e) => setPasswordData({...passwordData, currentPassword: e.target.value})}
                placeholder={t('auth.passwordPlaceholder')}
              />

              <div className="border-t border-gray-100 dark:border-gray-700 my-4"></div>

              <Input
                label={t('profile.newPassword')}
                type="password"
                value={passwordData.newPassword}
                onChange={(e) => setPasswordData({...passwordData, newPassword: e.target.value})}
                placeholder={t('auth.passwordPlaceholder')}
              />

              <Input
                label={t('profile.confirmPassword')}
                type="password"
                value={passwordData.confirmPassword}
                onChange={(e) => setPasswordData({...passwordData, confirmPassword: e.target.value})}
                placeholder={t('auth.passwordPlaceholder')}
              />

              <div className="pt-4 flex justify-end">
                <Button type="submit" variant="primary" isLoading={isLoading} className="px-8">
                  {t('profile.updatePassword')}
                </Button>
              </div>
            </form>
          )}
        </div>
      </div>
    </div>
  );
};

export default ProfilePage;
