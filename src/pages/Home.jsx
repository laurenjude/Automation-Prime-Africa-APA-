import { useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { ArrowRight, ShieldCheck } from 'lucide-react';
import { Reveal, Frame, SectionHead, ExternalLink } from '../components/ui';
import AnimatedCounter from '../components/AnimatedCounter';
import { INDUSTRIES, STATS, STEPS, TESTIMONIAL, CALENDLY } from '../data/site';

/* ── Hero ─────────────────────────────────────────────────────────── */

function Hero() {
  const navigate = useNavigate();
  const [idea, setIdea] = useState('');

  const submit = (e) => {
    e.preventDefault();
    navigate('/contact', { state: { message: idea.trim() } });
  };

  return (
    <section className="pt-32 md:pt-40 pb-16 md:pb-24">
      <div className="page grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-10 items-center">
        <div className="lg:col-span-6">
          <p className="eyebrow mb-6 hero-in">AI automation &amp; cybersecurity · Lagos</p>
          <h1
            className="display text-[44px] leading-[1.02] sm:text-6xl lg:text-[68px] hero-in"
            style={{ animationDelay: '80ms' }}>
            Missed calls. Lost leads. Unpaid fees. <em className="accent-em">Caught while you sleep.</em>
          </h1>
          <p className="lede mt-6 max-w-lg hero-in" style={{ animationDelay: '160ms' }}>
            AI automation and cybersecurity for African businesses. Built, tested and protected by one team.
          </p>

          <form
            onSubmit={submit}
            className="mt-9 max-w-lg card p-2 pl-5 flex items-center gap-2 shadow-[0_20px_40px_-30px_rgb(var(--ink)/0.5)] hero-in"
            style={{ animationDelay: '240ms' }}>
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
          <p className="mt-4 text-sm text-muted hero-in" style={{ animationDelay: '300ms' }}>
            Or <a href={CALENDLY} target="_blank" rel="noopener noreferrer" className="link-underline">book a free 30-minute call</a>.
          </p>
        </div>

        {/* Stage: real systems we have shipped */}
        <div className="lg:col-span-6 hero-in" style={{ animationDelay: '200ms' }}>
          <div className="relative rounded-[28px] bg-sunken p-5 sm:p-8 pb-24 sm:pb-28">
            <p className="inline-flex items-center gap-2 text-xs text-muted mb-4">
              <span className="status-dot" aria-hidden="true" />
              Real systems we’ve built, running today
            </p>
            <Frame
              src="/work/orthoclinic-dashboard.webp"
              alt="OrthoClinic Pro dashboard, a live clinic management system built by APA"
              label="OrthoClinic Pro · staff dashboard"
              eager
            />
            <div className="absolute -bottom-8 right-4 sm:right-8 w-[56%]">
              <Frame
                src="/work/ledgered.webp"
                alt="LedgerEd school finance platform"
                label="LedgerEd · school finance"
                eager
              />
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}

/* ── Proof strip ──────────────────────────────────────────────────── */

function Stats() {
  return (
    <section className="border-y border-line">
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

/* ── Industries (tabbed) ──────────────────────────────────────────── */

function Industries() {
  const [active, setActive] = useState(INDUSTRIES[0].key);
  const item = INDUSTRIES.find((i) => i.key === active);

  return (
    <section className="py-24 md:py-32">
      <div className="page">
        <SectionHead
          eyebrow="What we build"
          title={
            <>
              Built for the way your business <em>actually</em> runs.
            </>
          }
          lede="Every system starts from a real problem in a real industry. Pick yours."
        />

        <Reveal className="mt-12">
          <div
            role="tablist"
            aria-label="Industries"
            className="flex gap-2 overflow-x-auto no-scrollbar -mx-5 px-5 md:mx-0 md:px-0 md:flex-wrap">
            {INDUSTRIES.map((i) => (
              <button
                key={i.key}
                role="tab"
                id={`tab-${i.key}`}
                aria-selected={active === i.key}
                aria-controls={`panel-${i.key}`}
                onClick={() => setActive(i.key)}
                className={`shrink-0 rounded-full px-4 py-2 text-sm border transition-colors ${
                  active === i.key
                    ? 'bg-inverse text-on-inverse border-inverse'
                    : 'border-line text-muted hover:text-ink hover:border-ink'
                }`}>
                {i.tab}
              </button>
            ))}
          </div>
        </Reveal>

        <div
          key={item.key}
          role="tabpanel"
          id={`panel-${item.key}`}
          aria-labelledby={`tab-${item.key}`}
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
                Pricing &amp; details
              </Link>
            </div>
          </div>

          <div className="lg:col-span-7">
            <div className="rounded-[28px] bg-sunken p-5 sm:p-8">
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
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}

/* ── Case study (client proof) ────────────────────────────────────── */

function CaseStudy() {
  return (
    <section className="py-24 md:py-32 bg-surface border-y border-line">
      <div className="page grid grid-cols-1 lg:grid-cols-12 gap-12 items-center">
        <div className="lg:col-span-5 lg:order-2">
          <SectionHead
            eyebrow="Client story · Cardiff, UK"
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
                <p className="display text-xl italic">“{TESTIMONIAL.quote}”</p>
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

        <Reveal className="lg:col-span-7 lg:order-1">
          <div className="rounded-[28px] bg-sunken p-5 sm:p-8">
            <Frame src="/work/horizon.webp" alt="Horizon Interpreters website built by APA" label="horizoninterpreters.uk" />
          </div>
        </Reveal>
      </div>
    </section>
  );
}

/* ── Security band ────────────────────────────────────────────────── */

function SecurityBand() {
  return (
    <section className="bg-inverse text-on-inverse py-20 md:py-28">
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
            The same team runs the APA Security Lab, where companies train against real attack and defence scenarios.
          </p>
          <a
            href="https://apa-security-lab.vercel.app/login"
            target="_blank"
            rel="noopener noreferrer"
            className="mt-6 inline-flex items-center gap-1 font-medium underline underline-offset-4 decoration-current/30 hover:decoration-current">
            Visit the Security Lab <ArrowRight size={15} aria-hidden="true" />
          </a>
        </Reveal>
      </div>
    </section>
  );
}

/* ── Process ──────────────────────────────────────────────────────── */

function Process() {
  return (
    <section className="py-24 md:py-32">
      <div className="page">
        <SectionHead
          eyebrow="How we work"
          title={
            <>
              From first conversation to live system <em>in weeks.</em>
            </>
          }
        />
        <ol className="mt-14 grid grid-cols-1 md:grid-cols-5 border-t border-line">
          {STEPS.map((s, i) => (
            <Reveal
              as="li"
              key={s.title}
              delay={i * 90}
              className={`pt-6 pb-8 md:pr-6 ${i > 0 ? 'md:pl-6 md:border-l border-line' : ''} border-b md:border-b-0 border-line`}>
              <span className="text-xs text-faint tabular-nums">0{i + 1}</span>
              <h3 className="display text-2xl mt-3">{s.title}</h3>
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
        <Reveal className="rounded-[32px] bg-sunken px-6 py-16 md:px-16 md:py-24 text-center">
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
              See services &amp; pricing
            </Link>
          </div>
        </Reveal>
      </div>
    </section>
  );
}

export default function Home() {
  return (
    <>
      <Hero />
      <Stats />
      <Industries />
      <CaseStudy />
      <SecurityBand />
      <Process />
      <Closing />
    </>
  );
}
