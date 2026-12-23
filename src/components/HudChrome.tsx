import { useEffect, useState } from 'react';
import { Settings, X, Volume2, VolumeX, Sparkles } from 'lucide-react';
import { PROFILE, THEME_PRESETS, type PerfTier, type ThemePreset } from '../data/projects';
import { useScramble } from '../lib/scramble';

export type PageRoute = 'home' | 'about' | 'projects' | 'contact';

interface ScrambleLinkProps {
  label: string;
  active?: boolean;
  onClick: () => void;
  className?: string;
}

function ScrambleLabel({ text, className = '' }: { text: string; className?: string }) {
  const [display, setDisplay] = useState(text);
  const { scramble, cancel } = useScramble(text);

  useEffect(() => {
    setDisplay(text);
    return cancel;
  }, [text]);

  return (
    <span
      className={className}
      onMouseEnter={() => scramble(setDisplay, 280)}
      onFocus={() => scramble(setDisplay, 280)}
    >
      {display}
    </span>
  );
}

export function ScrambleButton({ label, active, onClick, className = '' }: ScrambleLinkProps) {
  return (
    <button
      type="button"
      onClick={onClick}
      className={`transition-colors ${active ? 'text-[var(--color-accent)]' : 'text-[var(--color-muted)] hover:text-[var(--color-accent)]'} ${className}`}
    >
      <ScrambleLabel text={label} />
    </button>
  );
}

const NAV_ITEMS: Array<{ route: PageRoute; index: string; label: string; desc: string }> = [
  { route: 'home', index: '01', label: 'HOME', desc: '3D Particle Portrait & System Overview' },
  { route: 'about', index: '02', label: 'ABOUT', desc: 'Background, Principles & Toolkit' },
  { route: 'projects', index: '03', label: 'PROJECTS', desc: '04 Live Vercel Production Builds' },
  { route: 'contact', index: '04', label: 'CONTACT', desc: 'Transmission Form & Social Channels' },
];

export function useBengaluruTime() {
  const [timeStr, setTimeStr] = useState('');

  useEffect(() => {
    const update = () => {
      try {
        const formatted = new Intl.DateTimeFormat('en-IN', {
          timeZone: 'Asia/Kolkata',
          hour: 'numeric',
          minute: '2-digit',
          second: '2-digit',
          hour12: true,
        }).format(new Date());
        setTimeStr(formatted.toLowerCase());
      } catch {
        setTimeStr('ist');
      }
    };
    update();
    const id = window.setInterval(update, 1000);
    return () => window.clearInterval(id);
  }, []);

  return timeStr;
}

interface HudChromeProps {
  route: PageRoute;
  onNavigate: (r: PageRoute) => void;
  audioOn: boolean;
  onToggleAudio: () => void;
  theme: ThemePreset;
  onSelectTheme: (t: ThemePreset) => void;
  perfTier: PerfTier;
  onSelectPerf: (p: PerfTier) => void;
  onPulsePortrait: () => void;
}

