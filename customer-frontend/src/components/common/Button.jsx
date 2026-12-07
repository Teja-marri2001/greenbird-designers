import React from 'react';
import { Link } from 'react-router-dom';

/**
 * Premium Button Component
 * Supports internal Links (via `to`), external hrefs, or standard button triggers.
 * Variants: 'primary' | 'secondary' | 'gold' | 'outline' | 'ghost' | 'whatsapp'
 * Sizes: 'sm' | 'md' | 'lg'
 */
const Button = ({
  children,
  to,
  href,
  onClick,
  variant = 'primary',
  size = 'md',
  className = '',
  icon: Icon,
  iconPosition = 'left',
  disabled = false,
  type = 'button',
  fullWidth = false,
  ...props
}) => {
  const baseStyles = 'inline-flex items-center justify-center font-medium tracking-wide transition-all duration-300 rounded-sm focus:outline-none focus:ring-2 focus:ring-offset-2 disabled:opacity-50 disabled:cursor-not-allowed group';

  const sizeStyles = {
    sm: 'text-xs px-3.5 py-2 gap-1.5',
    md: 'text-sm px-5 py-2.5 gap-2',
    lg: 'text-base px-7 py-3.5 gap-2.5',
  };

  const variantStyles = {
    primary: 'bg-forest-900 text-cream hover:bg-forest-800 active:bg-forest-950 focus:ring-forest-700 shadow-sm hover:shadow',
    secondary: 'bg-beige text-forest-950 hover:bg-stone-200 active:bg-stone-300 focus:ring-forest-700 border border-stone-300/80',
    gold: 'bg-gradient-to-r from-[#AA820A] via-[#D4AF37] to-[#AA820A] text-forest-950 font-semibold hover:brightness-110 active:brightness-95 focus:ring-gold shadow-sm hover:shadow-md',
    outline: 'border border-forest-900 text-forest-900 hover:bg-forest-900 hover:text-cream active:bg-forest-950 focus:ring-forest-700',
    outlineGold: 'border border-gold text-gold-dark hover:bg-gold hover:text-forest-950 active:bg-gold-dark focus:ring-gold',
    ghost: 'text-forest-900 hover:bg-forest-50/80 active:bg-forest-100 focus:ring-forest-600',
    whatsapp: 'bg-[#25D366] text-white hover:bg-[#20bd5a] active:bg-[#1da850] focus:ring-[#25D366] shadow-sm hover:shadow',
  };

  const widthStyle = fullWidth ? 'w-full' : '';
  const combinedClass = `${baseStyles} ${sizeStyles[size] || sizeStyles.md} ${variantStyles[variant] || variantStyles.primary} ${widthStyle} ${className}`;

  const renderContent = () => (
    <>
      {Icon && iconPosition === 'left' && <Icon className="w-4 h-4 transition-transform group-hover:-translate-x-0.5" />}
      <span>{children}</span>
      {Icon && iconPosition === 'right' && <Icon className="w-4 h-4 transition-transform group-hover:translate-x-0.5" />}
    </>
  );

  if (to) {
    return (
      <Link to={to} className={combinedClass} {...props}>
        {renderContent()}
      </Link>
    );
  }

  if (href) {
    return (
      <a href={href} target="_blank" rel="noopener noreferrer" className={combinedClass} {...props}>
        {renderContent()}
      </a>
    );
  }

  return (
    <button
      type={type}
      onClick={onClick}
      disabled={disabled}
      className={combinedClass}
      {...props}
    >
      {renderContent()}
    </button>
  );
};

export default Button;
