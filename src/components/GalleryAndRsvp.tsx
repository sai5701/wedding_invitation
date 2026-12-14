import React, { useRef, useState } from 'react';
import {
  ChevronLeft,
  ChevronRight,
  Send,
} from 'lucide-react';
import {
  BG_ARTWORKS,
  GALLERY_ITEMS,
  HOST_WHATSAPP_NUMBER,
  RsvpRecord,
} from '../data/weddingData';
import { AppLanguage, TRANSLATIONS } from '../data/translations';
import { SmartImage } from './SmartImage';

export interface RsvpSubmitResult {
  autoReplyText: string;
  whatsappForwarded?: boolean;
  autoReplySent?: boolean;
}

interface GalleryAndRsvpProps {
  onSubmitRsvp: (
    record: Omit<RsvpRecord, 'id' | 'submittedAt'>
  ) => Promise<RsvpSubmitResult>;
  lang: AppLanguage;
}

export const GalleryAndRsvp: React.FC<GalleryAndRsvpProps> = ({
  onSubmitRsvp,
  lang,
}) => {
  const tGallery = TRANSLATIONS[lang].gallery;
  const tWishes = TRANSLATIONS[lang].wishes;
  const isTe = lang === 'te';

  // User-action-only slide index (zero auto-scroll)
  const [centerIdx, setCenterIdx] = useState<number>(1);
  const [dragDeltaX, setDragDeltaX] = useState<number>(0);
  const swipeStartRef = useRef<{
    x: number;
    y: number;
    lock: 'horizontal' | 'vertical' | null;
  } | null>(null);

  const [fullName, setFullName] = useState('');
  const [blessing, setBlessing] = useState('');
  const [submitting, setSubmitting] = useState(false);
  const [validationError, setValidationError] = useState<string | null>(null);

  const total = GALLERY_ITEMS.length;

  const handlePrev = () => {
    setCenterIdx((prev) => (prev - 1 + total) % total);
  };

  const handleNext = () => {
    setCenterIdx((prev) => (prev + 1) % total);
  };

  const handlePointerDown = (e: React.PointerEvent<HTMLDivElement>) => {
    swipeStartRef.current = { x: e.clientX, y: e.clientY, lock: null };
    setDragDeltaX(0);
  };

  const handlePointerMove = (e: React.PointerEvent<HTMLDivElement>) => {
    const start = swipeStartRef.current;
    if (!start) return;

    const dx = e.clientX - start.x;
    const dy = e.clientY - start.y;

    if (start.lock === null && (Math.abs(dx) > 10 || Math.abs(dy) > 10)) {
      if (Math.abs(dy) >= Math.abs(dx)) {
        start.lock = 'vertical';
        setDragDeltaX(0);
        return;
      }
      start.lock = 'horizontal';
    }

    if (start.lock === 'horizontal') {
      setDragDeltaX(Math.max(-60, Math.min(60, dx * 0.45)));
    }
  };

  const handlePointerEnd = (e: React.PointerEvent<HTMLDivElement>) => {
    const start = swipeStartRef.current;
    swipeStartRef.current = null;
    setDragDeltaX(0);

    if (!start || start.lock !== 'horizontal') return;

    const dx = e.clientX - start.x;
    const dy = e.clientY - start.y;

    if (Math.abs(dx) > 45 && Math.abs(dx) > Math.abs(dy) * 1.2) {
      if (dx > 0) {
        handlePrev();
      } else {
        handleNext();
      }
    }
  };

  const handlePointerCancel = () => {
    swipeStartRef.current = null;
    setDragDeltaX(0);
  };

  const buildWhatsAppShareUrl = (data: { fullName: string; blessing: string }) => {
    const text = encodeURIComponent(
      `Assalamu Alaikum! I'm ${data.fullName}.\n\nWedding Wish for Ameera & Faheem:\n${data.blessing}`
    );
    return `https://wa.me/${HOST_WHATSAPP_NUMBER}?text=${text}`;
  };

  const sendToWhatsApp = (data: { fullName: string; blessing: string }) => {
    const link = document.createElement('a');
    link.href = buildWhatsAppShareUrl(data);
    link.target = '_blank';
    link.rel = 'noopener noreferrer';
    document.body.appendChild(link);
    link.click();
    document.body.removeChild(link);
  };

  const handleWishesSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    const trimmedName = fullName.trim();
    const trimmedWish = blessing.trim();

    if (trimmedName.length < 2) {
      setValidationError(tWishes.errName);
      return;
    }

    if (trimmedWish.length < 2) {
      setValidationError(tWishes.errWish);
      return;
    }

    const payload = {
      fullName: trimmedName,
      blessing: trimmedWish,
    };

    try {
      setSubmitting(true);
      setValidationError(null);
      await onSubmitRsvp(payload);
      sendToWhatsApp(payload);
      setFullName('');
      setBlessing('');
    } catch {
      sendToWhatsApp(payload);
      setFullName('');
      setBlessing('');
    } finally {
      setSubmitting(false);
    }
  };

  return (
    <section
      id="gallery"
      aria-label="Our Moments Showcase and Private Wedding Wishes"
      className="flex flex-col gap-12 lg:gap-16"
    >
      {/* 3D Overlapping Stacked Deck Carousel (User-Action Only, No Lightbox Preview) */}
      <div className="relative overflow-hidden rounded-2xl px-4 py-8 sm:px-8 sm:py-10 shadow-[0_18px_48px_-14px_rgba(109,21,44,0.18)]">
        <img
          src={BG_ARTWORKS.blushArch}
          alt=""
          aria-hidden="true"
          className="absolute inset-0 w-full h-full object-cover blur-[2px] scale-105 opacity-70 pointer-events-none select-none"
        />
        <div
          aria-hidden="true"
          className="absolute inset-0 bg-gradient-to-b from-white/78 via-white/62 to-white/78 backdrop-blur-[1px] pointer-events-none"
        />

        <div className="relative z-10 text-center max-w-xl mx-auto">
          <p className="font-label text-[11px] tracking-[0.22em] uppercase text-light-secondary">
            {tGallery.kicker}
          </p>
          <h2
            className={`text-light-primary mt-1 ${
              isTe
                ? "font-[family-name:'Noto_Serif_Telugu',serif] text-2xl sm:text-3xl font-semibold"
                : 'font-script text-3xl sm:text-4xl'
            }`}
          >
            {tGallery.heading}
          </h2>
          <div
            className="mt-2.5 flex items-center justify-center gap-2 max-w-[180px] mx-auto"
            aria-hidden="true"
          >
            <span className="h-[1px] flex-1 bg-gradient-to-r from-transparent to-champagne-gold" />
            <span className="w-1.5 h-1.5 rotate-45 bg-champagne-gold" />
            <span className="h-[1px] flex-1 bg-gradient-to-l from-transparent to-champagne-gold" />
          </div>
        </div>

        {/* Overlapping Stacked Perspective Stage */}
        <div
          onPointerDown={handlePointerDown}
          onPointerMove={handlePointerMove}
          onPointerUp={handlePointerEnd}
          onPointerCancel={handlePointerCancel}
          style={{ perspective: '1200px' }}
          className="relative z-10 mt-8 h-[370px] sm:h-[460px] md:h-[510px] w-full max-w-3xl mx-auto select-none touch-pan-y"
        >
          {GALLERY_ITEMS.map((item, idx) => {
            const localized =
              tGallery.items[item.id as keyof typeof tGallery.items] ?? {
                caption: item.caption,
                subtitle: item.subtitle,
              };

            // Circular relative offset (-2..+3 for 6 items)
            let rel = idx - centerIdx;
            if (rel > Math.floor(total / 2)) rel -= total;
            if (rel < -Math.floor(total / 2)) rel += total;

            const isCenter = rel === 0;
            const absRel = Math.abs(rel);
            const isAdjacent = absRel === 1;
            const isOuter = absRel === 2;
            const isHidden = absRel > 2;
            const isLeft = rel < 0;
            const dragShift = isCenter ? dragDeltaX : dragDeltaX * 0.5;

            const cardTransform = isCenter
              ? `translate3d(calc(-50% + ${dragShift}px), 0px, 24px) scale(1) rotateY(${dragDeltaX * 0.06}deg)`
              : isAdjacent
                ? isLeft
                  ? `translate3d(calc(-102% + ${dragShift}px), 10px, -95px) scale(0.84) rotateY(9deg)`
                  : `translate3d(calc(2% + ${dragShift}px), 10px, -95px) scale(0.84) rotateY(-9deg)`
                : isOuter
                  ? isLeft
                    ? `translate3d(calc(-128% + ${dragShift * 0.4}px), 18px, -180px) scale(0.7) rotateY(12deg)`
                    : `translate3d(calc(28% + ${dragShift * 0.4}px), 18px, -180px) scale(0.7) rotateY(-12deg)`
                  : `translate3d(-50%, 24px, -240px) scale(0.62)`;

            const zIndex = isCenter ? 30 : isAdjacent ? 20 : isOuter ? 10 : 0;

            return (
              <button
                key={item.id}
                type="button"
                onClick={() => {
                  if (!isCenter && !isHidden) {
                    setCenterIdx(idx);
                  }
                }}
                aria-label={localized.caption}
                aria-current={isCenter ? 'true' : undefined}
                aria-hidden={isHidden}
                tabIndex={isHidden ? -1 : 0}
                style={{
                  transform: cardTransform,
                  transformStyle: 'preserve-3d',
                  zIndex,
                }}
                className={`absolute top-0 left-1/2 w-[62%] sm:w-[48%] md:w-[44%] h-[350px] sm:h-[440px] md:h-[490px] rounded-2xl overflow-hidden text-left transition-all duration-500 ease-[cubic-bezier(0.22,1,0.36,1)] focus-visible:outline-2 focus-visible:outline-champagne-gold ${
                  isCenter
                    ? 'shadow-[0_26px_58px_-14px_rgba(109,21,44,0.42)] opacity-100 cursor-grab active:cursor-grabbing'
                    : isAdjacent
                      ? 'shadow-[0_14px_34px_-12px_rgba(109,21,44,0.24)] opacity-84 brightness-95 hover:opacity-95 cursor-pointer'
                      : isOuter
                        ? 'shadow-[0_10px_24px_-12px_rgba(109,21,44,0.18)] opacity-40 brightness-90 cursor-pointer'
                        : 'opacity-0 pointer-events-none'
                }`}
              >
                <SmartImage
                  src={item.src}
                  alt={item.alt}
                  fallbackTitle={localized.caption}
                  className={`w-full h-full object-cover pointer-events-none ${
                    item.objectPos === 'center' ? 'object-center' : 'object-top'
                  }`}
                />
                <div
                  aria-hidden="true"
                  className={`absolute inset-0 transition-opacity duration-500 ${
                    isCenter
                      ? 'bg-gradient-to-t from-[#19050A]/82 via-[#19050A]/15 to-transparent'
                      : 'bg-gradient-to-t from-[#19050A]/65 via-[#19050A]/20 to-white/15'
                  }`}
                />
                <div className="absolute inset-x-0 bottom-0 p-4 sm:p-5 text-center">
                  <h3
                    className={`text-lg sm:text-2xl text-white drop-shadow ${
                      isTe ? "font-[family-name:'Noto_Serif_Telugu',serif] font-semibold" : 'font-headline italic'
                    }`}
                  >
                    {localized.caption}
                  </h3>
                </div>
              </button>
            );
          })}
        </div>

        {/* User-Action-Only Slide Buttons */}
        <div className="relative z-20 mt-4 flex flex-col items-center gap-3 text-center">
          <div className="flex items-center justify-center gap-4">
            <button
              type="button"
              onClick={handlePrev}
              aria-label="Previous moment"
              className="w-10 h-10 rounded-full bg-white/90 hover:bg-champagne-gold/25 text-light-primary shadow-md flex items-center justify-center transition-colors cursor-pointer focus-visible:outline-2 focus-visible:outline-champagne-gold"
            >
              <ChevronLeft className="w-5 h-5" />
            </button>

            <div className="flex items-center gap-2" role="tablist" aria-label="Moment slides">
              {GALLERY_ITEMS.map((item, idx) => {
                const isActive = idx === centerIdx;
                return (
                  <button
                    key={item.id}
                    type="button"
                    role="tab"
                    aria-selected={isActive}
                    aria-label={item.caption}
                    onClick={() => setCenterIdx(idx)}
                    className={`h-2 rounded-full transition-all duration-300 cursor-pointer focus-visible:outline-2 focus-visible:outline-champagne-gold ${
                      isActive
                        ? 'w-7 bg-light-primary'
                        : 'w-2 bg-champagne-gold/55 hover:bg-champagne-gold'
                    }`}
                  />
                );
              })}
            </div>

            <button
              type="button"
              onClick={handleNext}
              aria-label="Next moment"
              className="w-10 h-10 rounded-full bg-white/90 hover:bg-champagne-gold/25 text-light-primary shadow-md flex items-center justify-center transition-colors cursor-pointer focus-visible:outline-2 focus-visible:outline-champagne-gold"
            >
              <ChevronRight className="w-5 h-5" />
            </button>
          </div>
        </div>
      </div>

      {/* Private Wishes & Duas Form (No Auto-Reply Message Shown in UI) */}
      <form
        id="wishes"
        onSubmit={handleWishesSubmit}
        className="relative overflow-hidden max-w-2xl w-full mx-auto rounded-2xl bg-white shadow-[0_18px_48px_-14px_rgba(109,21,44,0.18)] p-6 sm:p-9 flex flex-col gap-4"
      >
        <img
          src={BG_ARTWORKS.sandstoneArch}
          alt=""
          aria-hidden="true"
          className="absolute inset-0 w-full h-full object-cover blur-[2px] scale-105 opacity-70 pointer-events-none select-none"
        />
        <div
          aria-hidden="true"
          className="absolute inset-0 bg-gradient-to-br from-white/82 via-white/74 to-white/68 backdrop-blur-[1px] pointer-events-none"
        />

        <div className="relative z-10 text-center">
          <span className="font-label text-[11px] tracking-[0.22em] uppercase text-light-secondary block">
            {tWishes.kicker}
          </span>
          <h2
            className={`text-light-primary mt-1 ${
              isTe
                ? "font-[family-name:'Noto_Serif_Telugu',serif] text-2xl sm:text-3xl font-semibold"
                : 'font-script text-3xl sm:text-4xl'
            }`}
          >
            {tWishes.heading}
          </h2>
          <p className="font-body text-xs sm:text-body-md text-light-on-surface-variant mt-1.5">
            {tWishes.subtitle}
          </p>
        </div>

        <div className="relative z-10 flex flex-col gap-1.5 mt-1">
          <label htmlFor="wishFullName" className="sr-only">
            {tWishes.namePlaceholder}
          </label>
          <input
            id="wishFullName"
            type="text"
            value={fullName}
            onChange={(e) => setFullName(e.target.value)}
            placeholder={tWishes.namePlaceholder}
            maxLength={100}
            className="rounded-xl shadow-inner bg-white/92 text-light-on-surface placeholder:text-light-outline px-4 py-3 font-body text-body-md focus:outline-none focus:ring-2 focus:ring-champagne-gold/60"
          />
        </div>

        <div className="relative z-10 flex flex-col gap-1.5">
          <label htmlFor="wishMessage" className="sr-only">
            {tWishes.wishPlaceholder}
          </label>
          <textarea
            id="wishMessage"
            rows={4}
            value={blessing}
            onChange={(e) => setBlessing(e.target.value)}
            placeholder={tWishes.wishPlaceholder}
            maxLength={600}
            className="rounded-xl shadow-inner bg-white/92 text-light-on-surface placeholder:text-light-outline px-4 py-3 font-body text-body-md focus:outline-none focus:ring-2 focus:ring-champagne-gold/60 resize-none"
          />
        </div>

        <button
          type="submit"
          disabled={submitting}
          className="relative z-10 w-full py-3.5 rounded-full bg-light-primary text-light-on-primary shadow-md hover:opacity-92 disabled:opacity-60 font-label text-label-lg inline-flex items-center justify-center gap-2 transition-opacity cursor-pointer focus-visible:outline-2 focus-visible:outline-champagne-gold"
        >
          <Send className="w-4 h-4 text-champagne-gold" />
          <span>{submitting ? tWishes.submittingBtn : tWishes.submitBtn}</span>
        </button>

        {validationError && (
          <p
            role="status"
            className="relative z-10 font-body text-body-md text-center text-light-error"
          >
            {validationError}
          </p>
        )}
      </form>
    </section>
  );
};
