import React, { useEffect, useRef, useState } from 'react';
import { Play, ChevronDown, Mail, MailIcon } from 'lucide-react';
import { AppLanguage, TRANSLATIONS } from '../data/translations';

const HERO_VIDEO_SRC =
  '/assets/aistudio/WhatsApp_Video_2026-12-13_at_6.42.22_PM__1__7b9c9172.mp4';

type RevealPhase = 'idle' | 'playing' | 'ended';

interface HeroCurtainStageProps {
  heroHeight?: number | null;
  onOpenInvitation?: () => void;
  onScrollReady?: () => void;
  lang: AppLanguage;
}

const STYLES = `
.hc-stage { container-type: size; container-name: hcstage; }

.hc-content {
  --u: 1px;
  --u: min(1cqw, 0.574cqh);
  padding: calc(var(--u) * 26) calc(var(--u) * 12) calc(var(--u) * 14);
}

/* ---------- soft ivory frosted mist over the cream mandala arch ---------- */
.hc-panel { position: relative; isolation: isolate; width: 100%; }
.hc-glass {
  position: absolute;
  z-index: -1;
  inset: calc(var(--u) * -8) calc(var(--u) * -6);
  opacity: 0;
  transition: opacity 1500ms ease-out;
  background:
    radial-gradient(ellipse at center, rgba(253,249,243,.78) 0%, rgba(253,249,243,.45) 60%, rgba(253,249,243,0) 100%);
  -webkit-backdrop-filter: blur(4px);
  backdrop-filter: blur(4px);
  -webkit-mask-image: radial-gradient(ellipse closest-side at 50% 50%, #000 54%, transparent 100%);
  mask-image: radial-gradient(ellipse closest-side at 50% 50%, #000 54%, transparent 100%);
}
.hc-in .hc-glass { opacity: 1; }

/* ---------- rich antique gold & royal maroon calligraphy ---------- */
.hc-gold {
  background-image: linear-gradient(
    100deg,
    #6D152C 0%, #8C2D42 26%, #9E6E14 50%, #7A5900 72%, #6D152C 100%
  );
  background-size: 220% auto;
  -webkit-background-clip: text;
  background-clip: text;
  -webkit-text-fill-color: transparent;
  color: transparent;
  
  animation: hc-shimmer 7s linear infinite;
}
.hc-maroon {
  color: #6D152C;
  text-shadow: 0 1px 10px rgba(255,252,245,.9);
}
@keyframes hc-shimmer {
  0%   { background-position: 0% center; }
  100% { background-position: 220% center; }
}

/* ---------- staggered reveal ---------- */
.hc-line {
  opacity: 0;
  transform: translateY(12px);
  filter: blur(6px);
  transition:
    opacity 900ms ease-out var(--d, 0ms),
    transform 900ms cubic-bezier(.2,.7,.2,1) var(--d, 0ms),
    filter 900ms ease-out var(--d, 0ms);
}
.hc-in .hc-line { opacity: 1; transform: none; filter: blur(0); }
 
.hc-line.hc-gold {
  filter: none;
  transition:
    opacity 900ms ease-out var(--d, 0ms),
    transform 900ms cubic-bezier(.2,.7,.2,1) var(--d, 0ms);
}

/* ---------- ornamental divider ---------- */
.hc-orn {
  display: flex; align-items: center; justify-content: center;
  gap: calc(var(--u) * 2);
  width: 0; overflow: hidden;
  transition: width 1200ms ease-out var(--d, 0ms);
}
.hc-in .hc-orn { width: calc(var(--u) * 44); }
.hc-orn i {
  flex: 1; height: 1px;
  background: linear-gradient(90deg, transparent, #9E7320);
}
.hc-orn i:last-child { background: linear-gradient(270deg, transparent, #9E7320); }
.hc-orn b {
  width: calc(var(--u) * 1.5); height: calc(var(--u) * 1.5);
  background: #C59B43; transform: rotate(45deg); flex: none;
}

/* ---------- type scale (all multiples of --u) ---------- */
.hc-bismillah { font-size: 1.25rem;  font-size: clamp(14px, calc(var(--u) * 5.2), 26px); line-height: 1.5; }
.hc-kicker    { font-size: .6875rem; font-size: clamp(8px,  calc(var(--u) * 2.3), 12px); line-height: 1.75; letter-spacing: .17em; text-transform: uppercase; }
.hc-name      { font-size: 2.25rem;  font-size: clamp(20px, calc(var(--u) * 8.4), 44px); line-height: 1.12; letter-spacing: .01em; white-space: nowrap; }
.hc-amp       { font-size: 1.25rem;  font-size: clamp(14px, calc(var(--u) * 5.2), 26px); line-height: 1; }
.hc-tagline   { font-size: 1.125rem; font-size: clamp(13px, calc(var(--u) * 4.4), 22px); line-height: 1.25; letter-spacing: .02em; }
.hc-btn       { font-size: .75rem;   font-size: clamp(9px,  calc(var(--u) * 2.6), 13px); }

@media (prefers-reduced-motion: reduce) {
  .hc-gold { animation: none; }
  .hc-line, .hc-orn, .hc-glass { transition-duration: 1ms; transition-delay: 0ms; }
  .hc-line { filter: none; transform: none; }
}
`;

