/**
 * Freelance services and the "How I work" process.
 * Source of truth: REDESIGN.md section 2.6. Never print prices on the site.
 */

export interface Service {
  slug: string;
  title: string;
  outcome: string;
  included: string[];
  /** Matching case studies in projects.ts, used as proof. */
  proof: string[];
}

export const quoteNote = 'Starting from: contact for a quote';

export const services: Service[] = [
  {
    slug: 'business-websites',
    title: 'Business websites',
    outcome: 'A fast, SEO-ready Next.js site your team can update.',
    included: ['Next.js build', 'Fast pages', 'SEO-ready setup', 'CMS (optional)'],
    proof: ['evaa', 'axiora-learning'],
  },
  {
    slug: 'migrations',
    title: 'WordPress / Webflow → Next.js migrations',
    outcome: 'Move to Next.js without losing your search rankings.',
    included: ['Redirect maps', 'Schema (JSON-LD)', 'Sitemaps'],
    proof: ['cadabams-group'],
  },
  {
    slug: 'booking-crm',
    title: 'Booking, CRM and lead systems',
    outcome: 'Bookings, payments and every lead in one place.',
    included: ['OTP booking', 'Payments with Razorpay', 'One CRM for all leads', 'Source tracking'],
    proof: ['cadabams-group', 'prsnn'],
  },
  {
    slug: 'mvps',
    title: 'MVPs and full-stack web apps',
    outcome: 'A working product, front end to database, on AWS or Vercel.',
    included: ['Next.js', 'Node or NestJS', 'PostgreSQL or MongoDB', 'AWS or Vercel hosting'],
    proof: ['kaika-ai', 'prescripto'],
  },
  {
    slug: 'seo-analytics',
    title: 'SEO, analytics and performance',
    outcome: 'Know where visitors come from and get found on Google and AI search.',
    included: ['GA4', 'GTM', 'Meta CAPI', 'Mixpanel', 'Core Web Vitals', 'JSON-LD', 'llms.txt'],
    proof: ['cadabams-group'],
  },
];

export const process: { step: string; title: string }[] = [
  { step: '01', title: 'Call' },
  { step: '02', title: 'Scope and fixed quote' },
  { step: '03', title: 'Build with weekly demos' },
  { step: '04', title: 'Launch and handover' },
];
