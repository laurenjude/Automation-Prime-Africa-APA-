import { Link } from 'react-router-dom';
import { NAV, SOCIALS, EMAIL_INFO, EMAIL_SUPPORT, CALENDLY } from '../data/site';

export default function Footer() {
  return (
    <footer className="mt-10 mx-3 md:mx-6 rounded-t-[36px] md:rounded-t-[48px] bg-sunken grid-lines overflow-hidden">
      <div className="page pt-16 md:pt-20">
        <div className="grid grid-cols-1 md:grid-cols-12 gap-12">
          <div className="md:col-span-5">
            <p className="inline-flex items-center gap-2.5 text-sm text-muted">
              <span className="status-dot" aria-hidden="true" />
              Taking on new projects
            </p>
            <p className="display text-3xl md:text-4xl mt-5 max-w-sm">
              Your operations, <em>automated</em> and protected.
            </p>
            <a href={CALENDLY} target="_blank" rel="noopener noreferrer" className="btn-primary mt-7">
              Book a free 30-minute call
            </a>
          </div>

          <div className="md:col-span-3 md:col-start-7">
            <p className="eyebrow mb-5">Pages</p>
            <ul className="flex flex-col gap-3">
              {NAV.map((l) => (
                <li key={l.path}>
                  <Link to={l.path} className="text-sm text-muted hover:text-ink transition-colors">
                    {l.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          <div className="md:col-span-3">
            <p className="eyebrow mb-5">Contact</p>
            <ul className="flex flex-col gap-3 text-sm">
              <li>
                <a href={`mailto:${EMAIL_INFO}`} className="text-muted hover:text-ink transition-colors break-all">
                  {EMAIL_INFO}
                </a>
              </li>
              <li>
                <a href={`mailto:${EMAIL_SUPPORT}`} className="text-muted hover:text-ink transition-colors break-all">
                  {EMAIL_SUPPORT}
                </a>
              </li>
              <li className="text-muted">Lagos, Nigeria</li>
            </ul>
            <ul className="flex flex-wrap gap-x-4 gap-y-2 mt-6 text-sm">
              {SOCIALS.map((s) => (
                <li key={s.label}>
                  <a href={s.href} target="_blank" rel="noopener noreferrer" className="link-underline text-sm">
                    {s.label}
                  </a>
                </li>
              ))}
            </ul>
          </div>
        </div>

        <div className="mt-16 pt-6 flex flex-col md:flex-row gap-2 justify-between text-xs text-faint">
          <p>© {new Date().getFullYear()} Automation Prime Africa. All rights reserved.</p>
          <p>Built in Lagos. Serving businesses across Africa and internationally.</p>
        </div>

        {/* Oversized wordmark as the footer's closing image */}
        <p
          aria-hidden="true"
          className="font-display text-ink/[0.08] leading-[0.82] tracking-[-0.045em] select-none mt-10 -mb-[0.1em]">
          <span className="block md:inline whitespace-nowrap" style={{ fontSize: 'clamp(54px, 7.3vw, 108px)' }}>
            Automation{' '}
          </span>
          <span className="block md:inline whitespace-nowrap" style={{ fontSize: 'clamp(54px, 7.3vw, 108px)' }}>
            Prime Africa
          </span>
        </p>
      </div>
    </footer>
  );
}