export function HudChrome({
  route,
  onNavigate,
  audioOn,
  onToggleAudio,
  theme,
  onSelectTheme,
  perfTier,
  onSelectPerf,
  onPulsePortrait,
}: HudChromeProps) {
  const [menuOpen, setMenuOpen] = useState(false);
  const [settingsOpen, setSettingsOpen] = useState(false);
  const timeStr = useBengaluruTime();

  useEffect(() => {
    const onKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') {
        setMenuOpen(false);
        setSettingsOpen(false);
      }
    };
    window.addEventListener('keydown', onKey);
    return () => window.removeEventListener('keydown', onKey);
  }, []);

  const handleNav = (r: PageRoute) => {
    setMenuOpen(false);
    onNavigate(r);
  };

  return (
    <>
      {/* Top-Left Persistent Brand Wordmark */}
      <header className="fixed top-5 left-5 md:top-7 md:left-8 z-40 flex items-center gap-3 pointer-events-auto">
        <button
          type="button"
          onClick={() => handleNav('home')}
          className="group flex items-center gap-2 text-left"
          aria-label="Go to home"
        >
          <span className="font-mono-hud text-[15px] md:text-[16px] font-semibold tracking-[-0.02em] text-[var(--color-accent)]">
            {PROFILE.shortName}
          </span>
          <span className="hidden sm:inline-block text-[9px] tracking-[0.26em] uppercase text-[var(--color-dim)] group-hover:text-[var(--color-muted)] transition-colors">
            / {route.toUpperCase()}
          </span>
        </button>
      </header>

      {/* Navigation Pill + Audio Waveform Button */}
      <div
        className={`fixed z-40 flex items-center gap-2 pointer-events-auto ${
          route === 'home'
            ? 'top-5 right-5 md:top-7 md:right-8'
            : 'bottom-5 right-5 md:bottom-7 md:right-8'
        }`}
      >
        <nav
          aria-label="Primary navigation"
          className="flex items-center gap-1 bg-[#0a0a0a]/85 backdrop-blur-md border border-[var(--color-line)] rounded-[4px] px-2.5 py-1.5"
        >
          <div className="hidden md:flex items-center gap-3 pr-2.5 mr-1 border-r border-[var(--color-line)] text-[10px] tracking-[0.18em]">
            {NAV_ITEMS.map((item) => (
              <ScrambleButton
                key={item.route}
                label={`[${item.index[1]}] ${item.label}`}
                active={route === item.route}
                onClick={() => handleNav(item.route)}
                className="whitespace-nowrap py-0.5"
              />
            ))}
          </div>

          <button
            type="button"
            onClick={() => setMenuOpen(true)}
            aria-label="Open full navigation menu"
            className="flex items-center gap-2 px-1 py-0.5 text-[var(--color-accent)] hover:opacity-80 transition-opacity"
          >
            <span className="md:hidden text-[10px] tracking-[0.2em]">MENU</span>
            <span className="grid grid-cols-2 gap-[3px]" aria-hidden="true">
              <span className="w-[4px] h-[4px] bg-[var(--color-accent)]" />
              <span className="w-[4px] h-[4px] bg-[var(--color-accent)]" />
              <span className="w-[4px] h-[4px] bg-[var(--color-accent)]" />
              <span className="w-[4px] h-[4px] bg-[var(--color-accent)]" />
            </span>
          </button>
        </nav>

        <button
          type="button"
          onClick={onToggleAudio}
          aria-label={audioOn ? 'Mute ambient audio' : 'Play ambient audio'}
          title={audioOn ? 'Mute ambient audio' : 'Enable subtle ambient drone'}
          className={`flex items-center justify-center w-[34px] h-[34px] rounded-[4px] border backdrop-blur-md transition-colors ${
            audioOn
              ? 'bg-[var(--color-accent)]/12 border-[var(--color-line-strong)] text-[var(--color-accent)]'
              : 'bg-[#0a0a0a]/85 border-[var(--color-line)] text-[var(--color-muted)] hover:text-[var(--color-accent)]'
          }`}
        >
          <svg viewBox="0 0 24 14" className="w-4 h-3" aria-hidden="true">
            <polyline
              fill="none"
              stroke="currentColor"
              strokeWidth="1.5"
              strokeLinecap="round"
              strokeLinejoin="round"
              points={
                audioOn
                  ? '1,7 4,2 7,12 10,3 13,11 16,2 19,10 23,7'
                  : '1,7 6,7 9,5 12,9 15,7 23,7'
              }
            />
          </svg>
        </button>
      </div>

      {/* Right-Edge Center Settings Gear */}
      <button
        type="button"
        onClick={() => setSettingsOpen(true)}
        aria-label="Open appearance and performance settings"
        title="System / Global Config"
        className="fixed right-3 md:right-4 top-1/2 -translate-y-1/2 z-40 w-8 h-8 rounded-[4px] bg-[#0a0a0a]/80 backdrop-blur-md border border-[var(--color-line)] flex items-center justify-center text-[var(--color-muted)] hover:text-[var(--color-accent)] hover:border-[var(--color-line-strong)] transition-all pointer-events-auto"
      >
        <Settings className="w-3.5 h-3.5" />
      </button>

      {/* Bottom Corner Email & Local Time (hidden on Contact page so form stays clean) */}
      {route !== 'contact' && (
        <footer
          className={`fixed bottom-4 z-30 pointer-events-auto hidden sm:flex flex-col gap-1 text-[10px] tracking-[0.14em] uppercase ${
            route === 'home'
              ? 'right-5 md:right-8 text-right items-end'
              : 'left-5 md:left-8 text-left items-start bg-[#060606]/82 backdrop-blur-md border border-[var(--color-line)] rounded-[4px] px-3.5 py-2'
          }`}
        >
          <div className="flex items-center gap-2">
            <span className="text-[var(--color-dim)]">Wanna Say Hello?</span>
            <a
              href={`mailto:${PROFILE.email}`}
              className="text-[var(--color-accent)] hover:underline underline-offset-4 lowercase tracking-[0.04em]"
            >
              {PROFILE.email}
            </a>
          </div>
          <div className="flex items-center gap-2 text-[var(--color-muted)] text-[9px] tracking-[0.2em]">
            <span className="inline-block w-1.5 h-1.5 rounded-full bg-[var(--color-accent)] pulse-dot" />
            <span>
              Local Time · {PROFILE.cityLabel} {timeStr}
            </span>
          </div>
        </footer>
      )}

      {/* Full-Screen Navigation Overlay */}
      {menuOpen && (
        <div
          role="dialog"
          aria-modal="true"
          aria-label="Navigation menu"
          className="fixed inset-0 z-50 bg-black/95 backdrop-blur-md flex flex-col justify-between p-6 md:p-12 view-enter"
        >
          <div className="flex items-center justify-between">
            <span className="text-[10px] tracking-[0.28em] uppercase text-[var(--color-muted)]">
              [ NAVIGATION_INDEX ]
            </span>
            <button
              type="button"
              onClick={() => setMenuOpen(false)}
              className="flex items-center gap-2 text-[10px] tracking-[0.22em] uppercase text-[var(--color-accent)] border border-[var(--color-line-strong)] px-3 py-1.5 rounded-[3px] hover:bg-[var(--color-accent)] hover:text-black transition-colors"
            >
              <span>CLOSE</span>
              <X className="w-3.5 h-3.5" />
            </button>
          </div>

          <div className="flex flex-col divide-y divide-[var(--color-line)] max-w-4xl">
            {NAV_ITEMS.map((item) => (
              <button
                key={item.route}
                type="button"
                onClick={() => handleNav(item.route)}
                className="group flex items-baseline justify-between py-5 md:py-7 text-left"
              >
                <div className="flex items-baseline gap-5 md:gap-8">
                  <span className="text-[11px] tracking-[0.24em] text-[var(--color-dim)] group-hover:text-[var(--color-accent)] transition-colors">
                    {item.index}
                  </span>
                  <span
                    className={`font-display text-[clamp(2.5rem,7vw,5.4rem)] transition-all ${
                      route === item.route
                        ? 'text-[var(--color-accent)]'
                        : 'text-[var(--color-muted)] group-hover:text-[var(--color-accent)] group-hover:translate-x-2'
                    }`}
                  >
                    <ScrambleLabel text={item.label} />
                  </span>
                </div>
                <span className="hidden md:inline-block text-[10px] tracking-[0.2em] uppercase text-[var(--color-dim)] group-hover:text-[var(--color-muted)]">
                  {item.desc}
                </span>
              </button>
            ))}
          </div>

          <div className="flex flex-wrap items-center justify-between gap-4 text-[10px] tracking-[0.22em] uppercase text-[var(--color-muted)]">
            <div className="flex items-center gap-5">
              <a href={PROFILE.github} target="_blank" rel="noreferrer" className="hover:text-[var(--color-accent)]">
                GITHUB ↗
              </a>
              <a href={PROFILE.linkedin} target="_blank" rel="noreferrer" className="hover:text-[var(--color-accent)]">
                LINKEDIN ↗
              </a>
              <a href={`mailto:${PROFILE.email}`} className="hover:text-[var(--color-accent)]">
                EMAIL ↗
              </a>
            </div>
            <span className="text-[var(--color-dim)]">{PROFILE.location}</span>
          </div>
        </div>
      )}

      {/* System / Global Config Settings Modal */}
      {settingsOpen && (
        <div
          role="dialog"
          aria-modal="true"
          aria-label="Appearance and system settings"
          className="fixed inset-0 z-50 flex items-center justify-end p-4 md:p-8 bg-black/60 backdrop-blur-[2px]"
          onClick={() => setSettingsOpen(false)}
        >
          <div
            onClick={(e) => e.stopPropagation()}
            className="w-full max-w-sm bg-[#090909]/95 border border-[var(--color-line-strong)] rounded-[6px] p-6 flex flex-col gap-6 view-enter hud-corners"
          >
            <div className="flex items-center justify-between border-b border-[var(--color-line)] pb-4">
              <div>
                <p className="text-[9px] tracking-[0.3em] uppercase text-[var(--color-dim)]">
                  SYSTEM / GLOBAL_CONFIG
                </p>
                <h2 className="font-display text-2xl text-[var(--color-accent)] mt-1">
                  APPEARANCE
                </h2>
              </div>
              <button
                type="button"
                onClick={() => setSettingsOpen(false)}
                aria-label="Close settings"
                className="p-1.5 text-[var(--color-muted)] hover:text-[var(--color-accent)]"
              >
                <X className="w-4 h-4" />
              </button>
            </div>

            {/* 6 Theme Accent Presets */}
            <div className="flex flex-col gap-3">
              <div className="flex items-center justify-between text-[9px] tracking-[0.26em] uppercase text-[var(--color-muted)]">
                <span>THEME_COLOR</span>
                <span className="text-[var(--color-accent)]">{theme.label.toUpperCase()}</span>
              </div>
              <div className="grid grid-cols-3 gap-2">
                {THEME_PRESETS.map((preset) => {
                  const selected = preset.id === theme.id;
                  return (
                    <button
                      key={preset.id}
                      type="button"
                      onClick={() => onSelectTheme(preset)}
                      className={`flex items-center gap-2 px-2.5 py-2 rounded-[3px] border text-[10px] tracking-[0.12em] uppercase transition-all ${
                        selected
                          ? 'border-[var(--color-accent)] bg-[var(--color-accent)]/12 text-[var(--color-accent)]'
                          : 'border-[var(--color-line)] text-[var(--color-muted)] hover:border-[var(--color-line-strong)] hover:text-[var(--color-accent)]'
                      }`}
                    >
                      <span
                        className="w-2.5 h-2.5 rounded-full shrink-0"
                        style={{ backgroundColor: preset.hex }}
                      />
                      <span>{preset.label}</span>
                    </button>
                  );
                })}
              </div>
            </div>

            {/* Performance Tier */}
            <div className="flex flex-col gap-3">
              <span className="text-[9px] tracking-[0.26em] uppercase text-[var(--color-muted)]">
                RENDER_TIER
              </span>
              <div className="grid grid-cols-3 gap-2">
                {(['high', 'medium', 'saver'] as PerfTier[]).map((tier) => {
                  const active = perfTier === tier;
                  return (
                    <button
                      key={tier}
                      type="button"
                      onClick={() => onSelectPerf(tier)}
                      className={`py-2 rounded-[3px] border text-[10px] tracking-[0.18em] uppercase transition-colors ${
                        active
                          ? 'border-[var(--color-accent)] bg-[var(--color-accent)] text-black font-medium'
                          : 'border-[var(--color-line)] text-[var(--color-muted)] hover:border-[var(--color-line-strong)]'
                      }`}
                    >
                      {tier}
                    </button>
                  );
                })}
              </div>
            </div>

            {/* Audio & Interactive 3D Pulse */}
            <div className="grid grid-cols-2 gap-2.5 pt-2 border-t border-[var(--color-line)]">
              <button
                type="button"
                onClick={onToggleAudio}
                className="flex items-center justify-center gap-2 py-2.5 rounded-[3px] border border-[var(--color-line)] text-[10px] tracking-[0.18em] uppercase text-[var(--color-accent)] hover:border-[var(--color-line-strong)] transition-colors"
              >
                {audioOn ? <Volume2 className="w-3.5 h-3.5" /> : <VolumeX className="w-3.5 h-3.5" />}
                <span>{audioOn ? 'AUDIO ON' : 'AUDIO OFF'}</span>
              </button>
              <button
                type="button"
                onClick={() => {
                  onPulsePortrait();
                  if (route !== 'home') {
                    handleNav('home');
                  }
                  setSettingsOpen(false);
                }}
                className="flex items-center justify-center gap-2 py-2.5 rounded-[3px] border border-[var(--color-line-strong)] bg-[var(--color-accent)]/10 text-[10px] tracking-[0.18em] uppercase text-[var(--color-accent)] hover:bg-[var(--color-accent)] hover:text-black transition-colors"
              >
                <Sparkles className="w-3.5 h-3.5" />
                <span>PULSE 3D</span>
              </button>
            </div>
          </div>
        </div>
      )}
    </>
  );
}
