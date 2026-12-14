import React, { useCallback, useEffect, useRef, useState } from 'react';
import { RotateCcw } from 'lucide-react';
import { BG_ARTWORKS, WEDDING_TARGET_DATE } from '../data/weddingData';
import { AppLanguage, TRANSLATIONS } from '../data/translations';

interface ScratchRevealCardProps {
  lang: AppLanguage;
}

interface TimeLeft {
  days: number;
  hours: number;
  mins: number;
  secs: number;
}

interface PartyShotSpec {
  originX: string;
  originY: string;
  px: string;
  peakY: string;
  endY: string;
  rot: string;
  dur: string;
  delay: string;
  color: string;
  shape: 'ribbon' | 'dot' | 'heart' | 'star';
  size: number;
}

const PARTY_SHOTS: PartyShotSpec[] = [
  // Left party popper burst arching up & right
  { originX: '14%', originY: '48%', px: '42px', peakY: '-128px', endY: '65px', rot: '260deg', dur: '2.2s', delay: '0ms', color: '#6D152C', shape: 'ribbon', size: 11 },
  { originX: '14%', originY: '48%', px: '88px', peakY: '-155px', endY: '75px', rot: '-320deg', dur: '2.4s', delay: '30ms', color: '#C59B43', shape: 'star', size: 12 },
  { originX: '14%', originY: '48%', px: '132px', peakY: '-118px', endY: '95px', rot: '410deg', dur: '2.1s', delay: '60ms', color: '#E85D75', shape: 'heart', size: 11 },
  { originX: '14%', originY: '48%', px: '18px', peakY: '-145px', endY: '52px', rot: '-210deg', dur: '2.3s', delay: '20ms', color: '#FDCE70', shape: 'dot', size: 8 },
  { originX: '14%', originY: '48%', px: '108px', peakY: '-172px', endY: '60px', rot: '340deg', dur: '2.5s', delay: '80ms', color: '#8C2D42', shape: 'ribbon', size: 10 },
  { originX: '14%', originY: '48%', px: '62px', peakY: '-102px', endY: '84px', rot: '190deg', dur: '2.0s', delay: '100ms', color: '#F2A4B0', shape: 'dot', size: 7 },
  { originX: '14%', originY: '48%', px: '156px', peakY: '-136px', endY: '105px', rot: '-280deg', dur: '2.45s', delay: '50ms', color: '#C59B43', shape: 'ribbon', size: 12 },
  { originX: '14%', originY: '48%', px: '-16px', peakY: '-116px', endY: '78px', rot: '220deg', dur: '2.15s', delay: '40ms', color: '#6D152C', shape: 'heart', size: 10 },

  // Right party popper burst arching up & left
  { originX: '86%', originY: '48%', px: '-44px', peakY: '-130px', endY: '68px', rot: '-260deg', dur: '2.2s', delay: '10ms', color: '#6D152C', shape: 'ribbon', size: 11 },
  { originX: '86%', originY: '48%', px: '-92px', peakY: '-158px', endY: '74px', rot: '320deg', dur: '2.45s', delay: '40ms', color: '#C59B43', shape: 'star', size: 12 },
  { originX: '86%', originY: '48%', px: '-136px', peakY: '-120px', endY: '98px', rot: '-390deg', dur: '2.15s', delay: '70ms', color: '#E85D75', shape: 'heart', size: 11 },
  { originX: '86%', originY: '48%', px: '-20px', peakY: '-148px', endY: '55px', rot: '215deg', dur: '2.35s', delay: '25ms', color: '#FDCE70', shape: 'dot', size: 8 },
  { originX: '86%', originY: '48%', px: '-110px', peakY: '-174px', endY: '64px', rot: '-340deg', dur: '2.5s', delay: '90ms', color: '#8C2D42', shape: 'ribbon', size: 10 },
  { originX: '86%', originY: '48%', px: '-64px', peakY: '-104px', endY: '82px', rot: '-185deg', dur: '2.05s', delay: '110ms', color: '#F2A4B0', shape: 'dot', size: 7 },
  { originX: '86%', originY: '48%', px: '-158px', peakY: '-138px', endY: '102px', rot: '295deg', dur: '2.4s', delay: '55ms', color: '#C59B43', shape: 'ribbon', size: 12 },
  { originX: '86%', originY: '48%', px: '18px', peakY: '-114px', endY: '76px', rot: '-210deg', dur: '2.15s', delay: '45ms', color: '#6D152C', shape: 'heart', size: 10 },

  // Center crown celebratory shower
  { originX: '50%', originY: '36%', px: '-74px', peakY: '-112px', endY: '86px', rot: '300deg', dur: '2.3s', delay: '60ms', color: '#C59B43', shape: 'star', size: 11 },
  { originX: '50%', originY: '36%', px: '74px', peakY: '-116px', endY: '88px', rot: '-300deg', dur: '2.3s', delay: '75ms', color: '#6D152C', shape: 'heart', size: 11 },
  { originX: '50%', originY: '36%', px: '-28px', peakY: '-136px', endY: '72px', rot: '240deg', dur: '2.25s', delay: '40ms', color: '#FDCE70', shape: 'ribbon', size: 10 },
  { originX: '50%', originY: '36%', px: '32px', peakY: '-132px', endY: '76px', rot: '-240deg', dur: '2.25s', delay: '50ms', color: '#E85D75', shape: 'ribbon', size: 10 },
  { originX: '50%', originY: '36%', px: '0px', peakY: '-148px', endY: '62px', rot: '380deg', dur: '2.4s', delay: '20ms', color: '#C59B43', shape: 'dot', size: 8 },
  { originX: '50%', originY: '36%', px: '-112px', peakY: '-94px', endY: '96px', rot: '-270deg', dur: '2.15s', delay: '95ms', color: '#8C2D42', shape: 'dot', size: 8 },
  { originX: '50%', originY: '36%', px: '112px', peakY: '-96px', endY: '94px', rot: '270deg', dur: '2.15s', delay: '105ms', color: '#F2A4B0', shape: 'star', size: 10 },
];

