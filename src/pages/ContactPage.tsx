import { useState, type FormEvent } from 'react';
import { ArrowRight, ArrowUpRight, Check, Copy } from 'lucide-react';
import { PROFILE } from '../data/projects';
import { useBengaluruTime, type PageRoute } from '../components/HudChrome';

interface ContactPageProps {
  onNavigate: (r: PageRoute) => void;
}

const TOPICS = [
  { code: '0x00', label: '3D / WEBGL' },
  { code: '0x01', label: 'WEB APP' },
  { code: '0x02', label: 'E-COMMERCE' },
  { code: '0x03', label: 'COLLABORATION' },
  { code: '0x04', label: 'OTHER' },
];

export function ContactPage({ onNavigate }: ContactPageProps) {
  const [name, setName] = useState('');
  const [email, setEmail] = useState('');
  const [topic, setTopic] = useState(TOPICS[0].label);
  const [message, setMessage] = useState('');
  const [sent, setSent] = useState(false);
  const [copied, setCopied] = useState(false);
  const timeStr = useBengaluruTime();

  const handleSubmit = (e: FormEvent) => {
    e.preventDefault();
    const subject = encodeURIComponent(`[Portfolio · ${topic}] Message from ${name || 'Visitor'}`);
    const body = encodeURIComponent(
      `Name: ${name}\nEmail: ${email}\nTopic: ${topic}\n\n${message}`
    );
    setSent(true);
    window.location.href = `mailto:${PROFILE.email}?subject=${subject}&body=${body}`;
  };

  const copyEmail = async () => {
    try {
      await navigator.clipboard.writeText(PROFILE.email);
      setCopied(true);
      window.setTimeout(() => setCopied(false), 1800);
    } catch {
      // ignore
    }
  };

  return (
    <div className="relative z-10 w-full min-h-screen px-6 sm:px-10 md:px-16 lg:px-24 pt-20 pb-24 view-enter">
      {/* Header */}
      <div className="flex flex-col gap-2 mb-10 md:mb-12 border-b border-[var(--color-line)] pb-6">
        <div className="flex items-center gap-2 text-[10px] tracking-[0.26em] uppercase text-[var(--color-dim)]">
          <button
            type="button"
            onClick={() => onNavigate('home')}
            className="hover:text-[var(--color-accent)] transition-colors"
          >
            HOME
          </button>
          <span>/</span>
          <span className="text-[var(--color-accent)]">CONTACT</span>
        </div>
        <span className="text-[10px] tracking-[0.28em] uppercase text-[var(--color-muted)] mt-2">
          [ TRANSMISSION_FORM ]
        </span>
        <h1 className="font-display text-[clamp(3rem,9vw,7.4rem)] heading-fade leading-[0.82]">
          SEND A MESSAGE
        </h1>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-12 gap-14 lg:gap-16">
        {/* Left Form */}
        <form onSubmit={handleSubmit} className="lg:col-span-8 flex flex-col gap-6">
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-8">
            <label className="flex flex-col gap-2.5">
              <span className="text-[9.5px] tracking-[0.26em] uppercase text-[var(--color-dim)]">
                01 YOUR NAME
              </span>
              <input
                type="text"
                required
                value={name}
                onChange={(e) => setName(e.target.value)}
                placeholder="Jane Doe"
                className="bg-transparent border-b border-[var(--color-line-strong)] focus:border-[var(--color-accent)] py-2.5 text-[14px] font-body text-[var(--color-accent)] placeholder:text-[var(--color-dim)] outline-none transition-colors"
              />
            </label>

            <label className="flex flex-col gap-2.5">
              <span className="text-[9.5px] tracking-[0.26em] uppercase text-[var(--color-dim)]">
                02 EMAIL ADDRESS
              </span>
              <input
                type="email"
                required
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                placeholder="you@domain.com"
                className="bg-transparent border-b border-[var(--color-line-strong)] focus:border-[var(--color-accent)] py-2.5 text-[14px] font-body text-[var(--color-accent)] placeholder:text-[var(--color-dim)] outline-none transition-colors"
              />
            </label>
          </div>

          {/* Hex-prefixed Pill Chips */}
          <div className="flex flex-col gap-3">
            <span className="text-[9.5px] tracking-[0.26em] uppercase text-[var(--color-dim)]">
              03 TOPIC
            </span>
            <div className="flex flex-wrap gap-2">
              {TOPICS.map((t) => {
                const active = topic === t.label;
                return (
                  <button
                    key={t.code}
                    type="button"
                    onClick={() => setTopic(t.label)}
                    className={`inline-flex items-center gap-2 px-3.5 py-2 rounded-full border text-[10px] tracking-[0.16em] uppercase transition-colors ${
                      active
                        ? 'bg-[var(--color-accent)] text-black border-[var(--color-accent)] font-medium'
                        : 'border-[var(--color-line)] text-[var(--color-muted)] hover:border-[var(--color-line-strong)] hover:text-[var(--color-accent)]'
                    }`}
                  >
                    <span className={active ? 'opacity-60' : 'text-[var(--color-dim)]'}>
                      {t.code}
                    </span>
                    <span>{t.label}</span>
                  </button>
                );
              })}
            </div>
          </div>

          {/* Message */}
          <label className="flex flex-col gap-2.5">
            <span className="text-[9.5px] tracking-[0.26em] uppercase text-[var(--color-dim)]">
              04 MESSAGE
            </span>
            <textarea
              required
              rows={4}
              value={message}
              onChange={(e) => setMessage(e.target.value)}
              placeholder="Tell me about your project, idea, or collaboration..."
              className="bg-transparent border-b border-[var(--color-line-strong)] focus:border-[var(--color-accent)] py-2.5 text-[14px] font-body text-[var(--color-accent)] placeholder:text-[var(--color-dim)] outline-none resize-none transition-colors"
            />
          </label>

          <div className="flex flex-wrap items-center gap-5 pt-2">
            <button
              type="submit"
              className="group inline-flex items-center gap-3 bg-[var(--color-accent)] text-black px-6 py-3 rounded-[3px] text-[10px] font-semibold tracking-[0.22em] uppercase hover:opacity-90 transition-opacity"
            >
              <span>SEND TRANSMISSION</span>
              <ArrowRight className="w-3.5 h-3.5 group-hover:translate-x-1 transition-transform" />
            </button>

            {sent && (
              <span className="text-[10px] tracking-[0.18em] uppercase text-[var(--color-muted)]">
                Draft opened in your mail client → {PROFILE.email}
              </span>
            )}
          </div>
        </form>

        {/* Right Direct Channels HUD */}
        <aside className="lg:col-span-4 flex flex-col gap-6 hud-corners p-6 bg-black/50 self-start">
          <div className="flex items-center gap-2.5 text-[9px] tracking-[0.26em] uppercase text-[var(--color-muted)]">
            <span>DIRECT_CHANNELS</span>
            <span className="dotted-fill" />
            <span className="text-[var(--color-accent)]">ONLINE</span>
          </div>

          <div className="flex flex-col gap-1.5">
            <span className="text-[9px] tracking-[0.22em] uppercase text-[var(--color-dim)]">
              EMAIL
            </span>
            <div className="flex items-center justify-between gap-2">
              <a
                href={`mailto:${PROFILE.email}`}
                className="font-body text-[13px] text-[var(--color-accent)] hover:underline underline-offset-4 break-all"
              >
                {PROFILE.email}
              </a>
              <button
                type="button"
                onClick={copyEmail}
                aria-label="Copy email address"
                className="p-1.5 border border-[var(--color-line)] rounded-[3px] text-[var(--color-muted)] hover:text-[var(--color-accent)] hover:border-[var(--color-line-strong)] shrink-0"
              >
                {copied ? <Check className="w-3.5 h-3.5" /> : <Copy className="w-3.5 h-3.5" />}
              </button>
            </div>
          </div>

          <div className="flex flex-col divide-y divide-[var(--color-line-soft)] border-t border-[var(--color-line)] pt-2">
            {[
              { label: 'GitHub', value: 'pranayM4', href: PROFILE.github },
              { label: 'LinkedIn', value: 'dev-pranay132807', href: PROFILE.linkedin },
              { label: 'Location', value: PROFILE.location },
              { label: 'Local Time', value: timeStr },
            ].map((row) => (
              <div key={row.label} className="flex items-center justify-between py-3 text-[10px] tracking-[0.16em]">
                <span className="uppercase text-[var(--color-dim)]">{row.label}</span>
                {row.href ? (
                  <a
                    href={row.href}
                    target="_blank"
                    rel="noreferrer"
                    className="inline-flex items-center gap-1 text-[var(--color-accent)] hover:underline underline-offset-4"
                  >
                    <span>{row.value}</span>
                    <ArrowUpRight className="w-3 h-3" />
                  </a>
                ) : (
                  <span className="text-[var(--color-accent)]">{row.value}</span>
                )}
              </div>
            ))}
          </div>
        </aside>
      </div>
    </div>
  );
}
