// Page titles and descriptions. Used at build time (pre-rendered HTML) and when
// visitors move between pages, so search engines and AI assistants see the same thing.
import { useEffect } from 'react';

export const SITE_URL = 'https://www.automationprimeafrica.com';
export const OG_IMAGE = `${SITE_URL}/og-image.jpg`;

export const PAGES = {
  '/': {
    title: 'Automation Prime Africa | AI Automation & Cybersecurity for African Businesses',
    description:
      'Lagos-based team building AI phone agents, clinic and school management systems, lead follow-up and workflow automation, with an in-house cybersecurity team. Book a free 30-minute call.',
  },
  '/services': {
    title: 'Services | AI Voice Agents, Clinic Systems, Lead Automation & LegalFlow AI | Automation Prime Africa',
    description:
      'AI Voice Concierge for restaurants and clinics, Clinic Management System, Solar Lead Automation and LegalFlow AI for law firms, plus custom platforms and cybersecurity training. Request a demo.',
  },
  '/about': {
    title: 'About | Automation Prime Africa, founded by Lauren Jude',
    description:
      'Automation Prime Africa builds the automation tools African businesses actually need. Meet the team: founder and technical lead Lauren Jude, and our sales, cybersecurity, operations and strategy leads.',
  },
  '/contact': {
    title: 'Contact | Book a Free Automation Consultation | Automation Prime Africa',
    description:
      'Tell us what you would like to automate. Book a free 30-minute call, message us on WhatsApp or email info@automationprimeafrica.com. We reply within 24 hours.',
  },
};

function setMeta(selector, attr, value) {
  const el = document.head.querySelector(selector);
  if (el) el.setAttribute(attr, value);
}

/** Keeps the title, description and canonical link right as visitors navigate. */
export function useSEO(path) {
  useEffect(() => {
    const page = PAGES[path] || PAGES['/'];
    const url = SITE_URL + (path === '/' ? '/' : path);
    document.title = page.title;
    setMeta('meta[name="description"]', 'content', page.description);
    setMeta('link[rel="canonical"]', 'href', url);
    setMeta('meta[property="og:title"]', 'content', page.title);
    setMeta('meta[property="og:description"]', 'content', page.description);
    setMeta('meta[property="og:url"]', 'content', url);
    setMeta('meta[name="twitter:title"]', 'content', page.title);
    setMeta('meta[name="twitter:description"]', 'content', page.description);
  }, [path]);
}
