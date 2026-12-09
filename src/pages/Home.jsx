import { useState } from 'react';
import { useSEO } from '../seo';
import LiveFeed from '../components/LiveFeed';
import NightShift from '../components/NightShift';
import { Link, useNavigate } from 'react-router-dom';
import { ArrowRight, ShieldCheck, Check } from 'lucide-react';
import { Reveal, Frame, SectionHead, SectionLabel, ExternalLink, HoverTilt, Sky, Sheet, RevealWords } from '../components/ui';
import ProcessArt from '../components/ProcessArt';
import AnimatedCounter from '../components/AnimatedCounter';
import { INDUSTRIES, STATS, STEPS, TESTIMONIAL, CALENDLY } from '../data/site';

/* ── Hero ─────────────────────────────────────────────────────────── */

const ORBIT = ['Calls', 'WhatsApp', 'Bookings', 'Invoices', 'Leads', 'Reminders', 'Payroll', 'Security'];

function Hero() {
  const navigate = useNavigate();
  const [idea, setIdea] = useState('');

  const submit = (e) => {
    e.preventDefault();
    navigate('/contact', { state: { message: idea.trim() } });
  };

  return (
    <section className="relative pt-32 md:pt-40 pb-24 md:pb-36 overflow-hidden">
      <Sky />
      <div className="page relative grid grid-cols-1 lg:grid-cols-12 gap-14 lg:gap-8 items-center">
        <div className="lg:col-span-6 relative z-10">
          {/* One problem at a time gets struck out and handled */}
          <p className="hero-in inline-flex items-center gap-3 rounded-full bg-surface/80 backdrop-blur border border-line pl-3 pr-2 py-1.5 text-sm shadow-sm">
            <span className="status-dot" aria-hidden="true" />
            <span className="cycler text-muted" aria-label="Missed calls, lost leads and unpaid fees, handled">
              <span className="p" style={{ '--d': '0s' }}>Missed call</span>
              <span className="p" style={{ '--d': '2.5s' }}>Lost lead</span>
              <span className="p" style={{ '--d': '5s' }}>Unpaid fee</span>
            </span>
            <span className="cycler-ok inline-flex items-center gap-1 rounded-full bg-good/10 text-good text-xs font-semibold px-2 py-0.5" aria-hidden="true">
              <Check size={12} /> Handled
            </span>
          </p>
          <h1
            className="display mt-7 text-[64px] leading-[0.95] sm:text-[88px] lg:text-[104px] tracking-[-0.035em] hero-in"
            style={{ animationDelay: '120ms' }}>
            Caught while you <em className="accent-em">sleep.</em>
          </h1>
          <p className="lede mt-6 max-w-md hero-in" style={{ animationDelay: '240ms' }}>
            AI automation and cybersecurity for African businesses.
          </p>

          <form
            onSubmit={submit}
            className="mt-9 max-w-lg card p-2 pl-5 flex items-center gap-2 shadow-[0_20px_40px_-30px_rgb(var(--ink)/0.5)] hero-in"
            style={{ animationDelay: '340ms' }}>
            <label htmlFor="idea" className="sr-only">
              What would you like to automate?
            </label>
            <input
              id="idea"
              value={idea}
              onChange={(e) => setIdea(e.target.value)}
              placeholder="What eats your team’s week?"
              className="flex-1 min-w-0 bg-transparent outline-none text-[15px] text-ink placeholder:text-faint py-2"
            />
            <button type="submit" className="btn-primary px-4 sm:px-5">
              <span className="hidden sm:inline">Start here</span>
              <ArrowRight size={16} aria-hidden="true" />
            </button>
          </form>
          <p className="mt-4 text-sm text-muted hero-in" style={{ animationDelay: '420ms' }}>
            Or <a href={CALENDLY} target="_blank" rel="noopener noreferrer" className="link-underline">book a free 30-minute call</a>.
          </p>
        </div>

        {/* A night shift, handled: the systems at work */}
        <div className="lg:col-span-6 relative flex justify-center pt-16 pb-12 sm:pt-20 sm:pb-0 lg:pt-0 hero-in" style={{ animationDelay: '0.3s' }}>
          <div className="block lg:hidden xl:block orbit [--size:560px] sm:[--size:600px] xl:[--size:680px]" aria-hidden="true">
            {ORBIT.map((label, i) => (
              <span key={label} className="orbit-chip" style={{ '--a': `${(360 / ORBIT.length) * i}deg` }}>
                <span className="items-center gap-1.5 rounded-full border border-line bg-surface px-3 py-1.5 text-xs font-medium text-muted shadow-sm whitespace-nowrap">
                  <span className="w-1.5 h-1.5 rounded-full bg-good" />
                  {label}
                </span>
              </span>
            ))}
          </div>
          <div className="block orbit [--size:420px] sm:[--size:440px] lg:[--size:460px] xl:[--size:520px]" style={{ animationDuration: '90s', animationDirection: 'reverse', opacity: 0.6 }} aria-hidden="true" />
          <div className="relative z-10 w-full">
            <LiveFeed />
          </div>
        </div>
      </div>
    </section>
  );
}

