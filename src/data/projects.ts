/**
 * Projects and case studies, in the order REDESIGN.md section 2.5 sets.
 *
 * Each case study follows one template:
 *   Client and context → Problem → What I built → Results → Stack → Links
 * Copy comes from REDESIGN.md and the old src/pages/projects/*.astro case studies.
 * Never add a metric that is not in one of those sources.
 *
 * Confirmed by Awadh on 30 Nov 2026: Prsnn has 100+ users. The old "four cities" and
 * "4.9/5 rating" claims are NOT confirmed, so they are left out.
 */

export type ProjectCategory = 'internship' | 'client' | 'freelance' | 'personal';

export interface ProjectLink {
  label: string;
  url: string;
}

export interface CaseStudy {
  context: string;
  problem: string;
  built: string[];
  results: string[];
}

export interface Project {
  slug: string;
  category: ProjectCategory;
  name: string;
  client: string;
  country?: string;
  /** One-line outcome for cards. */
  outcome: string;
  tagline: string;
  role: string;
  period?: string;
  stack: string[];
  live?: string;
  code?: string;
  /** Extra public links, e.g. the separate Prescripto portals. */
  links?: ProjectLink[];
  /** Shown as one of the 4 large cards on the homepage. */
  homeFeatured: boolean;
  /** Screenshots exist in public/work/<slug>/ (see shots.ts). */
  hasShots: boolean;
  /** No public code because it was built for a company (internship or client work). */
  privateCode?: boolean;
  story: CaseStudy;
  /** Things Awadh still needs to supply. Rendered as visible TODOs in dev only. */
  todo?: string[];

  // ── Legacy fields read by the old pages until Phases 3 and 4 replace them. ──
  /** @deprecated use category */
  type: ProjectCategory;
  /** @deprecated */
  index: string;
  /** @deprecated use outcome or story.context */
  description: string;
  /** @deprecated use stack */
  tags: string[];
  /** @deprecated */
  status: string;
  /** @deprecated use homeFeatured */
  featured: boolean;
  /** URL of the case study page. Moves to /work/<slug> in Phase 4. */
  caseStudy: string;
}

