import React, { createContext, useContext, useState, useEffect } from 'react';
import { useToast } from './ToastContext';

const NotificationContext = createContext();

export const useNotifications = () => useContext(NotificationContext);

export const NotificationProvider = ({ children }) => {
  const [notifications, setNotifications] = useState([]);
  const [unreadCount, setUnreadCount] = useState(0);
  const { toast } = useToast();

  // Load from localStorage on mount
  useEffect(() => {
    const saved = localStorage.getItem('notifications');
    if (saved) {
      try {
        const parsed = JSON.parse(saved);
        setNotifications(parsed);
        setUnreadCount(parsed.filter(n => !n.read).length);
      } catch (e) {
        console.error("Failed to parse notifications", e);
      }
    } else {
      // Initial welcome notification
      addNotification({
        title: 'Hoş Geldiniz! 👋',
        message: 'BicoApp sistemine hoş geldiniz. Profilinizi tamamlamayı unutmayın.',
        type: 'SYSTEM'
      });
    }
  }, []);

  // Save to localStorage on change
  useEffect(() => {
    localStorage.setItem('notifications', JSON.stringify(notifications));
    setUnreadCount(notifications.filter(n => !n.read).length);
  }, [notifications]);

  const addNotification = (notification) => {
    const newNote = {
      id: Date.now(),
      timestamp: new Date().toISOString(),
      read: false,
      ...notification
    };

    setNotifications(prev => [newNote, ...prev]);
    
    // Also trigger a toast for visibility
    // toast.info(notification.title); 
    // Ses efekti (Opsiyonel)
    playNotificationSound();
  };

  const markAsRead = (id) => {
    setNotifications(prev => prev.map(n => 
      n.id === id ? { ...n, read: true } : n
    ));
  };

  const markAllAsRead = () => {
    setNotifications(prev => prev.map(n => ({ ...n, read: true })));
  };

  const clearAll = () => {
    setNotifications([]);
  };

  const playNotificationSound = () => {
    try {
      const audio = new Audio('/notification.mp3'); // Eğer dosya yoksa hata verebilir, try-catch içinde
      audio.play().catch(e => console.log('Audio play failed', e));
    } catch (e) {
      // Ignore
    }
  };

  const simulateNotification = () => {
    const types = ['INFO', 'SUCCESS', 'WARNING'];
    const messages = [
      { title: 'Yeni İş İlanı 🍵', message: 'Çayeli bölgesinde yeni bir iş ilanı yayınlandı.', type: 'INFO' },
      { title: 'Başvuru Güncellemesi ✅', message: 'Müstahsil başvurunuzu görüntüledi.', type: 'SUCCESS' },
      { title: 'Sistem Bakımı 🛠️', message: 'Bu gece 03:00\'te kısa süreli bakım yapılacak.', type: 'WARNING' },
      { title: 'Hava Durumu 🌧️', message: 'Yarın Rize\'de sağanak yağış bekleniyor.', type: 'INFO' }
    ];

    const randomMsg = messages[Math.floor(Math.random() * messages.length)];
    addNotification(randomMsg);
    toast.info(`🔔 Yeni Bildirim: ${randomMsg.title}`);
  };

  return (
    <NotificationContext.Provider value={{ 
      notifications, 
      unreadCount, 
      markAsRead, 
      markAllAsRead, 
      clearAll,
      addNotification,
      simulateNotification
    }}>
      {children}
    </NotificationContext.Provider>
  );
};
