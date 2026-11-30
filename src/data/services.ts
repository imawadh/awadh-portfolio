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

/**
 * FAQ for the services page. Answers only restate facts from REDESIGN.md
 * (services, process, availability, past work). TODO(Awadh): review the wording.
 */
export const faq: { q: string; a: string }[] = [
  {
    q: 'Do you work with clients outside India?',
    a: "Yes. I work remote across time zones and have shipped for companies in India, Japan (Kaika AI) and Singapore (EVAA Enterprises).",
  },
  {
    q: 'How do you price a project?',
    a: 'After a short call I scope the work and send a fixed quote, so you know the cost before anything is built. Every service starts with "contact for a quote".',
  },
  {
    q: 'Will moving from WordPress or Webflow to Next.js hurt my search rankings?',
    a: "Not if it is planned. I build redirect maps, schema and sitemaps as part of the migration. At Cadabam's Group I moved thousands of pages to Next.js with redirects that kept search rankings.",
  },
  {
    q: 'How will I know how the build is going?',
    a: 'You get a demo every week, so you see working software throughout, not just at the end.',
  },
  {
    q: 'Can you work with my existing stack?',
    a: 'Most likely. I work across Next.js and React, Node.js, Express and NestJS, PostgreSQL and MongoDB, and deploy to AWS or Vercel.',
  },
];
