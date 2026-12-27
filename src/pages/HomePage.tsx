import { ArrowUpRight } from 'lucide-react';
import { ParticlePortrait } from '../components/ParticlePortrait';
import { PROFILE, type PerfTier } from '../data/projects';
import type { PageRoute } from '../components/HudChrome';

interface HomePageProps {
  accentRgb: string;
  perfTier: PerfTier;
  pulseKey: number;
  onNavigate: (r: PageRoute) => void;
}

export function HomePage({ accentRgb, perfTier, pulseKey, onNavigate }: HomePageProps) {
  return (
    <section
      aria-label="Hero showcase"
      className="relative w-full min-h-[100svh] h-[100svh] overflow-hidden flex items-center"
    >
      {/* Full-bleed Three.js 3D WebGL Instanced Particle Portrait layer */}
      <div className="absolute inset-0 z-10 pointer-events-none">
        <ParticlePortrait
          src="/images/pranay-portrait.png?v=2"
          accentRgb={accentRgb}
          perfTier={perfTier}
          pulseKey={pulseKey}
          className="w-full h-full"
        />
      </div>

      {/* Subtle right edge vignette so portrait feels carved out of the void */}
      <div
        aria-hidden="true"
        className="absolute inset-0 z-10 pointer-events-none"
        style={{
          background:
            'radial-gradient(ellipse 65% 75% at 62% 52%, transparent 35%, rgba(0,0,0,0.72) 100%)',
        }}
      />

      {/* Left Frosted Split Glass Panel (exact Axevia half-obscured split effect) */}
      <div className="relative z-20 w-full h-full flex items-center px-3 py-3 sm:px-4 sm:py-4 md:p-5 pointer-events-none">
        <div className="home-panel w-full lg:w-[50%] h-[calc(100%-0.5rem)] md:h-[calc(100%-0.5rem)] flex flex-col justify-between px-6 sm:px-10 md:px-14 pt-20 pb-7 md:pb-9 pointer-events-auto">
          <div className="home-panel-rule" aria-hidden="true" />

          {/* Top tiny telemetry tag */}
          <div className="flex items-center gap-3 text-[9px] tracking-[0.28em] uppercase text-[var(--color-dim)]">
            <span className="inline-block w-1.5 h-1.5 rounded-full bg-[var(--color-accent)] pulse-dot" />
            <span>{PROFILE.name}</span>
            <span className="opacity-40">//</span>
            <span>{PROFILE.handle}</span>
          </div>

          {/* Center Split Condensed Headline */}
          <div className="flex flex-col gap-5 md:gap-7 my-auto py-8">
            <h1 className="font-display text-[clamp(3.3rem,6.4vw,6.9rem)] leading-[0.82] tracking-[-0.04em] select-none">
              <span className="block text-outline-hero">PRANAY</span>
              <span className="block text-[var(--color-accent)] mt-0.5">RANJAN</span>
            </h1>

            {/* Flanked bracketed role tag */}
            <div className="flex items-center gap-3 md:gap-4 max-w-lg">
              <span className="h-[1px] flex-1 bg-[var(--color-line-strong)]" />
              <span className="text-[10px] md:text-[11px] tracking-[0.26em] uppercase text-[var(--color-accent)] whitespace-nowrap">
                [&nbsp;WEBGL · NEXT.JS · FULL-STACK&nbsp;]
              </span>
              <span className="h-[1px] flex-1 bg-[var(--color-line-strong)]" />
            </div>

            {/* Left-ruled bio lede */}
            <p className="font-body text-[11px] md:text-[12px] leading-[1.68] tracking-[0.06em] uppercase text-[color-mix(in_srgb,var(--color-accent)_68%,transparent)] border-l border-[var(--color-line-strong)] pl-4 max-w-[44ch]">
              First-year Computer Science student at Newton School of Technology, Bengaluru.
              I build interactive 3D web experiences, real-data healthcare platforms, and fast
              production apps deployed on Vercel.
            </p>

            {/* Primary CTA row */}
            <div className="flex flex-wrap items-center gap-3 pt-1">
              <button
                type="button"
                onClick={() => onNavigate('projects')}
                className="group inline-flex items-center gap-2.5 bg-[var(--color-accent)] text-black px-5 py-2.5 rounded-[3px] text-[10px] font-semibold tracking-[0.2em] uppercase hover:opacity-90 transition-opacity"
              >
                <span>View Projects [04]</span>
                <ArrowUpRight className="w-3.5 h-3.5 group-hover:translate-x-0.5 group-hover:-translate-y-0.5 transition-transform" />
              </button>
              <button
                type="button"
                onClick={() => onNavigate('about')}
                className="inline-flex items-center gap-2 border border-[var(--color-line-strong)] px-4 py-2.5 rounded-[3px] text-[10px] tracking-[0.2em] uppercase text-[var(--color-accent)] hover:bg-[var(--color-accent)]/10 transition-colors"
              >
                <span>About</span>
              </button>
            </div>
          </div>

          {/* Bottom status ticker */}
          <div className="flex flex-wrap items-center gap-x-4 gap-y-1.5 text-[9px] tracking-[0.22em] uppercase text-[var(--color-dim)] border-t border-[var(--color-line)] pt-4">
            <span>
              AVAILABILITY: <strong className="text-[var(--color-accent)] font-normal">OPEN</strong>
            </span>
            <span className="opacity-40">·</span>
            <span>
              LIVE_APPS: <strong className="text-[var(--color-accent)] font-normal">04 VERCEL</strong>
            </span>
            <span className="opacity-40">·</span>
            <span className="hidden sm:inline">
              RENDER: <strong className="text-[var(--color-accent)] font-normal">THREE.JS / GLSL</strong>
            </span>
          </div>
        </div>
      </div>

      {/* Right Floating HUD Developer Stats Box (Axevia-style L-brackets) */}
      <aside
        aria-label="Developer statistics"
        className="hidden lg:flex flex-col gap-4 absolute z-20 right-12 xl:right-16 top-1/2 -translate-y-1/2 w-[260px] p-5 hud-corners bg-black/55 backdrop-blur-[4px]"
      >
        <div className="flex items-center gap-2.5">
          <span className="text-[9px] tracking-[0.26em] uppercase text-[var(--color-muted)] whitespace-nowrap">
            DEVELOPER STATS
          </span>
          <span className="dotted-fill" />
          <span className="inline-flex items-center gap-1.5 text-[9px] tracking-[0.2em] uppercase text-[var(--color-accent)]">
            <span className="w-1.5 h-1.5 rounded-full bg-[var(--color-accent)] pulse-dot" />
            ACTIVE
          </span>
        </div>

        {/* Two bold condensed KPIs */}
        <div className="grid grid-cols-2 gap-6">
          <div className="flex flex-col gap-1.5 min-w-0">
            <span className="font-display text-4xl leading-none text-[var(--color-accent)] tabular-nums">
              04
            </span>
            <div className="h-[2px] w-full bg-[var(--color-line)] overflow-hidden">
              <div className="h-full w-4/5 bg-[var(--color-accent)]" />
            </div>
            <span className="text-[8.5px] tracking-[0.18em] uppercase text-[var(--color-dim)] truncate">
              LIVE_APPS
            </span>
          </div>
          <div className="flex flex-col gap-1.5 min-w-0">
            <span className="font-display text-4xl leading-none text-[var(--color-accent)] tabular-nums">
              01
            </span>
            <div className="h-[2px] w-full bg-[var(--color-line)] overflow-hidden">
              <div className="h-full w-2/5 bg-[var(--color-accent)]" />
            </div>
            <span className="text-[8.5px] tracking-[0.18em] uppercase text-[var(--color-dim)] truncate">
              YEAR_CS_NST
            </span>
          </div>
        </div>

        {/* Key-value spec rows */}
        <dl className="flex flex-col divide-y divide-[var(--color-line-soft)] text-[9.5px] tracking-[0.1em]">
          {[
            ['Role', 'CS Student & Dev'],
            ['Stack', 'Next.js · R3F · TS'],
            ['Focus', '3D Web & SaaS UI'],
            ['Base', 'Bengaluru, IN'],
            ['Interact', 'Hover portrait dots'],
          ].map(([k, v]) => (
            <div key={k} className="flex items-center justify-between py-1.5 gap-3">
              <dt className="text-[var(--color-dim)] uppercase shrink-0">{k}</dt>
              <dd className="text-[var(--color-accent)] text-right truncate">{v}</dd>
            </div>
          ))}
        </dl>
      </aside>
    </section>
  );
}
