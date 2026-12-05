import { Link } from 'react-router-dom';
import { ArrowUpRight } from 'lucide-react';
import { useSEO } from '../seo';
import { Reveal, PageHero, Sheet, RevealWords, SectionLabel } from '../components/ui';
import { CALENDLY } from '../data/site';

const values = [
  {
    title: 'We solve before we sell',
    desc: 'We never pitch a solution until we understand the problem. Every engagement starts with listening: how your business actually runs today, where the pain is, and what would change if it disappeared. Sometimes that means telling a business it doesn’t need automation yet. That honesty is what builds trust.',
  },
  {
    title: 'Reliability over impressiveness',
    desc: 'The most impressive demo means nothing if the system breaks at 2am on a Sunday. We choose the solution that works every time over the one that looks the most cutting edge, and we design for failure so a single outage doesn’t stop your business.',
  },
  {
    title: 'Your team never sees the complexity',
    desc: 'The best automation is invisible. Your receptionist shouldn’t need to understand workflows, and your lawyer shouldn’t think about APIs. They log into a clean screen, press a button, and the result happens. Everything complicated lives underneath, where only we need to worry about it.',
  },
];

const team = [
  { name: 'Lauren Jude', role: 'Founder & Technical Lead', description: 'Architect behind every system APA delivers.', linkedin: 'https://www.linkedin.com/in/lauren-jude-ifeloju-ogonno-97b90b1a2', website: 'https://laurens-potfolio.vercel.app' },
  { name: 'Michael Aighobahi', role: 'Sales Lead', description: 'Turns conversations into signed agreements.' },
  { name: 'Caleb Andrew', role: 'Cybersecurity Team Lead', description: 'Leads our security team and the APA Security Lab.', linkedin: 'https://www.linkedin.com/in/caleb-andrew-omojowo-160a85295' },
  { name: 'Adun Samuel', role: 'Operations Lead', description: 'Keeps every project running on schedule.' },
  { name: 'Robert Rocha', role: 'Strategy Lead', description: 'Points the company in the right direction.' },
];

const initials = (n) =>
  n
    .split(' ')
    .map((p) => p[0])
    .join('')
    .slice(0, 2);

export default function About() {
  useSEO('/about');
  return (
    <>
      <PageHero
        eyebrow="About APA"
        title={
          <>
            We build the tools African businesses <em>actually need.</em>
          </>
        }
      />

      {/* Story */}
      <section className="py-20 md:py-28">
        <div className="page">
          <SectionLabel index="01" title="Our story" className="mb-12 md:mb-16" />
        </div>
        <div className="page grid grid-cols-1 lg:grid-cols-12 gap-10">
          <div className="lg:col-span-4" />
          <Reveal delay={100} className="lg:col-span-7 space-y-6 text-lg leading-relaxed text-muted">
            <RevealWords
              className="display text-3xl md:text-4xl leading-snug"
              text="Businesses across Africa run on paper, WhatsApp and memory. Not because they want to, but because nobody was building the tools they need."
            />
            <p>
              International software costs international prices and is designed for international workflows. A law firm
              in Lagos does not operate like a law firm in London. A clinic in Abuja does not run like a clinic in New
              York. The tools need to be different because the businesses are different.
            </p>
            <p className="text-ink font-medium">So we decided to build those tools ourselves.</p>
            <p>
              We are partners who met through the work, not through a business plan: an engineer, a
              cybersecurity lead, a salesman, an operations mind and a strategist. Nobody invested in us.
              Nobody gave us permission. We started building and the work spoke for itself.
            </p>
            <p>
              Fifteen production systems later, we are still building, still learning, and still getting better at
              turning manual chaos into automated clarity.
            </p>
            <blockquote className="border-l-2 border-accent pl-5 display text-2xl text-ink">
              We would rather build and fail than sit and wonder what could have been.
            </blockquote>
          </Reveal>
        </div>
      </section>

      {/* Values */}
      <Sheet className="mx-3 md:mx-6 rounded-[36px] md:rounded-[48px] bg-sunken py-20 md:py-28">
        <div className="page">
          <SectionLabel index="02" title="What we believe" className="mb-10 md:mb-12" />
          <Reveal>
            <h2 className="display text-4xl md:text-5xl">Three rules we don’t break.</h2>
          </Reveal>
          <div className="mt-14 grid grid-cols-1 md:grid-cols-3 border-t border-line">
            {values.map((v, i) => (
              <Reveal
                key={v.title}
                delay={i * 100}
                className={`pt-7 pb-10 md:pr-8 ${i > 0 ? 'md:pl-8 md:border-l' : ''} border-b md:border-b-0 border-line`}>
                <span className="text-xs text-faint tabular-nums">0{i + 1}</span>
                <h3 className="display text-2xl md:text-3xl mt-3">{v.title}</h3>
                <p className="text-muted mt-4 leading-relaxed">{v.desc}</p>
              </Reveal>
            ))}
          </div>
        </div>
      </Sheet>

      {/* Team */}
      <section className="py-20 md:py-28">
        <div className="page">
          <SectionLabel index="03" title="The team" className="mb-10 md:mb-12" />
          <Reveal>
            <h2 className="display text-4xl md:text-5xl">The people behind the systems.</h2>
          </Reveal>
          <div className="mt-12 grid grid-cols-2 md:grid-cols-3 lg:grid-cols-5 gap-4">
            {team.map((m, i) => (
              <Reveal key={m.name} delay={i * 70} className="card p-6">
                <div
                  className="w-12 h-12 rounded-full bg-sunken border border-line flex items-center justify-center display text-lg"
                  aria-hidden="true">
                  {initials(m.name)}
                </div>
                <h3 className="font-semibold mt-5">{m.name}</h3>
                <p className="text-sm text-accent mt-1">{m.role}</p>
                <p className="text-sm text-muted mt-3 leading-relaxed">{m.description}</p>
                {(m.linkedin || m.website) && (
                  <div className="mt-4 flex flex-wrap gap-x-4 gap-y-1">
                    {m.linkedin && (
                      <a
                        href={m.linkedin}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="link-underline text-sm inline-flex items-center gap-1"
                        aria-label={`${m.name} on LinkedIn`}>
                        LinkedIn <ArrowUpRight size={13} aria-hidden="true" />
                      </a>
                    )}
                    {m.website && (
                      <a
                        href={m.website}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="link-underline text-sm inline-flex items-center gap-1"
                        aria-label={`${m.name}'s portfolio`}>
                        Portfolio <ArrowUpRight size={13} aria-hidden="true" />
                      </a>
                    )}
                  </div>
                )}
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      <section className="pb-24 md:pb-32">
        <div className="page">
          <SectionLabel index="04" title="Let’s talk" className="mb-10 md:mb-12" />
          <Reveal className="rounded-[32px] bg-sunken grid-lines px-6 py-16 md:p-20 text-center">
            <h2 className="display text-4xl md:text-5xl max-w-2xl mx-auto">
              Ready to work <em>with us?</em>
            </h2>
            <p className="lede mt-5 max-w-lg mx-auto">
              Book a free consultation and let’s explore where automation can change your business.
            </p>
            <div className="mt-8 flex flex-col sm:flex-row gap-3 justify-center">
              <a href={CALENDLY} target="_blank" rel="noopener noreferrer" className="btn-primary px-7 py-3.5">
                Book a consultation
              </a>
              <Link to="/services" className="btn-ghost px-7 py-3.5">
                View our services
              </Link>
            </div>
          </Reveal>
        </div>
      </section>
    </>
  );
}
