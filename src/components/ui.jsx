import { useEffect, useRef, useState } from 'react';
import { ArrowUpRight } from 'lucide-react';

/** Fades children in once they scroll into view. `delay` staggers groups. */
export function Reveal({ as: Tag = 'div', delay = 0, variant = 'fade', className = '', children, ...rest }) {
  const ref = useRef(null);
  const [visible, setVisible] = useState(false);

  useEffect(() => {
    const el = ref.current;
    if (!el) return;
    if (!('IntersectionObserver' in window)) {
      setVisible(true);
      return;
    }
    const io = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          setVisible(true);
          io.disconnect();
        }
      },
      { rootMargin: '0px 0px -8% 0px', threshold: 0.05 }
    );
    io.observe(el);
    return () => io.disconnect();
  }, []);

  return (
    <Tag
      ref={ref}
      className={`${variant === 'tilt' ? 'tilt-in' : 'reveal'} ${visible ? 'is-visible' : ''} ${className}`}
      style={{ transitionDelay: `${delay}ms` }}
      {...rest}>
      {children}
    </Tag>
  );
}

// Intrinsic sizes of the screenshots, so the browser reserves space and nothing jumps.
const DIMS = {
  '/work/orthoclinic-dashboard.webp': [826, 415],
  '/work/orthoclinic-booking.webp': [826, 510],
  '/work/ledgered.webp': [894, 540],
  '/work/horizon.webp': [838, 560],
  '/work/ember-and-bun.webp': [880, 521],
  '/work/security-lab.webp': [878, 521],
  '/work/apa-shield.webp': [878, 560],
};

/** Real product screenshot inside a quiet browser frame. */
export function Frame({ src, alt, label, className = '', eager = false }) {
  return (
    <figure className={`frame ${className}`}>
      <div className="frame-bar" aria-hidden="true">
        <i />
        <i />
        <i />
        {label && <span className="ml-2 text-[10px] text-faint truncate">{label}</span>}
      </div>
      <img
        src={src}
        alt={alt}
        width={(DIMS[src] || [894, 521])[0]}
        height={(DIMS[src] || [894, 521])[1]}
        loading={eager ? 'eager' : 'lazy'}
        decoding="async"
        className="block w-full h-auto"
      />
    </figure>
  );
}

/** Numbered signpost for a section: number, name, then a line that draws across. */
export function SectionLabel({ index, title, className = '' }) {
  return (
    <Reveal className={`flex items-center gap-4 ${className}`}>
      <span className="text-xs tabular-nums opacity-60">{index}</span>
      <span className="text-[11px] font-semibold uppercase tracking-[0.18em]">{title}</span>
      <span className="relative flex-1 h-px" aria-hidden="true">
        <span className="draw-line absolute inset-0 bg-current opacity-20" />
      </span>
      <span className="crosshair" aria-hidden="true" />
    </Reveal>
  );
}

export function SectionHead({ index, eyebrow, title, lede, className = '' }) {
  return (
    <div className={className}>
      {index ? <SectionLabel index={index} title={eyebrow} className="mb-10 md:mb-14" /> : null}
      <Reveal className="max-w-3xl">
        {!index && eyebrow && <p className="eyebrow mb-4">{eyebrow}</p>}
        <h2 className="display text-4xl md:text-[56px] md:leading-[1.06]">{title}</h2>
        {lede && <p className="lede mt-5">{lede}</p>}
      </Reveal>
    </div>
  );
}

export function ExternalLink({ href, children, className = 'link-underline' }) {
  return (
    <a href={href} target="_blank" rel="noopener noreferrer" className={`${className} inline-flex items-center gap-1`}>
      {children}
      <ArrowUpRight size={14} aria-hidden="true" />
    </a>
  );
}

/** The drifting sunset sky behind heroes. */
export function Sky({ fadeTo = 'dusk' }) {
  return (
    <div
      className="sky"
      aria-hidden="true"
      style={fadeTo === 'bg' ? { background: 'rgb(var(--bg))' } : undefined}>
      <div className="blob b1" />
      <div className="blob b2" />
      <div className="blob b3" />
      <div className="absolute inset-0 grid-lines grid-fade text-ink" />
      {fadeTo === 'bg' && (
        <div className="absolute inset-x-0 bottom-0 h-1/2" style={{ background: 'linear-gradient(to bottom, transparent, rgb(var(--bg)))' }} />
      )}
    </div>
  );
}

