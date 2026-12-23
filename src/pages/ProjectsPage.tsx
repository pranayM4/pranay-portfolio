import { useEffect, useRef, useState } from 'react';
import { createPortal } from 'react-dom';
import { ArrowRight, ArrowUpRight, ExternalLink, Lock, X } from 'lucide-react';
import { PROJECTS, type ProjectItem } from '../data/projects';
import { ProjectThumbVisual } from '../components/ProjectThumbVisual';
import type { PageRoute } from '../components/HudChrome';

interface ProjectsPageProps {
  onNavigate: (r: PageRoute) => void;
}

export function ProjectsPage({ onNavigate }: ProjectsPageProps) {
  const [activeIndex, setActiveIndex] = useState(0);
  const [selected, setSelected] = useState<ProjectItem | null>(null);
  const rowRefs = useRef<Array<HTMLElement | null>>([]);

  useEffect(() => {
    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            const idx = Number((entry.target as HTMLElement).dataset.index ?? 0);
            setActiveIndex(idx);
          }
        });
      },
      { rootMargin: '-32% 0px -38% 0px', threshold: 0.1 }
    );

    rowRefs.current.forEach((el) => {
      if (el) observer.observe(el);
    });
    return () => observer.disconnect();
  }, []);

  useEffect(() => {
    const onKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') setSelected(null);
    };
    window.addEventListener('keydown', onKey);
    return () => window.removeEventListener('keydown', onKey);
  }, []);

  const activeProject = PROJECTS[activeIndex] ?? PROJECTS[0];

  const scrollToRow = (idx: number) => {
    setActiveIndex(idx);
    rowRefs.current[idx]?.scrollIntoView({ behavior: 'smooth', block: 'center' });
  };

  return (
    <div className="relative z-10 w-full min-h-screen px-5 sm:px-8 md:px-14 pt-28 pb-32 view-enter">
      {/* Top Header */}
      <div className="flex flex-col md:flex-row md:items-end justify-between gap-4 border-b border-[var(--color-line)] pb-8 mb-14 md:mb-20">
        <div>
          <div className="flex items-center gap-2 text-[10px] tracking-[0.26em] uppercase text-[var(--color-dim)] mb-3">
            <button
              type="button"
              onClick={() => onNavigate('home')}
              className="hover:text-[var(--color-accent)] transition-colors"
            >
              HOME
            </button>
            <span>/</span>
            <span className="text-[var(--color-accent)]">PROJECTS</span>
          </div>
          <h1 className="font-display text-[clamp(3.2rem,9vw,7.5rem)] heading-fade leading-[0.82]">
            DEPLOYED
          </h1>
        </div>
        <p className="font-body text-[13px] leading-[1.65] text-[var(--color-muted)] max-w-sm">
          Four live production deployments hosted on Vercel — spanning real-data healthcare SaaS,
          clinical ops interfaces, 3D WebGL storytelling, and e-commerce.
        </p>
      </div>

      {/* 3-Column Axevia Index Layout */}
      <div className="grid grid-cols-1 lg:grid-cols-[88px_1fr_160px] gap-8 lg:gap-10 items-start">
        {/* Left Sticky Index Scroller */}
        <aside className="hidden lg:flex flex-col gap-5 sticky top-32 select-none">
          <span className="text-[9px] tracking-[0.28em] uppercase text-[var(--color-dim)]">
            INDEX
          </span>
          <div className="relative flex flex-col gap-4 pl-4">
            <div className="absolute left-0 top-1 bottom-1 w-[1px] bg-[var(--color-line)]">
              <div
                className="w-[3px] -ml-[1px] h-7 bg-[var(--color-accent)] rounded-full transition-transform duration-300"
                style={{
                  transform: `translateY(${activeIndex * 34}px)`,
                  boxShadow: '0 0 12px color-mix(in srgb, var(--color-accent) 60%, transparent)',
                }}
              />
            </div>
            {PROJECTS.map((p, idx) => (
              <button
                key={p.id}
                type="button"
                onClick={() => scrollToRow(idx)}
                className={`text-left text-[11px] tracking-[0.2em] transition-colors ${
                  idx === activeIndex
                    ? 'text-[var(--color-accent)] font-medium'
                    : 'text-[var(--color-dim)] hover:text-[var(--color-muted)]'
                }`}
              >
                {p.index}
              </button>
            ))}
          </div>
        </aside>

        {/* Center Vertical Stack of Numbered Project Rows */}
        <div className="flex flex-col divide-y divide-[var(--color-line)]">
          {PROJECTS.map((project, idx) => {
            const isActive = idx === activeIndex;
            return (
              <article
                key={project.id}
                ref={(el) => {
                  rowRefs.current[idx] = el;
                }}
                data-index={idx}
                onMouseEnter={() => setActiveIndex(idx)}
                onClick={() => setSelected(project)}
                className="group cursor-pointer py-10 md:py-14 first:pt-0 grid grid-cols-1 md:grid-cols-[290px_1fr] xl:grid-cols-[340px_1fr] gap-7 md:gap-10 items-center transition-opacity"
              >
                {/* Monochrome Thumbnail with L-brackets & subtle 3D hover lift */}
                <div
                  className={`relative aspect-[16/10] w-full bg-[#060606] transition-transform duration-500 ease-out group-hover:-translate-y-1 ${
                    isActive ? 'hud-corners-4 p-1.5' : 'p-1.5 border border-[var(--color-line)]'
                  }`}
                  style={{ perspective: '900px' }}
                >
                  {isActive && (
                    <>
                      <span className="corner tl" />
                      <span className="corner tr" />
                      <span className="corner bl" />
                      <span className="corner br" />
                    </>
                  )}
                  <div className="w-full h-full overflow-hidden bg-black transition-transform duration-500 group-hover:[transform:rotateY(-4deg)_rotateX(2deg)]">
                    <ProjectThumbVisual project={project} />
                  </div>
                </div>

                {/* Project Metadata & Action */}
                <div className="flex flex-col gap-3.5">
                  <div className="flex flex-wrap items-center gap-x-3 gap-y-1 text-[9.5px] tracking-[0.22em] uppercase text-[var(--color-dim)]">
                    <span className="text-[var(--color-accent)]">{project.index}</span>
                    <span>{project.category}</span>
                    <span className="opacity-40">·</span>
                    <span>{project.role}</span>
                    <span className="opacity-40">·</span>
                    <span>{project.year}</span>
                  </div>

                  <h2 className="font-display text-[clamp(2rem,4vw,3.3rem)] text-[var(--color-accent)] leading-[0.88] group-hover:translate-x-1 transition-transform duration-300">
                    {project.title}
                  </h2>

                  <p className="font-body text-[13.5px] leading-[1.68] text-[var(--color-muted)] max-w-[54ch]">
                    {project.description}
                  </p>

                  {/* Category / Stack Pills */}
                  <div className="flex flex-wrap gap-1.5 pt-1">
                    {project.stack.slice(0, 5).map((tech) => (
                      <span
                        key={tech}
                        className="text-[9px] tracking-[0.14em] uppercase px-2.5 py-1 rounded-full border border-[var(--color-line)] text-[var(--color-muted)]"
                      >
                        {tech}
                      </span>
                    ))}
                  </div>

                  {/* Row Actions */}
                  <div className="flex flex-wrap items-center gap-5 pt-2 text-[10px] tracking-[0.22em] uppercase">
                    <span className="inline-flex items-center gap-2 text-[var(--color-accent)] group-hover:gap-3 transition-all">
                      <span>VIEW CASE</span>
                      <ArrowRight className="w-3.5 h-3.5" />
                    </span>
                    <a
                      href={project.liveUrl}
                      target="_blank"
                      rel="noreferrer"
                      onClick={(e) => e.stopPropagation()}
                      className="inline-flex items-center gap-1.5 text-[var(--color-dim)] hover:text-[var(--color-accent)] transition-colors"
                    >
                      <span>LIVE SITE</span>
                      <ArrowUpRight className="w-3.5 h-3.5" />
                    </a>
                  </div>
                </div>
              </article>
            );
          })}
        </div>

        {/* Right Sticky Giant Counter */}
        <aside className="hidden lg:flex flex-col items-end text-right sticky top-32 gap-3 select-none">
          <div className="flex items-baseline gap-1 font-display leading-none tabular-nums">
            <span className="text-[5.5rem] text-[var(--color-accent)]">
              {activeProject.index}
            </span>
            <span className="text-2xl text-[var(--color-dim)]">/0{PROJECTS.length}</span>
          </div>
          <div className="w-24 h-[1px] bg-[var(--color-line-strong)]" />
          <div className="text-[10px] tracking-[0.2em] uppercase text-[var(--color-accent)]">
            {activeProject.title}
          </div>
          <div className="text-[9px] tracking-[0.22em] uppercase text-[var(--color-dim)]">
            {activeProject.category}
          </div>
          <div className="text-[9px] tracking-[0.26em] uppercase text-[var(--color-dim)] mt-4">
            — SCROLL
          </div>
        </aside>
      </div>

      {/* Rich Case-Study Modal Drawer (Portal to body so fixed HUD never overlaps) */}
      {selected &&
        createPortal(
          <div
            role="dialog"
            aria-modal="true"
            aria-label={`${selected.title} case study`}
            onClick={() => setSelected(null)}
            className="fixed inset-0 z-[70] bg-black/82 backdrop-blur-sm flex items-center justify-end p-0 sm:p-4 md:p-6"
          >
            <div
              onClick={(e) => e.stopPropagation()}
              className="w-full max-w-2xl h-full max-h-[100svh] sm:max-h-[92svh] overflow-y-auto bg-[#070707] border border-[var(--color-line-strong)] rounded-none sm:rounded-[6px] p-6 sm:p-8 flex flex-col gap-6 view-enter"
            >
              {/* Header */}
              <div className="flex items-start justify-between gap-4 border-b border-[var(--color-line)] pb-5">
                <div>
                  <div className="flex items-center gap-2.5 text-[9.5px] tracking-[0.24em] uppercase text-[var(--color-dim)] mb-2">
                    <span className="text-[var(--color-accent)]">CASE_{selected.index}</span>
                    <span>/</span>
                    <span>{selected.category}</span>
                  </div>
                  <h2 className="font-display text-[clamp(2.2rem,5vw,3.6rem)] text-[var(--color-accent)] leading-[0.86]">
                    {selected.title}
                  </h2>
                </div>
                <button
                  type="button"
                  onClick={() => setSelected(null)}
                  aria-label="Close case study"
                  className="p-2 border border-[var(--color-line)] rounded-[3px] text-[var(--color-muted)] hover:text-[var(--color-accent)] hover:border-[var(--color-line-strong)]"
                >
                  <X className="w-4 h-4" />
                </button>
              </div>

              {/* Hero Preview */}
              <div className="aspect-[16/9] w-full overflow-hidden rounded-[4px] border border-[var(--color-line)] bg-black">
                <ProjectThumbVisual project={selected} />
              </div>

              {/* Verified Metric Grid */}
              <div className="grid grid-cols-2 sm:grid-cols-4 gap-3">
                {selected.metrics.map((m) => (
                  <div
                    key={m.label}
                    className="border border-[var(--color-line)] rounded-[3px] p-3 bg-black/50"
                  >
                    <div className="font-display text-2xl text-[var(--color-accent)] leading-none">
                      {m.value}
                    </div>
                    <div className="text-[8.5px] tracking-[0.18em] uppercase text-[var(--color-dim)] mt-2">
                      {m.label}
                    </div>
                  </div>
                ))}
              </div>

              {/* Story */}
              <div className="flex flex-col gap-3">
                <span className="text-[9.5px] tracking-[0.26em] uppercase text-[var(--color-dim)]">
                  [ OVERVIEW ]
                </span>
                <p className="font-body text-[14px] leading-[1.72] text-[color-mix(in_srgb,var(--color-accent)_78%,transparent)]">
                  {selected.fullStory}
                </p>
              </div>

              {/* Key Engineering Highlights */}
              <div className="flex flex-col gap-2.5">
                <span className="text-[9.5px] tracking-[0.26em] uppercase text-[var(--color-dim)]">
                  [ KEY_FEATURES ]
                </span>
                <ul className="flex flex-col gap-2 font-body text-[13.5px] leading-[1.6] text-[var(--color-muted)]">
                  {selected.highlights.map((h) => (
                    <li key={h} className="flex items-start gap-2.5">
                      <span className="w-1.5 h-1.5 rounded-full bg-[var(--color-accent)] mt-2 shrink-0" />
                      <span>{h}</span>
                    </li>
                  ))}
                </ul>
              </div>

              {/* Stack */}
              <div className="flex flex-wrap gap-1.5">
                {selected.stack.map((tech) => (
                  <span
                    key={tech}
                    className="text-[9.5px] tracking-[0.14em] uppercase px-2.5 py-1 rounded-full border border-[var(--color-line-strong)] text-[var(--color-accent)]"
                  >
                    {tech}
                  </span>
                ))}
              </div>

              {/* Footer Launch Actions */}
              <div className="flex flex-wrap items-center gap-3 pt-4 border-t border-[var(--color-line)] mt-auto">
                <a
                  href={selected.liveUrl}
                  target="_blank"
                  rel="noreferrer"
                  className="inline-flex items-center gap-2 bg-[var(--color-accent)] text-black px-5 py-2.5 rounded-[3px] text-[10px] font-semibold tracking-[0.2em] uppercase hover:opacity-90 transition-opacity"
                >
                  <ExternalLink className="w-3.5 h-3.5" />
                  <span>Launch Live App</span>
                </a>

                {selected.repoUrl ? (
                  <a
                    href={selected.repoUrl}
                    target="_blank"
                    rel="noreferrer"
                    className="inline-flex items-center gap-2 border border-[var(--color-line-strong)] px-4 py-2.5 rounded-[3px] text-[10px] tracking-[0.2em] uppercase text-[var(--color-accent)] hover:bg-[var(--color-accent)]/10 transition-colors"
                  >
                    <span>View Source</span>
                    <ArrowUpRight className="w-3.5 h-3.5" />
                  </a>
                ) : (
                  <span className="inline-flex items-center gap-1.5 border border-[var(--color-line)] px-3.5 py-2.5 rounded-[3px] text-[10px] tracking-[0.18em] uppercase text-[var(--color-dim)]">
                    <Lock className="w-3 h-3" />
                    <span>{selected.repoVisibility} Source</span>
                  </span>
                )}
              </div>
            </div>
          </div>,
          document.body
        )}
    </div>
  );
}