function getTimeRemaining(): TimeLeft {
  const diff = Math.max(0, WEDDING_TARGET_DATE - Date.now());
  const days = Math.floor(diff / (1000 * 60 * 60 * 24));
  const hours = Math.floor((diff / (1000 * 60 * 60)) % 24);
  const mins = Math.floor((diff / (1000 * 60)) % 60);
  const secs = Math.floor((diff / 1000) % 60);
  return { days, hours, mins, secs };
}

export const ScratchRevealCard: React.FC<ScratchRevealCardProps> = ({ lang }) => {
  const t = TRANSLATIONS[lang].scratch;
  const isTe = lang === 'te';

  const containerRef = useRef<HTMLDivElement | null>(null);
  const canvasRef = useRef<HTMLCanvasElement | null>(null);
  const isDrawingRef = useRef(false);
  const strokeCountRef = useRef(0);
  const partyTimerRef = useRef<number | null>(null);

  const [revealed, setRevealed] = useState(false);
  const [partyBurstKey, setPartyBurstKey] = useState(0);
  const [showPartyShots, setShowPartyShots] = useState(false);
  const [timeLeft, setTimeLeft] = useState<TimeLeft>(() => getTimeRemaining());

  useEffect(() => {
    const id = window.setInterval(() => {
      setTimeLeft(getTimeRemaining());
    }, 1000);
    return () => {
      window.clearInterval(id);
      if (partyTimerRef.current !== null) {
        window.clearTimeout(partyTimerRef.current);
      }
    };
  }, []);

  const triggerCompleteReveal = useCallback(() => {
    setRevealed((wasRevealed) => {
      if (wasRevealed) return true;
      setPartyBurstKey((k) => k + 1);
      setShowPartyShots(true);
      if (partyTimerRef.current !== null) {
        window.clearTimeout(partyTimerRef.current);
      }
      partyTimerRef.current = window.setTimeout(() => {
        setShowPartyShots(false);
      }, 2800);
      return true;
    });
  }, []);

  const paintScratchLayer = useCallback(() => {
    const container = containerRef.current;
    const canvas = canvasRef.current;
    if (!container || !canvas || revealed) return;

    const rect = container.getBoundingClientRect();
    if (rect.width <= 0 || rect.height <= 0) return;

    const dpr = Math.min(window.devicePixelRatio || 1, 2);
    canvas.width = Math.round(rect.width * dpr);
    canvas.height = Math.round(rect.height * dpr);

    const ctx = canvas.getContext('2d');
    if (!ctx) return;

    ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
    const w = rect.width;
    const h = rect.height;

    // Rich solid red-maroon satin foil gradient
    const baseGrad = ctx.createRadialGradient(
      w * 0.36,
      h * 0.34,
      w * 0.04,
      w * 0.5,
      h * 0.46,
      w * 0.68
    );
    baseGrad.addColorStop(0, '#9E1D39');
    baseGrad.addColorStop(0.45, '#76142C');
    baseGrad.addColorStop(0.82, '#570C1F');
    baseGrad.addColorStop(1, '#3D0715');
    ctx.fillStyle = baseGrad;
    ctx.fillRect(0, 0, w, h);

    // Subtle metallic diagonal sheen across the maroon foil
    const sheen = ctx.createLinearGradient(0, 0, w, h);
    sheen.addColorStop(0, 'rgba(255, 224, 185, 0.14)');
    sheen.addColorStop(0.35, 'rgba(255, 255, 255, 0)');
    sheen.addColorStop(0.55, 'rgba(255, 232, 198, 0.16)');
    sheen.addColorStop(1, 'rgba(0, 0, 0, 0.20)');
    ctx.fillStyle = sheen;
    ctx.fillRect(0, 0, w, h);

    // Sculpted 3D cushion specular highlights on top lobes
    const leftGlow = ctx.createRadialGradient(
      w * 0.28,
      h * 0.24,
      w * 0.01,
      w * 0.28,
      h * 0.24,
      w * 0.22
    );
    leftGlow.addColorStop(0, 'rgba(255, 235, 210, 0.36)');
    leftGlow.addColorStop(0.55, 'rgba(255, 200, 190, 0.10)');
    leftGlow.addColorStop(1, 'rgba(255, 200, 190, 0)');
    ctx.fillStyle = leftGlow;
    ctx.fillRect(0, 0, w, h);

    const rightGlow = ctx.createRadialGradient(
      w * 0.72,
      h * 0.24,
      w * 0.01,
      w * 0.72,
      h * 0.24,
      w * 0.18
    );
    rightGlow.addColorStop(0, 'rgba(255, 235, 210, 0.20)');
    rightGlow.addColorStop(1, 'rgba(255, 200, 190, 0)');
    ctx.fillStyle = rightGlow;
    ctx.fillRect(0, 0, w, h);

    // Fine foil micro-speckles for tactile scratch texture
    ctx.fillStyle = 'rgba(247, 227, 172, 0.12)';
    for (let i = 0; i < 85; i++) {
      const sx = (((i * 73) % 97) / 97) * w;
      const sy = (((i * 137) % 89) / 89) * h;
      const sr = i % 3 === 0 ? 1.3 : 0.8;
      ctx.beginPath();
      ctx.arc(sx, sy, sr, 0, Math.PI * 2);
      ctx.fill();
    }

    // Centered gold prompt inside the chubby red-maroon heart
    ctx.save();
    ctx.fillStyle = '#F7E3AC';
    ctx.shadowColor = 'rgba(20, 2, 7, 0.55)';
    ctx.shadowBlur = 8;
    ctx.font = isTe
      ? '600 17px "Noto Serif Telugu", serif'
      : 'italic 600 22px "Cormorant Garamond", Georgia, serif';
    ctx.textAlign = 'center';
    ctx.textBaseline = 'middle';
    ctx.fillText(t.canvasLine1, w * 0.5, h * 0.43);

    ctx.font = isTe
      ? '600 12px "Noto Sans Telugu", sans-serif'
      : '600 11px "Lato", system-ui, sans-serif';
    ctx.fillStyle = 'rgba(247, 227, 172, 0.90)';
    ctx.fillText(t.canvasLine2, w * 0.5, h * 0.52);
    ctx.restore();
  }, [isTe, revealed, t.canvasLine1, t.canvasLine2]);

  useEffect(() => {
    if (revealed) return;
    paintScratchLayer();

    const container = containerRef.current;
    if (!container) return;
    const ro = new ResizeObserver(() => {
      paintScratchLayer();
    });
    ro.observe(container);
    return () => ro.disconnect();
  }, [paintScratchLayer, revealed]);

  const checkScratchProgress = () => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext('2d', { willReadFrequently: true });
    if (!ctx) return;

    const { width, height } = canvas;
    if (width === 0 || height === 0) return;

    const sx = Math.floor(width * 0.16);
    const sy = Math.floor(height * 0.16);
    const sw = Math.floor(width * 0.68);
    const sh = Math.floor(height * 0.64);

    const data = ctx.getImageData(sx, sy, sw, sh).data;
    let cleared = 0;
    let sampled = 0;
    const step = 12;

    for (let i = 3; i < data.length; i += 4 * step) {
      sampled++;
      if (data[i] < 128) cleared++;
    }

    if (sampled > 0 && cleared / sampled >= 0.38) {
      triggerCompleteReveal();
    }
  };

  const scratchAt = (clientX: number, clientY: number) => {
    const canvas = canvasRef.current;
    if (!canvas || revealed) return;
    const ctx = canvas.getContext('2d');
    if (!ctx) return;

    const rect = canvas.getBoundingClientRect();
    const x = clientX - rect.left;
    const y = clientY - rect.top;

    ctx.save();
    ctx.globalCompositeOperation = 'destination-out';
    const brushRadius = Math.max(24, Math.min(rect.width, rect.height) * 0.12);
    const brushGrad = ctx.createRadialGradient(x, y, brushRadius * 0.3, x, y, brushRadius);
    brushGrad.addColorStop(0, 'rgba(0,0,0,1)');
    brushGrad.addColorStop(0.75, 'rgba(0,0,0,0.92)');
    brushGrad.addColorStop(1, 'rgba(0,0,0,0)');
    ctx.fillStyle = brushGrad;
    ctx.beginPath();
    ctx.arc(x, y, brushRadius, 0, Math.PI * 2);
    ctx.fill();
    ctx.restore();

    strokeCountRef.current += 1;
    if (strokeCountRef.current % 4 === 0) {
      checkScratchProgress();
    }
  };

  const handlePointerDown = (e: React.PointerEvent<HTMLCanvasElement>) => {
    if (revealed) return;
    isDrawingRef.current = true;
    e.currentTarget.setPointerCapture(e.pointerId);
    scratchAt(e.clientX, e.clientY);
  };

  const handlePointerMove = (e: React.PointerEvent<HTMLCanvasElement>) => {
    if (!isDrawingRef.current || revealed) return;
    scratchAt(e.clientX, e.clientY);
  };

  const handlePointerUp = () => {
    if (!isDrawingRef.current) return;
    isDrawingRef.current = false;
    checkScratchProgress();
  };

  const handleResetScratch = () => {
    strokeCountRef.current = 0;
    setShowPartyShots(false);
    setRevealed(false);
  };

  const pad = (n: number) => String(n).padStart(2, '0');
  const blocks = [
    { label: t.days, value: String(timeLeft.days) },
    { label: t.hours, value: pad(timeLeft.hours) },
    { label: t.mins, value: pad(timeLeft.mins) },
    { label: t.secs, value: pad(timeLeft.secs) },
  ];

  return (
    <section
      aria-label="Scratch Heart to Reveal Wedding Date and Countdown"
      className="max-w-3xl mx-auto w-full"
    >
      {/* Whole-section bordered luxury box matching Calendar, Couple & Location cards */}
      <div className="relative overflow-hidden rounded-[26px] border border-champagne-gold/35 bg-white shadow-[0_22px_54px_-16px_rgba(109,21,44,0.22)] px-5 py-8 sm:px-8 sm:py-10 flex flex-col items-center gap-5">
        {/* Top champagne hairline accent */}
        <span
          aria-hidden="true"
          className="pointer-events-none absolute inset-x-10 top-0 z-20 h-[1.5px] bg-gradient-to-r from-transparent via-champagne-gold/80 to-transparent"
        />

        {/* Soft ivory-blush architectural glow backdrop */}
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-0 bg-[radial-gradient(circle_at_50%_18%,rgba(248,220,222,0.28),transparent_60%),linear-gradient(to_bottom,rgba(253,249,243,0.9),rgba(255,255,255,0.96))]"
        />

        {/* Celebratory Party Shots Burst inside box on scratch completion */}
        {showPartyShots && (
          <div
            key={partyBurstKey}
            aria-hidden="true"
            className="pointer-events-none absolute inset-0 z-30 overflow-hidden"
          >
            {PARTY_SHOTS.map((piece, idx) => (
              <span
                key={`${partyBurstKey}-${idx}`}
                className="animate-party-shot absolute"
                style={
                  {
                    left: piece.originX,
                    top: piece.originY,
                    width: `${piece.size}px`,
                    height: `${piece.shape === 'ribbon' ? piece.size * 0.45 : piece.size}px`,
                    '--px': piece.px,
                    '--py-peak': piece.peakY,
                    '--py-end': piece.endY,
                    '--pr': piece.rot,
                    '--pd': piece.dur,
                    '--pdelay': piece.delay,
                  } as React.CSSProperties
                }
              >
                {piece.shape === 'heart' ? (
                  <svg viewBox="0 0 24 24" className="w-full h-full">
                    <path
                      d="M12 21.35l-1.45-1.32C5.4 15.36 2 12.28 2 8.5 2 5.42 4.42 3 7.5 3c1.74 0 3.41.81 4.5 2.09C13.09 3.81 14.76 3 16.5 3 19.58 3 22 5.42 22 8.5c0 3.78-3.4 6.86-8.55 11.54L12 21.35z"
                      fill={piece.color}
                    />
                  </svg>
                ) : piece.shape === 'star' ? (
                  <svg viewBox="0 0 24 24" className="w-full h-full">
                    <path
                      d="M12 2L14.4 9.2L22 12L14.4 14.8L12 22L9.6 14.8L2 12L9.6 9.2L12 2Z"
                      fill={piece.color}
                    />
                  </svg>
                ) : (
                  <span
                    className={`block w-full h-full ${
                      piece.shape === 'dot' ? 'rounded-full' : 'rounded-[2px]'
                    }`}
                    style={{ backgroundColor: piece.color }}
                  />
                )}
              </span>
            ))}
          </div>
        )}

        {/* Chubby, rounded SVG Love Symbol Clip Path */}
        <svg width="0" height="0" className="absolute" aria-hidden="true">
          <defs>
            <clipPath id="heart-reveal-clip" clipPathUnits="objectBoundingBox">
              <path d="M 0.5 0.93 C 0.18 0.77 0.015 0.55 0.015 0.32 C 0.015 0.14 0.14 0.04 0.285 0.04 C 0.39 0.04 0.465 0.105 0.5 0.195 C 0.535 0.105 0.61 0.04 0.715 0.04 C 0.86 0.04 0.985 0.14 0.985 0.32 C 0.985 0.55 0.82 0.77 0.5 0.93 Z" />
            </clipPath>
          </defs>
        </svg>

        <div className="relative z-10 text-center">
          <h2
            className={`text-light-primary text-balance ${
              isTe
                ? "font-[family-name:'Noto_Serif_Telugu',serif] text-2xl sm:text-3xl font-semibold"
                : 'font-script text-3xl sm:text-4xl'
            }`}
          >
            {t.heading}
          </h2>
        </div>

        {/* Plump 3D Maroon Love Symbol — floats smoothly before scratch, completely still with border once completed */}
        <div
          className={`relative z-10 w-full max-w-[330px] sm:max-w-[375px] drop-shadow-[0_22px_40px_rgba(109,21,44,0.28)] ${
            !revealed ? 'animate-heart-card-3d' : ''
          }`}
        >
          <div
            ref={containerRef}
            style={{ clipPath: 'url(#heart-reveal-clip)' }}
            className="relative w-full aspect-[1.08/1] overflow-hidden bg-white"
          >
            {/* Light blurred rose image inside heart (zero zoom, zero motion) */}
            <img
              src={BG_ARTWORKS.roseStem}
              alt=""
              aria-hidden="true"
              className="absolute inset-0 w-full h-full object-cover object-center blur-[3px] opacity-65 pointer-events-none select-none"
            />
            <div
              aria-hidden="true"
              className="absolute inset-0 bg-gradient-to-b from-white/78 via-white/62 to-white/78 pointer-events-none"
            />

            {/* Revealed Wedding Date & Sunday inside the heart */}
            <div className="relative z-10 w-full h-full pt-[18%] pb-[20%] px-[15%] flex flex-col items-center justify-center gap-1 text-center">
              <span
                className={`text-light-secondary leading-none ${
                  isTe
                    ? 'font-body text-sm font-semibold'
                    : 'font-script text-2xl sm:text-3xl'
                }`}
              >
                {t.dateKicker}
              </span>
              <h3
                className={`font-semibold text-2xl sm:text-[1.95rem] text-light-primary leading-tight ${
                  isTe
                    ? "font-[family-name:'Noto_Serif_Telugu',serif]"
                    : 'font-headline italic'
                }`}
              >
                {t.dateValue}
              </h3>
              <span
                className={`text-light-secondary tracking-[0.18em] uppercase text-xs sm:text-sm font-bold ${
                  isTe ? 'font-body tracking-normal' : 'font-label'
                }`}
              >
                {t.dateDay}
              </span>
            </div>

            {/* Interactive Red-Maroon Satin Foil Scratch Canvas */}
            <canvas
              ref={canvasRef}
              role="button"
              tabIndex={revealed ? -1 : 0}
              aria-label={t.heading}
              onKeyDown={(e) => {
                if (e.key === 'Enter' || e.key === ' ') {
                  e.preventDefault();
                  triggerCompleteReveal();
                }
              }}
              onPointerDown={handlePointerDown}
              onPointerMove={handlePointerMove}
              onPointerUp={handlePointerUp}
              onPointerCancel={handlePointerUp}
              className={`absolute inset-0 z-20 w-full h-full touch-none select-none transition-opacity duration-500 ${
                revealed
                  ? 'opacity-0 pointer-events-none'
                  : 'opacity-100 cursor-crosshair'
              }`}
            />

            {/* Crisp Royal Maroon + Champagne Gold Border around the Love Symbol */}
            <svg
              viewBox="0 0 100 100"
              preserveAspectRatio="none"
              aria-hidden="true"
              className="pointer-events-none absolute inset-0 z-30 w-full h-full"
            >
              <path
                d="M 50 93 C 18 77 1.5 55 1.5 32 C 1.5 14 14 4 28.5 4 C 39 4 46.5 10.5 50 19.5 C 53.5 10.5 61 4 71.5 4 C 86 4 98.5 14 98.5 32 C 98.5 55 82 77 50 93 Z"
                fill="none"
                stroke="#6D152C"
                strokeWidth="3.5"
                vectorEffect="non-scaling-stroke"
              />
              <path
                d="M 50 91.5 C 19 76 3 54.5 3 32 C 3 15 14.8 5.5 28.5 5.5 C 38.5 5.5 45.8 11.8 50 20.5 C 54.2 11.8 61.5 5.5 71.5 5.5 C 85.2 5.5 97 15 97 32 C 97 54.5 81 76 50 91.5 Z"
                fill="none"
                stroke="#C59B43"
                strokeWidth="1.25"
                strokeOpacity="0.8"
                vectorEffect="non-scaling-stroke"
              />
            </svg>
          </div>
        </div>

        {/* Counting Every Moment — revealed BELOW the love symbol ONLY after scratch completes */}
        {revealed && (
          <div className="relative z-10 w-full flex flex-col items-center gap-4 pt-2 border-t border-champagne-gold/25">
            <div className="text-center pt-2">
              <h3
                className={`text-light-primary leading-tight ${
                  isTe
                    ? "font-[family-name:'Noto_Serif_Telugu',serif] text-2xl sm:text-3xl font-semibold"
                    : 'font-script text-3xl sm:text-4xl'
                }`}
              >
                {t.countingKicker}
              </h3>
              <p className="font-label text-xs tracking-wider text-light-secondary uppercase mt-1">
                {t.countingHeading}
              </p>
            </div>

            <div className="grid grid-cols-4 gap-2 sm:gap-3 w-full max-w-md">
              {blocks.map((block, idx) => (
                <div
                  key={block.label}
                  style={{ '--cd-delay': `${180 + idx * 240}ms` } as React.CSSProperties}
                  className="animate-countdown-zoom-out relative overflow-hidden rounded-2xl bg-white border border-champagne-gold/30 shadow-[0_8px_22px_-8px_rgba(109,21,44,0.2)] py-3 px-2 text-center"
                >
                  <span
                    aria-hidden="true"
                    className="absolute inset-x-3 top-0 h-[1.5px] bg-gradient-to-r from-transparent via-champagne-gold/80 to-transparent"
                  />
                  <span className="font-headline font-semibold text-2xl sm:text-3xl text-light-primary tabular-nums block leading-tight">
                    {block.value}
                  </span>
                  <p className="font-label text-[10px] sm:text-xs tracking-wider text-light-on-surface-variant uppercase mt-0.5">
                    {block.label}
                  </p>
                </div>
              ))}
            </div>

            {/* <button
              type="button"
              onClick={handleResetScratch}
              className="inline-flex items-center gap-1.5 px-4 py-1.5 rounded-full bg-white border border-champagne-gold/35 hover:bg-champagne-gold/15 text-light-primary shadow-sm font-label text-xs transition-colors cursor-pointer focus-visible:outline-2 focus-visible:outline-champagne-gold"
            >
              <RotateCcw className="w-3.5 h-3.5" />
              <span>{t.scratchAgain}</span>
            </button> */}
          </div>
        )}
      </div>
    </section>
  );
};
