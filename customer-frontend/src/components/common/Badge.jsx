import React from 'react';

/**
 * Reusable Badge Component
 * Variants: 'gold' | 'forest' | 'beige' | 'outline'
 */
const Badge = ({
  children,
  variant = 'gold',
  size = 'sm',
  className = '',
  icon: Icon,
}) => {
  const baseStyles = 'inline-flex items-center gap-1 font-medium tracking-wider uppercase rounded-full transition-colors';

  const sizeStyles = {
    xs: 'text-[10px] px-2 py-0.5',
    sm: 'text-xs px-2.5 py-1',
    md: 'text-xs px-3 py-1.5 font-semibold',
  };

  const variantStyles = {
    gold: 'bg-gold/15 text-[#8f6d08] border border-gold/30',
    forest: 'bg-forest-900 text-cream border border-forest-800',
    forestSoft: 'bg-forest-100 text-forest-900 border border-forest-200',
    beige: 'bg-beige text-stone-700 border border-stone-300/80',
    outline: 'border border-stone-400 text-stone-600 bg-white/60 backdrop-blur-sm',
    white: 'bg-white/90 text-forest-950 backdrop-blur-md shadow-sm border border-white/50',
  };

  return (
    <span className={`${baseStyles} ${sizeStyles[size] || sizeStyles.sm} ${variantStyles[variant] || variantStyles.gold} ${className}`}>
      {Icon && <Icon className="w-3 h-3" />}
      <span>{children}</span>
    </span>
  );
};

export default Badge;
