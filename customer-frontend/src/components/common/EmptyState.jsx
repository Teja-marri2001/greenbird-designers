import React from 'react';
import Button from './Button';

/**
 * Reusable Empty State Component
 */
const EmptyState = ({
  icon: Icon,
  title = 'No Designs Found',
  description = 'We could not find any items matching your criteria. Let our master tailor create something unique for you.',
  actionText = 'Start Custom Design',
  actionTo = '/custom-design',
  className = '',
}) => {
  return (
    <div className={`text-center py-16 px-4 max-w-md mx-auto flex flex-col items-center justify-center ${className}`}>
      <div className="w-16 h-16 rounded-full bg-forest-50 border border-forest-200/60 flex items-center justify-center text-forest-800 mb-4 shadow-sm">
        {Icon ? <Icon className="w-8 h-8 stroke-[1.5]" /> : <span className="text-xl">✦</span>}
      </div>
      <h3 className="text-xl font-serif text-forest-950 font-normal">{title}</h3>
      <p className="mt-2 text-sm text-stone-600 font-sans leading-relaxed">{description}</p>
      {actionText && (
        <div className="mt-6">
          <Button to={actionTo} variant="primary" size="md">
            {actionText}
          </Button>
        </div>
      )}
    </div>
  );
};

export default EmptyState;
