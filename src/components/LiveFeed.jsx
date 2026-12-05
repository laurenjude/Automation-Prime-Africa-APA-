import { useEffect, useRef, useState } from 'react';
import { PhoneCall, Sun, CalendarCheck, ShieldCheck, Wallet, Sunrise, Moon } from 'lucide-react';

// An illustrative night shift: what APA's systems handle while the owner sleeps.
const EVENTS = [
  { time: '11:42 PM', icon: PhoneCall, title: 'Missed call, restaurant', result: 'AI Concierge answered. Table for 4 booked, Saturday 8 PM.', tag: 'Booked' },
  { time: '12:15 AM', icon: Sun, title: 'Solar lead from Lekki', result: 'Savings estimate sent on WhatsApp in 8 seconds.', tag: 'Replied' },
  { time: '01:03 AM', icon: CalendarCheck, title: 'Patient wants to reschedule', result: 'New slot confirmed. Clinic diary updated.', tag: 'Updated' },
  { time: '03:27 AM', icon: ShieldCheck, title: 'Unusual login attempt', result: 'Blocked. Security team alerted, account locked.', tag: 'Blocked' },
  { time: '06:30 AM', icon: Wallet, title: 'School fee paid, ₦85,000', result: 'Receipt issued and logged with two signatures.', tag: 'Receipted' },
  { time: '07:00 AM', icon: Sunrise, title: 'Morning briefing', result: 'Overnight summary sent to the owner’s phone.', tag: 'Sent' },
];

const VISIBLE = 4;
const STEP_MS = 2600;

function usePrefersReducedMotion() {
  const [reduced, setReduced] = useState(
    () => typeof window !== 'undefined' && window.matchMedia?.('(prefers-reduced-motion: reduce)').matches
  );
  useEffect(() => {
    const mq = window.matchMedia?.('(prefers-reduced-motion: reduce)');
    if (!mq) return;
    const on = () => setReduced(mq.matches);
    mq.addEventListener?.('change', on);
    return () => mq.removeEventListener?.('change', on);
  }, []);
  return reduced;
}

export default function LiveFeed() {
  const reduced = usePrefersReducedMotion();
  // Each item: { id, event, done }
  const START = reduced ? VISIBLE : 3;
  const [items, setItems] = useState(() =>
    EVENTS.slice(0, START)
      .map((e, i) => ({ id: i, event: e, done: true }))
      .reverse()
  );
  const [handled, setHandled] = useState(START);
  const counter = useRef(START);
  const root = useRef(null);
  const [onScreen, setOnScreen] = useState(true);

  // Pause when scrolled away, so it never burns battery off-screen.
  useEffect(() => {
    const el = root.current;
    if (!el || !('IntersectionObserver' in window)) return;
    const io = new IntersectionObserver(([e]) => setOnScreen(e.isIntersecting), { threshold: 0.1 });
    io.observe(el);
    return () => io.disconnect();
  }, []);

  useEffect(() => {
    if (reduced || !onScreen) return;
    let doneTimer;
    const push = () => {
      const n = counter.current++;
      const event = EVENTS[n % EVENTS.length];
      setItems((prev) => [{ id: n, event, done: false }, ...prev].slice(0, VISIBLE));
      doneTimer = setTimeout(() => {
        setItems((prev) => prev.map((it) => (it.id === n ? { ...it, done: true } : it)));
        setHandled((h) => h + 1);
      }, 1100);
    };
    const iv = setInterval(push, STEP_MS);
    return () => {
      clearInterval(iv);
      clearTimeout(doneTimer);
    };
  }, [reduced, onScreen]);

  const now = items[0]?.event.time ?? '11:42 PM';

  return (
    <div ref={root} className="relative w-full max-w-[400px] mx-auto">
      <div className="feed-card card overflow-hidden">
        <div className="flex items-center justify-between px-5 py-4 border-b border-line">
          <div className="flex items-center gap-2.5">
            <span className="w-8 h-8 rounded-full bg-sunken flex items-center justify-center">
              <Moon size={15} aria-hidden="true" />
            </span>
            <div>
              <p className="text-sm font-semibold leading-tight">While you slept</p>
              <p className="text-xs text-muted tabular-nums" aria-hidden="true">
                {now}
              </p>
            </div>
          </div>
          <span className="inline-flex items-center gap-1.5 text-[11px] font-medium text-good">
            <span className="status-dot" aria-hidden="true" /> Live demo
          </span>
        </div>

        <ul className="relative h-[328px] overflow-hidden" aria-label="Example of tasks handled overnight">
          {items.map((it, i) => {
            const Icon = it.event.icon;
            return (
              <li
                key={it.id}
                className="feed-item absolute inset-x-0 px-5"
                style={{ top: `${i * 82}px`, opacity: i === VISIBLE - 1 ? 0.4 : 1 }}>
                <div className="flex gap-3 py-4 border-b border-line">
                  <span
                    className={`shrink-0 w-9 h-9 rounded-xl flex items-center justify-center border transition-colors duration-500 ${
                      it.done ? 'bg-good/10 border-good/30 text-good' : 'bg-sunken border-line text-muted'
                    }`}>
                    <Icon size={16} aria-hidden="true" />
                  </span>
                  <div className="min-w-0 flex-1">
                    <div className="flex items-center justify-between gap-2">
                      <p className="text-[13px] font-semibold truncate">{it.event.title}</p>
                      <span className="text-[10px] text-faint tabular-nums shrink-0">{it.event.time}</span>
                    </div>
                    <p className="text-xs text-muted mt-1 leading-snug line-clamp-2">
                      {it.done ? it.event.result : <span className="feed-working">Working on it</span>}
                    </p>
                  </div>
                  <span
                    className={`self-start mt-0.5 shrink-0 text-[10px] font-semibold rounded-full px-2 py-0.5 transition-all duration-500 ${
                      it.done ? 'bg-good/10 text-good scale-100' : 'bg-sunken text-faint scale-90'
                    }`}>
                    {it.done ? it.event.tag : '···'}
                  </span>
                </div>
              </li>
            );
          })}
        </ul>

        <div className="flex items-center justify-between px-5 py-3.5 bg-sunken/60 text-xs text-muted">
          <span>
            <span className="font-semibold text-ink tabular-nums">{handled}</span> {handled === 1 ? 'task' : 'tasks'} handled
          </span>
          <span>
            <span className="font-semibold text-ink">0</span> staff awake
          </span>
        </div>
      </div>
    </div>
  );
}
