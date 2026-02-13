import React, { createContext, useContext, useState, useEffect, useCallback } from 'react';
import authService from '../services/authService';
import storageService from '../services/storageService';

const AuthContext = createContext(null);

/**
 * AuthProvider - SOLID Compliant
 * - Uses storageService for DIP
 * - Separated concerns with useCallback
 */
export const AuthProvider = ({ children }) => {
  const [user, setUser] = useState(null);
  const [token, setToken] = useState(storageService.getToken());
  const [loading, setLoading] = useState(true);

  // Verify user on mount/token change
  useEffect(() => {
    const fetchUser = async () => {
      if (!token) {
        setLoading(false);
        return;
      }

      // Mock admin check
      if (storageService.isMockAdmin()) {
        const savedUser = storageService.getUser();
        if (savedUser) {
          setUser(savedUser);
        } else {
          setUser({
            id: 999,
            fullName: 'Demo Admin',
            email: 'admin@bicoapp.com',
            role: 'ADMIN',
            location: 'Rize, Merkez'
          });
        }
        setLoading(false);
        return;
      }

      try {
        const data = await authService.getMe();
        setUser({
          id: data.id,
          fullName: data.full_name,
          email: data.email,
          role: data.role,
          location: data.location,
          phone: data.phone,
          bio: data.bio
        });
      } catch (error) {
        console.error('Auth verification failed', error);
        logout();
      } finally {
        setLoading(false);
      }
    };

    fetchUser();
  }, [token]);

  const login = useCallback(async (email, password) => {
    const data = await authService.login(email, password);
    
    const userData = {
      id: data.user_id,
      fullName: data.full_name,
      email: email,
      role: data.role
    };

    storageService.setToken(data.token);
    setToken(data.token);
    setUser(userData);
    return userData;
  }, []);

  const register = useCallback(async (userData) => {
    const data = await authService.register(userData);
    
    const userObj = {
      id: data.user_id,
      fullName: data.full_name,
      email: userData.email,
      role: data.role
    };

    storageService.setToken(data.token);
    setToken(data.token);
    setUser(userObj);
    return userObj;
  }, []);

  const logout = useCallback(() => {
    storageService.clearAuth();
    setToken(null);
    setUser(null);
  }, []);

  const updateUser = useCallback((updatedData) => {
    setUser(prev => ({ ...prev, ...updatedData }));
  }, []);

  const value = {
    user,
    token,
    login,
    register,
    logout,
    updateUser,
    loading,
    isAuthenticated: !!user
  };

  return (
    <AuthContext.Provider value={value}>
      {children}
    </AuthContext.Provider>
  );
};

export const useAuth = () => {
  const context = useContext(AuthContext);
  if (!context) {
    throw new Error('useAuth must be used within an AuthProvider');
  }
  return context;
};
