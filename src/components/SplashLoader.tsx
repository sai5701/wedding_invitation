import React, { useEffect, useState } from 'react';
import { INVITATION_TITLE, SPLASH_LOGO_SRC } from '../data/weddingData';
import { AppLanguage, TRANSLATIONS } from '../data/translations';

interface SplashLoaderProps {
  onComplete: () => void;
  durationMs?: number;
  lang?: AppLanguage;
}

export const SplashLoader: React.FC<SplashLoaderProps> = ({
  onComplete,
  durationMs = 5000,
  lang = 'en',
}) => {
  const t = TRANSLATIONS[lang].splash;
  const [progress, setProgress] = useState(0);
  const [fadingOut, setFadingOut] = useState(false);
  const onCompleteRef = React.useRef(onComplete);
  onCompleteRef.current = onComplete;

  useEffect(() => {
    // Trigger smooth 0 -> 100% 8-second line loader right after mount
    const raf = window.requestAnimationFrame(() => {
      setProgress(100);
    });

    const fadeTimer = window.setTimeout(() => {
      setFadingOut(true);
    }, Math.max(0, durationMs - 380));

    const doneTimer = window.setTimeout(() => {
      onCompleteRef.current();
    }, durationMs);

    return () => {
      window.cancelAnimationFrame(raf);
      window.clearTimeout(fadeTimer);
      window.clearTimeout(doneTimer);
    };
  }, [durationMs]);

  return (
    <div
      role="status"
      aria-label="Loading Wedding Invitation"
      className={`fixed inset-0 z-50 bg-light-surface flex flex-col items-center justify-center px-6 text-center transition-opacity duration-400 ${
        fadingOut ? 'opacity-0 pointer-events-none' : 'opacity-100'
      }`}
    >
      <div className="flex flex-col items-center gap-5 max-w-xs w-full">
        {/* Centered Logo Image with 8px rounded border and light background */}
        <div className="relative w-36 h-36 sm:w-44 sm:h-44 p-3.5 sm:p-4 rounded-[8px] border-2 border-champagne-gold/35 bg-white shadow-[0_12px_32px_-12px_rgba(109,21,44,0.18)] flex items-center justify-center">
          <img
            src={SPLASH_LOGO_SRC}
            alt="Ameera & Faheem Wedding Logo"
            className="w-full h-full object-contain select-none"
          />
        </div>

        {/* Text Below Logo */}
        <div className="flex flex-col items-center gap-1">
          <p className="font-[family-name:var(--font-royal)] font-bold tracking-[0.18em] text-sm sm:text-base uppercase text-light-primary">
            {t.title}
          </p>
          {/* <p className="font-script text-2xl sm:text-3xl text-light-secondary">
            Ameera &amp; Faheem
          </p> */}
          <p className="font-headline italic text-xs sm:text-sm text-light-on-surface-variant">
            {INVITATION_TITLE}
          </p>
        </div>

        {/* 8-Second Line Loader */}
        <div
          aria-hidden="true"
          className="w-full max-w-[220px] h-[3px] rounded-full bg-light-surface-variant overflow-hidden shadow-inner"
        >
          <div
            style={{
              width: `${progress}%`,
              transition: `width ${durationMs - 200}ms cubic-bezier(0.22, 1, 0.36, 1)`,
            }}
            className="h-full rounded-full bg-gradient-to-r from-light-primary via-champagne-gold to-light-primary"
          />
        </div>
      </div>
    </div>
  );
};