/* ── Moving strip of what we automate ─────────────────────────────── */

const STRIP = [
  'Clinic bookings', 'School fees', 'Restaurant calls', 'Interpreter jobs', 'Legal deadlines',
  'Solar leads', 'Security training', 'Invoices', 'WhatsApp replies', 'Morning briefings',
];

function Strip() {
  const row = [...STRIP, ...STRIP];
  return (
    <div className="marquee-wrap overflow-hidden py-10 md:py-14" aria-hidden="true">
      <div className="marquee">
        {row.map((t, i) => (
          <span key={i} className="flex items-center font-display text-2xl md:text-3xl text-muted whitespace-nowrap px-6">
            {t}
            <span className="ml-12 w-1.5 h-1.5 rounded-full bg-accent/70" />
          </span>
        ))}
      </div>
    </div>
  );
}

/* ── Proof strip ──────────────────────────────────────────────────── */

function Stats() {
  return (
    <section className="pt-6">
      <div className="page">
        <SectionLabel index="02" title="Proof, in numbers" className="mb-4" />
      </div>
      <div className="page grid grid-cols-2 md:grid-cols-4">
        {STATS.map((s, i) => (
          <Reveal
            key={s.label}
            delay={i * 80}
            className={`py-10 md:py-12 border-line ${i % 2 ? 'border-l pl-5 md:pl-8' : 'pr-5'} ${
              i === 2 ? 'md:border-l md:pl-8' : ''
            } ${i < 2 ? 'border-b md:border-b-0' : ''}`}>
            <p className="display text-5xl md:text-6xl">
              <AnimatedCounter target={s.value} suffix={s.suffix} />
            </p>
            <p className="text-sm text-muted mt-3 max-w-[16ch]">{s.label}</p>
          </Reveal>
        ))}
      </div>
    </section>
  );
}

/* ── Statement that fills in as you scroll ──────────────────────────── */

function Manifesto() {
  return (
    <section className="pt-24 pb-4 md:pt-36 md:pb-10">
      <div className="page">
        <SectionLabel index="03" title="Why we exist" className="mb-12 md:mb-16" />
        <RevealWords
          className="display text-[34px] leading-[1.15] md:text-6xl md:leading-[1.08] max-w-5xl"
          text="Across Africa, businesses still run on paper, WhatsApp and memory. We build the systems that run them instead, and we keep those systems safe."
        />
      </div>
    </section>
  );
}

/* ── Industries (tabbed) ──────────────────────────────────────────── */

const TAB_MS = 7000;

function Chip({ src, r }) {
  return (
    <span className="inline-chip" style={{ '--r': r }} aria-hidden="true">
      <img src={src} alt="" loading="lazy" />
    </span>
  );
}

