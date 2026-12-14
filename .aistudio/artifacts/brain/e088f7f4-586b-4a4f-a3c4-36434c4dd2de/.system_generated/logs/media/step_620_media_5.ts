import React from 'react';
import { ArrowUp } from 'lucide-react';
import { AppLanguage, TRANSLATIONS } from '../data/translations';

interface FooterProps {
  lang: AppLanguage;
}

export const Footer: React.FC<FooterProps> = ({ lang }) => {
  const t = TRANSLATIONS[lang].footer;
  const isTe = lang === 'te';

  const quickLinks = [
    { href: '#story', label: t.links.story },
    { href: '#events', label: t.links.events },
    { href: '#gallery', label: t.links.gallery },
    { href: '#wishes', label: t.links.wishes },
  ];

  const handleBackToTop = () => {
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  return (
    <footer className="bg-light-surface-container-low/80 px-4 sm:px-6 py-7 sm:py-8 text-center shadow-[0_-6px_24px_-14px_rgba(109,21,44,0.12)]">
      <div className="max-w-3xl mx-auto flex flex-col items-center gap-2.5">
        <p
          className={`font-bold tracking-wider text-xl sm:text-2xl text-light-primary ${
            isTe ? "font-[family-name:'Noto_Serif_Telugu',serif]" : 'font-[family-name:var(--font-royal)]'
          }`}
        >
          {t.namesLeft}{' '}
          <span className="text-champagne-gold font-script text-2xl sm:text-3xl">&amp;</span>{' '}
          {t.namesRight}
        </p>

        <p
          className={`text-sm sm:text-base text-light-secondary ${
            isTe ? 'font-body font-medium' : 'font-headline italic'
          }`}
        >
          {t.dateLine}
        </p>

        <p className="font-body text-xs sm:text-sm text-light-on-surface-variant italic text-balance">
          &ldquo;{t.quote}&rdquo;
        </p>

        <nav
          aria-label="Footer navigation"
          className="flex flex-wrap items-center justify-center gap-x-5 gap-y-1.5 pt-1"
        >
          {quickLinks.map((link) => (
            <a
              key={link.href}
              href={link.href}
              className="font-label text-label-sm text-light-primary/80 hover:text-light-primary hover:underline underline-offset-4 transition-colors"
            >
              {link.label}
            </a>
          ))}
        </nav>

        <button
          type="button"
          onClick={handleBackToTop}
          className="mt-2 inline-flex items-center gap-1.5 px-4 py-2 rounded-full bg-white/95 border border-champagne-gold/40 shadow-sm hover:bg-champagne-gold/15 text-light-primary font-label text-xs transition-colors cursor-pointer focus-visible:outline-2 focus-visible:outline-champagne-gold"
        >
          <ArrowUp className="w-3.5 h-3.5 text-champagne-gold" />
          <span>{t.backToTop}</span>
        </button>
      </div>
    </footer>
  );
};
