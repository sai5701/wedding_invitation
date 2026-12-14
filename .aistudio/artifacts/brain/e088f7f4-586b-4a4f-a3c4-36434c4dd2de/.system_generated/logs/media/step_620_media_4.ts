import React, { useId, useRef, useState } from 'react';

const GLOBAL_HEARTS = [
  { left: '5%', size: 24, dur: '8.2s', delay: '0s', sway: '18px', tone: 'crimson' as const },
  { left: '14%', size: 18, dur: '9.6s', delay: '1.7s', sway: '-14px', tone: 'gold' as const },
  { left: '25%', size: 26, dur: '8.8s', delay: '3.1s', sway: '20px', tone: 'rose' as const },
  { left: '38%', size: 20, dur: '7.9s', delay: '0.8s', sway: '-12px', tone: 'gold' as const },
  { left: '52%', size: 28, dur: '9.4s', delay: '2.4s', sway: '16px', tone: 'crimson' as const },
  { left: '65%', size: 19, dur: '8.5s', delay: '4.0s', sway: '-18px', tone: 'rose' as const },
  { left: '78%', size: 24, dur: '7.7s', delay: '1.2s', sway: '14px', tone: 'gold' as const },
  { left: '89%', size: 22, dur: '9.1s', delay: '2.9s', sway: '-15px', tone: 'crimson' as const },
];

interface HeartBlast {
  id: number;
  x: number;
  y: number;
  tone: 'crimson' | 'gold' | 'rose';
}

const BLAST_VECTORS = [
  { bx: '-52px', by: '-36px', br: '-140deg', size: 13, isStar: false },
  { bx: '-18px', by: '-62px', br: '120deg', size: 11, isStar: true },
  { bx: '24px', by: '-58px', br: '160deg', size: 13, isStar: false },
  { bx: '56px', by: '-30px', br: '-110deg', size: 12, isStar: true },
  { bx: '64px', by: '12px', br: '145deg', size: 13, isStar: false },
  { bx: '42px', by: '48px', br: '-165deg', size: 10, isStar: true },
  { bx: '6px', by: '62px', br: '130deg', size: 12, isStar: false },
  { bx: '-36px', by: '50px', br: '-130deg', size: 11, isStar: true },
  { bx: '-62px', by: '14px', br: '175deg', size: 13, isStar: false },
  { bx: '-36px', by: '-10px', br: '-95deg', size: 9, isStar: true },
  { bx: '32px', by: '-8px', br: '95deg', size: 9, isStar: false },
  { bx: '0px', by: '-34px', br: '180deg', size: 10, isStar: true },
];