/** Simple page header used by Services, About and Contact. */
export function PageHero({ eyebrow, title, lede }) {
  return (
    <section className="relative pt-36 md:pt-44 pb-20 md:pb-28 overflow-hidden">
      <Sky fadeTo="bg" />
      <div className="page relative">
        <p className="eyebrow mb-5 hero-in">{eyebrow}</p>
        <h1 className="display text-5xl md:text-7xl max-w-4xl hero-in" style={{ animationDelay: '80ms' }}>
          {title}
        </h1>
        {lede && (
          <p className="lede mt-6 max-w-2xl hero-in" style={{ animationDelay: '160ms' }}>
            {lede}
          </p>
        )}
      </div>
    </section>
  );
}

/** Tilts its child gently toward the cursor on devices with a mouse. */
export function HoverTilt({ children, className = '', max = 5 }) {
  const ref = useRef(null);
  const fine = typeof window !== 'undefined' && window.matchMedia?.('(hover: hover) and (pointer: fine)').matches;
  const reduced = typeof window !== 'undefined' && window.matchMedia?.('(prefers-reduced-motion: reduce)').matches;
  if (!fine || reduced) return <div className={className}>{children}</div>;
  const move = (e) => {
    const el = ref.current;
    const r = el.getBoundingClientRect();
    const x = (e.clientX - r.left) / r.width - 0.5;
    const y = (e.clientY - r.top) / r.height - 0.5;
    el.style.setProperty('--ry', `${(x * max).toFixed(2)}deg`);
    el.style.setProperty('--rx', `${(-y * max).toFixed(2)}deg`);
  };
  const leave = () => {
    ref.current.style.setProperty('--ry', '0deg');
    ref.current.style.setProperty('--rx', '0deg');
  };
  return (
    <div ref={ref} onMouseMove={move} onMouseLeave={leave} className={`hover-tilt ${className}`}>
      {children}
    </div>
  );
}

function useScrollProgress(ref, start = 1, end = 0.35) {
  // 0 when the element's top is at `start` of the viewport, 1 when it reaches `end`.
  const [p, setP] = useState(0);
  useEffect(() => {
    let raf = 0;
    const update = () => {
      raf = 0;
      const el = ref.current;
      if (!el) return;
      const r = el.getBoundingClientRect();
      const vh = window.innerHeight;
      const v = (vh * start - r.top) / (vh * (start - end));
      setP(Math.min(1, Math.max(0, v)));
    };
    const on = () => {
      if (!raf) raf = requestAnimationFrame(update);
    };
    update();
    window.addEventListener('scroll', on, { passive: true });
    window.addEventListener('resize', on);
    return () => {
      window.removeEventListener('scroll', on);
      window.removeEventListener('resize', on);
      cancelAnimationFrame(raf);
    };
  }, [ref, start, end]);
  return p;
}

/** A rounded panel that rises and widens into place as you scroll to it. */
export function Sheet({ as: Tag = 'section', className = '', children, ...rest }) {
  const ref = useRef(null);
  const p = useScrollProgress(ref, 1, 0.45);
  const e = 1 - Math.pow(1 - p, 3);
  return (
    <Tag
      ref={ref}
      className={`sheet grid-lines ${className}`}
      style={{ transform: `translateY(${(1 - e) * 60}px) scale(${0.94 + e * 0.06})` }}
      {...rest}>
      {children}
    </Tag>
  );
}

/** Hazel-style statement: each word fills from faint to ink as you scroll. */
export function RevealWords({ text, className = '' }) {
  const ref = useRef(null);
  const p = useScrollProgress(ref, 0.9, 0.3);
  const words = text.split(' ');
  return (
    <p ref={ref} className={`reveal-words ${className}`}>
      <span className="sr-only">{text}</span>
      <span aria-hidden="true">
        {words.map((w, i) => {
          const on = p * words.length > i;
          return (
            <span key={i} style={{ color: on ? 'rgb(var(--ink))' : 'rgb(var(--ink) / 0.16)' }}>
              {w}{' '}
            </span>
          );
        })}
      </span>
    </p>
  );
}
