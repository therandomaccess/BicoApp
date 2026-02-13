/**
 * Storage Service - DIP Compliance
 * Abstracts localStorage/sessionStorage operations
 * Single Responsibility: Handle storage operations
 */

const TOKEN_KEY = 'token';
const USER_KEY = 'user';

const storageService = {
  // Token operations
  getToken: () => localStorage.getItem(TOKEN_KEY),
  
  setToken: (token) => {
    localStorage.setItem(TOKEN_KEY, token);
  },
  
  removeToken: () => {
    localStorage.removeItem(TOKEN_KEY);
  },
  
  // User operations
  getUser: () => {
    const user = localStorage.getItem(USER_KEY);
    return user ? JSON.parse(user) : null;
  },
  
  setUser: (user) => {
    localStorage.setItem(USER_KEY, JSON.stringify(user));
  },
  
  removeUser: () => {
    localStorage.removeItem(USER_KEY);
  },
  
  // Clear all auth data
  clearAuth: () => {
    localStorage.removeItem(TOKEN_KEY);
    localStorage.removeItem(USER_KEY);
  },
  
  // Check if mock admin
  isMockAdmin: () => {
    return localStorage.getItem(TOKEN_KEY) === 'mock-admin-token';
  }
};

export default storageService;
