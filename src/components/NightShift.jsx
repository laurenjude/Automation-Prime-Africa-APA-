import { useEffect, useMemo, useRef, useState } from 'react';
import { CalendarCheck, Languages, Sun, ShieldCheck, Wallet, Coffee } from 'lucide-react';

/*
  Scroll story in the spirit of Gaia: the section pins, the sky moves from
  evening to night to dawn, a clock runs, and each overnight problem lifts
  out of the owner's phone as a handled card.
*/

const STEPS = [
  { min: 21 * 60 + 14, icon: CalendarCheck, who: 'Clinic', problem: 'A patient books a consultation from her bed.', done: 'Booked for 9 AM. Reminder set for 7 AM.', tag: 'Booked' },
  { min: 23 * 60 + 5, icon: Languages, who: 'Interpreting', problem: 'A Cardiff hospital needs a Swahili interpreter.', done: 'Interpreter matched. Job sent on Telegram.', tag: 'Assigned' },
  { min: 25 * 60 + 30, icon: Sun, who: 'Solar', problem: 'A new lead fills your quote form.', done: 'Savings estimate sent on WhatsApp in 8 seconds.', tag: 'Replied' },
  { min: 27 * 60 + 27, icon: ShieldCheck, who: 'Security', problem: 'Someone tries 40 passwords on a staff login.', done: 'Blocked. Security team alerted.', tag: 'Blocked' },
  { min: 30 * 60 + 30, icon: Wallet, who: 'School', problem: 'A parent pays ₦85,000 in school fees.', done: 'Receipt issued. Proprietor notified.', tag: 'Receipted' },
  { min: 31 * 60, icon: Coffee, who: 'Morning', problem: 'You wake up.', done: '5 things handled overnight. 0 staff awake.', tag: 'Briefing' },
];

const START_MIN = 20 * 60 + 30; // 8:30 PM, so the story opens before the first event
const END_MIN = 31 * 60 + 15; // 7:15 AM next day

// Sky colours across the night (r,g,b) at time stops (minutes from 9 PM)
const SKY = [
  [0, [233, 214, 187]], // evening
  [120, [60, 58, 70]], // late evening
  [240, [20, 21, 29]], // midnight
  [450, [22, 24, 34]], // deep night
  [540, [120, 96, 92]], // first light
  [610, [240, 226, 203]], // morning
];

const lerp = (a, b, t) => a + (b - a) * t;
const clamp = (v, a = 0, b = 1) => Math.min(b, Math.max(a, v));

// The night starts in the hero's sunset colour and ends in the page colour, per theme.
function skyFor(theme) {
  const dark = theme === 'dark';
  const sky = SKY.map(([t, c]) => [t, c]);
  sky[0] = [0, dark ? [30, 26, 30] : [240, 220, 200]];
  sky.push([640, dark ? [18, 17, 15] : [251, 250, 247]]);
  return sky;
}

function skyAt(m, SKY) {
  const t = m - START_MIN;
  for (let i = 0; i < SKY.length - 1; i++) {
    const [t0, c0] = SKY[i];
    const [t1, c1] = SKY[i + 1];
    if (t <= t1) {
      const k = clamp((t - t0) / (t1 - t0));
      return c0.map((v, j) => Math.round(lerp(v, c1[j], k)));
    }
  }
  return SKY[SKY.length - 1][1];
}

function fmt(m) {
  const mm = Math.floor(m) % (24 * 60);
  let h = Math.floor(mm / 60);
  const min = Math.floor(mm % 60);
  const ap = h >= 12 ? 'PM' : 'AM';
  h = h % 12 || 12;
  return { hm: `${h}:${String(min).padStart(2, '0')}`, ap };
}

