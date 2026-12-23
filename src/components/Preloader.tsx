import { useEffect, useState } from 'react';

interface PreloaderProps {
  onDone: () => void;
}

const LOGS = [
  'BOOTING_WEBGL_ENGINE',
  'LOADING_PORTRAIT_SILHOUETTE',
  'SAMPLING_INSTANCED_PARTICLES',
  'MOUNTING_VERCEL_DEPLOYMENTS [04]',
];

export function Preloader({ onDone }: PreloaderProps) {
  const [progress, setProgress] = useState(0);
  const [exiting, setExiting] = useState(false);

  useEffect(() => {
    const start = performance.now();
    const duration = 1150;
    let rafId = 0;

    const tick = (now: number) => {
      const t = Math.min(1, (now - start) / duration);
      // Ease-out cubic
      const eased = 1 - Math.pow(1 - t, 3);
      setProgress(Math.round(eased * 100));
      if (t < 1) {
        rafId = requestAnimationFrame(tick);
      } else {
        setExiting(true);
        window.setTimeout(onDone, 360);
      }
    };

    rafId = requestAnimationFrame(tick);
    return () => cancelAnimationFrame(rafId);
  }, [onDone]);

  const logIdx = Math.min(LOGS.length - 1, Math.floor((progress / 100) * LOGS.length));

  return (
    <div
      onClick={() => {
        setExiting(true);
        window.setTimeout(onDone, 180);
      }}
      role="status"
      aria-label="Loading portfolio"
      className={`fixed inset-0 z-[100] bg-black flex flex-col justify-between p-6 md:p-10 transition-opacity duration-300 cursor-pointer ${
        exiting ? 'opacity-0 pointer-events-none' : 'opacity-100'
      }`}
    >
      <div className="flex items-center justify-between text-[10px] tracking-[0.28em] uppercase text-[var(--color-muted)]">
        <span>PRANAY.DEV // SYS_BOOT</span>
        <span>CLICK TO SKIP</span>
      </div>

      <div className="flex flex-col items-start gap-5 max-w-md">
        <div className="font-display text-[clamp(4.5rem,14vw,9.5rem)] leading-none text-[var(--color-accent)] tabular-nums">
          {String(progress).padStart(3, '0')}
          <span className="text-[var(--color-dim)] text-[0.45em] ml-1">%</span>
        </div>
        <div className="w-full h-[1px] bg-[var(--color-outline-2)] overflow-hidden">
          <div
            className="h-full bg-[var(--color-accent)] transition-[width] duration-75"
            style={{ width: `${progress}%` }}
          />
        </div>
        <div className="text-[10px] tracking-[0.24em] uppercase text-[var(--color-muted)] flex items-center gap-2">
          <span className="inline-block w-1.5 h-1.5 rounded-full bg-[var(--color-accent)] pulse-dot" />
          <span>{LOGS[logIdx]}</span>
        </div>
      </div>

      <div className="flex items-center justify-between text-[10px] tracking-[0.26em] uppercase text-[var(--color-dim)]">
        <span>BENGALURU · IN</span>
        <span>THREE.JS / WEBGL</span>
      </div>
    </div>
  );
}
