import ContactForm from '../components/ContactForm';
import { useSEO } from '../seo';
import { Reveal, PageHero, ExternalLink } from '../components/ui';
import { CALENDLY, EMAIL_INFO, EMAIL_SUPPORT, SOCIALS, WHATSAPP } from '../data/site';

export default function Contact() {
  useSEO('/contact');
  return (
    <>
      <PageHero
        eyebrow="Contact"
        title={
          <>
            Let’s <em>talk.</em>
          </>
        }
        lede="Tell us what you’d like to automate. We reply within 24 hours."
      />

      <section className="py-16 md:py-24">
        <div className="page grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-16">
          <Reveal className="lg:col-span-7">
            <ContactForm />
          </Reveal>

          <Reveal delay={120} className="lg:col-span-4 lg:col-start-9 flex flex-col gap-10">
            <div>
              <p className="eyebrow mb-4">Prefer a call?</p>
              <a href={CALENDLY} target="_blank" rel="noopener noreferrer" className="btn-primary w-full py-3.5">
                Book a free 30-minute call
              </a>
              <a href={WHATSAPP} target="_blank" rel="noopener noreferrer" className="btn-ghost w-full py-3.5 mt-3">
                Message us on WhatsApp
              </a>
            </div>

            <div>
              <p className="eyebrow mb-4">Email</p>
              <dl className="space-y-4 text-sm">
                <div>
                  <dt className="text-muted">General</dt>
                  <dd>
                    <a href={`mailto:${EMAIL_INFO}`} className="link-underline break-all">
                      {EMAIL_INFO}
                    </a>
                  </dd>
                </div>
                <div>
                  <dt className="text-muted">Support</dt>
                  <dd>
                    <a href={`mailto:${EMAIL_SUPPORT}`} className="link-underline break-all">
                      {EMAIL_SUPPORT}
                    </a>
                  </dd>
                </div>
              </dl>
            </div>

            <div>
              <p className="eyebrow mb-4">Location</p>
              <p className="text-sm">Lagos, Nigeria</p>
              <p className="text-sm text-muted mt-1">Serving Africa and international clients</p>
            </div>

            <div>
              <p className="eyebrow mb-4">Follow</p>
              <ul className="flex flex-wrap gap-x-5 gap-y-2 text-sm">
                {SOCIALS.map((s) => (
                  <li key={s.label}>
                    <ExternalLink href={s.href}>{s.label}</ExternalLink>
                  </li>
                ))}
              </ul>
            </div>
          </Reveal>
        </div>
      </section>
    </>
  );
}
