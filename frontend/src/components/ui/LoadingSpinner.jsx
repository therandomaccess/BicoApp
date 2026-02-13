import React from 'react';

/**
 * Reusable Loading Spinner Component
 * Used across the app for loading states
 */
const LoadingSpinner = ({ size = 'md', className = '' }) => {
  const sizeClasses = {
    sm: 'h-6 w-6',
    md: 'h-12 w-12',
    lg: 'h-16 w-16'
  };

  return (
    <div className={`min-h-screen flex items-center justify-center ${className}`}>
      <div className={`animate-spin rounded-full border-b-2 border-tea-600 ${sizeClasses[size]}`}></div>
    </div>
  );
};

export default LoadingSpinner;
