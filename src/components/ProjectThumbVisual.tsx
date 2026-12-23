import type { ProjectItem } from '../data/projects';

export function ProjectThumbVisual({ project }: { project: ProjectItem }) {
  if (project.visualType === 'image') {
    return (
      <img
        src={project.thumbnail}
        alt={`${project.title} preview`}
        className="w-full h-full object-cover grayscale contrast-115 group-hover:scale-[1.03] group-hover:contrast-125 transition-all duration-500"
      />
    );
  }

  if (project.visualType === 'medinex') {
    // Architectural monochrome bed-matrix + ECG vital waveform poster for Medinex
    const cells = Array.from({ length: 72 }, (_, i) => i);
    return (
      <div className="relative w-full h-full bg-[#050505] overflow-hidden flex flex-col justify-between p-4 select-none">
        <div
          className="absolute inset-0 opacity-30"
          style={{
            backgroundImage:
              'radial-gradient(color-mix(in srgb, var(--color-accent) 26%, transparent) 1px, transparent 1px)',
            backgroundSize: '14px 14px',
          }}
        />
        <div className="relative z-10 flex items-center justify-between text-[8px] tracking-[0.24em] text-[var(--color-muted)] uppercase">
          <span>SHSB // BIHAR REGISTRY</span>
          <span>186 HOSPITALS</span>
        </div>

        {/* Bed matrix visualization */}
        <div className="relative z-10 grid grid-cols-12 gap-1.5 my-2">
          {cells.map((idx) => {
            const icu = idx % 7 === 0 || idx === 19 || idx === 41;
            const occupied = idx % 3 === 0 || idx % 5 === 0;
            return (
              <span
                key={idx}
                className="h-2.5 rounded-[1px] transition-opacity duration-300"
                style={{
                  backgroundColor: icu
                    ? 'var(--color-accent)'
                    : occupied
                      ? 'color-mix(in srgb, var(--color-accent) 32%, transparent)'
                      : 'color-mix(in srgb, var(--color-accent) 10%, transparent)',
                  boxShadow: icu ? '0 0 8px color-mix(in srgb, var(--color-accent) 55%, transparent)' : 'none',
                }}
              />
            );
          })}
        </div>

        {/* ECG vital pulse line */}
        <svg viewBox="0 0 320 40" className="relative z-10 w-full h-9 opacity-90">
          <polyline
            fill="none"
            stroke="currentColor"
            strokeWidth="1.25"
            className="text-[var(--color-accent)]"
            points="0,24 45,24 58,24 66,8 74,35 84,18 96,24 140,24 152,24 160,12 167,30 176,20 186,24 238,24 247,5 256,36 266,19 276,24 320,24"
          />
        </svg>

        <div className="relative z-10 flex items-center justify-between text-[8px] tracking-[0.22em] text-[var(--color-accent)] uppercase">
          <span>2,873 GEN · 1,549 ICU</span>
          <span className="text-[var(--color-dim)]">4,422 BEDS</span>
        </div>
      </div>
    );
  }

  // medinex-console: layered clinical command cockpit HUD visual
  return (
    <div className="relative w-full h-full bg-[#050505] overflow-hidden flex flex-col justify-between p-4 select-none">
      <div
        className="absolute inset-0 opacity-25"
        style={{
          backgroundImage:
            'linear-gradient(to right, color-mix(in srgb, var(--color-accent) 14%, transparent) 1px, transparent 1px), linear-gradient(to bottom, color-mix(in srgb, var(--color-accent) 14%, transparent) 1px, transparent 1px)',
          backgroundSize: '26px 26px',
        }}
      />
      <div className="relative z-10 flex items-center justify-between text-[8px] tracking-[0.24em] text-[var(--color-muted)] uppercase">
        <span>CMD+K // CLINICAL OPS</span>
        <span>ABDM · AI COPILOT</span>
      </div>

      {/* Concentric telemetry ring + bar spectrum */}
      <div className="relative z-10 flex items-center justify-between gap-4 my-1">
        <svg viewBox="0 0 110 110" className="w-24 h-24 shrink-0">
          <circle
            cx="55"
            cy="55"
            r="46"
            fill="none"
            stroke="currentColor"
            strokeOpacity="0.16"
            strokeDasharray="3 4"
            className="text-[var(--color-accent)]"
          />
          <circle
            cx="55"
            cy="55"
            r="35"
            fill="none"
            stroke="currentColor"
            strokeOpacity="0.55"
            strokeWidth="1.5"
            strokeDasharray="140 80"
            className="text-[var(--color-accent)]"
          />
          <circle
            cx="55"
            cy="55"
            r="22"
            fill="none"
            stroke="currentColor"
            strokeOpacity="0.3"
            className="text-[var(--color-accent)]"
          />
          <circle cx="55" cy="55" r="3" fill="currentColor" className="text-[var(--color-accent)]" />
          <line x1="55" y1="6" x2="55" y2="18" stroke="currentColor" strokeOpacity="0.6" className="text-[var(--color-accent)]" />
          <line x1="55" y1="92" x2="55" y2="104" stroke="currentColor" strokeOpacity="0.6" className="text-[var(--color-accent)]" />
        </svg>

        <div className="flex-1 flex flex-col gap-2">
          {[82, 56, 94, 44, 68].map((val, i) => (
            <div key={i} className="flex items-center gap-2">
              <span className="text-[7px] text-[var(--color-dim)] w-7">0{i + 1}</span>
              <div className="flex-1 h-1.5 bg-[color-mix(in_srgb,var(--color-accent)_10%,transparent)]">
                <div
                  className="h-full bg-[var(--color-accent)]"
                  style={{ width: `${val}%`, opacity: 0.45 + i * 0.1 }}
                />
              </div>
            </div>
          ))}
        </div>
      </div>

      <div className="relative z-10 flex items-center justify-between text-[8px] tracking-[0.22em] text-[var(--color-accent)] uppercase">
        <span>12+ WORKSPACES</span>
        <span className="text-[var(--color-dim)]">REACT 19 · VITE 6</span>
      </div>
    </div>
  );
}
