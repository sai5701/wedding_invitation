import React, { useEffect, useRef, useState } from 'react';
import { BG_ARTWORKS } from '../data/weddingData';
import { AppLanguage, TRANSLATIONS } from '../data/translations';

interface CoupleSectionProps {
  lang: AppLanguage;
}

const COUPLE_FIT_STYLES = `
.cp-stage {
  container-type: size;
  container-name: cpstage;
}
.cp-band {
  --cu: 1px; 
  --cu: min(1cqw, 0.56cqh);
  top: 38.5%;
  bottom: 38.5%;
}
.cp-role {
  font-size: clamp(14px, calc(var(--cu) * 5), 24px);
  line-height: 1.1;
}
.cp-name {
  font-size: clamp(14.5px, calc(var(--cu) * 6), 29px);
  line-height: 1.15;
}
.cp-qual {
  font-size: clamp(8.5px, calc(var(--cu) * 3.5), 16px);
  line-height: 1.25;
  letter-spacing: 0.08em;
}
.cp-rel {
  font-size: clamp(12px, calc(var(--cu) * 3.5), 16px);
  line-height: 1.2;
  letter-spacing: 0.08em;
}
.cp-parent {
  font-size: clamp(12px, calc(var(--cu) * 4), 16px);
  line-height: 1.3;
}
`;

