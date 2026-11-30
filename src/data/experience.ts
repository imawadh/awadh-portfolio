/**
 * Work history and education, newest first.
 * Source of truth: REDESIGN.md section 2.1 and 2.4.
 * Confirmed by Awadh on 30 Nov 2026: CGPA 8.33, graduation Dec 2027, IAVerse start Feb 2026.
 */

export interface Job {
  slug: string;
  /** Every role is either an internship or freelance work. */
  kind: 'internship' | 'freelance';
  company: string;
  role: string;
  /** Display dates, e.g. "Aug 2026". */
  start: string;
  end: string;
  location: string;
  /** Short context line, e.g. industry. */
  note?: string;
  /** First two show on the timeline; the rest appear under "Read more". */
  highlights: string[];
  stack: string[];
  /** Matching case study in projects.ts, if any. */
  project?: string;
}

export const jobs: Job[] = [
  {
    slug: 'cadabams-group',
    kind: 'internship',
    company: "Cadabam's Group",
    role: 'Software Engineer Intern',
    start: 'Aug 2026',
    end: 'Nov 2026',
    location: 'Bengaluru, hybrid',
    note: 'Healthcare',
    highlights: [
      'Migrated Webflow, WordPress and Lovable sites to Next.js on AWS Amplify (thousands of pages), with redirects that kept search rankings.',
      'Unified lead capture: every site sends leads to one Cadabams CRM API with automatic source tracking (Google Ads, Meta, Organic, Referral), replacing Freshsales and Odoo.',
      'Built OTP-verified online doctor booking with live fees and slots, linked to the Consult app.',
      'Built fast campaign landing pages, JSON-LD schema, sitemaps and llms.txt for Google and AI search.',
      'Set up GTM, GA4, Meta Conversions API and Mixpanel tracking.',
      'Added GitHub Actions CI, size-tuned Amplify builds and a CloudFront image CDN.',
      'Built a diagnostics test cart with Crelio booking and a doctor-roster CMS (Postgres, Clerk).',
    ],
    stack: [
      'Next.js',
      'React',
      'TypeScript',
      'AWS Amplify',
      'CloudFront',
      'PostgreSQL',
      'Clerk',
      'GitHub Actions',
      'Technical SEO',
      'CRM integration',
    ],
    project: 'cadabams-group',
  },
  {
    slug: 'iaverse',
    kind: 'internship',
    company: 'IAVerse',
    role: 'Full Stack Engineer Intern',
    start: 'Feb 2026',
    end: 'Aug 2026',
    location: 'Remote',
    highlights: [
      "Migrated Cadabams Hospitals' 1,200+ page web ecosystem (cadabamshospitals.com, cadabams.org, mindtalk.in and more) from WordPress to Next.js, rebuilding content architecture, routing and UI with zero data loss.",
      'Built a doctor-patient booking and management module with REST APIs (NestJS): scheduling, patient records, provider workflows.',
      'Instrumented Mixpanel and Sentry with step-level error tracking, fixing 5 to 6 recurring production issues.',
      'Led SEO, GEO and AEO work, raising organic traffic 5 to 6%.',
    ],
    stack: ['Next.js', 'React', 'Tailwind CSS', 'NestJS', 'Strapi', 'Mixpanel', 'Sentry'],
  },
  {
    slug: 'kaika-ai',
    kind: 'internship',
    company: 'Kaika AI',
    role: 'Full Stack AI Engineer',
    start: 'Nov 2025',
    end: 'Feb 2026',
    location: 'Japan, remote, part-time internship',
    highlights: [
      "Built the full-stack web app for Kaika AI's workforce alignment platform (Next.js, React, Node.js, Express).",
      "Trained a scikit-learn model in Python that generates employee alignment scores, the platform's core scoring engine.",
      'Deployed on AWS Amplify (frontend) and AWS EC2 (backend), including production environment config.',
    ],
    stack: ['Next.js', 'React', 'Node.js', 'Express', 'Python', 'scikit-learn', 'AWS Amplify', 'AWS EC2'],
    project: 'kaika-ai',
  },
  {
    slug: 'srs-classes',
    kind: 'freelance',
    company: 'SRS Classes',
    role: 'Full Stack Developer (Freelance)',
    start: 'Nov 2024',
    end: 'Dec 2024',
    location: 'Remote',
    highlights: [
      'Built and shipped a responsive educational web app (Next.js, React) used by 1,500+ daily active users.',
      'Cut page load time about 30% with SSR, asset compression and SEO work. Owned the whole lifecycle solo.',
    ],
    stack: ['Next.js', 'React', 'Tailwind CSS', 'Framer Motion', 'MongoDB', 'Mongoose', 'Vercel'],
    project: 'srs-classes',
  },
];

/** Shown as a "Freelance" group; each one also has a case study in projects.ts. */
export const freelanceClients: { name: string; country?: string; project: string }[] = [
  { name: 'EVAA Enterprises', country: 'Singapore', project: 'evaa' },
  { name: 'Axiora Learning', project: 'axiora-learning' },
  { name: 'Prsnn', project: 'prsnn' },
];

export interface Education {
  school: string;
  degree: string;
  location: string;
  start: string;
  end: string;
  grade?: string;
}

export const education: Education[] = [
  {
    school: 'Indian Institute of Technology Madras',
    degree: 'BS in Data Science & Applications',
    location: 'Chennai, India',
    start: 'Apr 2024',
    end: 'Dec 2027',
    grade: 'CGPA 8.33',
  },
  {
    school: "Central Hindu Boys' School (BHU)",
    degree: 'Intermediate',
    location: 'Varanasi, India',
    start: 'Apr 2021',
    end: 'Jun 2023',
  },
];