const delay = (ms: number) => ({ '--d': `${ms}ms` } as React.CSSProperties);

export const HeroCurtainStage: React.FC<HeroCurtainStageProps> = ({
  heroHeight,
  onOpenInvitation,
  onScrollReady,
  lang,
}) => {
  const t = TRANSLATIONS[lang].hero;
  const isTe = lang === 'te';

  const videoRef = useRef<HTMLVideoElement | null>(null);
  const revealTimerRef = useRef<number | null>(null);
  const scrollReadyTimerRef = useRef<number | null>(null);
  const playbackUnlockedRef = useRef(false);
  const scrollReadyFiredRef = useRef(false);

  const [phase, setPhase] = useState<RevealPhase>('idle');
  const [showText, setShowText] = useState(false);

  const notifyScrollReady = () => {
    if (scrollReadyFiredRef.current) return;
    scrollReadyFiredRef.current = true;
    onScrollReady?.();
  };

  const clearRevealTimer = () => {
    if (revealTimerRef.current !== null) {
      window.clearTimeout(revealTimerRef.current);
      revealTimerRef.current = null;
    }
  };

  useEffect(() => {
    const video = videoRef.current;
    if (video) {
      video.defaultMuted = true;
      video.muted = true;
      video.playsInline = true;
      video.setAttribute('playsinline', '');
      video.setAttribute('webkit-playsinline', 'true');
      video.setAttribute('muted', '');
    }
    return () => {
      clearRevealTimer();
      if (scrollReadyTimerRef.current !== null) {
        window.clearTimeout(scrollReadyTimerRef.current);
        scrollReadyTimerRef.current = null;
      }
    };
  }, []);

  useEffect(() => {
    if (!showText) return;
    const reducedMotion = window.matchMedia?.('(prefers-reduced-motion: reduce)').matches;
    const waitMs = reducedMotion ? 50 : 4600;
    scrollReadyTimerRef.current = window.setTimeout(() => {
      notifyScrollReady();
    }, waitMs);

    return () => {
      if (scrollReadyTimerRef.current !== null) {
        window.clearTimeout(scrollReadyTimerRef.current);
        scrollReadyTimerRef.current = null;
      }
    };
  }, [showText]);

  const startPlayback = () => {
    playbackUnlockedRef.current = true;
    scrollReadyFiredRef.current = false;
    const video = videoRef.current;
    if (!video) {
      onOpenInvitation?.();
      return;
    }

    clearRevealTimer();
    setShowText(false);
    setPhase('playing');

    // Enforce Safari iOS inline muted playback properties synchronously inside tap gesture
    video.defaultMuted = true;
    video.muted = true;
    video.playsInline = true;

    if (video.ended || video.currentTime > 0.25) {
      try {
        video.currentTime = 0;
      } catch {
        // Ignore seek error while metadata settles
      }
    }

    const scheduleRevealFallback = () => {
      clearRevealTimer();
      revealTimerRef.current = window.setTimeout(() => {
        const v = videoRef.current;
        if (!v) return;
        if (!v.paused || v.ended || v.currentTime >= 1.5) {
          setShowText(true);
        } else {
          // If iOS stalled briefly, attempt resume once more
          v.muted = true;
          v.play()
            .then(() => {
              window.setTimeout(() => setShowText(true), 1800);
            })
            .catch(() => {
              // Keep tap button available if Safari blocked playback
              playbackUnlockedRef.current = false;
              setPhase('idle');
            });
        }
      }, 2100);
    };

    // Trigger video.play() synchronously BEFORE audio/state side effects for iOS Safari priority
    const playPromise = video.play();
    if (playPromise !== undefined) {
      playPromise
        .then(() => {
          scheduleRevealFallback();
        })
        .catch(() => {
          // On slow mobile connection, Safari may still be loading metadata; retry on canplay
          if (video.readyState < 2) {
            const retryOnCanPlay = () => {
              video.removeEventListener('canplay', retryOnCanPlay);
              if (!playbackUnlockedRef.current) return;
              video.muted = true;
              video
                .play()
                .then(() => {
                  scheduleRevealFallback();
                })
                .catch(() => {
                  playbackUnlockedRef.current = false;
                  setPhase('idle');
                });
            };
            video.addEventListener('canplay', retryOnCanPlay, { once: true });
            video.load();
          } else {
            playbackUnlockedRef.current = false;
            setPhase('idle');
          }
        });
    } else {
      scheduleRevealFallback();
    }

    onOpenInvitation?.();
  };

  const handleTimeUpdate = () => {
    const video = videoRef.current;
    if (!video) return;
    if (phase === 'playing' && !showText && !video.paused && video.currentTime >= 2) {
      setShowText(true);
      clearRevealTimer();
    }
  };

  const handleEnded = () => {
    setPhase('ended');
    setShowText(true);
    clearRevealTimer();
  };

  const handleScrollDown = (e: React.MouseEvent<HTMLButtonElement>) => {
    e.stopPropagation();
    const targetTop = heroHeight ?? window.innerHeight;
    if (!scrollReadyFiredRef.current) {
      notifyScrollReady();
      window.setTimeout(() => {
        window.scrollTo({ top: targetTop, behavior: 'smooth' });
      }, 30);
      return;
    }
    window.scrollTo({ top: targetTop, behavior: 'smooth' });
  };

  const stageStyle: React.CSSProperties = heroHeight
    ? { height: `${heroHeight}px` }
    : { height: '100dvh', minHeight: '520px' };

  return (
    <section
      id="top"
      aria-label="Royal Wedding Invitation Reveal"
      style={stageStyle}
      className="relative mb-10 w-full overflow-hidden bg-[#2A0710] flex items-center justify-center select-none shadow-[0_24px_60px_-8px_rgba(109,21,44,0.55)]"
    >
      <style>{STYLES}</style>

      <div
        aria-hidden="true"
        className="absolute inset-0 bg-[radial-gradient(circle_at_center,rgba(109,21,44,0.52)_0%,rgba(27,5,10,0.97)_70%)]"
      />

      <div className="hc-stage relative w-full h-full sm:w-auto sm:aspect-[9/16] sm:max-w-full overflow-hidden shadow-[0_20px_56px_rgba(109,21,44,0.6)]">
        <video
          ref={videoRef}
          src={`${HERO_VIDEO_SRC}#t=0.001`}
          preload="auto"
          playsInline
          muted
          disablePictureInPicture
          onPlay={() => {
            if (!playbackUnlockedRef.current && videoRef.current) {
              videoRef.current.pause();
            }
          }}
          onTimeUpdate={handleTimeUpdate}
          onEnded={handleEnded}
          className="relative z-[1] w-full h-full object-cover"
        />

        {/* Theme-colored royal maroon bottom shadow over video edge */}
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-x-0 bottom-0 z-[3] h-24 sm:h-28 bg-gradient-to-t from-[#6D152C]/55 via-[#6D152C]/18 to-transparent"
        />

        <div
          aria-hidden="true"
          className="hidden sm:block pointer-events-none absolute inset-y-0 left-0 z-[2] w-12 bg-gradient-to-r from-[#1B050A] to-transparent"
        />
        <div
          aria-hidden="true"
          className="hidden sm:block pointer-events-none absolute inset-y-0 right-0 z-[2] w-12 bg-gradient-to-l from-[#1B050A] to-transparent"
        />

        {phase === 'idle' && (
          <div className="absolute inset-0 z-20 px-6 flex flex-col items-center justify-center text-center">
            <button
              type="button"
              onClick={(e) => {
                e.stopPropagation();
                startPlayback();
              }}
              className="group px-6 py-3 rounded-full bg-light-primary/92 hover:bg-light-primary shadow-[0_12px_36px_rgba(0,0,0,0.55)] border border-champagne-gold/45 text-light-on-primary backdrop-blur-sm flex items-center gap-2.5 font-label text-sm transition-transform duration-200 hover:scale-[1.03] cursor-pointer focus-visible:outline-2 focus-visible:outline-champagne-gold"
            >
             
              <span>{t.tapToOpen}</span>
               <MailIcon className="w-4 h-4   shrink-0" />
            </button>
          </div>
        )}

        <div
          className={`hc-content absolute inset-0 z-10 flex items-center justify-center ${
            showText ? 'hc-in pointer-events-auto' : 'pointer-events-none'
          }`}
          aria-hidden={!showText}
        >
          <div className="hc-panel flex flex-col items-center text-center gap-[calc(var(--u)*1.8)]">
            <div className="hc-glass" aria-hidden="true" />

            {/* Sacred Arabic Bismillah kept untouched in Arabic with extra bottom breathing space */}
            <p
              className="hc-line hc-bismillah hc-maroon font-arabic pb-[calc(var(--u)*2.2)] mb-[calc(var(--u)*4)]"
              lang="ar"
              dir="rtl"
              style={delay(0)}
            >
              بِسْمِ اللَّهِ الرَّحْمَٰنِ الرَّحِيمِ
            </p>

            <span
              className={`hc-line hc-kicker hc-maroon font-bold text-balance max-w-[92%] ${
                isTe
                  ? "font-[family-name:'Noto_Sans_Telugu',sans-serif] tracking-normal normal-case"
                  : 'font-label'
              }`}
              style={delay(250)}
            >
              {t.kicker}
            </span>

            <div className="flex flex-col items-center gap-[calc(var(--u)*1)] py-[calc(var(--u)*1.2)]">
              <h1
                className={`hc-line hc-name hc-gold font-semibold ${
                  isTe
                    ? "font-[family-name:'Noto_Serif_Telugu',serif]"
                    : 'font-[family-name:var(--font-cormorant)] italic'
                }`}
                style={delay(550)}
              >
                {t.brideName}
              </h1>
              <span
                className="hc-line hc-amp hc-gold font-[family-name:var(--font-cormorant)] italic"
                style={delay(800)}
                aria-hidden="true"
              >
                &amp;
              </span>
              <h1
                className={`hc-line hc-name hc-gold font-semibold ${
                  isTe
                    ? "font-[family-name:'Noto_Serif_Telugu',serif]"
                    : 'font-[family-name:var(--font-cormorant)] italic'
                }`}
                style={delay(1050)}
              >
                {t.groomName}
              </h1>
            </div>

            <div className="hc-orn" style={delay(1350)} aria-hidden="true">
              <i />
              <b />
              <i />
            </div>

            <p
              className={`hc-line mt-4 hc-tagline hc-maroon font-semibold text-balance max-w-[92%] ${
                isTe
                  ? "font-[family-name:'Noto_Serif_Telugu',serif]"
                  : 'font-[family-name:var(--font-cormorant)] italic whitespace-nowrap'
              }`}
              style={delay(1600)}
            >
              {t.tagline}
            </p>

          <button
  type="button"
  onClick={handleScrollDown}
  className="hc-line hc-btn mt-[calc(var(--u)*8)] inline-flex items-center gap-1.5 px-4 py-2 rounded-full bg-light-primary/92 hover:bg-light-primary text-light-on-primary shadow-md font-label whitespace-nowrap transition-colors cursor-pointer focus-visible:outline-2 focus-visible:outline-champagne-gold"
  style={delay(4550)}
>
              
              <span>{t.scrollDown}</span>
              <ChevronDown className="w-3.5 h-3.5  animate-bounce" />
            </button>
          </div>
        </div>
      </div>
    </section>
  );
};
