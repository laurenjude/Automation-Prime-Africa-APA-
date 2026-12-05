import { useEffect, useRef, useState } from 'react';
import { ArrowUpRight } from 'lucide-react';

/** Fades children in once they scroll into view. `delay` staggers groups. */
export function Reveal({ as: Tag = 'div', delay = 0, className = '', children, ...rest }) {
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
      className={`reveal ${visible ? 'is-visible' : ''} ${className}`}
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

export function SectionHead({ eyebrow, title, lede, center = false, className = '' }) {
  return (
    <Reveal className={`${center ? 'text-center mx-auto' : ''} max-w-2xl ${className}`}>
      {eyebrow && <p className="eyebrow mb-4">{eyebrow}</p>}
      <h2 className="display text-4xl md:text-5xl">{title}</h2>
      {lede && <p className={`lede mt-5 ${center ? 'mx-auto' : ''}`}>{lede}</p>}
    </Reveal>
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

/** Simple page header used by Services, About and Contact. */
export function PageHero({ eyebrow, title, lede }) {
  return (
    <section className="pt-36 md:pt-44 pb-14 md:pb-20 border-b border-line">
      <div className="page">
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
