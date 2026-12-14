import React, { useState } from 'react';

interface SmartImageProps extends React.ImgHTMLAttributes<HTMLImageElement> {
  fallbackTitle?: string;
}

export const SmartImage: React.FC<SmartImageProps> = ({
  src,
  alt,
  className = '',
  fallbackTitle,
  ...rest
}) => {
  const [failed, setFailed] = useState(false);

  if (failed || !src) {
    return (
      <div
        role="img"
        aria-label={alt || fallbackTitle || 'Wedding photograph'}
        className={`flex flex-col items-center justify-center bg-gradient-to-br from-light-primary/90 via-light-primary-container to-dark-surface-container-lowest text-champagne-gold p-4 text-center ${className}`}
      >
        <svg
          width="36"
          height="36"
          viewBox="0 0 48 48"
          fill="none"
          aria-hidden="true"
          className="mb-2 opacity-85"
        >
          <path
            d="M24 4L29.5 18.5L44 24L29.5 29.5L24 44L18.5 29.5L4 24L18.5 18.5L24 4Z"
            stroke="currentColor"
            strokeWidth="1.5"
          />
          <circle cx="24" cy="24" r="6" stroke="currentColor" strokeWidth="1.5" />
        </svg>
        <span className="font-headline text-sm tracking-wide text-light-on-primary/90">
          {fallbackTitle || alt}
        </span>
      </div>
    );
  }

  return (
    <img
      src={src}
      alt={alt}
      referrerPolicy="no-referrer"
      onError={() => setFailed(true)}
      className={className}
      {...rest}
    />
  );
};
