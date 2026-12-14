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
  font-size: clamp(14px, calc(var(--eu) * 4.6), 24px);
  line-height: 1.12;
}

.ev-title {
  font-size: clamp(19px, calc(var(--eu) * 5.8), 30px);
  line-height: 1.15;
}

.ev-meta {
  font-size: clamp(12px, calc(var(--eu) * 3.2), 16px);
  line-height: 1.35;
}

.ev-venue {
  font-size: clamp(14px, calc(var(--eu) * 3.7), 19px);
  line-height: 1.3;
}

.ev-addr {
  font-size: clamp(11px, calc(var(--eu) * 2.8), 15px);
  line-height: 1.32;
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

  // Replay alternating location animation every time the card enters screen view
  useEffect(() => {
    const checkScroll = () => {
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

    window.addEventListener('scroll', checkScroll, { passive: true });
    checkScroll();

    return () => {
      observer.disconnect();
      window.removeEventListener('scroll', checkScroll);
    };
  }, []);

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
              style={{
                transitionDelay: revealed ? '380ms' : '0ms',
                transitionDuration: revealed ? '1000ms' : '150ms',
              }}
              className={`flex flex-col items-center gap-[calc(var(--eu)*0.75)] transition-all ease-out ${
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
            style={{
              transitionDelay: revealed ? '580ms' : '0ms',
              transitionDuration: revealed ? '950ms' : '150ms',
            }}
            className={`flex items-center justify-center gap-2 w-[45%] transition-opacity ${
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
              style={{
                transitionDelay: revealed ? '750ms' : '0ms',
                transitionDuration: revealed ? '1000ms' : '150ms',
              }}
              className={`flex flex-col items-center gap-[calc(var(--eu)*0.75)] transition-all ease-out ${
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
