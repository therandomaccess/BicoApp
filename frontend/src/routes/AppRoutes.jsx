import React from 'react';
import { Routes, Route, Navigate } from 'react-router-dom';

// Layout
import Navbar from '../components/layout/Navbar';
import Footer from '../components/layout/Footer';

// Route Guards
import PrivateRoute from './PrivateRoute';
import GuestRoute from './GuestRoute';
import AdminRoute from '../components/routes/AdminRoute';

// Pages - Public
import HomePage from '../pages/HomePage';
import AboutPage from '../pages/AboutPage';
import ContactPage from '../pages/ContactPage';
import FAQPage from '../pages/FAQPage';
import JobsPage from '../pages/JobsPage';
import NotFoundPage from '../pages/NotFoundPage';

// Pages - Auth
import LoginPage from '../pages/auth/LoginPage';
import RegisterPage from '../pages/auth/RegisterPage';
import ForgotPasswordPage from '../pages/auth/ForgotPasswordPage';
import ResetPasswordPage from '../pages/auth/ResetPasswordPage';

// Pages - Dashboard
import Dashboard from '../pages/dashboard/Dashboard';
import ProfilePage from '../pages/dashboard/ProfilePage';

// Pages - Admin
import AdminLayout from '../components/layout/AdminLayout';
import AdminDashboard from '../pages/admin/AdminDashboard';
import JobManagement from '../pages/admin/JobManagement';
import UserManagement from '../pages/admin/UserManagement';

/**
 * Centralized App Routes
 * All routing logic in one place
 */
const AppRoutes = () => {
  return (
    <div className="flex flex-col min-h-screen bg-main-wrapper transition-colors duration-300">
      <Navbar />
      <main className="flex-grow">
        <Routes>
          {/* Public Routes */}
          <Route path="/" element={<HomePage />} />
          <Route path="/about" element={<AboutPage />} />
          <Route path="/contact" element={<ContactPage />} />
          <Route path="/faq" element={<FAQPage />} />
          <Route path="/jobs" element={<JobsPage />} />
          
          {/* Guest Only Routes */}
          <Route path="/login" element={
            <GuestRoute><LoginPage /></GuestRoute>
          } />
          <Route path="/register" element={
            <GuestRoute><RegisterPage /></GuestRoute>
          } />
          <Route path="/forgot-password" element={
            <GuestRoute><ForgotPasswordPage /></GuestRoute>
          } />
          <Route path="/reset-password" element={
            <GuestRoute><ResetPasswordPage /></GuestRoute>
          } />
          
          {/* Protected Routes */}
          <Route path="/dashboard" element={
            <PrivateRoute><Dashboard /></PrivateRoute>
          } />
          <Route path="/profile" element={
            <PrivateRoute><ProfilePage /></PrivateRoute>
          } />
          
          {/* Admin Routes */}
          <Route path="/admin" element={
            <AdminRoute><AdminLayout /></AdminRoute>
          }>
            <Route index element={<AdminDashboard />} />
            <Route path="jobs" element={<JobManagement />} />
            <Route path="users" element={<UserManagement />} />
            <Route path="*" element={<Navigate to="/admin" replace />} />
          </Route>
          
          {/* 404 */}
          <Route path="*" element={<NotFoundPage />} />
        </Routes>
      </main>
      <Footer />
    </div>
  );
};

export default AppRoutes;