export const projects: Project[] = [
  {
    slug: 'cadabams-group',
    category: 'internship',
    type: 'internship',
    index: '01',
    name: "Cadabam's Group: healthcare web platform",
    client: "Cadabam's Group",
    outcome: 'Thousands of pages moved to Next.js, with every lead flowing into one CRM.',
    tagline: 'Healthcare web platform: migrations, one CRM lead pipeline, OTP doctor booking.',
    role: 'Software Engineer Intern',
    period: 'Aug 2026 to Nov 2026',
    stack: [
      'Next.js',
      'React',
      'TypeScript',
      'AWS Amplify',
      'CloudFront',
      'PostgreSQL',
      'Clerk',
      'GitHub Actions',
    ],
    homeFeatured: true,
    hasShots: false,
    privateCode: true,
    story: {
      context: "Cadabam's Group is a healthcare group in Bengaluru. I worked there as a Software Engineer Intern (hybrid) from Aug 2026 to Nov 2026.",
      problem:
        'The group ran many sites on Webflow, WordPress and Lovable, and leads were split across Freshsales and Odoo. Moving the sites had to keep their search rankings.',
      built: [
        'Migrated Webflow, WordPress and Lovable sites to Next.js on AWS Amplify (thousands of pages), with redirects that kept search rankings.',
        'Unified lead capture: every site sends leads to one Cadabams CRM API with automatic source tracking (Google Ads, Meta, Organic, Referral).',
        'OTP-verified online doctor booking with live fees and slots, linked to the Consult app.',
        'Fast campaign landing pages, JSON-LD schema, sitemaps and llms.txt for Google and AI search.',
        'GTM, GA4, Meta Conversions API and Mixpanel tracking.',
        'GitHub Actions CI, size-tuned Amplify builds and a CloudFront image CDN.',
        'A diagnostics test cart with Crelio booking and a doctor-roster CMS (Postgres, Clerk).',
      ],
      results: [
        'Thousands of pages on Next.js, with redirects that kept search rankings.',
        'One CRM API for every site, replacing Freshsales and Odoo.',
      ],
    },
    todo: ['Add 2 to 3 screenshots and the live URLs Awadh approves.'],
    description:
      'Healthcare web platform: thousands of pages migrated to Next.js, a unified CRM lead pipeline, OTP doctor booking, analytics and CI/CD.',
    tags: ['Next.js', 'TypeScript', 'AWS Amplify', 'PostgreSQL'],
    status: 'live',
    featured: false,
    caseStudy: '/work/cadabams-group',
  },
  {
    slug: 'prescripto',
    category: 'personal',
    type: 'personal',
    index: '01',
    name: 'Prescripto',
    client: 'Personal project',
    outcome: 'Three role-based portals (patient, doctor, admin) on one shared API.',
    tagline: 'Hospital prescription management system',
    role: 'Solo Full Stack Developer',
    stack: ['Next.js', 'React', 'Express', 'MongoDB', 'Mongoose', 'JWT'],
    live: 'https://awadh-patient-app.vercel.app',
    code: 'https://github.com/imawadh/Hospital-Prescripto',
    links: [
      { label: 'Patient portal', url: 'https://awadh-patient-app.vercel.app/' },
      { label: 'Doctor portal', url: 'https://awadh-doctor-app.vercel.app/' },
      { label: 'Admin portal', url: 'https://awadh-hospital-admin-app.vercel.app/' },
    ],
    homeFeatured: true,
    hasShots: true,
    story: {
      context:
        "Prescripto runs a hospital's prescription workflow through three role-specific portals: patients book appointments and receive prescriptions, doctors manage their queues and issue prescriptions, and admins oversee the system.",
      problem:
        'A hospital has three very different kinds of users with different permission levels. One shared interface is confusing and insecure; three disconnected apps mean three sources of truth.',
      built: [
        'Three independent Next.js frontends (Patient, Doctor, Admin) on Vercel, backed by one shared Express REST API on Render.',
        'Role-based access control enforced at the API layer, with JWT auth and bcrypt-hashed credentials.',
        'Appointment booking, digital prescription issuance and hospital-wide administration.',
        'Patients, doctors, prescriptions and appointments modelled in MongoDB through Mongoose, linked by reference.',
      ],
      results: ['All three portals are live, and every role reads and writes through the same API, so the data never forks.'],
    },
    description:
      'A full-stack healthcare platform with three independent Next.js portals — Patient, Doctor, and Admin — running on a shared Node/Express REST API, with role-based access control enforced across every portal.',
    tags: ['Next.js', 'React', 'Express', 'MongoDB', 'Mongoose', 'JWT'],
    status: 'live',
    featured: true,
    caseStudy: '/work/prescripto',
  },
  {
    slug: 'evaa',
    category: 'freelance',
    type: 'freelance',
    index: '02',
    name: 'EVAA Enterprises',
    client: 'EVAA Enterprises',
    country: 'Singapore',
    outcome: 'One corporate site for an AI holding company and its four ventures.',
    tagline: 'Site for an AI research and ventures holding company',
    role: 'Freelance Web Developer',
    stack: ['Next.js', 'React', 'Tailwind CSS', 'Vercel'],
    live: 'https://www.evaa.enterprises',
    homeFeatured: true,
    hasShots: true,
    story: {
      context:
        'EVAA is a Singapore-based AI research and venture studio. I built its corporate website, which ties the parent brand together with its four ventures: MetaKitchen, Omnis, Virtual Promoter and OpenRift.',
      problem:
        'One parent brand with several very different products. The site had to present EVAA as a credible research-led company, give each venture room to stand on its own, and still feel like one whole.',
      built: [
        'Corporate site presenting EVAA as one parent brand, built with Next.js and React.',
        'A dedicated section for each of the four ventures.',
        'Fast, SEO-friendly, fully responsive pages.',
      ],
      results: ['Live at evaa.enterprises: one parent brand and four ventures under one identity.'],
    },
    description:
      'The corporate site for EVAA, a Singapore-based AI research and venture studio. It presents the parent brand and its four autonomous ventures — MetaKitchen, Omnis, Virtual Promoter, and OpenRift — under one identity.',
    tags: ['Next.js', 'React', 'Tailwind CSS', 'Responsive Design', 'Vercel'],
    status: 'live',
    featured: true,
    caseStudy: '/work/evaa',
  },
  {
    slug: 'kaika-ai',
    category: 'client',
    type: 'client',
    index: '02',
    name: 'Kaika AI',
    client: 'Kaika AI',
    country: 'Japan',
    outcome: 'A workforce alignment platform with an ML scoring engine at its core.',
    tagline: 'Workforce alignment platform with an ML scoring engine',
    role: 'Full Stack AI Engineer (remote, part-time)',
    period: 'Nov 2025 to Feb 2026',
    stack: ['Next.js', 'React', 'Node.js', 'Express', 'Python', 'scikit-learn', 'AWS Amplify', 'AWS EC2'],
    homeFeatured: true,
    hasShots: false,
    privateCode: true,
    story: {
      context:
        'Kaika AI is a Japanese company building a workforce alignment platform. I worked with them remotely, part-time, from Nov 2025 to Feb 2026.',
      problem: 'The platform needed its full-stack web app and a scoring engine that produces employee alignment scores.',
      built: [
        "The full-stack web app for the platform (Next.js, React, Node.js, Express).",
        "A scikit-learn model in Python that generates employee alignment scores, the platform's core scoring engine.",
        'Deployment on AWS Amplify (frontend) and AWS EC2 (backend), including production environment config.',
      ],
      results: ["The ML model is the platform's core scoring engine, running in production on AWS."],
    },
    todo: ['Add screenshots and any public link Awadh approves.'],
    description: 'Workforce alignment platform with an ML scoring engine. Next.js, Node, Express, Python, scikit-learn, AWS.',
    tags: ['Next.js', 'Node.js', 'scikit-learn', 'AWS'],
    status: 'live',
    featured: false,
    caseStudy: '/work/kaika-ai',
  },
  {
    slug: 'prsnn',
    category: 'freelance',
    type: 'freelance',
    index: '04',
    name: 'Prsnn',
    client: 'Prsnn',
    outcome: 'A companion marketplace with real-time booking and Razorpay payments, used by 100+ people.',
    tagline: 'Peer-to-peer companion marketplace',
    role: 'Sole Full Stack Developer',
    stack: ['Next.js', 'React', 'Express', 'MongoDB', 'Socket.io', 'Razorpay'],
    live: 'https://www.prsnn.com',
    homeFeatured: false,
    hasShots: true,
    story: {
      context:
        'Prsnn is a peer-to-peer companion marketplace. It connects people who want company for an outing, an errand or simply presence with verified companions near them. I built it end to end as the sole developer.',
      problem:
        'Companionship is not one need, so a single generic booking flow flattens it. And because the platform puts strangers in contact, trust and safety had to be built in from the first screen.',
      built: [
        'Four discovery modes for different companionship needs.',
        'Verified companion profiles.',
        'Real-time availability on Socket.io: when a slot is taken it disappears for everyone instantly.',
        'Secure payments through Razorpay.',
        'The full companion onboarding flow (sign-up, verification, going live) and user authentication.',
      ],
      results: ['Live at prsnn.com with 100+ users.'],
    },
    description:
      'A peer-to-peer companion marketplace with 100+ users. Multi-mode discovery, verified profiles, real-time availability booking, and secure Razorpay payments.',
    tags: ['Next.js', 'React', 'Express', 'MongoDB', 'Socket.io', 'Razorpay'],
    status: 'live',
    featured: true,
    caseStudy: '/work/prsnn',
  },
  {
    slug: 'axiora-learning',
    category: 'freelance',
    type: 'freelance',
    index: '01',
    name: 'Axiora Learning',
    client: 'Axiora Learning',
    outcome: 'A fast site and a typed backend so every student enquiry reaches the institute.',
    tagline: 'Site and backend for an academic coaching institute',
    role: 'Freelance Full Stack Developer',
    stack: ['Next.js', 'TypeScript', 'NestJS', 'Prisma', 'PostgreSQL', 'Tailwind CSS'],
    live: 'https://www.axioralearning.com',
    homeFeatured: false,
    hasShots: true,
    story: {
      context:
        'Axiora Learning is a Bengaluru academic coaching institute (IGCSE, O Level, AS and A Level). I built the site and its backend end to end, in TypeScript (repos: axiora-learning-frontend, axiora-learning-backend).',
      problem:
        'The site had to make a structured approach feel credible at a glance, present several curricula without overwhelming visitors, load quickly on mobile, and make sure every enquiry actually reached the institute.',
      built: [
        'A Next.js and TypeScript front end with a dedicated page for each curriculum and track.',
        'A NestJS REST API in TypeScript, with PostgreSQL through Prisma ORM.',
        'Enquiry capture with validation (class-validator), persistence via Prisma and email notifications through Nodemailer.',
        'A secured, tested API (Helmet, Jest).',
      ],
      results: ['Live at axioralearning.com, with a tested backend so enquiries land where they should.'],
    },
    description:
      'A full-stack site for Axiora Learning, a Bengaluru coaching institute (IGCSE, O Level, AS & A Level). A Next.js + TypeScript front end backed by a typed NestJS API on PostgreSQL via Prisma.',
    tags: ['Next.js', 'TypeScript', 'NestJS', 'Prisma', 'PostgreSQL', 'Tailwind CSS'],
    status: 'live',
    featured: false,
    caseStudy: '/work/axiora-learning',
  },
  {
    slug: 'srs-classes',
    category: 'freelance',
    type: 'freelance',
    index: '03',
    name: 'SRS Classes',
    client: 'SRS Classes',
    outcome: 'An educational web app used by 1,500+ students a day, with pages about 30% faster.',
    tagline: 'Educational web app, 1,500+ daily users',
    role: 'Full Stack Developer (Freelance)',
    period: 'Nov 2024 to Dec 2024',
    stack: ['Next.js', 'React', 'Tailwind CSS', 'Framer Motion', 'MongoDB', 'Mongoose', 'Vercel'],
    live: 'https://srsclasses.com',
    code: 'https://github.com/imawadh/srs-website',
    homeFeatured: false,
    hasShots: false,
    story: {
      context:
        'SRS Classes is an educational web app for students preparing for competitive exams. I built and shipped it as a solo freelance contractor.',
      problem:
        'Students use whatever device they have, often on slow connections. The app had to feel fast and stay reliable as daily traffic grew, delivered by one developer.',
      built: [
        'A responsive Next.js and React web app with structured course content.',
        'Server-side rendered pages, asset compression and SEO work.',
        'The whole lifecycle solo: development, deployment, monitoring and maintenance.',
      ],
      results: ['Used by 1,500+ daily active users.', 'Page load time cut by about 30%.'],
    },
    todo: ['The live site showed a "launching soon" page earlier; check srsclasses.com before linking it prominently.'],
    description:
      'A responsive ed-tech web app built with Next.js and React for competitive-exam aspirants, serving 1,500+ daily active users. SSR optimisations and asset compression cut page load times by ~30%.',
    tags: ['Next.js', 'React', 'Tailwind CSS', 'Framer Motion', 'Mongoose', 'MongoDB'],
    status: 'live',
    featured: false,
    caseStudy: '/work/srs-classes',
  },
  {
    slug: 'cryptofolio',
    category: 'personal',
    type: 'personal',
    index: '02',
    name: 'Cryptofolio',
    client: 'Personal project',
    outcome: 'A crypto portfolio tracker with live prices and risk-free demo trading.',
    tagline: 'Crypto portfolio tracker',
    role: 'Full Stack Developer',
    stack: ['Next.js 14', 'Express', 'MongoDB', 'JWT', 'CoinGecko API'],
    live: 'https://crytofolio.vercel.app',
    code: 'https://github.com/imawadh/crytofolio',
    homeFeatured: false,
    hasShots: true,
    story: {
      context:
        'Cryptofolio is a crypto portfolio platform where users track assets and practise trading without risking real money.',
      problem:
        'Investors needed one calm view of their holdings and a safe way to test a strategy, without a heavy backend or balances that drift out of sync.',
      built: [
        'A Next.js 14 frontend on Vercel and an Express REST API on Render (MVC), with MongoDB through Mongoose.',
        'Live prices from the CoinGecko API and TradingView charts, loaded in the browser to keep the backend lean.',
        'A virtual demo-trading engine: every user starts with $10,000, and holdings are computed by replaying buy/sell history.',
        'JWT auth with bcrypt, Helmet security headers and rate limiting.',
      ],
      results: ['Live on Vercel and Render. Holdings are always computed from the recorded trades, so they cannot drift.'],
    },
    description:
      'A decoupled MERN platform — Next.js 14 frontend, Express REST API — with live CoinGecko prices, TradingView charts, and a virtual demo-trading engine that computes holdings by replaying buy/sell history.',
    tags: ['Next.js 14', 'React 18', 'Express', 'MongoDB', 'JWT', 'CoinGecko API'],
    status: 'live',
    featured: true,
    caseStudy: '/work/cryptofolio',
  },
];

/** Top 4 for the homepage bento grid (REDESIGN.md 2.5). */
export const homeProjects = projects.filter((p) => p.homeFeatured);
export const projectsByCategory = (c: ProjectCategory) => projects.filter((p) => p.category === c);
export const getProject = (slug: string) => projects.find((p) => p.slug === slug);

// ── Legacy exports for the old pages (removed in Phases 3 and 4). ──
const legacySlugs = ['prescripto', 'cryptofolio', 'axiora-learning', 'evaa', 'srs-classes', 'prsnn'];
/** @deprecated The six projects the old pages show. */
export const legacyProjects = legacySlugs.map((s) => getProject(s)!);
/** @deprecated */
export const personalProjects = legacyProjects.filter((p) => p.type === 'personal');
/** @deprecated */
export const freelanceProjects = legacyProjects.filter((p) => p.type === 'freelance');
/** @deprecated use homeProjects */
export const featuredProjects = legacyProjects.filter((p) => p.featured);

export const categoryLabel: Record<ProjectCategory, string> = {
  internship: 'Internship',
  client: 'Client work',
  freelance: 'Freelance',
  personal: 'Personal',
};