function Industries() {
  const [active, setActive] = useState(INDUSTRIES[0].key);
  const [auto, setAuto] = useState(true);
  const [hovering, setHovering] = useState(false);
  const item = INDUSTRIES.find((i) => i.key === active);

  const next = () => {
    const idx = INDUSTRIES.findIndex((i) => i.key === active);
    setActive(INDUSTRIES[(idx + 1) % INDUSTRIES.length].key);
  };

  return (
    <section className="py-24 md:py-32">
      <div className="page">
        <SectionLabel index="04" title="What we build" className="mb-10 md:mb-14" />
        <Reveal className="max-w-3xl">
          <h2 className="display text-4xl md:text-[56px] leading-[1.08]">
            Built for clinics <Chip src="/work/orthoclinic-booking.webp" r="-5deg" />, schools{' '}
            <Chip src="/work/ledgered.webp" r="4deg" /> and restaurants <Chip src="/work/ember-and-bun.webp" r="-3deg" />{' '}
            that can’t afford to <em>sleep.</em>
          </h2>
          <p className="lede mt-5">Every system starts from a real problem in a real industry. Pick yours.</p>
        </Reveal>

        <Reveal className="mt-12">
          <div
            role="tablist"
            aria-label="Industries"
            className={`flex gap-2 overflow-x-auto no-scrollbar -mx-5 px-5 md:mx-0 md:px-0 md:flex-wrap ${hovering ? 'tabs-paused' : ''}`}>
            {INDUSTRIES.map((i) => (
              <button
                key={i.key}
                role="tab"
                id={`tab-${i.key}`}
                aria-selected={active === i.key}
                aria-controls={`panel-${i.key}`}
                onClick={() => {
                  setActive(i.key);
                  setAuto(false);
                }}
                className={`relative overflow-hidden shrink-0 rounded-full px-4 py-2 text-sm border transition-colors ${
                  active === i.key
                    ? 'bg-inverse text-on-inverse border-inverse'
                    : 'border-line text-muted hover:text-ink hover:border-ink'
                }`}>
                {auto && active === i.key && (
                  <span key={active} className="tab-progress" style={{ '--dur': `${TAB_MS}ms` }} onAnimationEnd={next} aria-hidden="true" />
                )}
                <span className="relative">{i.tab}</span>
              </button>
            ))}
          </div>
        </Reveal>

        <div
          key={item.key}
          role="tabpanel"
          id={`panel-${item.key}`}
          aria-labelledby={`tab-${item.key}`}
          onMouseEnter={() => setHovering(true)}
          onMouseLeave={() => setHovering(false)}
          className="mt-10 grid grid-cols-1 lg:grid-cols-12 gap-10 items-center hero-in"
          style={{ animationDuration: '0.5s' }}>
          <div className="lg:col-span-5">
            <p className="eyebrow">The problem</p>
            <p className="display text-2xl md:text-3xl mt-3 leading-snug">{item.pain}</p>
            <p className="eyebrow mt-9">What we build</p>
            <h3 className="text-lg font-semibold mt-2">{item.system}</h3>
            <p className="text-muted mt-2 leading-relaxed">{item.what}</p>
            <p className="mt-6 inline-flex items-center gap-2 text-sm font-medium">
              <span className="w-1.5 h-1.5 rounded-full bg-accent" aria-hidden="true" />
              {item.proof}
            </p>
            <div className="mt-7 flex flex-wrap gap-x-6 gap-y-3">
              {item.links.map((l) => (
                <ExternalLink key={l.href} href={l.href}>
                  {l.label}
                </ExternalLink>
              ))}
              <Link to="/services" className="link-underline">
                How it works
              </Link>
            </div>
          </div>

          <div className="lg:col-span-7">
            <HoverTilt className="rounded-[28px] bg-sunken p-5 sm:p-8">
              {item.image ? (
                <Frame src={item.image} alt={item.imageAlt} label={item.system} />
              ) : (
                <div className="frame">
                  <div className="frame-bar" aria-hidden="true">
                    <i />
                    <i />
                    <i />
                  </div>
                  <div className="p-8 md:p-12 min-h-[260px] flex flex-col justify-center">
                    <p className="eyebrow">{item.tab}</p>
                    <p className="display text-3xl md:text-4xl mt-3">{item.system}</p>
                    <p className="text-muted mt-4 max-w-md">{item.proof}. Live demo available on request.</p>
                    <Link to="/contact" className="btn-ghost mt-7 self-start">
                      Request a demo
                    </Link>
                  </div>
                </div>
              )}
            </HoverTilt>
          </div>
        </div>
      </div>
    </section>
  );
}

/* ── Case study (client proof) ────────────────────────────────────── */

