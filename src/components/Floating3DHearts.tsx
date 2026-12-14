import React, { useEffect, useId, useRef, useState } from 'react';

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

type HeartTone = 'crimson' | 'gold' | 'rose';

interface SplitHeartParticle {
  bx: string;
  by: string;
  br: string;
  size: number;
  tone: HeartTone;
}

interface HeartBlast {
  id: number;
  x: number;
  y: number;
  particles: SplitHeartParticle[];
}

const TONES: HeartTone[] = ['crimson', 'gold', 'rose'];

function createRandomSplitParticles(primaryTone: HeartTone): SplitHeartParticle[] {
  const count = 14;
  return Array.from({ length: count }, (_, i) => {
    const baseAngle = (i / count) * Math.PI * 2;
    const angle = baseAngle + (Math.random() - 0.5) * 0.45;
    const distance = 26 + Math.random() * 54;
    const bx = Math.round(Math.cos(angle) * distance);
    const by = Math.round(Math.sin(angle) * distance * 0.85);
    const br = Math.round((Math.random() - 0.5) * 90);
    // Random 3D split heart sizes ranging from tiny (8px) to medium-large (22px)
    const size = Math.round(8 + Math.random() * 14);
    const tone: HeartTone =
      Math.random() < 0.45 ? primaryTone : TONES[Math.floor(Math.random() * TONES.length)];

    return {
      bx: `${bx}px`,
      by: `${by}px`,
      br: `${br}deg`,
      size,
      tone,
    };
  });
}

export const Floating3DHearts: React.FC = () => {
  const uid = useId().replace(/:/g, '');
  const nextBlastIdRef = useRef(1);
  const timersRef = useRef<number[]>([]);

  const [blasts, setBlasts] = useState<HeartBlast[]>([]);
  const [poppedIndices, setPoppedIndices] = useState<Record<number, boolean>>({});
  const [respawnCycles, setRespawnCycles] = useState<Record<number, number>>({});

  useEffect(() => {
    return () => {
      timersRef.current.forEach((id) => window.clearTimeout(id));
      timersRef.current = [];
    };
  }, []);

  const triggerBlast = (idx: number, rect: DOMRect, tone: HeartTone) => {
    if (poppedIndices[idx]) return;

    const x = rect.left + rect.width / 2;
    const y = rect.top + rect.height / 2;
    const blastId = nextBlastIdRef.current++;
    const particles = createRandomSplitParticles(tone);

    setPoppedIndices((prev) => ({ ...prev, [idx]: true }));
    setBlasts((prev) => [...prev, { id: blastId, x, y, particles }]);

    // Clean up split 3D love symbols after blast animation completes
    const cleanupTimer = window.setTimeout(() => {
      setBlasts((prev) => prev.filter((b) => b.id !== blastId));
    }, 860);
    timersRef.current.push(cleanupTimer);

    // Respawn a fresh floating love symbol from the bottom even after blasting
    const respawnTimer = window.setTimeout(() => {
      setRespawnCycles((prev) => ({ ...prev, [idx]: (prev[idx] || 0) + 1 }));
      setPoppedIndices((prev) => {
        const next = { ...prev };
        delete next[idx];
        return next;
      });
    }, 1050);
    timersRef.current.push(respawnTimer);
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

        if (isPopped) return null;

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
            className="absolute bottom-0 p-2.5 -m-2.5 bg-transparent border-0 focus:outline-none animate-love-3d pointer-events-auto cursor-pointer"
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

      {/* 3D Random-Sized Split Love Symbols on Touch Blast */}
      {blasts.map((blast) => (
        <div
          key={blast.id}
          aria-hidden="true"
          style={{ left: `${blast.x}px`, top: `${blast.y}px` }}
          className="pointer-events-none fixed z-40"
        >
          <span className="animate-heart-blast-ring absolute left-0 top-0 w-9 h-9 rounded-full border-2 border-champagne-gold/80" />
          {blast.particles.map((vec, pIdx) => {
            const particleFillId =
              vec.tone === 'crimson'
                ? `url(#h3d-crimson-${uid})`
                : vec.tone === 'gold'
                  ? `url(#h3d-gold-${uid})`
                  : `url(#h3d-rose-${uid})`;

            return (
              <svg
                key={pIdx}
                viewBox="0 0 32 32"
                className="animate-heart-blast-particle absolute left-0 top-0 drop-shadow-[0_4px_8px_rgba(109,21,44,0.34)]"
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
                <path
                  d="M16 28.5C15.5 28.5 4 20.6 4 11.8C4 7.7 7.1 4.5 11.1 4.5C13.5 4.5 15.1 5.7 16 7.3C16.9 5.7 18.5 4.5 20.9 4.5C24.9 4.5 28 7.7 28 11.8C28 20.6 16.5 28.5 16 28.5Z"
                  fill={particleFillId}
                />
                <ellipse
                  cx="11.2"
                  cy="9.8"
                  rx="2.6"
                  ry="1.5"
                  transform="rotate(-25 11.2 9.8)"
                  fill="rgba(255,255,255,0.62)"
                />
              </svg>
            );
          })}
        </div>
      ))}
    </div>
  );
};