export const Floating3DHearts: React.FC = () => {
  const uid = useId().replace(/:/g, '');
  const nextBlastIdRef = useRef(1);

  const [blasts, setBlasts] = useState<HeartBlast[]>([]);
  const [poppedIndices, setPoppedIndices] = useState<Record<number, boolean>>({});
  const [respawnCycles, setRespawnCycles] = useState<Record<number, number>>({});

  const triggerBlast = (idx: number, rect: DOMRect, tone: 'crimson' | 'gold' | 'rose') => {
    if (poppedIndices[idx]) return;

    const x = rect.left + rect.width / 2;
    const y = rect.top + rect.height / 2;
    const blastId = nextBlastIdRef.current++;

    setPoppedIndices((prev) => ({ ...prev, [idx]: true }));
    setBlasts((prev) => [...prev, { id: blastId, x, y, tone }]);

    // Clean up blast particles after animation completes
    window.setTimeout(() => {
      setBlasts((prev) => prev.filter((b) => b.id !== blastId));
    }, 820);

    // Respawn the floating heart from the bottom cleanly after a brief pause
    window.setTimeout(() => {
      setRespawnCycles((prev) => ({ ...prev, [idx]: (prev[idx] || 0) + 1 }));
      setPoppedIndices((prev) => {
        const next = { ...prev };
        delete next[idx];
        return next;
      });
    }, 1050);
  };

  return (
    <div className="pointer-events-none fixed inset-0 z-30 overflow-hidden">
      <svg className="sr-only" width="0" height="0" aria-hidden="true">
        <defs>
          <radialGradient id={`h3d-crimson-${uid}`} cx="35%" cy="28%" r="72%">
            <stop offset="0%" stopColor="#ff9bb0" />
            <stop offset="35%" stopColor="#8C2D42" />
            <stop offset="80%" stopColor="#6D152C" />
            <stop offset="100%" stopColor="#3d0815" />
          </radialGradient>
          <radialGradient id={`h3d-gold-${uid}`} cx="35%" cy="28%" r="72%">
            <stop offset="0%" stopColor="#fff4c8" />
            <stop offset="38%" stopColor="#E4C678" />
            <stop offset="78%" stopColor="#C59B43" />
            <stop offset="100%" stopColor="#7A5900" />
          </radialGradient>
          <radialGradient id={`h3d-rose-${uid}`} cx="35%" cy="28%" r="72%">
            <stop offset="0%" stopColor="#fff0f3" />
            <stop offset="40%" stopColor="#F2C6CA" />
            <stop offset="80%" stopColor="#D88E96" />
            <stop offset="100%" stopColor="#8C4953" />
          </radialGradient>
        </defs>
      </svg>

      {GLOBAL_HEARTS.map((heart, idx) => {
        const isPopped = Boolean(poppedIndices[idx]);
        const cycle = respawnCycles[idx] || 0;
        const fillId =
          heart.tone === 'crimson'
            ? `url(#h3d-crimson-${uid})`
            : heart.tone === 'gold'
              ? `url(#h3d-gold-${uid})`
              : `url(#h3d-rose-${uid})`;

        return (
          <button
            key={`${uid}-${idx}-${cycle}`}
            type="button"
            aria-label="Tap floating heart"
            onPointerDown={(e) => {
              e.stopPropagation();
              triggerBlast(idx, e.currentTarget.getBoundingClientRect(), heart.tone);
            }}
            onClick={(e) => {
              e.stopPropagation();
              triggerBlast(idx, e.currentTarget.getBoundingClientRect(), heart.tone);
            }}
            className={`absolute bottom-0 p-2.5 -m-2.5 bg-transparent border-0 focus:outline-none animate-love-3d ${
              isPopped
                ? 'pointer-events-none opacity-0 scale-150 transition-all duration-150'
                : 'pointer-events-auto cursor-pointer'
            }`}
            style={
              {
                left: heart.left,
                width: `${heart.size + 20}px`,
                height: `${heart.size + 20}px`,
                '--love-dur': heart.dur,
                '--love-delay': cycle > 0 ? '0s' : heart.delay,
                '--love-sway': heart.sway,
              } as React.CSSProperties
            }
          >
            <svg
              viewBox="0 0 32 32"
              className="w-full h-full drop-shadow-[0_8px_14px_rgba(109,21,44,0.32)]"
            >
              <path
                d="M16 28.5C15.5 28.5 4 20.6 4 11.8C4 7.7 7.1 4.5 11.1 4.5C13.5 4.5 15.1 5.7 16 7.3C16.9 5.7 18.5 4.5 20.9 4.5C24.9 4.5 28 7.7 28 11.8C28 20.6 16.5 28.5 16 28.5Z"
                fill={fillId}
              />
              <ellipse
                cx="11.2"
                cy="9.8"
                rx="2.6"
                ry="1.5"
                transform="rotate(-25 11.2 9.8)"
                fill="rgba(255,255,255,0.58)"
              />
            </svg>
          </button>
        );
      })}

      {/* Touch Blast Effects for Floating Love Symbols */}
      {blasts.map((blast) => {
        const particleFill =
          blast.tone === 'crimson'
            ? '#8C2D42'
            : blast.tone === 'gold'
              ? '#C59B43'
              : '#E07A8B';

        return (
          <div
            key={blast.id}
            aria-hidden="true"
            style={{ left: `${blast.x}px`, top: `${blast.y}px` }}
            className="pointer-events-none fixed z-40"
          >
            <span
              className="animate-heart-blast-ring absolute left-0 top-0 w-9 h-9 rounded-full border-2 border-champagne-gold/80"
            />
            {BLAST_VECTORS.map((vec, pIdx) => (
              <svg
                key={pIdx}
                viewBox="0 0 24 24"
                className="animate-heart-blast-particle absolute left-0 top-0"
                style={
                  {
                    width: `${vec.size}px`,
                    height: `${vec.size}px`,
                    '--bx': vec.bx,
                    '--by': vec.by,
                    '--br': vec.br,
                  } as React.CSSProperties
                }
              >
                {vec.isStar ? (
                  <path
                    d="M12 2L14.4 9.2L22 12L14.4 14.8L12 22L9.6 14.8L2 12L9.6 9.2L12 2Z"
                    fill="#FDCE70"
                  />
                ) : (
                  <path
                    d="M12 21.35l-1.45-1.32C5.4 15.36 2 12.28 2 8.5 2 5.42 4.42 3 7.5 3c1.74 0 3.41.81 4.5 2.09C13.09 3.81 14.76 3 16.5 3 19.58 3 22 5.42 22 8.5c0 3.78-3.4 6.86-8.55 11.54L12 21.35z"
                    fill={pIdx % 2 === 0 ? particleFill : '#D81B4C'}
                  />
                )}
              </svg>
            ))}
          </div>
        );
      })}
    </div>
  );
};
