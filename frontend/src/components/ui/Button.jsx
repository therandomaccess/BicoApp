import React from 'react';
import { cn } from '../../utils';

const Button = React.forwardRef(({ 
  className, 
  variant = 'primary', 
  size = 'md', 
  isLoading = false,
  disabled,
  children,
  ...props 
}, ref) => {
  
  const variants = {
    primary: 'bg-gradient-to-r from-tea-600 to-tea-700 text-white hover:from-tea-700 hover:to-tea-800 shadow-tea-500/25 shadow-lg hover:shadow-xl',
    secondary: 'bg-white text-tea-700 border border-tea-200 hover:bg-tea-50 hover:border-tea-300 shadow-sm',
    outline: 'bg-transparent border-2 border-tea-600 text-tea-600 hover:bg-tea-50',
    ghost: 'bg-transparent text-gray-600 hover:bg-gray-100 hover:text-gray-900 shadow-none',
    danger: 'bg-red-600 text-white hover:bg-red-700 shadow-red-500/25 shadow-lg'
  };

  const sizes = {
    sm: 'h-9 px-3 text-sm rounded-lg',
    md: 'h-11 px-6 text-base rounded-xl',
    lg: 'h-14 px-8 text-lg rounded-2xl'
  };

  return (
    <button
      ref={ref}
      disabled={disabled || isLoading}
      className={cn(
        'inline-flex items-center justify-center font-medium transition-all duration-200 ease-in-out',
        'focus:outline-none focus:ring-2 focus:ring-tea-500 focus:ring-offset-2 disabled:opacity-50 disabled:cursor-not-allowed active:scale-[0.98]',
        variants[variant],
        sizes[size],
        className
      )}
      {...props}
    >
      {isLoading ? (
        <React.Fragment>
          <svg className="animate-spin -ml-1 mr-2 h-5 w-5" xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24">
            <circle className="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" strokeWidth="4"></circle>
            <path className="opacity-75" fill="currentColor" d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4zm2 5.291A7.962 7.962 0 014 12H0c0 3.042 1.135 5.824 3 7.938l3-2.647z"></path>
          </svg>
          Yükleniyor...
        </React.Fragment>
      ) : children}
    </button>
  );
});

Button.displayName = 'Button';

export default Button;
