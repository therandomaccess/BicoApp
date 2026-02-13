import React, { useState } from 'react';
import { cn } from '../../utils';

const StarRating = ({ 
  rating = 0, 
  max = 5, 
  size = 'md', 
  readOnly = true, 
  onChange,
  showValue = false,
  className 
}) => {
  const [hoverValue, setHoverValue] = useState(0);

  const starSizes = {
    sm: 'w-4 h-4 text-xs',
    md: 'w-6 h-6 text-base',
    lg: 'w-8 h-8 text-xl'
  };

  const handleMouseEnter = (index) => {
    if (!readOnly) {
      setHoverValue(index);
    }
  };

  const handleMouseLeave = () => {
    if (!readOnly) {
      setHoverValue(0);
    }
  };

  const handleClick = (index) => {
    if (!readOnly && onChange) {
      onChange(index);
    }
  };

  return (
    <div className={cn('flex items-center gap-1', className)}>
      <div className="flex" onMouseLeave={handleMouseLeave}>
        {[...Array(max)].map((_, i) => {
          const index = i + 1;
          const isFilled = (hoverValue || rating) >= index;
          const isHalf = !hoverValue && rating > i && rating < index;

          return (
            <button
              key={index}
              type="button"
              disabled={readOnly}
              className={cn(
                'transition-transform duration-200',
                starSizes[size],
                readOnly ? 'cursor-default' : 'cursor-pointer hover:scale-110',
                isFilled ? 'text-amber-400' : 'text-gray-300 dark:text-gray-600'
              )}
              onMouseEnter={() => handleMouseEnter(index)}
              onClick={() => handleClick(index)}
            >
              <svg 
                viewBox="0 0 24 24" 
                fill="currentColor" 
                className="w-full h-full drop-shadow-sm"
              >
                {isHalf ? (
                  <defs>
                    <linearGradient id={`half-${index}`}>
                      <stop offset="50%" stopColor="#FBBF24" />
                      <stop offset="50%" stopColor="#D1D5DB" />
                    </linearGradient>
                    <path fill={`url(#half-${index})`} d="M12 2l3.09 6.26L22 9.27l-5 4.87 1.18 6.88L12 17.77l-6.18 3.25L7 14.14 2 9.27l6.91-1.01L12 2z" />
                  </defs>
                ) : (
                  <path d="M12 2l3.09 6.26L22 9.27l-5 4.87 1.18 6.88L12 17.77l-6.18 3.25L7 14.14 2 9.27l6.91-1.01L12 2z" />
                )}
                {!isHalf && <path d="M12 2l3.09 6.26L22 9.27l-5 4.87 1.18 6.88L12 17.77l-6.18 3.25L7 14.14 2 9.27l6.91-1.01L12 2z" />}
              </svg>
            </button>
          );
        })}
      </div>
      {showValue && (
        <span className="ml-2 font-medium text-gray-600 dark:text-gray-400">
          {rating.toFixed(1)}
        </span>
      )}
    </div>
  );
};

export default StarRating;
