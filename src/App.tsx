import { useEffect, useState } from 'react';
import { Header } from './components/Header';
import { SplashLoader } from './components/SplashLoader';
import { HeroCurtainStage } from './components/HeroCurtainStage';
import { CountdownAndSaveDate } from './components/CountdownAndSaveDate';
import { ScratchRevealCard } from './components/ScratchRevealCard';
import { CoupleSection } from './components/CoupleSection';
import { EventsSection } from './components/EventsSection';
import { GalleryAndRsvp, type RsvpSubmitResult } from './components/GalleryAndRsvp';
import { QueriesCallSection } from './components/QueriesCallSection';
import { Footer } from './components/Footer';
import { Floating3DHearts } from './components/Floating3DHearts';
import { AppLanguage, TRANSLATIONS } from './data/translations';
import { RsvpRecord } from './data/weddingData';
import { ambientAudio } from './utils/ambientAudio';

export default function App() {
  const [showSplash, setShowSplash] = useState(true);
  const [heroHeight, setHeroHeight] = useState<number | null>(null);
  const [scrollUnlocked, setScrollUnlocked] = useState(false);
  const [showGlobalHearts, setShowGlobalHearts] = useState(false);
  const [lang, setLang] = useState<AppLanguage>('en');

  // Music stays paused until user clicks "Tap to Open Invitation"
  const [musicOn, setMusicOn] = useState(false);
  const [toastMsg, setToastMsg] = useState<string | null>(null);

  // Always enforce crisp white/light theme by default
  useEffect(() => {
    document.documentElement.classList.remove('dark');
  }, []);

  useEffect(() => {
    document.documentElement.lang = lang;
  }, [lang]);

  // Restrict scrolling until the "Scroll Down" button appears on the UI
  useEffect(() => {
    if (scrollUnlocked) return;

    window.scrollTo(0, 0);
    const html = document.documentElement;
    const body = document.body;

    const prevHtmlOverflow = html.style.overflow;
    const prevBodyOverflow = body.style.overflow;
    const prevHtmlOverscroll = html.style.overscrollBehavior;
    const prevBodyOverscroll = body.style.overscrollBehavior;

    html.style.overflow = 'hidden';
    body.style.overflow = 'hidden';
    html.style.overscrollBehavior = 'none';
    body.style.overscrollBehavior = 'none';

    const preventWheelAndTouch = (e: Event) => {
      e.preventDefault();
    };

    const preventScrollKeys = (e: KeyboardEvent) => {
      if (
        ['ArrowDown', 'ArrowUp', 'PageDown', 'PageUp', 'Space', ' ', 'End', 'Home'].includes(
          e.key
        )
      ) {
        const target = e.target as HTMLElement | null;
        if (target && (target.tagName === 'BUTTON' || target.tagName === 'A')) return;
        e.preventDefault();
      }
    };

    const keepAtTop = () => {
      if (window.scrollY !== 0) {
        window.scrollTo(0, 0);
      }
    };

    window.addEventListener('wheel', preventWheelAndTouch, { passive: false });
    window.addEventListener('touchmove', preventWheelAndTouch, { passive: false });
    window.addEventListener('keydown', preventScrollKeys);
    window.addEventListener('scroll', keepAtTop, { passive: true });

    return () => {
      html.style.overflow = prevHtmlOverflow;
      body.style.overflow = prevBodyOverflow;
      html.style.overscrollBehavior = prevHtmlOverscroll;
      body.style.overscrollBehavior = prevBodyOverscroll;
      window.removeEventListener('wheel', preventWheelAndTouch);
      window.removeEventListener('touchmove', preventWheelAndTouch);
      window.removeEventListener('keydown', preventScrollKeys);
      window.removeEventListener('scroll', keepAtTop);
    };
  }, [scrollUnlocked]);

  // Calculate full viewport height (header floats fixed over top without consuming hero height)
  useEffect(() => {
    const updateHeight = () => {
      const vh = window.visualViewport?.height ?? window.innerHeight;
      setHeroHeight(Math.max(520, Math.round(vh)));
    };

    updateHeight();
    window.addEventListener('resize', updateHeight);
    window.visualViewport?.addEventListener('resize', updateHeight);

    return () => {
      window.removeEventListener('resize', updateHeight);
      window.visualViewport?.removeEventListener('resize', updateHeight);
    };
  }, []);

  // Show sticky header and global 3D love symbols only after scrolling past the hero section
  useEffect(() => {
    const handleScroll = () => {
      if (!scrollUnlocked) {
        setShowGlobalHearts(false);
        return;
      }
      const threshold = (heroHeight ?? window.innerHeight) * 0.72;
      setShowGlobalHearts(window.scrollY > threshold);
    };

    handleScroll();
    window.addEventListener('scroll', handleScroll, { passive: true });
    return () => window.removeEventListener('scroll', handleScroll);
  }, [heroHeight, scrollUnlocked]);

  useEffect(() => {
    ambientAudio.preload();
    const unsubscribe = ambientAudio.subscribe((playing) => {
      setMusicOn(playing);
    });
    return () => {
      unsubscribe();
      ambientAudio.stop();
    };
  }, []);

  const showToast = (msg: string) => {
    setToastMsg(msg);
    window.setTimeout(() => {
      setToastMsg((current) => (current === msg ? null : current));
    }, 3000);
  };

  const handleToggleMusic = () => {
    const nextState = ambientAudio.toggle();
    setMusicOn(nextState);
    const t = TRANSLATIONS[lang].toasts;
    showToast(nextState ? t.musicOn : t.musicOff);
  };

  const handleToggleLang = () => {
    const nextLang: AppLanguage = lang === 'en' ? 'te' : 'en';
    setLang(nextLang);
    showToast(TRANSLATIONS[nextLang].toasts.langSwitched);
  };

  const handleSubmitRsvp = async (
    record: Omit<RsvpRecord, 'id' | 'submittedAt'>
  ): Promise<RsvpSubmitResult> => {
    const response = await fetch('/api/rsvp', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify(record),
    });

    if (!response.ok) {
      throw new Error('Failed to send RSVP');
    }

    return response.json();
  };

  return (
    <div className="min-h-screen flex flex-col bg-light-surface text-light-on-surface">
      {showSplash && (
        <SplashLoader
          durationMs={5000}
          lang={lang}
          onComplete={() => setShowSplash(false)}
        />
      )}

      <Header
        visible={showGlobalHearts}
        musicOn={musicOn}
        onToggleMusic={handleToggleMusic}
        lang={lang}
        onToggleLang={handleToggleLang}
      />

      <main className="relative">
        <HeroCurtainStage
          heroHeight={heroHeight}
          onOpenInvitation={() => {
            const started = ambientAudio.startFromInvitation();
            setMusicOn(started);
          }}
          onScrollReady={() => setScrollUnlocked(true)}
          lang={lang}
        />

        {/* Global 3D love symbols rendered outside all section components (excluded from hero) */}
        {showGlobalHearts && <Floating3DHearts />}

        <div className="flex-1 w-full max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 py-8 sm:py-10 lg:py-12 flex flex-col gap-12 lg:gap-16">
          <ScratchRevealCard lang={lang} />
          <CoupleSection lang={lang} />
          <EventsSection lang={lang} />
          <CountdownAndSaveDate lang={lang} />
          <GalleryAndRsvp onSubmitRsvp={handleSubmitRsvp} lang={lang} />
          <QueriesCallSection lang={lang} />
        </div>
      </main>

      <Footer lang={lang} />

      {toastMsg && (
        <div
          role="status"
          aria-live="polite"
          className="fixed bottom-5 left-1/2 -translate-x-1/2 z-50 px-5 py-2.5 rounded-full bg-light-primary text-light-on-primary font-label text-label-sm shadow-xl"
        >
          {toastMsg}
        </div>
      )}
    </div>
  );
}
