import React from 'react';

/**
 * Editorial SectionHeading Component
 * Renders elegant serif headings with optional overline, subtitle, and gold accent flourishes.
 */
const SectionHeading = ({
  overline,
  title,
  subtitle,
  align = 'center',
  className = '',
  goldAccent = true,
}) => {
  const alignmentClasses = {
    left: 'text-left items-start',
    center: 'text-center items-center',
    right: 'text-right items-end',
  };

  return (
    <div className={`flex flex-col ${alignmentClasses[align] || alignmentClasses.center} ${className}`}>
      {overline && (
        <div className="flex items-center gap-2 mb-2">
          {goldAccent && align === 'center' && <span className="w-6 h-[1px] bg-gold/70" />}
          <span className="text-xs uppercase font-sans tracking-[0.2em] text-forest-700 font-semibold">
            {overline}
          </span>
          {goldAccent && <span className="w-6 h-[1px] bg-gold/70" />}
        </div>
      )}

      <h2 className="text-2xl sm:text-3xl lg:text-4xl font-serif text-forest-950 font-normal leading-tight">
        {title}
      </h2>

      {subtitle && (
        <p className="mt-3 text-sm sm:text-base text-stone-600 max-w-2xl font-sans leading-relaxed">
          {subtitle}
        </p>
      )}
    </div>
  );
};

export default SectionHeading;
