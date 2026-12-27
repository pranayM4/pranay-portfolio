import { ArrowUpRight } from 'lucide-react';
import { PRINCIPLES, PROFILE, TOOLKIT_SECTORS } from '../data/projects';
import type { PageRoute } from '../components/HudChrome';

interface AboutPageProps {
  onNavigate: (r: PageRoute) => void;
}

export function AboutPage({ onNavigate }: AboutPageProps) {
  return (
    <div className="relative z-10 w-full min-h-screen px-6 sm:px-10 md:px-16 lg:px-24 pt-28 pb-32 view-enter">
      {/* Breadcrumb + Monumental Page Heading */}
      <div className="flex flex-col items-end text-right mb-16 md:mb-24 border-b border-[var(--color-line)] pb-8">
        <div className="flex items-center gap-2 text-[10px] tracking-[0.26em] uppercase text-[var(--color-dim)] mb-3">
          <button
            type="button"
            onClick={() => onNavigate('home')}
            className="hover:text-[var(--color-accent)] transition-colors"
          >
            HOME
          </button>
          <span>/</span>
          <span className="text-[var(--color-accent)]">ABOUT</span>
        </div>
        <h1 className="font-display text-[clamp(3.6rem,11vw,9rem)] heading-fade leading-[0.8]">
          ABOUT
        </h1>
      </div>

      {/* 01 INTRODUCTION */}
      <section className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-16 items-start mb-24 md:mb-32">
        <div className="lg:col-span-7 flex flex-col gap-6">
          <div className="flex items-center gap-3 text-[10px] tracking-[0.28em] uppercase text-[var(--color-muted)]">
            <span className="text-[var(--color-accent)]">01</span>
            <span className="w-8 h-[1px] bg-[var(--color-line-strong)]" />
            <span>INTRODUCTION</span>
          </div>

          <h2 className="font-display text-[clamp(2.2rem,4.8vw,4.2rem)] text-[var(--color-accent)] leading-[0.88] max-w-[14ch]">
            I BUILD INTERACTIVE PRODUCTS THAT SHIP.
          </h2>

          <div className="font-body text-[14px] md:text-[15px] leading-[1.78] text-[color-mix(in_srgb,var(--color-accent)_72%,transparent)] flex flex-col gap-4 max-w-[58ch]">
            <p>
              I&apos;m <strong className="text-[var(--color-accent)] font-medium">{PROFILE.name}</strong>,
              a first-year Computer Science student at{' '}
              <strong className="text-[var(--color-accent)] font-medium">{PROFILE.school}, Bengaluru</strong>.
              My work lives at the intersection of 3D creative engineering, thoughtful UI architecture,
              and real-world software systems.
            </p>
            <p>
              Whether it&apos;s mapping <strong className="text-[var(--color-accent)] font-medium">186 verified Bihar hospitals</strong> inside
              Medinex, designing a clinical command cockpit in Medinex Console, sculpting a scroll-driven
              Three.js experience across <strong className="text-[var(--color-accent)] font-medium">428 cafés</strong> in CCD 3D Atlas,
              or shipping a snappy storefront in Crave Food Store — I focus on turning ideas into live,
              inspectable deployments on Vercel.
            </p>
          </div>

          <div className="flex flex-wrap gap-3 pt-2 text-[10px] tracking-[0.2em] uppercase">
            <a
              href={PROFILE.github}
              target="_blank"
              rel="noreferrer"
              className="inline-flex items-center gap-1.5 border border-[var(--color-line-strong)] px-4 py-2 rounded-[3px] text-[var(--color-accent)] hover:bg-[var(--color-accent)] hover:text-black transition-colors"
            >
              <span>GitHub ({PROFILE.handle})</span>
              <ArrowUpRight className="w-3.5 h-3.5" />
            </a>
            <a
              href={PROFILE.linkedin}
              target="_blank"
              rel="noreferrer"
              className="inline-flex items-center gap-1.5 border border-[var(--color-line)] px-4 py-2 rounded-[3px] text-[var(--color-muted)] hover:border-[var(--color-line-strong)] hover:text-[var(--color-accent)] transition-colors"
            >
              <span>LinkedIn</span>
              <ArrowUpRight className="w-3.5 h-3.5" />
            </a>
          </div>
        </div>

        {/* Viewfinder Framed Monochrome Studio Portrait */}
        <div className="lg:col-span-5 flex flex-col items-center lg:items-end">
          <div className="w-full max-w-[380px] flex flex-col gap-3">
            <div className="hud-corners-4 p-3 bg-[#050505] border border-[var(--color-line)]">
              <span className="corner tl" />
              <span className="corner tr" />
              <span className="corner bl" />
              <span className="corner br" />
              <div className="relative overflow-hidden aspect-[4/5] bg-black">
                <img
                  src="/images/pranay-about.png?v=2"
                  alt="Pranay Ranjan studio monochrome portrait"
                  className="w-full h-full object-cover object-top"
                />
                {/* Subtle viewfinder center hairline */}
                <div
                  aria-hidden="true"
                  className="absolute left-0 right-0 top-[54%] h-[1px] bg-[var(--color-accent)]/20 pointer-events-none"
                />
              </div>
            </div>
            <div className="flex items-center justify-between text-[9px] tracking-[0.26em] uppercase text-[var(--color-dim)] px-1">
              <span>PRANAY_RANJAN</span>
              <span>BENGALURU · IN</span>
            </div>
          </div>
        </div>
      </section>

      {/* 02 HOW I BUILD */}
      <section className="mb-24 md:mb-32">
        <div className="flex items-center gap-3 text-[10px] tracking-[0.28em] uppercase text-[var(--color-muted)] mb-10">
          <span className="text-[var(--color-accent)]">02</span>
          <span className="w-8 h-[1px] bg-[var(--color-line-strong)]" />
          <span>HOW I BUILD</span>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 border-t border-b border-[var(--color-line)] divide-y sm:divide-y-0 sm:divide-x divide-[var(--color-line)]">
          {PRINCIPLES.map((p) => (
            <div key={p.num} className="py-8 sm:px-6 first:sm:pl-0 last:sm:pr-0 flex flex-col gap-4">
              <span className="text-[10px] tracking-[0.24em] text-[var(--color-dim)]">{p.num}</span>
              <h3 className="font-display text-2xl text-[var(--color-accent)] leading-tight">
                {p.title}
              </h3>
              <p className="font-body text-[13px] leading-[1.68] text-[var(--color-muted)]">
                {p.body}
              </p>
            </div>
          ))}
        </div>
      </section>

      {/* 03 TOOLKIT */}
      <section className="mb-24 md:mb-28">
        <div className="flex items-center gap-3 text-[10px] tracking-[0.28em] uppercase text-[var(--color-muted)] mb-4">
          <span className="text-[var(--color-accent)]">03</span>
          <span className="w-8 h-[1px] bg-[var(--color-line-strong)]" />
          <span>TOOLKIT</span>
        </div>
        <h2 className="font-display text-[clamp(2rem,4.5vw,3.8rem)] heading-fade mb-12">
          A STACK CHOSEN FOR THE BUILD
        </h2>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
          {TOOLKIT_SECTORS.map((sector) => (
            <div
              key={sector.code}
              className="border border-[var(--color-line)] rounded-[4px] p-5 bg-black/55 hover:border-[var(--color-line-strong)] transition-colors flex flex-col gap-4"
            >
              <div className="flex items-center justify-between text-[9px] tracking-[0.24em] uppercase">
                <span className="text-[var(--color-dim)]">{sector.code}</span>
                <span className="w-1.5 h-1.5 rounded-full bg-[var(--color-accent)]/60" />
              </div>
              <h3 className="font-display text-xl text-[var(--color-accent)]">{sector.title}</h3>
              <ul className="flex flex-col gap-1.5 text-[11px] tracking-[0.06em] text-[var(--color-muted)]">
                {sector.items.map((item) => (
                  <li key={item} className="flex items-center gap-2">
                    <span className="w-1 h-1 bg-[var(--color-accent)]/45" />
                    <span>{item}</span>
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </div>
      </section>

      {/* 04 Next CTA */}
      <section className="border-t border-[var(--color-line)] pt-12 flex flex-col md:flex-row md:items-end justify-between gap-6">
        <div>
          <span className="text-[10px] tracking-[0.28em] uppercase text-[var(--color-dim)]">
            04 // NEXT
          </span>
          <h2 className="font-display text-[clamp(2rem,5vw,4.5rem)] text-[var(--color-accent)] mt-2">
            START A CONVERSATION
          </h2>
        </div>
        <div className="flex flex-wrap gap-3">
          <button
            type="button"
            onClick={() => onNavigate('projects')}
            className="inline-flex items-center gap-2 border border-[var(--color-line-strong)] px-5 py-3 rounded-[3px] text-[10px] tracking-[0.2em] uppercase text-[var(--color-accent)] hover:bg-[var(--color-accent)]/10 transition-colors"
          >
            <span>Explore Projects [04]</span>
            <ArrowUpRight className="w-3.5 h-3.5" />
          </button>
          <button
            type="button"
            onClick={() => onNavigate('contact')}
            className="inline-flex items-center gap-2 bg-[var(--color-accent)] text-black px-5 py-3 rounded-[3px] text-[10px] font-semibold tracking-[0.2em] uppercase hover:opacity-90 transition-opacity"
          >
            <span>Get In Touch</span>
            <ArrowUpRight className="w-3.5 h-3.5" />
          </button>
        </div>
      </section>
    </div>
  );
}
