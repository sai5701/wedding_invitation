import React, { useEffect, useRef, useState } from 'react';
import { Navigation } from 'lucide-react';
import { BG_ARTWORKS, CEREMONIES } from '../data/weddingData';
import { AppLanguage, TRANSLATIONS } from '../data/translations';

interface EventsSectionProps {
  lang: AppLanguage;
}

const EVENTS_FIT_STYLES = `
.ev-stage {
  container-type: size;
  container-name: evstage;
}
.ev-band {
  --eu: 1px;
  --eu: min(1cqw, 0.56cqh);
  top: 14%;
  bottom: 48%;
}
.ev-kicker {
  font-size: clamp(12px, calc(var(--eu) * 4.0), 21px);
  line-height: 1.08;
}
.ev-title {
  font-size: clamp(16px, calc(var(--eu) * 5.0), 26px);
  line-height: 1.12;
}
.ev-meta {
  font-size: clamp(10px, calc(var(--eu) * 2.7), 14px);
  line-height: 1.3;
}
.ev-venue {
  font-size: clamp(11.5px, calc(var(--eu) * 3.1), 16px);
  line-height: 1.25;
}
.ev-addr {
  font-size: clamp(9px, calc(var(--eu) * 2.3), 12.5px);
  line-height: 1.28;
}
.ev-btn {
  font-size: clamp(9.5px, calc(var(--eu) * 2.5), 13px);
  padding: calc(var(--eu) * 1.4) calc(var(--eu) * 3.8);
}
`;

