import React from 'react';

/**
 * Loading Component
 * Variants: 'full' | 'inline' | 'skeleton'
 */
const Loading = ({ text = 'Loading...', variant = 'inline', className = '' }) => {
  if (variant === 'full') {
    return (
      <div className={`min-h-[50vh] flex flex-col items-center justify-center p-8 ${className}`}>
        <div className="relative w-12 h-12">
          <div className="w-12 h-12 rounded-full border-2 border-forest-200 border-t-forest-900 animate-spin" />
          <div className="absolute inset-0 flex items-center justify-center text-gold text-xs">✦</div>
        </div>
        <p className="mt-4 font-serif text-sm tracking-wider text-forest-900 animate-pulse">{text}</p>
      </div>
    );
  }

  return (
    <div className={`flex items-center justify-center gap-2.5 py-6 text-stone-600 ${className}`}>
      <div className="w-4 h-4 rounded-full border-2 border-forest-300 border-t-forest-800 animate-spin" />
      <span className="text-xs font-sans tracking-wide">{text}</span>
    </div>
  );
};

export default Loading;
