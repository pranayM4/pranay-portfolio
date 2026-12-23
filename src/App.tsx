import { useEffect, useState } from 'react';
import { AmbientCanvas } from './components/AmbientCanvas';
import { CustomCursor } from './components/CustomCursor';
import { HudChrome, type PageRoute } from './components/HudChrome';
import { Preloader } from './components/Preloader';
import { HomePage } from './pages/HomePage';
import { AboutPage } from './pages/AboutPage';
import { ProjectsPage } from './pages/ProjectsPage';
import { ContactPage } from './pages/ContactPage';
import { THEME_PRESETS, type PerfTier, type ThemePreset } from './data/projects';
import { ambientAudio } from './lib/audio';

function readRouteFromHash(): PageRoute {
  const hash = window.location.hash.replace(/^#\/?/, '').toLowerCase();
  if (hash === 'about' || hash === 'projects' || hash === 'contact') return hash;
  return 'home';
}

export function App() {
  const [route, setRoute] = useState<PageRoute>(readRouteFromHash);
  const [loaded, setLoaded] = useState(false);
  const [audioOn, setAudioOn] = useState(false);
  const [perfTier, setPerfTier] = useState<PerfTier>('high');
  const [pulseKey, setPulseKey] = useState(0);
  const [theme, setTheme] = useState<ThemePreset>(() => {
    try {
      const saved = localStorage.getItem('pranay:theme');
      return THEME_PRESETS.find((t) => t.id === saved) ?? THEME_PRESETS[0];
    } catch {
      return THEME_PRESETS[0];
    }
  });

  // Sync theme RGB variables globally
  useEffect(() => {
    const root = document.documentElement;
    root.style.setProperty('--brand', theme.value);
    root.style.setProperty('--brand-light', theme.light);
    try {
      localStorage.setItem('pranay:theme', theme.id);
    } catch {
      // ignore
    }
  }, [theme]);

  // Sync performance tier attribute globally
  useEffect(() => {
    document.documentElement.dataset.perf = perfTier;
  }, [perfTier]);

  // Sync hash routing
  useEffect(() => {
    const onHash = () => setRoute(readRouteFromHash());
    window.addEventListener('hashchange', onHash);
    return () => window.removeEventListener('hashchange', onHash);
  }, []);

  useEffect(() => {
    return () => ambientAudio.dispose();
  }, []);

  const navigate = (next: PageRoute) => {
    window.location.hash = next === 'home' ? '' : `#/${next}`;
    setRoute(next);
    window.scrollTo({ top: 0, behavior: 'instant' as ScrollBehavior });
  };

  const toggleAudio = () => {
    setAudioOn(ambientAudio.toggle());
  };

  return (
    <div className="relative min-h-screen bg-black text-[var(--color-accent)] overflow-x-clip">
      {/* Persistent Axevia-style void & micro-texture background layers */}
      <div className="dot-matrix-bg" aria-hidden="true" />
      <div className="grid-overlay" aria-hidden="true" />
      <div className="noise-overlay" aria-hidden="true" />
      <div className="scanline-overlay" aria-hidden="true" />
      <AmbientCanvas perfTier={perfTier} accentRgb={theme.light} />

      {/* Custom difference cursor */}
      <CustomCursor />

      {/* Preloader boot curtain */}
      {!loaded && <Preloader onDone={() => setLoaded(true)} />}

      {/* Persistent corner HUD chrome & modals */}
      <HudChrome
        route={route}
        onNavigate={navigate}
        audioOn={audioOn}
        onToggleAudio={toggleAudio}
        theme={theme}
        onSelectTheme={setTheme}
        perfTier={perfTier}
        onSelectPerf={setPerfTier}
        onPulsePortrait={() => setPulseKey((k) => k + 1)}
      />

      {/* Active Route View */}
      <main className="relative z-10 w-full">
        {route === 'home' && (
          <HomePage
            accentRgb={theme.light}
            perfTier={perfTier}
            pulseKey={pulseKey}
            onNavigate={navigate}
          />
        )}
        {route === 'about' && <AboutPage onNavigate={navigate} />}
        {route === 'projects' && <ProjectsPage onNavigate={navigate} />}
        {route === 'contact' && <ContactPage onNavigate={navigate} />}
      </main>
    </div>
  );
}

export default App;
