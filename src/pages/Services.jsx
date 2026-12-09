import { Link } from 'react-router-dom';
import { useSEO } from '../seo';
import { Reveal, Frame, PageHero, ExternalLink, SectionLabel } from '../components/ui';
import { CALENDLY } from '../data/site';

const services = [
  {
    title: 'AI Voice Concierge',
    for: 'Restaurants, hotels, clinics, salons',
    problem: 'Your business misses calls during peak hours and after hours. Every missed call is a customer lost to a competitor.',
    solution: 'An AI phone agent that answers every call, 24/7. It takes orders, books reservations, answers common questions, hands over to staff when needed, logs everything to your CRM and sends confirmation emails.',
    stats: [
      { value: '100%', label: 'Calls answered' },
      { value: '24/7', label: 'Availability' },
      { value: '₦80K–200K', label: 'Monthly savings' },
      { value: '1–3 wks', label: 'Setup time' },
    ],
    image: '/work/ember-and-bun.webp',
    imageAlt: 'Ember & Bun demo site with the AI Voice Concierge',
    demo: { label: 'Call the demo agent', href: 'https://ember-and-bun-gules.vercel.app/' },
  },
  {
    title: 'Clinic Management System',
    for: 'Dental clinics, hospitals, healthcare',
    problem: 'Clinics manage bookings over WhatsApp, track payments in Excel and send reminders by hand.',
    solution: 'Five automated workflows covering booking, appointment reminders, staff updates, payment tracking and the end-of-treatment flow, with error monitoring behind it all.',
    stats: [
      { value: 'Up to 60%', label: 'Fewer no-shows' },
      { value: '10–15 hrs', label: 'Admin saved weekly' },
      { value: '5 + 1', label: 'Automated workflows' },
      { value: '2–3 wks', label: 'Setup time' },
    ],
    image: '/work/orthoclinic-booking.webp',
    imageAlt: 'OrthoClinic Pro public booking page',
    demo: { label: 'Try patient booking', href: 'https://the-clinic-black.vercel.app/book' },
  },
  {
    title: 'Solar Lead Automation',
    for: 'Solar companies, installers, renewable energy',
    problem: 'Your sales team takes 24 to 48 hours to follow up. By then the customer has three other quotes.',
    solution: 'Instant personalised savings estimates, branded emails and WhatsApp messages, with automatic follow-ups at 24 and 72 hours.',
    stats: [
      { value: '<10 sec', label: 'Response time' },
      { value: 'Up to 3×', label: 'Conversion lift' },
      { value: '24h + 72h', label: 'Auto follow-up' },
      { value: '1–2 wks', label: 'Setup time' },
    ],
  },
  {
    title: 'LegalFlow AI',
    for: 'Law firms, legal consultancies',
    problem: 'Cases sit in paper folders, deadlines in notebooks and invoices in Excel. One missed deadline can cost a whole case.',
    solution: 'Six connected workflows behind a branded web dashboard with login, case management, document sorting, deadline tracking, billing and a morning briefing for partners.',
    stats: [
      { value: 'Auto', label: 'Deadline reminders' },
      { value: '6', label: 'Connected workflows' },
      { value: 'Full', label: 'Web dashboard' },
      { value: '3–6 wks', label: 'Setup time' },
    ],
  },
];

const alsoBuilt = [
  {
    title: 'LedgerEd',
    note: 'School finance and fee transparency. In pilot with a 2,000-student school in Cameroon.',
    href: 'https://ledgered.vercel.app',
  },
  {
    title: 'APA Shield',
    note: 'Email, domain and link security checks in one dashboard, with monitoring and alerts. Built by our cybersecurity team.',
    href: 'https://apa-shield.vercel.app/',
  },
  {
    title: 'APA Security Lab',
    note: 'Hands-on attack and defence training, led by our in-house cybersecurity team.',
    href: 'https://apa-security-lab.vercel.app/login',
  },
  {
    title: 'Custom platforms',
    note: 'Booking, invoicing and operations systems built around how your business already works.',
    to: '/contact',
  },
];

function Service({ s, index }) {
  return (
    <article className="py-16 md:py-24">
      <div className="page">
        <SectionLabel index={`0${index + 1}`} title={s.for} className="mb-10 md:mb-12" />
      </div>
      <div className="page grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-14">
        <Reveal className="lg:col-span-5">
          <h2 className="display text-4xl md:text-5xl">{s.title}</h2>

          <p className="eyebrow mt-10">The problem</p>
          <p className="mt-2 leading-relaxed">{s.problem}</p>
          <p className="eyebrow mt-7">What we build</p>
          <p className="mt-2 leading-relaxed text-muted">{s.solution}</p>

          <div className="mt-9 flex flex-wrap items-center gap-x-6 gap-y-4">
            <Link to="/contact" className="btn-primary">
              Request a demo
            </Link>
            <a href={CALENDLY} target="_blank" rel="noopener noreferrer" className="link-underline text-sm">
              Or book a free call
            </a>
          </div>
          {s.demo && (
            <p className="mt-5">
              <ExternalLink href={s.demo.href}>{s.demo.label}</ExternalLink>
            </p>
          )}
        </Reveal>

        <Reveal variant="tilt" delay={120} className="lg:col-span-7">
          {s.image && (
            <div className="rounded-[28px] bg-sunken p-5 sm:p-8 mb-6">
              <Frame src={s.image} alt={s.imageAlt} label={s.title} />
            </div>
          )}
          <dl className="grid grid-cols-2 border-t border-l border-line rounded-2xl overflow-hidden">
            {s.stats.map((st) => (
              <div key={st.label} className="p-6 border-r border-b border-line bg-surface">
                <dd className="display text-3xl">{st.value}</dd>
                <dt className="text-sm text-muted mt-2">{st.label}</dt>
              </div>
            ))}
          </dl>
        </Reveal>
      </div>
    </article>
  );
}

export default function Services() {
  useSEO('/services');
  return (
    <>
      <PageHero
        eyebrow="Services"
        title={
          <>
            Systems that do the work your team <em>shouldn’t have to.</em>
          </>
        }
        lede="Four production-ready automation systems, each built for a specific industry, plus custom platforms and cybersecurity tools."
      />

      {services.map((s, i) => (
        <Service key={s.title} s={s} index={i} />
      ))}

      <section className="py-20 md:py-28">
        <div className="page">
          <SectionLabel index="05" title="Also from APA" className="mb-10 md:mb-12" />
          <Reveal>
            <h2 className="display text-4xl md:text-5xl">Beyond the four systems.</h2>
          </Reveal>
          <div className="mt-12 grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-5">
            {alsoBuilt.map((a, i) => (
              <Reveal key={a.title} delay={i * 90} className="card p-7 flex flex-col">
                <h3 className="display text-2xl">{a.title}</h3>
                <p className="text-muted mt-3 leading-relaxed flex-1">{a.note}</p>
                <div className="mt-6">
                  {a.href ? (
                    <ExternalLink href={a.href}>Open {a.title}</ExternalLink>
                  ) : (
                    <Link to={a.to} className="link-underline">
                      Tell us what you need
                    </Link>
                  )}
                </div>
              </Reveal>
            ))}
          </div>

          <Reveal className="mt-20 text-center">
            <p className="lede">Not sure which system fits your business?</p>
            <a href={CALENDLY} target="_blank" rel="noopener noreferrer" className="btn-primary mt-6 px-7 py-3.5">
              Book a free consultation
            </a>
          </Reveal>
        </div>
      </section>
    </>
  );
}