export const CoupleSection: React.FC<CoupleSectionProps> = ({ lang }) => {
  const t = TRANSLATIONS[lang].couple;
  const isTe = lang === 'te';

  const frameRef = useRef<HTMLDivElement | null>(null);
  const [revealed, setRevealed] = useState(false);

  // Replay line-by-line animation every time the couple card enters screen view
  useEffect(() => {
    const checkScrollVisibility = () => {
      const el = frameRef.current;
      if (!el) return;
      const rect = el.getBoundingClientRect();
      if (rect.height <= 0) return;

      const visibleTop = Math.max(0, rect.top);
      const visibleBottom = Math.min(window.innerHeight, rect.bottom);
      const visibleHeight = Math.max(0, visibleBottom - visibleTop);
      const ratio = visibleHeight / rect.height;

      if (ratio >= 0.45) {
        setRevealed(true);
      } else if (visibleHeight === 0) {
        setRevealed(false);
      }
    };

    const observer = new IntersectionObserver(
      (entries) => {
        for (const entry of entries) {
          if (entry.isIntersecting && entry.intersectionRatio >= 0.45) {
            setRevealed(true);
          } else if (!entry.isIntersecting) {
            setRevealed(false);
          }
        }
      },
      { threshold: [0, 0.45] }
    );

    if (frameRef.current) {
      observer.observe(frameRef.current);
    }

    window.addEventListener('scroll', checkScrollVisibility, { passive: true });
    checkScrollVisibility();

    return () => {
      observer.disconnect();
      window.removeEventListener('scroll', checkScrollVisibility);
    };
  }, []);

  return (
    <section id="story" aria-label="Couple Introduction" className="relative flex flex-col gap-6">
      <style>{COUPLE_FIT_STYLES}</style>

      <div className="text-center">
        <span className="font-label text-[11px] tracking-[0.22em] uppercase text-light-secondary block">
          {t.kicker}
        </span>
        <h2
          className={`text-light-primary mt-1 ${
            isTe
              ? "font-[family-name:'Noto_Serif_Telugu',serif] text-2xl sm:text-3xl font-semibold"
              : 'font-script text-3xl sm:text-4xl'
          }`}
        >
          {t.heading}
        </h2>
      </div>

      {/* Unified Couple Artwork Frame (938x1676) with Bride & Groom displayed side-by-side in a row */}
      <div
        ref={frameRef}
        className="cp-stage relative w-full max-w-[500px] mx-auto aspect-[938/1676] rounded-2xl overflow-hidden shadow-[0_18px_48px_-14px_rgba(109,21,44,0.2)]"
      >
        <img
          src={BG_ARTWORKS.coupleWall}
          alt="Illustrated Muslim couple standing beneath cascading red bougainvillea"
          className="relative w-full h-full object-cover select-none"
        />

        {/* Clear wall space strictly between top flowers/shadows (38.5%) and couple heads (61.5%) */}
        <div className="cp-band absolute inset-x-0 z-10 px-[5%] flex items-center justify-center">
          <div className="w-full grid grid-cols-[1fr_auto_1fr] items-center gap-[calc(var(--cu)*2)] text-center">
            {/* Bride Details (Left Column) — each line slides from left one after one */}
            <div className="flex flex-col items-center gap-[calc(var(--cu)*0.45)]">
              <span
                style={{
                  transitionDelay: revealed ? '350ms' : '0ms',
                  transitionDuration: revealed ? '950ms' : '150ms',
                }}
                className={`cp-role text-light-secondary transition-all ease-out ${
                  isTe ? 'font-body font-semibold' : 'font-script'
                } ${revealed ? 'opacity-100 translate-x-0' : 'opacity-0 -translate-x-8'}`}
              >
                {t.brideRole}
              </span>
              <h3
                style={{
                  transitionDelay: revealed ? '570ms' : '0ms',
                  transitionDuration: revealed ? '950ms' : '150ms',
                }}
                className={`cp-name font-semibold text-light-primary text-balance transition-all ease-out ${
                  isTe ? "font-[family-name:'Noto_Serif_Telugu',serif]" : 'font-headline italic'
                } ${revealed ? 'opacity-100 translate-x-0' : 'opacity-0 -translate-x-8'}`}
              >
                {t.brideName}
              </h3>
              <p
                style={{
                  transitionDelay: revealed ? '790ms' : '0ms',
                  transitionDuration: revealed ? '950ms' : '150ms',
                }}
                className={`cp-qual font-label text-light-secondary transition-all ease-out ${
                  revealed ? 'opacity-100 translate-x-0' : 'opacity-0 -translate-x-8'
                }`}
              >
                {t.brideQual}
              </p>
              <span
                style={{
                  transitionDelay: revealed ? '1010ms' : '0ms',
                  transitionDuration: revealed ? '950ms' : '150ms',
                }}
                className={`cp-rel font-headline italic font-semibold text-light-secondary mt-[calc(var(--cu)*0.3)] transition-all ease-out ${
                  revealed ? 'opacity-100 translate-x-0' : 'opacity-0 -translate-x-8'
                }`}
              >
                {t.brideRel}
              </span>
              <p
                style={{
                  transitionDelay: revealed ? '1230ms' : '0ms',
                  transitionDuration: revealed ? '950ms' : '150ms',
                }}
                className={`cp-parent font-body font-medium text-light-on-surface text-balance transition-all ease-out ${
                  revealed ? 'opacity-100 translate-x-0' : 'opacity-0 -translate-x-8'
                }`}
              >
                {t.brideFather}
              </p>
              <p
                style={{
                  transitionDelay: revealed ? '1450ms' : '0ms',
                  transitionDuration: revealed ? '950ms' : '150ms',
                }}
                className={`cp-parent font-body font-medium text-light-on-surface text-balance transition-all ease-out ${
                  revealed ? 'opacity-100 translate-x-0' : 'opacity-0 -translate-x-8'
                }`}
              >
                {t.brideMother}
              </p>
            </div>

            {/* Vertical Champagne Gold Diamond Divider */}
            <div
              style={{
                transitionDelay: revealed ? '380ms' : '0ms',
                transitionDuration: revealed ? '1000ms' : '150ms',
              }}
              className={`flex flex-col items-center justify-center gap-1.5 h-24 sm:h-28 transition-opacity ${
                revealed ? 'opacity-100' : 'opacity-0'
              }`}
              aria-hidden="true"
            >
              <span className="w-[1px] flex-1 bg-gradient-to-b from-transparent to-champagne-gold/80" />
              <span className="w-1.5 h-1.5 rotate-45 bg-champagne-gold shrink-0" />
              <span className="w-[1px] flex-1 bg-gradient-to-t from-transparent to-champagne-gold/80" />
            </div>

            {/* Groom Details (Right Column) — each line slides from right one after one */}
            <div className="flex flex-col items-center gap-[calc(var(--cu)*0.45)]">
              <span
                style={{
                  transitionDelay: revealed ? '470ms' : '0ms',
                  transitionDuration: revealed ? '950ms' : '150ms',
                }}
                className={`cp-role text-light-secondary transition-all ease-out ${
                  isTe ? 'font-body font-semibold' : 'font-script'
                } ${revealed ? 'opacity-100 translate-x-0' : 'opacity-0 translate-x-8'}`}
              >
                {t.groomRole}
              </span>
              <h3
                style={{
                  transitionDelay: revealed ? '690ms' : '0ms',
                  transitionDuration: revealed ? '950ms' : '150ms',
                }}
                className={`cp-name font-semibold text-light-primary text-balance transition-all ease-out ${
                  isTe ? "font-[family-name:'Noto_Serif_Telugu',serif]" : 'font-headline italic'
                } ${revealed ? 'opacity-100 translate-x-0' : 'opacity-0 translate-x-8'}`}
              >
                {t.groomName}
              </h3>
              <p
                style={{
                  transitionDelay: revealed ? '910ms' : '0ms',
                  transitionDuration: revealed ? '950ms' : '150ms',
                }}
                className={`cp-qual font-label text-light-secondary transition-all ease-out ${
                  revealed ? 'opacity-100 translate-x-0' : 'opacity-0 translate-x-8'
                }`}
              >
                {t.groomQual}
              </p>
              <span
                style={{
                  transitionDelay: revealed ? '1130ms' : '0ms',
                  transitionDuration: revealed ? '950ms' : '150ms',
                }}
                className={`cp-rel font-headline italic font-semibold text-light-secondary mt-[calc(var(--cu)*0.3)] transition-all ease-out ${
                  revealed ? 'opacity-100 translate-x-0' : 'opacity-0 translate-x-8'
                }`}
              >
                {t.groomRel}
              </span>
              <p
                style={{
                  transitionDelay: revealed ? '1350ms' : '0ms',
                  transitionDuration: revealed ? '950ms' : '150ms',
                }}
                className={`cp-parent font-body font-medium text-light-on-surface text-balance transition-all ease-out ${
                  revealed ? 'opacity-100 translate-x-0' : 'opacity-0 translate-x-8'
                }`}
              >
                {t.groomFather}
              </p>
              <p
                style={{
                  transitionDelay: revealed ? '1570ms' : '0ms',
                  transitionDuration: revealed ? '950ms' : '150ms',
                }}
                className={`cp-parent font-body font-medium text-light-on-surface text-balance transition-all ease-out ${
                  revealed ? 'opacity-100 translate-x-0' : 'opacity-0 translate-x-8'
                }`}
              >
                {t.groomMother}
              </p>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};
