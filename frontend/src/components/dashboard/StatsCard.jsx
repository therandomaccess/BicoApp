import React from 'react';
import { cn } from '../../utils';

const colorSchemes = {
  tea: {
    bg: 'bg-tea-50 dark:bg-tea-900/20',
    icon: 'bg-tea-100 dark:bg-tea-800 text-tea-600 dark:text-tea-400',
    text: 'text-tea-600 dark:text-tea-400',
  },
  earth: {
    bg: 'bg-earth-50 dark:bg-earth-900/20',
    icon: 'bg-earth-100 dark:bg-earth-800 text-earth-600 dark:text-earth-400',
    text: 'text-earth-600 dark:text-earth-400',
  },
  blue: {
    bg: 'bg-sky-50 dark:bg-sky-900/20',
    icon: 'bg-sky-100 dark:bg-sky-800 text-sky-600 dark:text-sky-400',
    text: 'text-sky-600 dark:text-sky-400',
  },
  amber: {
    bg: 'bg-amber-50 dark:bg-amber-900/20',
    icon: 'bg-amber-100 dark:bg-amber-800 text-amber-600 dark:text-amber-400',
    text: 'text-amber-600 dark:text-amber-400',
  },
};

/**
 * Statistics Card Component
 * @param {string} title - Card title/label
 * @param {string|number} value - Main value to display
 * @param {string} icon - Emoji or icon character
 * @param {string} color - Color scheme: tea, earth, blue, amber
 * @param {string} trend - Optional trend indicator (+5%, -2%)
 * @param {string} subtitle - Optional subtitle text
 */
const StatsCard = ({ 
  title, 
  value, 
  icon = '📊', 
  color = 'tea', 
  trend,
  subtitle,
  className 
}) => {
  const scheme = colorSchemes[color] || colorSchemes.tea;
  const isPositiveTrend = trend?.startsWith('+');

  return (
    <div className={cn(
      'bg-white dark:bg-gray-800 rounded-2xl p-6 shadow-sm border border-gray-100 dark:border-gray-700 hover:shadow-md transition-shadow',
      className
    )}>
      <div className="flex items-start justify-between">
        <div className="space-y-2">
          <p className="text-sm font-medium text-gray-500 dark:text-gray-400">
            {title}
          </p>
          <div className="flex items-baseline gap-2">
            <span className="text-3xl font-bold text-gray-900 dark:text-white">
              {value}
            </span>
            {trend && (
              <span className={cn(
                'text-sm font-medium',
                isPositiveTrend ? 'text-tea-600' : 'text-red-500'
              )}>
                {trend}
              </span>
            )}
          </div>
          {subtitle && (
            <p className="text-xs text-gray-400 dark:text-gray-500">
              {subtitle}
            </p>
          )}
        </div>
        <div className={cn(
          'w-12 h-12 rounded-xl flex items-center justify-center text-xl',
          scheme.icon
        )}>
          {icon}
        </div>
      </div>
    </div>
  );
};

export default StatsCard;