export default function NightShift() {
  const sectionRef = useRef(null);
  const stageRef = useRef(null);
  const clockRef = useRef(null);
  const ampmRef = useRef(null);
  const moonRef = useRef(null);
  const starsRef = useRef(null);
  const dawnRef = useRef(null);
  const [step, setStep] = useState(-1);

  const stars = useMemo(
    () =>
      Array.from({ length: 46 }, (_, i) => ({
        x: (i * 73.13) % 100,
        y: (i * 37.71) % 62,
        s: 1 + ((i * 13) % 3) * 0.6,
        d: (i % 7) * 0.45,
      })),
    []
  );

  useEffect(() => {
    let raf = 0;
    const update = () => {
      raf = 0;
      const el = sectionRef.current;
      if (!el) return;
      const r = el.getBoundingClientRect();
      const total = el.offsetHeight - window.innerHeight;
      const p = clamp(-r.top / total);
      const m = lerp(START_MIN, END_MIN, p);

      // Sky and text colour
      const [R, G, B] = skyAt(m, skyFor(document.documentElement.dataset.theme));
      const lum = (0.299 * R + 0.587 * G + 0.114 * B) / 255;
      const dark = lum < 0.5;
      const stage = stageRef.current;
      stage.style.backgroundColor = `rgb(${R} ${G} ${B})`;
      stage.dataset.sky = dark ? 'night' : 'day';
      // Let the menu bar go dark while it sits over the night sky
      const over = r.top <= 80 && r.bottom >= 80;
      if (over && dark) document.documentElement.dataset.nav = 'night';
      else delete document.documentElement.dataset.nav;

      // Clock
      const t = fmt(m);
      clockRef.current.textContent = t.hm;
      ampmRef.current.textContent = t.ap;

      // Moon arcs across, stars fade with darkness, dawn rises at the end
      const night = clamp((0.62 - lum) / 0.45);
      moonRef.current.style.transform = `translate(${lerp(-8, 104, p)}vw, ${Math.sin(p * Math.PI) * (window.innerWidth < 1024 ? -3 : -8)}vh)`;
      moonRef.current.style.opacity = String(night);
      starsRef.current.style.opacity = String(night);
      dawnRef.current.style.opacity = String(clamp((p - 0.7) / 0.15) * clamp((1 - p) / 0.1));

      // Which event is showing
      let s = -1;
      STEPS.forEach((st, i) => {
        if (m >= st.min - 4) s = i;
      });
      setStep(s);
    };
    const onScroll = () => {
      if (!raf) raf = requestAnimationFrame(update);
    };
    update();
    window.addEventListener('scroll', onScroll, { passive: true });
    window.addEventListener('resize', onScroll);
    return () => {
      window.removeEventListener('scroll', onScroll);
      window.removeEventListener('resize', onScroll);
      cancelAnimationFrame(raf);
      delete document.documentElement.dataset.nav;
    };
  }, []);

  const current = STEPS[step];
  const history = STEPS.slice(0, Math.max(0, step)).reverse();

  return (
    <section ref={sectionRef} className="relative" style={{ height: `${STEPS.length * 85 + 100}vh` }} aria-label="A night shift with APA">
      <div ref={stageRef} className="night-stage grid-lines sticky top-0 h-[100svh] overflow-hidden" data-sky="day">
        {/* Sky */}
        <div ref={starsRef} className="absolute inset-0 pointer-events-none" style={{ opacity: 0 }} aria-hidden="true">
          {stars.map((s, i) => (
            <span
              key={i}
              className="star"
              style={{ left: `${s.x}%`, top: `${s.y}%`, width: s.s, height: s.s, animationDelay: `${s.d}s` }}
            />
          ))}
        </div>
        <div ref={moonRef} className="moon" aria-hidden="true" />
        <div ref={dawnRef} className="dawn" aria-hidden="true" />

        <div className="page relative h-full grid grid-cols-1 lg:grid-cols-12 gap-6 lg:gap-10 content-center items-center pt-20 pb-8">
          {/* Story text */}
          <div className="lg:col-span-6 night-text">
            <p className="eyebrow night-dim"><span className="tabular-nums mr-3 opacity-70">01</span>A night shift with APA</p>
            <p className="font-display mt-3 lg:mt-6 leading-none tracking-[-0.03em] tabular-nums" aria-hidden="true">
              <span ref={clockRef} className="text-[64px] sm:text-[96px] lg:text-[140px]">
                8:30
              </span>
              <span ref={ampmRef} className="text-2xl lg:text-4xl ml-2 night-dim">
                PM
              </span>
            </p>
            <div className="mt-3 lg:mt-6 min-h-[92px] lg:min-h-[120px]">
              {current ? (
                <div key={step} className="ns-caption">
                  <p className="font-display text-2xl sm:text-3xl lg:text-4xl leading-tight">{current.problem}</p>
                  <p className="mt-2 lg:mt-3 text-sm lg:text-base night-dim">{current.done}</p>
                </div>
              ) : (
                <p className="font-display text-2xl sm:text-3xl lg:text-4xl leading-tight ns-caption">
                  You close for the night. <span className="night-dim">Your systems don’t.</span>
                </p>
              )}
            </div>
            {/* progress dots */}
            <div className="hidden lg:flex gap-2 mt-10" aria-hidden="true">
              {STEPS.map((_, i) => (
                <span key={i} className={`h-1 rounded-full transition-all duration-500 ${i <= step ? 'w-8 night-bar' : 'w-3 night-bar opacity-30'}`} />
              ))}
            </div>
          </div>

          {/* Phone */}
          <div className="lg:col-span-6 flex justify-center">
            <div className="relative">
              <div className="phone">
                <div className="phone-notch" />
                <div className="px-4 pt-9 pb-3 flex items-center justify-between">
                  <span className="text-[11px] font-semibold">APA · Overnight</span>
                  <span className="inline-flex items-center gap-1 text-[10px] text-good font-medium">
                    <span className="status-dot" aria-hidden="true" /> Running
                  </span>
                </div>
                {step < 0 && (
                  <p className="px-4 pt-24 text-center text-xs opacity-50 ns-caption">All quiet. Sleep well.</p>
                )}
                <ul className="px-3 flex flex-col gap-2">
                  {history.map((h) => {
                    const Icon = h.icon;
                    return (
                      <li key={h.who} className="phone-row">
                        <span className="phone-ico">
                          <Icon size={13} aria-hidden="true" />
                        </span>
                        <span className="min-w-0 flex-1">
                          <span className="block text-[11px] font-semibold truncate">{h.who}</span>
                          <span className="block text-[10px] opacity-60 truncate">{h.done}</span>
                        </span>
                        <span className="text-[9px] font-semibold text-good">{h.tag}</span>
                      </li>
                    );
                  })}
                </ul>
              </div>

              {/* The current event lifts out of the phone */}
              {current && (
                <div key={step} className="lift-card">
                  <div className="flex items-center gap-3">
                    <span className="w-10 h-10 rounded-xl bg-good/10 text-good flex items-center justify-center">
                      <current.icon size={18} aria-hidden="true" />
                    </span>
                    <div className="min-w-0">
                      <p className="text-xs opacity-60">{current.who}</p>
                      <p className="text-sm font-semibold leading-snug">{current.done}</p>
                    </div>
                  </div>
                  <span className="lift-tag">{current.tag}</span>
                </div>
              )}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
