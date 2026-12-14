import React from 'react';
import { CalendarPlus, Download } from 'lucide-react';
import {
  BG_ARTWORKS,
  CEREMONIES,
  buildGoogleCalendarUrl,
  downloadIcsEvent,
} from '../data/weddingData';
import { AppLanguage, TRANSLATIONS } from '../data/translations';

interface CountdownAndSaveDateProps {
  lang: AppLanguage;
}

export const CountdownAndSaveDate: React.FC<CountdownAndSaveDateProps> = ({ lang }) => {
  const t = TRANSLATIONS[lang].calendar;
  const isTe = lang === 'te';
  const walimaEvent = CEREMONIES.find((c) => c.id === 'walima') ?? CEREMONIES[0];
  const calendarUrl = buildGoogleCalendarUrl(walimaEvent);

  return (
    <section
      aria-label="Save the Date Calendar Integration"
      className="max-w-3xl mx-auto w-full"
    >
      <div className="group relative overflow-hidden rounded-[26px] border border-champagne-gold/30 bg-white shadow-[0_22px_54px_-16px_rgba(109,21,44,0.22)] transition-all duration-300 hover:-translate-y-0.5 hover:shadow-[0_26px_60px_-14px_rgba(197,155,67,0.28)]">
        {/* Top champagne hairline accent */}
        <span
          aria-hidden="true"
          className="pointer-events-none absolute inset-x-10 top-0 z-20 h-[1.5px] bg-gradient-to-r from-transparent via-champagne-gold/80 to-transparent"
        />

        {/* Soft blurred ivory arch artwork backdrop */}
        <img
          src={BG_ARTWORKS.ivoryArch}
          alt=""
          aria-hidden="true"
          className="absolute inset-0 w-full h-full object-cover blur-[2px] scale-105 transition-transform duration-700 group-hover:scale-110 pointer-events-none select-none"
        />
        <div
          aria-hidden="true"
          className="absolute inset-0 bg-gradient-to-br from-white/88 via-white/76 to-white/64 backdrop-blur-[1px] pointer-events-none"
        />

        <div className="relative z-10 p-6 sm:p-8 grid grid-cols-1 sm:grid-cols-[1fr_auto] items-center gap-6 sm:gap-8">
          {/* Left Editorial Content & Calendar Actions */}
          <div className="flex flex-col items-center sm:items-start text-center sm:text-left">
            <span className="font-label text-[11px] tracking-[0.22em] uppercase text-light-secondary">
              {t.kicker}
            </span>

            <h3
              className={`text-light-primary mt-1 leading-tight ${
                isTe
                  ? "font-[family-name:'Cinzel',serif] text-2xl sm:text-3xl font-semibold"
                  : 'font-script text-3xl sm:text-[2.4rem]'
              }`}
            >
              {t.heading}
            </h3>

            {/* Delicate gold diamond divider */}
            <div
              className="mt-2.5 mb-3 flex items-center gap-2 w-28"
              aria-hidden="true"
            >
              <span className="h-[1px] flex-1 bg-gradient-to-r from-champagne-gold/85 to-transparent sm:from-champagne-gold/85" />
              <span className="w-1.5 h-1.5 rotate-45 bg-champagne-gold shrink-0" />
              <span className="h-[1px] flex-1 bg-gradient-to-l from-champagne-gold/85 to-transparent sm:hidden" />
            </div>

            {/* Clean two-line reception & dinner schedule */}
            <div className="flex flex-col gap-1 text-xs sm:text-sm text-light-on-surface font-body">
              <p className="font-medium leading-relaxed">{t.valimaLine}</p>
              <p className="text-light-on-surface-variant leading-relaxed">{t.dinnerLine}</p>
            </div>

            {/* Action Buttons */}
            <div className="flex flex-wrap items-center justify-center sm:justify-start gap-2.5 mt-5">
              <a
                href={calendarUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center justify-center gap-2 px-5 py-2.5 rounded-full bg-gradient-to-r from-light-primary to-[#8C2D42] text-light-on-primary shadow-[0_8px_20px_-6px_rgba(109,21,44,0.48)] hover:opacity-95 font-label text-label-sm whitespace-nowrap transition-all focus-visible:outline-2 focus-visible:outline-champagne-gold"
              >
                <CalendarPlus className="w-4 h-4 text-champagne-gold shrink-0" />
                <span>{t.googleBtn}</span>
              </a>
              <button
                type="button"
                onClick={() => downloadIcsEvent(walimaEvent)}
                className="inline-flex items-center justify-center gap-2 px-5 py-2.5 rounded-full bg-white/95 border border-champagne-gold/45 shadow-sm font-label text-label-sm text-light-primary hover:bg-champagne-gold/15 whitespace-nowrap transition-colors cursor-pointer focus-visible:outline-2 focus-visible:outline-champagne-gold"
              >
                <Download className="w-4 h-4 shrink-0" />
                <span>{t.icsBtn}</span>
              </button>
            </div>
          </div>

          {/* Right End — 3D Layered Comic Desk Calendar Badge (JAN 17, 2027) */}
          <a
            href={calendarUrl}
            target="_blank"
            rel="noopener noreferrer"
            aria-label={isTe ? 'జనవరి 17, 2027 గూగుల్ క్యాలెండర్‌లో చేర్చండి' : 'Add January 17, 2027 to Google Calendar'}
            className="shrink-0 self-center flex flex-col items-center select-none transition-transform duration-300 hover:-rotate-2 hover:scale-[1.04] focus-visible:outline-2 focus-visible:outline-champagne-gold rounded-2xl"
          >
            <svg
              viewBox="0 0 132 136"
              className="w-28 h-28 sm:w-32 sm:h-32 drop-shadow-[0_14px_24px_rgba(74,9,27,0.22)]"
            >
              {/* Soft ground shadow */}
              <ellipse cx="66" cy="127" rx="44" ry="5" fill="rgba(74,9,27,0.14)" />

              {/* Layered bottom calendar sheets for 3D comic thickness */}
              <rect
                x="20"
                y="32"
                width="96"
                height="86"
                rx="16"
                fill="#E8D3B4"
                stroke="#4A091B"
                strokeWidth="3.5"
              />
              <rect
                x="17"
                y="27"
                width="96"
                height="86"
                rx="16"
                fill="#F5E7D0"
                stroke="#4A091B"
                strokeWidth="3.5"
              />

              {/* Front crisp cream calendar sheet */}
              <rect
                x="14"
                y="22"
                width="96"
                height="86"
                rx="16"
                fill="#FFF9EE"
                stroke="#4A091B"
                strokeWidth="4"
              />

              {/* Subtle comic paper grid lines */}
              <line x1="26" y1="68" x2="98" y2="68" stroke="rgba(197,155,67,0.18)" strokeWidth="1" />
              <line x1="26" y1="88" x2="98" y2="88" stroke="rgba(197,155,67,0.18)" strokeWidth="1" />

              {/* Deep crimson-maroon comic header bar */}
              <path
                d="M16 38 C16 28 24 24 30 24 L94 24 C100 24 108 28 108 38 L108 53 L16 53 Z"
                fill="#8C1D3A"
              />
              <line x1="16" y1="53" x2="108" y2="53" stroke="#4A091B" strokeWidth="3.5" />

              {/* Glossy comic highlight streaks on header */}
              <path
                d="M25 29.5 L47 29.5"
                stroke="rgba(255,255,255,0.48)"
                strokeWidth="2.8"
                strokeLinecap="round"
              />
              <circle cx="54" cy="29.5" r="1.6" fill="rgba(255,255,255,0.48)" />

              {/* Ring eyelets */}
              <circle cx="36" cy="30" r="4.5" fill="#4A091B" />
              <circle cx="62" cy="30" r="4.5" fill="#4A091B" />
              <circle cx="88" cy="30" r="4.5" fill="#4A091B" />

              {/* 3 metallic gold comic binder rings */}
              <rect
                x="31.5"
                y="11"
                width="9"
                height="19"
                rx="4.5"
                fill="#F7CF63"
                stroke="#4A091B"
                strokeWidth="3"
              />
              <rect
                x="57.5"
                y="11"
                width="9"
                height="19"
                rx="4.5"
                fill="#F7CF63"
                stroke="#4A091B"
                strokeWidth="3"
              />
              <rect
                x="83.5"
                y="11"
                width="9"
                height="19"
                rx="4.5"
                fill="#F7CF63"
                stroke="#4A091B"
                strokeWidth="3"
              />

              {/* Month Label */}
              <text
                x="62"
                y="45.5"
                textAnchor="middle"
                fill="#FFF8EC"
                fontFamily="Lato, system-ui, sans-serif"
                fontWeight="800"
                fontSize="12.5"
                letterSpacing="2.4"
              >
                JAN
              </text>

              {/* Big Wedding Date Number */}
              <text
                x="62"
                y="86.5"
                textAnchor="middle"
                fill="#6D152C"
                fontFamily="Cormorant Garamond, Georgia, serif"
                fontWeight="700"
                fontSize="38"
              >
                17
              </text>

              {/* Tiny cute red comic heart badge at corner of page */}
              <path
                d="M95 62.5 C95 60.2 92 59.5 90.8 61.3 C89.6 59.5 86.6 60.2 86.6 62.5 C86.6 65.4 90.8 68.2 90.8 68.2 C90.8 68.2 95 65.4 95 62.5 Z"
                fill="#FF688D"
                stroke="#4A091B"
                strokeWidth="1.8"
              />

              {/* Day & Year Footer */}
              <text
                x="62"
                y="100.5"
                textAnchor="middle"
                fill="#7A5900"
                fontFamily="Lato, system-ui, sans-serif"
                fontWeight="700"
                fontSize="8.5"
                letterSpacing="1.3"
              >
                {t.dayBadge}
              </text>
            </svg>
          </a>
        </div>
      </div>
    </section>
  );
};
