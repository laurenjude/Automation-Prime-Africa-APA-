// Single source of truth for APA's content, so every page tells the same story.

export const CALENDLY = 'https://calendly.com/automationprimeafrica';
export const WHATSAPP = 'https://whatsapp.com/channel/0029VbCQ3NkCHDydnXDmiL3C';
export const EMAIL_INFO = 'info@automationprimeafrica.com';
export const EMAIL_SUPPORT = 'support@automationprimeafrica.com';

export const SOCIALS = [
  { label: 'LinkedIn', href: 'https://www.linkedin.com/company/automationprimeafrica/' },
  { label: 'Instagram', href: 'https://www.instagram.com/automationprimeafrica' },
  { label: 'Facebook', href: 'https://www.facebook.com/profile.php?id=100084303461224' },
  { label: 'WhatsApp', href: WHATSAPP },
];

export const NAV = [
  { label: 'Home', path: '/' },
  { label: 'Services', path: '/services' },
  { label: 'About', path: '/about' },
  { label: 'Contact', path: '/contact' },
];

export const STATS = [
  { value: '15', suffix: '+', label: 'Production systems built' },
  { value: '47', suffix: '', label: 'Languages covered for one live client' },
  { value: '7', suffix: '', label: 'Industries built for' },
  { value: '24/7', suffix: '', label: 'Always-on operations' },
];

// The seven industries. Order matters: strongest proof first.
export const INDUSTRIES = [
  {
    key: 'clinics',
    tab: 'Clinics',
    pain: 'Bookings live in WhatsApp, payments in Excel, and reminders depend on someone remembering.',
    system: 'Clinic Management System',
    what: 'Patients book online, five workflows handle reminders, payments and follow-ups, and staff run the whole clinic from one dashboard.',
    proof: 'Up to 60% fewer no-shows',
    image: '/work/orthoclinic-dashboard.webp',
    imageAlt: 'OrthoClinic Pro staff dashboard showing active patients and today’s appointments',
    links: [
      { label: 'Open OrthoClinic Pro', href: 'https://the-clinic-black.vercel.app/' },
      { label: 'Try patient booking', href: 'https://the-clinic-black.vercel.app/book' },
    ],
  },
  {
    key: 'schools',
    tab: 'Schools',
    pain: 'Proprietors find out about missing fees weeks late, and no one can say who changed what.',
    system: 'LedgerEd',
    what: 'Fee tracking with digital receipts, payroll with two-person approval, and a full audit trail on every transaction, all visible from the owner’s phone.',
    proof: 'In pilot with a 2,000-student school in Cameroon',
    image: '/work/ledgered.webp',
    imageAlt: 'LedgerEd sign-in screen describing two-signature fee records',
    links: [{ label: 'Open LedgerEd', href: 'https://ledgered.vercel.app' }],
  },
  {
    key: 'hospitality',
    tab: 'Restaurants & hotels',
    pain: 'The phone rings during the dinner rush, nobody picks up, and the customer orders elsewhere.',
    system: 'AI Voice Concierge',
    what: 'An AI phone agent answers every call, takes the order or reservation, confirms the details and sends a confirmation, day and night.',
    proof: 'Every call answered, 24/7',
    image: '/work/ember-and-bun.webp',
    imageAlt: 'Ember & Bun demo restaurant site with a talk-to-our-AI-agent button',
    links: [
      { label: 'Call the demo agent', href: 'https://ember-and-bun-gules.vercel.app/' },
    ],
  },
  {
    key: 'language',
    tab: 'Language services',
    pain: 'Bookings, interpreter assignments and invoices all run through one overloaded inbox.',
    system: 'Booking & invoicing platform',
    what: 'A website, booking flow and three n8n workflows that confirm jobs, send reminders and issue branded invoices. Interpreters get assignments instantly on Telegram.',
    proof: 'Live for a UK firm covering 47 languages',
    image: '/work/horizon.webp',
    imageAlt: 'Horizon Interpreters website hero showing interpreters available now',
    links: [
      { label: 'Visit Horizon Interpreters', href: 'https://horizoninterpreters.uk' },
      { label: 'Book an interpreter', href: 'https://horizoninterpreters.uk/#contact' },
    ],
  },
  {
    key: 'legal',
    tab: 'Law firms',
    pain: 'Cases sit in paper folders and deadlines in notebooks. One missed date can cost a whole case.',
    system: 'LegalFlow AI',
    what: 'Six connected workflows behind a branded dashboard: case management, document sorting, deadline tracking, billing and a morning briefing for partners.',
    proof: 'Automatic deadline reminders',
    image: null,
    links: [],
  },
  {
    key: 'solar',
    tab: 'Solar',
    pain: 'Your team follows up in 24 to 48 hours. By then the customer already has three other quotes.',
    system: 'Solar Lead Automation',
    what: 'Every new lead gets a personalised savings estimate by email and WhatsApp in seconds, with automatic follow-ups at 24 and 72 hours.',
    proof: 'Response in under 10 seconds',
    image: null,
    links: [],
  },
  {
    key: 'security',
    tab: 'Cybersecurity',
    pain: 'Most teams only discover the gaps in their defences after an attacker has found them.',
    system: 'APA Shield & APA Security Lab',
    what: 'Built by our in-house cybersecurity team. APA Shield runs four checks from one dashboard: exposed email addresses, the domain settings that stop spoofing, warning signs in links, and a full scan of all three, with monitoring and alerts. The Security Lab trains teams on real attack and defence scenarios.',
    proof: 'Two live security tools',
    image: '/work/apa-shield.webp',
    imageAlt: 'APA Shield dashboard with Email Scan, Domain Scan, Link Verification and Full Scan',
    links: [
      { label: 'Open APA Shield', href: 'https://apa-shield.vercel.app/' },
      { label: 'Open the Security Lab', href: 'https://apa-security-lab.vercel.app/login' },
    ],
  },
];

export const STEPS = [
  { title: 'Discovery', desc: 'We learn how your business runs today and find where automation will pay off most.' },
  { title: 'Design', desc: 'We plan the system and show it to you. Nothing gets built until you approve it.' },
  { title: 'Build', desc: 'We build the complete system and keep you updated as it comes together.' },
  { title: 'Test', desc: 'Every workflow is tested end to end with real data, and checked for security, before handover.' },
  { title: 'Launch', desc: 'Deployed, documented and supported, with your team trained and ready.' },
];

// Leave quote empty until a real client gives one. The block only shows when it is filled in.
export const TESTIMONIAL = {
  quote: '',
  name: '',
  role: 'Horizon Interpreters, Cardiff',
};
