import React from 'react';

/**
 * Reusable Container Component
 * Standardizes max-widths and horizontal padding across viewports.
 */
const Container = ({ children, className = '', size = 'default', ...props }) => {
  const sizeClasses = {
    narrow: 'max-w-4xl',
    default: 'max-w-7xl',
    wide: 'max-w-[1400px]',
    full: 'max-w-full',
  };

  return (
    <div
      className={`mx-auto px-4 sm:px-6 lg:px-8 w-full ${sizeClasses[size] || sizeClasses.default} ${className}`}
      {...props}
    >
      {children}
    </div>
  );
};

export default Container;