function CaseStudy() {
  return (
    <Sheet className="mx-3 md:mx-6 rounded-[36px] md:rounded-[48px] bg-sunken py-20 md:py-28">
      <div className="page">
        <SectionLabel index="05" title="Client story" className="mb-12 md:mb-16" />
      </div>
      <div className="page grid grid-cols-1 lg:grid-cols-12 gap-12 items-center">
        <div className="lg:col-span-5 lg:order-2">
          <SectionHead
            eyebrow="Horizon Interpreters · Cardiff, UK"
            title={
              <>
                One inbox, 47 languages, <em>now on autopilot.</em>
              </>
            }
          />
          <Reveal delay={100}>
            <p className="text-muted mt-6 leading-relaxed">
              Horizon Interpreters connects clients with interpreters across 47 languages. Before APA, every booking,
              assignment and invoice ran through email. We built their website, booking flow and three n8n workflows,
              delivered as a paid project from first proposal to live launch.
            </p>
            <dl className="mt-8 grid grid-cols-3 gap-4 border-t border-line pt-6">
              <div>
                <dt className="text-xs text-muted">Workflows</dt>
                <dd className="display text-3xl mt-1">3</dd>
              </div>
              <div>
                <dt className="text-xs text-muted">Languages</dt>
                <dd className="display text-3xl mt-1">47</dd>
              </div>
              <div>
                <dt className="text-xs text-muted">Status</dt>
                <dd className="mt-2 inline-flex items-center gap-2 text-sm font-medium">
                  <span className="status-dot" aria-hidden="true" />
                  Live
                </dd>
              </div>
            </dl>

            {TESTIMONIAL.quote && (
              <blockquote className="mt-8 border-l-2 border-accent pl-5">
                <p className="display text-xl">“{TESTIMONIAL.quote}”</p>
                <footer className="mt-3 text-sm text-muted">
                  {TESTIMONIAL.name}, {TESTIMONIAL.role}
                </footer>
              </blockquote>
            )}

            <div className="mt-8 flex flex-wrap gap-x-6 gap-y-3">
              <ExternalLink href="https://horizoninterpreters.uk">Visit the live site</ExternalLink>
            </div>
          </Reveal>
        </div>

        <Reveal variant="tilt" className="lg:col-span-7 lg:order-1">
          <div className="rounded-[28px] bg-surface p-5 sm:p-8">
            <Frame src="/work/horizon.webp" alt="Horizon Interpreters website built by APA" label="horizoninterpreters.uk" />
          </div>
        </Reveal>
      </div>
    </Sheet>
  );
}

/* ── Security band ────────────────────────────────────────────────── */

const SECURITY_TOOLS = [
  {
    name: 'APA Shield',
    kind: 'Check your exposure',
    desc: 'Four checks from one dashboard, plus monitoring for your own email addresses and domains with the alerts you choose.',
    checks: ['Email Scan', 'Domain Scan', 'Link Verification', 'Full Scan'],
    image: '/work/apa-shield.webp',
    alt: 'APA Shield dashboard with Email Scan, Domain Scan, Link Verification and Full Scan',
    href: 'https://apa-shield.vercel.app/',
    cta: 'Try APA Shield',
  },
  {
    name: 'APA Security Lab',
    kind: 'Train your people',
    desc: 'Guided attack and defence scenarios that let teams practise in a safe environment and track their progress.',
    image: '/work/security-lab.webp',
    alt: 'APA Security Lab sign-in page',
    href: 'https://apa-security-lab.vercel.app/login',
    cta: 'Visit the Security Lab',
  },
];

