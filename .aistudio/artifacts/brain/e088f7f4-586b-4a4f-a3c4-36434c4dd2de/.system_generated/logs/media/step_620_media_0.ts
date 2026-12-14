import React from 'react';

interface BlurredCardBgProps {
  image: string;
  overlayClass?: string;
}

export const BlurredCardBg: React.FC<BlurredCardBgProps> = ({
  image,
  overlayClass = 'bg-light-surface-container-lowest/76 dark:bg-dark-surface-container/82',
}) => {
  return (
    <>
      <img
        src={image}
        alt=""
        aria-hidden="true"
        loading="lazy"
        className="absolute inset-0 w-full h-full object-cover blur-[6px] scale-110 opacity-45 dark:opacity-25 pointer-events-none select-none"
      />
      <div
        aria-hidden="true"
        className={`absolute inset-0 backdrop-blur-[3px] pointer-events-none ${overlayClass}`}
      />
    </>
  );
};
