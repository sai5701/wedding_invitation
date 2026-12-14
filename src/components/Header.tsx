import React from 'react';
import { Music } from 'lucide-react';
import { SPLASH_LOGO_SRC } from '../data/weddingData';
import { AppLanguage, TRANSLATIONS } from '../data/translations';

interface HeaderProps {
  visible: boolean;
  musicOn: boolean;
  onToggleMusic: () => void;
  lang: AppLanguage;
  onToggleLang: () => void;
}

export const Header: React.FC<HeaderProps> = ({
  visible,
  musicOn,
  onToggleMusic,
  lang,
  onToggleLang,
}) => {
  const t = TRANSLATIONS[lang];

  const navLinks = [
    { href: '#story', label: t.nav.story },
    { href: '#events', label: t.nav.events },
    { href: '#gallery', label: t.nav.gallery },
    { href: '#wishes', label: t.nav.wishes },
  ];

  return (
    <header
      aria-hidden={!visible}
      className={`fixed top-0 inset-x-0 z-40 bg-transparent transition-all duration-300 ${
        visible
          ? 'opacity-100 translate-y-0 pointer-events-auto'
          : 'opacity-0 -translate-y-4 pointer-events-none'
      }`}
    >
      <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 py-2 lg:py-2.5 flex items-center justify-between gap-4 lg:gap-8">
        <a
          href="#top"
          tabIndex={visible ? 0 : -1}
          aria-label="Ameera & Faheem — Back to top"
          className="inline-flex items-center justify-center shrink-0 rounded-[8px] bg-white/35 backdrop-blur-md shadow-sm px-2 py-1 transition-opacity duration-200 hover:bg-white/45 focus-visible:outline-2 focus-visible:outline-champagne-gold"
        >
          <img
            src={SPLASH_LOGO_SRC}
            alt="Ameera & Faheem"
            className="h-7 sm:h-8 w-auto object-contain select-none"
          />
        </a>

        <nav
          aria-label="Primary navigation"
          className="hidden md:flex items-center gap-5 lg:gap-7"
        >
          {navLinks.map((item) => (
            <a
              key={item.href}
              href={item.href}
              tabIndex={visible ? 0 : -1}
              className="font-label text-label-sm text-light-primary/90 hover:text-light-primary hover:underline underline-offset-4 transition-colors whitespace-nowrap shrink-0 focus-visible:outline-2 focus-visible:outline-champagne-gold rounded-sm drop-shadow-[0_1px_4px_rgba(255,255,255,0.75)]"
            >
              {item.label}
            </a>
          ))}
        </nav>

        <div className="flex items-center gap-2 shrink-0">
          <button
            type="button"
            tabIndex={visible ? 0 : -1}
            onClick={onToggleLang}
            aria-label={t.nav.langSwitchAria}
            title={t.nav.langSwitchAria}
            className="h-9 min-w-[38px] px-2.5 rounded-full bg-white/35 backdrop-blur-md shadow-sm flex items-center justify-center font-label text-xs font-bold text-light-primary hover:bg-white/50 transition-colors cursor-pointer focus-visible:outline-2 focus-visible:outline-champagne-gold"
          >
            {t.nav.langButtonLabel}
          </button>

          <button
            type="button"
            tabIndex={visible ? 0 : -1}
            onClick={onToggleMusic}
            aria-label={musicOn ? t.nav.musicPauseTitle : t.nav.musicPlayTitle}
            aria-pressed={musicOn}
            title={musicOn ? t.nav.musicPauseTitle : t.nav.musicPlayTitle}
            className="w-9 h-9 rounded-full bg-white/35 backdrop-blur-md shadow-sm flex items-center justify-center text-light-primary hover:bg-white/50 transition-colors duration-200 cursor-pointer focus-visible:outline-2 focus-visible:outline-champagne-gold"
          >
            {musicOn ? (
              <Music className="w-4 h-4" />
            ) : (
              <svg
                viewBox="0 0 24 24"
                className="w-4 h-4"
                fill="none"
                stroke="currentColor"
                strokeWidth="2"
                strokeLinecap="round"
                strokeLinejoin="round"
                aria-hidden="true"
              >
                <path d="M9 18V5l12-2v13" />
                <circle cx="6" cy="18" r="3" />
                <circle cx="18" cy="16" r="3" />
                <line x1="3" y1="3" x2="21" y2="21" />
              </svg>
            )}
          </button>
        </div>
      </div>
    </header>
  );
};
