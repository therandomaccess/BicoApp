import React, { useState } from 'react';
import { Link, Outlet, useLocation, useNavigate } from 'react-router-dom';
import { useAuth } from '../../context/AuthContext';
import { useToast } from '../../context/ToastContext';
import ThemeToggle from '../ui/ThemeToggle';

const AdminLayout = () => {
  const { user, logout } = useAuth();
  const { toast } = useToast();
  const location = useLocation();
  const navigate = useNavigate();
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);

  const handleLogout = () => {
    logout();
    navigate('/login');
    toast.success('Admin oturumu kapatıldı');
  };

  const navItems = [
    { path: '/admin', icon: '📊', label: 'Genel Bakış' },
    { path: '/admin/users', icon: '👥', label: 'Kullanıcılar' },
    { path: '/admin/jobs', icon: '📋', label: 'İlan Yönetimi' },
    { path: '/admin/settings', icon: '⚙️', label: 'Ayarlar' },
  ];

  return (
    <div className="min-h-screen flex bg-gray-100 dark:bg-gray-900 transition-colors duration-300">
      {/* Sidebar - Desktop */}
      <aside className="hidden md:flex flex-col w-64 bg-slate-800 text-white fixed h-full z-30">
        <div className="p-6 border-b border-slate-700 flex items-center gap-2">
          <span className="text-2xl">🛡️</span>
          <div className="font-bold text-xl">Bico<span className="text-tea-400">Admin</span></div>
        </div>

        <nav className="flex-1 overflow-y-auto py-4">
          <ul className="space-y-1 px-3">
            {navItems.map((item) => (
              <li key={item.path}>
                <Link
                  to={item.path}
                  className={`flex items-center gap-3 px-4 py-3 rounded-lg transition-colors ${
                    location.pathname === item.path
                      ? 'bg-tea-600 text-white shadow-lg shadow-tea-900/20'
                      : 'text-slate-300 hover:bg-slate-700 hover:text-white'
                  }`}
                >
                  <span>{item.icon}</span>
                  <span className="font-medium">{item.label}</span>
                </Link>
              </li>
            ))}
          </ul>
        </nav>

        <div className="p-4 border-t border-slate-700">
           <div className="flex items-center gap-3 px-4 py-3 mb-2">
              <div className="w-8 h-8 rounded-full bg-tea-500 flex items-center justify-center font-bold text-sm">
                {user?.fullName?.substring(0, 2).toUpperCase() || 'AD'}
              </div>
              <div className="overflow-hidden">
                <div className="text-sm font-medium truncate">{user?.fullName}</div>
                <div className="text-xs text-slate-400">Administrator</div>
              </div>
           </div>
           <button 
             onClick={handleLogout}
             className="w-full flex items-center gap-2 px-4 py-2 text-sm text-red-400 hover:text-red-300 hover:bg-red-900/20 rounded-lg transition-colors"
           >
             <span>🚪</span> Çıkış Yap
           </button>
        </div>
      </aside>

      {/* Mobile Header */}
      <div className="md:hidden fixed top-0 w-full bg-slate-800 text-white z-40 flex items-center justify-between p-4 shadow-md">
         <div className="font-bold text-lg flex items-center gap-2">
           <span>🛡️</span> BicoAdmin
         </div>
         <button onClick={() => setIsMobileMenuOpen(!isMobileMenuOpen)} className="p-2">
           <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
             <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d={isMobileMenuOpen ? "M6 18L18 6M6 6l12 12" : "M4 6h16M4 12h16M4 18h16"} />
           </svg>
         </button>
      </div>

      {/* Mobile Menu Overlay */}
      {isMobileMenuOpen && (
        <div className="md:hidden fixed inset-0 bg-slate-900/50 z-30" onClick={() => setIsMobileMenuOpen(false)}></div>
      )}

      {/* Mobile Sidebar */}
      <aside className={`md:hidden fixed top-[64px] left-0 w-64 h-[calc(100vh-64px)] bg-slate-800 text-white z-40 transition-transform transform ${isMobileMenuOpen ? 'translate-x-0' : '-translate-x-full'}`}>
        <nav className="h-full overflow-y-auto py-4">
           <ul className="space-y-1 px-3">
            {navItems.map((item) => (
              <li key={item.path}>
                <Link
                  to={item.path}
                  onClick={() => setIsMobileMenuOpen(false)}
                  className={`flex items-center gap-3 px-4 py-3 rounded-lg transition-colors ${
                    location.pathname === item.path
                      ? 'bg-tea-600 text-white'
                      : 'text-slate-300 hover:bg-slate-700'
                  }`}
                >
                  <span>{item.icon}</span>
                  <span className="font-medium">{item.label}</span>
                </Link>
              </li>
            ))}
             <li className="mt-8 border-t border-slate-700 pt-4">
               <button 
                 onClick={handleLogout}
                 className="w-full flex items-center gap-3 px-4 py-3 text-red-400 hover:bg-slate-700 rounded-lg"
               >
                 <span>🚪</span> Çıkış Yap
               </button>
             </li>
           </ul>
        </nav>
      </aside>

      {/* Main Content Area */}
      <main className="flex-1 md:ml-64 p-6 mt-16 md:mt-0 overflow-x-hidden">
        <div className="max-w-7xl mx-auto animate-fade-in">
          <div className="flex justify-end mb-6">
             <ThemeToggle />
          </div>
          <Outlet />
        </div>
      </main>
    </div>
  );
};

export default AdminLayout;
