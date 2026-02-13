import React, { useState, useEffect } from 'react';
import { useTranslation } from 'react-i18next';
import { useToast } from '../../context/ToastContext';
import adminService from '../../services/adminService';

const UserManagement = () => {
  const { t } = useTranslation();
  const { toast } = useToast();
  const [users, setUsers] = useState([]);
  const [loading, setLoading] = useState(true);
  const [filter, setFilter] = useState('ALL');

  useEffect(() => {
    loadUsers();
  }, []);

  const loadUsers = async () => {
    setLoading(true);
    try {
      const data = await adminService.getAllUsers();
      setUsers(data);
    } catch (error) {
      toast.error(t('common.error'));
    } finally {
      setLoading(false);
    }
  };

  const toggleStatus = async (userId) => {
    const user = users.find(u => u.id === userId);
    if (!user) return;

    try {
      await adminService.toggleUserStatus(userId, !user.active);
      toast.success(t('common.success'));
      loadUsers();
    } catch (error) {
      toast.error(t('common.error'));
    }
  };

  return (
    <div className="space-y-6 animate-fade-in">
       <div className="flex justify-between items-center">
         <h1 className="text-2xl font-bold text-gray-900 dark:text-white">{t('admin.userManagement')}</h1>
       </div>

       <div className="bg-white dark:bg-gray-800 rounded-2xl shadow-sm border border-gray-100 dark:border-gray-700 overflow-hidden">
          <div className="overflow-x-auto">
             <table className="w-full text-left border-collapse">
               <thead>
                 <tr className="bg-gray-50 dark:bg-gray-700/50 text-gray-600 dark:text-gray-300 text-xs uppercase tracking-wider">
                   <th className="p-4 font-semibold">{t('admin.user')}</th>
                   <th className="p-4 font-semibold">{t('admin.role')}</th>
                   <th className="p-4 font-semibold">{t('admin.status')}</th>
                   <th className="p-4 font-semibold text-right">{t('common.actions')}</th>
                 </tr>
               </thead>
               <tbody className="divide-y divide-gray-100 dark:divide-gray-700">
                 {users.filter(user => filter === 'ALL' || user.role === filter).map(user => (
                   <tr key={user.id} className="hover:bg-gray-50 dark:hover:bg-gray-700/30 transition-colors">
                     <td className="p-4">
                       <div className="flex items-center gap-3">
                         <div className="w-8 h-8 rounded-full bg-gradient-to-br from-tea-400 to-sky-400 flex items-center justify-center text-white text-xs font-bold">
                           {user.fullName.substring(0, 2)}
                         </div>
                         <div>
                           <div className="font-medium text-gray-900 dark:text-white">{user.fullName}</div>
                           <div className="text-xs text-gray-500">{user.email}</div>
                         </div>
                       </div>
                     </td>
                     <td className="p-4">
                       <span className={`px-2 py-1 rounded text-xs font-bold ${
                         user.role === 'MUSTAHSIL' 
                           ? 'bg-tea-100 text-tea-700 dark:bg-tea-900/30 dark:text-tea-300' 
                           : 'bg-sky-100 text-sky-700 dark:bg-sky-900/30 dark:text-sky-300'
                       }`}>
                         {user.role === 'MUSTAHSIL' ? t('auth.roleProducer') : t('auth.roleWorker')}
                       </span>
                     </td>
                     <td className="p-4">
                        <span className={`px-2 py-1 rounded text-xs font-bold ${
                         user.active 
                           ? 'text-green-600 dark:text-green-400' 
                           : 'text-red-600 dark:text-red-400 bg-red-50 dark:bg-red-900/20'
                       }`}>
                         {user.active ? t('admin.active') : t('admin.banned')}
                       </span>
                     </td>
                     <td className="p-4 text-right">
                       <button 
                         onClick={() => toggleStatus(user.id)}
                         className={`text-sm font-medium hover:underline ${
                           user.active ? 'text-red-500' : 'text-green-500'
                         }`}
                       >
                         {user.active ? t('admin.ban') : t('admin.unban')}
                       </button>
                     </td>
                   </tr>
                 ))}
               </tbody>
             </table>
          </div>
       </div>
    </div>
  );
};

export default UserManagement;
