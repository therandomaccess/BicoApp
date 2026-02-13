import React from 'react';
import { cn } from '../../utils';

/**
 * Skeleton loading component with shimmer animation
 */
const Skeleton = ({ className, variant = 'rectangular', ...props }) => {
  const baseClasses = 'animate-pulse bg-gray-200 dark:bg-gray-700';
  
  const variants = {
    rectangular: 'rounded-lg',
    circular: 'rounded-full',
    text: 'rounded h-4',
  };

  return (
    <div
      className={cn(baseClasses, variants[variant], className)}
      {...props}
    />
  );
};

/**
 * Job Card Skeleton - Matches JobCard layout
 */
export const JobCardSkeleton = () => (
  <div className="bg-white dark:bg-gray-800 rounded-2xl p-6 shadow-sm border border-gray-100 dark:border-gray-700 space-y-4">
    {/* Header */}
    <div className="flex items-start justify-between">
      <div className="space-y-2 flex-1">
        <Skeleton className="h-6 w-3/4" />
        <Skeleton className="h-4 w-1/2" />
      </div>
      <Skeleton className="h-8 w-24 rounded-full" />
    </div>
    
    {/* Body */}
    <div className="space-y-2">
      <Skeleton className="h-4 w-full" />
      <Skeleton className="h-4 w-5/6" />
    </div>
    
    {/* Footer */}
    <div className="flex items-center justify-between pt-4 border-t border-gray-100 dark:border-gray-700">
      <div className="flex gap-4">
        <Skeleton className="h-5 w-20" />
        <Skeleton className="h-5 w-24" />
      </div>
      <Skeleton className="h-10 w-28 rounded-xl" />
    </div>
  </div>
);

/**
 * Stats Card Skeleton
 */
export const StatsCardSkeleton = () => (
  <div className="bg-white dark:bg-gray-800 rounded-2xl p-6 shadow-sm border border-gray-100 dark:border-gray-700">
    <div className="flex items-center gap-4">
      <Skeleton variant="circular" className="w-12 h-12" />
      <div className="space-y-2 flex-1">
        <Skeleton className="h-8 w-16" />
        <Skeleton className="h-4 w-24" />
      </div>
    </div>
  </div>
);

/**
 * Table Row Skeleton
 */
export const TableRowSkeleton = () => (
  <div className="flex items-center gap-4 p-4 border-b border-gray-100 dark:border-gray-700">
    <Skeleton variant="circular" className="w-10 h-10" />
    <div className="flex-1 space-y-2">
      <Skeleton className="h-4 w-1/3" />
      <Skeleton className="h-3 w-1/4" />
    </div>
    <Skeleton className="h-8 w-20 rounded-lg" />
  </div>
);

/**
 * Profile Card Skeleton
 */
export const ProfileCardSkeleton = () => (
  <div className="bg-white dark:bg-gray-800 rounded-3xl p-8 shadow-sm border border-gray-100 dark:border-gray-700 flex flex-col md:flex-row items-center gap-8">
    <Skeleton variant="circular" className="w-24 h-24" />
    <div className="space-y-3 flex-1 text-center md:text-left">
      <Skeleton className="h-8 w-48 mx-auto md:mx-0" />
      <div className="flex flex-wrap justify-center md:justify-start gap-3">
        <Skeleton className="h-6 w-24 rounded-full" />
        <Skeleton className="h-6 w-32" />
      </div>
    </div>
  </div>
);

export default Skeleton;
