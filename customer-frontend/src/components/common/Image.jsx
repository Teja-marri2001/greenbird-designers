import React, { useState } from 'react';

/**
 * Image Component with smooth lazy load transition & error fallback
 */
const Image = ({
  src,
  alt = '',
  className = '',
  aspectRatio = 'aspect-[3/4]',
  fallbackText = 'GreenBird Designers',
  priority = false,
  ...props
}) => {
  const [loaded, setLoaded] = useState(false);
  const [error, setError] = useState(false);

  return (
    <div className={`relative overflow-hidden bg-stone-200 ${aspectRatio} ${className}`}>
      {/* Skeleton / Shimmer background while loading */}
      {!loaded && !error && (
        <div className="absolute inset-0 bg-gradient-to-r from-stone-200 via-stone-100 to-stone-200 animate-pulse" />
      )}

      {error ? (
        <div className="absolute inset-0 flex flex-col items-center justify-center bg-stone-100 p-4 text-center">
          <div className="w-10 h-10 rounded-full bg-stone-200 flex items-center justify-center text-stone-400 mb-2">
            ✂
          </div>
          <p className="text-xs font-serif text-stone-500">{fallbackText}</p>
        </div>
      ) : (
        <img
          src={src}
          alt={alt}
          loading={priority ? 'eager' : 'lazy'}
          onLoad={() => setLoaded(true)}
          onError={() => setError(true)}
          className={`w-full h-full object-cover transition-all duration-700 ${
            loaded ? 'opacity-100 scale-100' : 'opacity-0 scale-105'
          }`}
          {...props}
        />
      )}
    </div>
  );
};

export default Image;
