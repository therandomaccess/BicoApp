import React, { createContext, useContext, useState, useCallback } from 'react';

const ToastContext = createContext(null);

// SVG İkonlar
const Icons = {
  success: (
    <svg className="w-6 h-6" fill="none" viewBox="0 0 24 24" stroke="currentColor">
      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M5 13l4 4L19 7" />
    </svg>
  ),
  error: (
    <svg className="w-6 h-6" fill="none" viewBox="0 0 24 24" stroke="currentColor">
      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 8v4m0 4h.01M21 12a9 9 0 11-18 0 9 9 0 0118 0z" />
    </svg>
  ),
  warning: (
    <svg className="w-6 h-6" fill="none" viewBox="0 0 24 24" stroke="currentColor">
      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 9v2m0 4h.01m-6.938 4h13.856c1.54 0 2.502-1.667 1.732-3L13.732 4c-.77-1.333-2.694-1.333-3.464 0L3.34 16c-.77 1.333.192 3 1.732 3z" />
    </svg>
  ),
  info: (
    <svg className="w-6 h-6" fill="none" viewBox="0 0 24 24" stroke="currentColor">
      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M13 16h-1v-4h-1m1-4h.01M21 12a9 9 0 11-18 0 9 9 0 0118 0z" />
    </svg>
  ),
};

// Toast stilleri (Modern & Clean)
const toastStyles = {
  success: {
    wrapper: 'bg-white border-l-4 border-tea-500',
    iconWrapper: 'text-tea-500 bg-tea-50',
    title: 'İşlem Başarılı',
  },
  error: {
    wrapper: 'bg-white border-l-4 border-red-500',
    iconWrapper: 'text-red-500 bg-red-50',
    title: 'Hata Oluştu',
  },
  warning: {
    wrapper: 'bg-white border-l-4 border-amber-500',
    iconWrapper: 'text-amber-500 bg-amber-50',
    title: 'Dikkat',
  },
  info: {
    wrapper: 'bg-white border-l-4 border-sky-500',
    iconWrapper: 'text-sky-500 bg-sky-50',
    title: 'Bilgi',
  },
};

const Toast = ({ id, message, type, onClose }) => {
  const style = toastStyles[type] || toastStyles.info;
  
  return (
    <div
      className={`
        ${style.wrapper} 
        w-full max-w-sm rounded-lg shadow-lg pointer-events-auto
        flex ring-1 ring-black ring-opacity-5 overflow-hidden
        animate-slide-in-right transform transition-all duration-300
      `}
      role="alert"
    >
      <div className="p-4 flex items-start gap-4 w-full">
        <div className={`flex-shrink-0 p-1 rounded-full ${style.iconWrapper}`}>
          {Icons[type]}
        </div>
        
        <div className="flex-1 w-0 pt-0.5">
          <p className="text-sm font-semibold text-gray-900">
            {style.title}
          </p>
          <p className="mt-1 text-sm text-gray-500 leading-relaxed">
            {message}
          </p>
        </div>

        <button 
          onClick={() => onClose(id)}
          className="flex-shrink-0 ml-4 text-gray-400 hover:text-gray-500 focus:outline-none"
        >
          <span className="sr-only">Kapat</span>
          <svg className="w-5 h-5" viewBox="0 0 20 20" fill="currentColor">
            <path fillRule="evenodd" d="M4.293 4.293a1 1 0 011.414 0L10 8.586l4.293-4.293a1 1 0 111.414 1.414L11.414 10l4.293 4.293a1 1 0 01-1.414 1.414L10 11.414l-4.293 4.293a1 1 0 01-1.414-1.414L8.586 10 4.293 5.707a1 1 0 010-1.414z" clipRule="evenodd" />
          </svg>
        </button>
      </div>
    </div>
  );
};

// Toast Container - Sağ Üst Konumda
const ToastContainer = ({ toasts, removeToast }) => {
  if (toasts.length === 0) return null;
  
  return (
    <div className="fixed top-20 right-4 z-[9999] flex flex-col gap-3 w-full max-w-sm pointer-events-none">
      {toasts.map((toast) => (
        <Toast key={toast.id} {...toast} onClose={removeToast} />
      ))}
    </div>
  );
};

export const ToastProvider = ({ children }) => {
  const [toasts, setToasts] = useState([]);

  const removeToast = useCallback((id) => {
    setToasts((prev) => prev.filter((t) => t.id !== id));
  }, []);

  const addToast = useCallback((message, type = 'info', duration = 4000) => {
    const id = Date.now() + Math.random();
    setToasts((prev) => [...prev, { id, message, type }]);
    
    if (duration > 0) {
      setTimeout(() => removeToast(id), duration);
    }
  }, [removeToast]);

  const toast = {
    success: (msg, dur) => addToast(msg, 'success', dur),
    error: (msg, dur) => addToast(msg, 'error', dur ?? 6000),
    warning: (msg, dur) => addToast(msg, 'warning', dur),
    info: (msg, dur) => addToast(msg, 'info', dur),
  };

  return (
    <ToastContext.Provider value={{ toast, addToast, removeToast }}>
      {children}
      <ToastContainer toasts={toasts} removeToast={removeToast} />
    </ToastContext.Provider>
  );
};

export const useToast = () => {
  const context = useContext(ToastContext);
  if (!context) throw new Error('useToast must be used within a ToastProvider');
  return context;
};