export const EventsSection: React.FC<EventsSectionProps> = ({ lang }) => {
  const t = TRANSLATIONS[lang].events;
  const isTe = lang === 'te';

  const frameRef = useRef<HTMLDivElement | null>(null);
  const [revealed, setRevealed] = useState(false);

  const nikah = CEREMONIES.find((c) => c.id === 'nikah') ?? CEREMONIES[0];
  const walima = CEREMONIES.find((c) => c.id === 'walima') ?? CEREMONIES[1];

  // Trigger alternating left-to-right / right-to-left animation once 55% of image is scrolled into view
  useEffect(() => {
    const checkScroll = () => {
      const el = frameRef.current;
      if (!el || revealed) return;
      const rect = el.getBoundingClientRect();
      if (rect.height <= 0) return;

      const visibleTop = Math.max(0, rect.top);
      const visibleBottom = Math.min(window.innerHeight, rect.bottom);
      const visibleHeight = Math.max(0, visibleBottom - visibleTop);
      const ratio = visibleHeight / rect.height;

      if (ratio >= 0.55 || rect.top <= window.innerHeight - rect.height * 0.55) {
        setRevealed(true);
      }
    };

    const observer = new IntersectionObserver(
      (entries) => {
        for (const entry of entries) {
          if (entry.isIntersecting && entry.intersectionRatio >= 0.55) {
            setRevealed(true);
            observer.disconnect();
            break;
          }
        }
      },
      { threshold: [0.55] }
    );

    if (frameRef.current) {
      observer.observe(frameRef.current);
    }

    window.addEventListener('scroll', checkScroll, { passive: true });
    checkScroll();

    return () => {
      observer.disconnect();
      window.removeEventListener('scroll', checkScroll);
    };
  }, [revealed]);

  return (
    <section
      id="events"
      aria-label="Wedding Ceremonies and Venue Directions"
      className="relative flex flex-col gap-6"
    >
      <style>{EVENTS_FIT_STYLES}</style>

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

      {/* Unified Couple & Lantern Pedestal Artwork Stage (941x1672) */}
      <div
        ref={frameRef}
        className="ev-stage relative w-full max-w-[490px] mx-auto aspect-[941/1672] rounded-2xl overflow-hidden shadow-[0_18px_48px_-14px_rgba(109,21,44,0.22)]"
      >
        <img
          src={BG_ARTWORKS.ceremoniesWall}
          alt="Illustrated Muslim couple standing together beneath crimson floral corners and golden lanterns"
          className="relative w-full h-full object-cover select-none"
        />

        {/* Locations stacked in a vertical column */}
        <div className="ev-band absolute inset-x-0 z-10 px-[10%] flex flex-col items-center justify-center gap-[calc(var(--eu)*2.8)] text-center">
          {/* Nikah Location — Left to Right animation */}
          {nikah && (
            <article
              className={`flex flex-col items-center gap-[calc(var(--eu)*0.75)] transition-all duration-700 ease-out ${
                revealed
                  ? 'opacity-100 translate-x-0'
                  : 'opacity-0 -translate-x-10'
              }`}
            >
              <span
                className={`ev-kicker text-light-secondary ${
                  isTe ? 'font-body font-semibold' : 'font-script'
                }`}
              >
                {t.nikahKicker}
              </span>
              <h3
                className={`ev-title font-semibold text-light-primary ${
                  isTe ? "font-[family-name:'Noto_Serif_Telugu',serif]" : 'font-headline italic'
                }`}
              >
                {t.nikahTitle}
              </h3>
              <p className="ev-meta font-body font-medium text-light-on-surface tabular-nums">
                {t.nikahMeta}
              </p>
              <p
                className={`ev-venue font-semibold text-light-primary ${
                  isTe ? "font-[family-name:'Noto_Serif_Telugu',serif]" : 'font-headline italic'
                }`}
              >
                {t.nikahVenue}
              </p>
              <p className="ev-addr font-body text-light-on-surface-variant text-balance max-w-[90%]">
                {t.nikahAddr}
              </p>
              <a
                href={nikah.mapsUrl}
                target="_blank"
                rel="noopener noreferrer"
                aria-label={`Get Google Maps directions to ${nikah.venue}`}
                className="ev-btn mt-[calc(var(--eu)*0.4)] inline-flex items-center justify-center gap-1.5 rounded-full bg-light-primary text-light-on-primary shadow-md hover:opacity-90 font-label whitespace-nowrap transition-opacity focus-visible:outline-2 focus-visible:outline-champagne-gold"
              >
                <Navigation className="w-[1em] h-[1em] text-champagne-gold shrink-0" />
                <span>{t.locationBtn}</span>
              </a>
            </article>
          )}

          {/* Subtle Champagne Divider */}
          <div
            className={`flex items-center justify-center gap-2 w-[45%] transition-opacity duration-700 delay-150 ${
              revealed ? 'opacity-100' : 'opacity-0'
            }`}
            aria-hidden="true"
          >
            <span className="h-[1px] flex-1 bg-gradient-to-r from-transparent to-champagne-gold/80" />
            <span className="w-1.5 h-1.5 rotate-45 bg-champagne-gold" />
            <span className="h-[1px] flex-1 bg-gradient-to-l from-transparent to-champagne-gold/80" />
          </div>

          {/* Valima Location — Right to Left staggered animation */}
          {walima && (
            <article
              className={`flex flex-col items-center gap-[calc(var(--eu)*0.75)] transition-all duration-700 ease-out delay-200 ${
                revealed
                  ? 'opacity-100 translate-x-0'
                  : 'opacity-0 translate-x-10'
              }`}
            >
              <span
                className={`ev-kicker text-light-secondary ${
                  isTe ? 'font-body font-semibold' : 'font-script'
                }`}
              >
                {t.valimaKicker}
              </span>
              <h3
                className={`ev-title font-semibold text-light-primary ${
                  isTe ? "font-[family-name:'Noto_Serif_Telugu',serif]" : 'font-headline italic'
                }`}
              >
                {t.valimaTitle}
              </h3>
              <p className="ev-meta font-body font-medium text-light-on-surface tabular-nums">
                {t.valimaMeta}
              </p>
              <p
                className={`ev-venue font-semibold text-light-primary ${
                  isTe ? "font-[family-name:'Noto_Serif_Telugu',serif]" : 'font-headline italic'
                }`}
              >
                {t.valimaVenue}
              </p>
              <p className="ev-addr font-body text-light-on-surface-variant text-balance max-w-[92%]">
                {t.valimaAddr}
              </p>
              <a
                href={walima.mapsUrl}
                target="_blank"
                rel="noopener noreferrer"
                aria-label={`Get Google Maps directions to ${walima.venue}`}
                className="ev-btn mt-[calc(var(--eu)*0.4)] inline-flex items-center justify-center gap-1.5 rounded-full bg-light-primary text-light-on-primary shadow-md hover:opacity-90 font-label whitespace-nowrap transition-opacity focus-visible:outline-2 focus-visible:outline-champagne-gold"
              >
                <Navigation className="w-[1em] h-[1em] text-champagne-gold shrink-0" />
                <span>{t.locationBtn}</span>
              </a>
            </article>
          )}
        </div>
      </div>
    </section>
  );
};