function SecurityBand() {
  return (
    <Sheet className="mx-3 md:mx-6 mt-6 rounded-[36px] md:rounded-[48px] bg-inverse text-on-inverse py-20 md:py-28 overflow-hidden">
      <div className="page">
        <SectionLabel index="06" title="Security" className="mb-12 md:mb-16" />
      </div>
      <div className="page grid grid-cols-1 md:grid-cols-12 gap-10 items-end">
        <Reveal className="md:col-span-7">
          <p className="text-[11px] font-semibold uppercase tracking-[0.18em] opacity-60 mb-5 inline-flex items-center gap-2">
            <ShieldCheck size={14} aria-hidden="true" /> Automate it, then protect it
          </p>
          <h2 className="font-display text-4xl md:text-5xl leading-[1.05] tracking-[-0.02em]">
            Built by automation engineers, with a cybersecurity team in the same room.
          </h2>
        </Reveal>
        <Reveal delay={120} className="md:col-span-4 md:col-start-9">
          <p className="opacity-70 leading-relaxed">
            Our cybersecurity team has built two tools you can use today: one that checks your exposure, and one that
            trains your people.
          </p>
        </Reveal>
      </div>

      <div className="page mt-14 grid grid-cols-1 lg:grid-cols-2 gap-5">
        {SECURITY_TOOLS.map((t, i) => (
          <Reveal
            key={t.name}
            delay={i * 120}
            className="rounded-[28px] border border-on-inverse/15 bg-on-inverse/[0.04] p-5 sm:p-7 flex flex-col">
            <Frame src={t.image} alt={t.alt} label={t.name} />
            <p className="mt-7 text-[11px] font-semibold uppercase tracking-[0.18em] opacity-60">{t.kind}</p>
            <h3 className="font-display text-3xl mt-2 tracking-[-0.02em]">{t.name}</h3>
            <p className="opacity-70 leading-relaxed mt-3">{t.desc}</p>
            {t.checks && (
              <ul className="mt-5 flex flex-wrap gap-2">
                {t.checks.map((c) => (
                  <li key={c} className="rounded-full border border-on-inverse/20 px-3 py-1 text-xs opacity-80">
                    {c}
                  </li>
                ))}
              </ul>
            )}
            <a
              href={t.href}
              target="_blank"
              rel="noopener noreferrer"
              className="mt-auto pt-7 inline-flex items-center gap-1 font-medium underline underline-offset-4 decoration-current/30 hover:decoration-current self-start">
              {t.cta} <ArrowRight size={15} aria-hidden="true" />
            </a>
          </Reveal>
        ))}
      </div>
    </Sheet>
  );
}

/* ── Process ──────────────────────────────────────────────────────── */

function Process() {
  return (
    <section className="py-24 md:py-32">
      <div className="page">
        <SectionHead
          index="07"
          eyebrow="How we work"
          title={
            <>
              From first conversation to live system <em>in weeks.</em>
            </>
          }
        />
        <Reveal className="mt-14 relative h-px">
          <div className="draw-line h-px bg-ink/30" />
          <span className="travel" aria-hidden="true" />
        </Reveal>
        <ol className="grid grid-cols-1 md:grid-cols-5">
          {STEPS.map((s, i) => (
            <Reveal
              as="li"
              key={s.title}
              delay={i * 90}
              className={`pt-6 pb-8 md:pr-6 ${i > 0 ? 'md:pl-6 md:border-l border-line' : ''} border-b md:border-b-0 border-line`}>
              <span className="text-xs text-faint tabular-nums">0{i + 1}</span>
              <ProcessArt step={i} />
              <h3 className="display text-2xl mt-2">{s.title}</h3>
              <p className="text-sm text-muted mt-3 leading-relaxed">{s.desc}</p>
            </Reveal>
          ))}
        </ol>
      </div>
    </section>
  );
}

/* ── Closing CTA ──────────────────────────────────────────────────── */

function Closing() {
  return (
    <section className="pb-24 md:pb-32">
      <div className="page">
        <SectionLabel index="08" title="Let’s talk" className="mb-10 md:mb-14" />
        <Reveal className="rounded-[32px] bg-sunken grid-lines px-6 py-16 md:px-16 md:py-24 text-center">
          <h2 className="display text-4xl md:text-6xl max-w-3xl mx-auto">
            Tell us what eats your team’s week. <em>We’ll show you what it costs.</em>
          </h2>
          <p className="lede mt-6 max-w-xl mx-auto">
            A free 30-minute call. We’ll find where automation saves you time and money, and tell you honestly if it
            doesn’t.
          </p>
          <div className="mt-9 flex flex-col sm:flex-row gap-3 justify-center">
            <a href={CALENDLY} target="_blank" rel="noopener noreferrer" className="btn-primary px-7 py-3.5">
              Book a free call
            </a>
            <Link to="/services" className="btn-ghost px-7 py-3.5">
              See our services
            </Link>
          </div>
        </Reveal>
      </div>
    </section>
  );
}

export default function Home() {
  useSEO('/');
  return (
    <>
      <Hero />
      <NightShift />
      <Strip />
      <Stats />
      <Manifesto />
      <Industries />
      <CaseStudy />
      <SecurityBand />
      <Process />
      <Closing />
    </>
  );
}
