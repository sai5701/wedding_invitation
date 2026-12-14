import React from 'react';
import { Phone } from 'lucide-react';
import { QUERY_PHONE_NUMBERS } from '../data/weddingData';
import { AppLanguage, TRANSLATIONS } from '../data/translations';

interface QueriesCallSectionProps {
  lang: AppLanguage;
}

export const QueriesCallSection: React.FC<QueriesCallSectionProps> = ({ lang }) => {
  const t = TRANSLATIONS[lang].queries;
  const isTe = lang === 'te';

  return (
    <section
      aria-label="Contact Phone Numbers for Queries"
      className="max-w-2xl mx-auto w-full"
    >
      <div className="relative overflow-hidden rounded-[26px] border border-champagne-gold/30 bg-white/95 shadow-[0_18px_48px_-14px_rgba(109,21,44,0.16)] px-6 py-6 sm:px-8 sm:py-7 text-center flex flex-col items-center gap-3">
        {/* Top champagne hairline accent */}
        <span
          aria-hidden="true"
          className="pointer-events-none absolute inset-x-10 top-0 h-[1.5px] bg-gradient-to-r from-transparent via-champagne-gold/80 to-transparent"
        />

        <span className="font-label text-[11px] tracking-[0.22em] uppercase text-light-secondary">
          {t.kicker}
        </span>

        <h2
          className={`text-light-primary leading-tight ${
            isTe
              ? "font-[family-name:'Noto_Serif_Telugu',serif] text-2xl sm:text-3xl font-semibold"
              : 'font-script text-3xl sm:text-4xl'
          }`}
        >
          {t.heading}
        </h2>

        <div className="mt-1 flex flex-wrap items-center justify-center gap-3">
          {QUERY_PHONE_NUMBERS.map((phone) => (
            <a
              key={phone}
              href={`tel:${phone}`}
              className="inline-flex items-center gap-2 px-5 py-2.5 rounded-full bg-light-primary text-light-on-primary shadow-md hover:opacity-92 font-label text-sm tracking-wider tabular-nums transition-opacity focus-visible:outline-2 focus-visible:outline-champagne-gold"
            >
              <Phone className="w-4 h-4 text-champagne-gold shrink-0" />
              <span>{phone}</span>
            </a>
          ))}
        </div>
      </div>
    </section>
  );
};
