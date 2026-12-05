// Small line illustrations for the five steps of "How we work".
// They draw themselves in when the step scrolls into view, then loop gently.

const reduced =
  typeof window !== 'undefined' && window.matchMedia?.('(prefers-reduced-motion: reduce)').matches;

function Discovery() {
  return (
    <>
      <rect className="stroke draw" pathLength="100" x="14" y="8" width="50" height="58" rx="6" />
      <path className="stroke soft" d="M24 24h30M24 34h24M24 44h28M24 54h16" />
      <g className="scan">
        <circle className="stroke" cx="58" cy="30" r="10" />
        <path className="stroke" d="M65 37l8 8" />
      </g>
    </>
  );
}

function Design() {
  return (
    <>
      <rect className="stroke draw" pathLength="100" x="12" y="8" width="72" height="26" rx="5" />
      <rect className="stroke draw" pathLength="100" x="12" y="40" width="33" height="24" rx="5" style={{ '--d': '0.4s' }} />
      <rect className="stroke draw" pathLength="100" x="51" y="40" width="33" height="24" rx="5" style={{ '--d': '0.7s' }} />
      <g className="tick" style={{ '--d': '1.2s' }}>
        <circle className="fill-good" cx="96" cy="14" r="9" />
        <path d="M92 14l3 3 5-6" fill="none" stroke="#fff" strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round" />
      </g>
    </>
  );
}

function Build() {
  const path = 'M18 46 C 36 46, 40 20, 58 20 S 82 50, 102 44';
  return (
    <>
      <path className="stroke draw soft" pathLength="100" d={path} style={{ opacity: 0.4 }} />
      <circle className="stroke" cx="18" cy="46" r="7" fill="rgb(var(--bg))" />
      <circle className="stroke" cx="58" cy="20" r="7" fill="rgb(var(--bg))" />
      <circle className="stroke" cx="102" cy="44" r="7" fill="rgb(var(--bg))" />
      {!reduced && (
        <circle r="3.2" className="fill-good">
          <animateMotion dur="2.6s" repeatCount="indefinite" path={path} />
        </circle>
      )}
    </>
  );
}

function Test() {
  return (
    <>
      {[14, 34, 54].map((y, i) => (
        <g key={y}>
          <path className="stroke soft" d={`M34 ${y}h56`} />
          <circle className="stroke" cx="20" cy={y} r="7" />
          <g className="tick" style={{ '--d': `${0.3 + i * 0.5}s` }}>
            <circle className="fill-good" cx="20" cy={y} r="7" />
            <path d={`M16.5 ${y}l2.5 2.5 4.5-5`} fill="none" stroke="#fff" strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round" />
          </g>
        </g>
      ))}
    </>
  );
}

function Launch() {
  return (
    <>
      <rect className="stroke track" x="12" y="22" width="56" height="28" rx="14" />
      <circle className="knob" cx="27" cy="36" r="9" fill="currentColor" />
      <g className="live">
        <circle className="fill-good" cx="84" cy="36" r="3.5" />
        <text x="92" y="40" fontSize="11" fontWeight="600" fill="rgb(var(--good))" fontFamily="Inter Variable, Inter, sans-serif">
          Live
        </text>
      </g>
    </>
  );
}

const ART = [Discovery, Design, Build, Test, Launch];

export default function ProcessArt({ step }) {
  const Art = ART[step];
  if (!Art) return null;
  return (
    <svg className="art mt-4 h-[72px] w-[120px]" viewBox="0 0 120 72" aria-hidden="true">
      <Art />
    </svg>
  );
}
