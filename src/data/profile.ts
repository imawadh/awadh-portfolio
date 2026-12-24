/**
 * Who Awadh is, how to reach him, and the copy that introduces him.
 * Source of truth: REDESIGN.md section 2.1 to 2.3. Do not add facts that are not there.
 */

export const site = {
  url: 'https://www.awadh.tech',
  name: 'Awadh Kishor Singh',
} as const;

export const profile = {
  name: 'Awadh Kishor Singh',
  firstName: 'Awadh',
  handle: 'imawadh',
  socialHandle: 'im_awadh_',
  title: 'Full-Stack Engineer',
  titleLong: 'Full-Stack Engineer (Next.js, Node.js, AWS)',
  positioning:
    "Full-Stack Engineer (Next.js, Node.js, AWS). I've shipped production apps for startups in India, Japan and Singapore.",
  location: 'Bengaluru, India',
  locationNote: 'Works remote across time zones',
  email: 'awadhkishorsingh241@gmail.com',
  emailNote: 'Replies within a day',
  /** Shown on the contact page only. Keep it out of JSON-LD and other pages. */
  phone: { display: '+91 79850 00241', href: 'tel:+917985000241' },
  availability: 'Open to freelance projects and paid full-stack internships (remote or Bengaluru)',
  /** Résumé PDF in public/. TODO(Awadh): replace public/resume.pdf with your updated résumé. */
  resumeUrl: '/resume.pdf',
  /** Portrait already hosted for the old site. TODO(Awadh): swap in a new professional headshot if you have one. */
  headshot: 'https://awadh-portfolio-website.s3.ap-south-1.amazonaws.com/images/awadh-about.webp',
} as const;

export interface Social {
  label: string;
  url: string;
  icon: 'github' | 'linkedin' | 'x' | 'instagram' | 'mail';
}

export const socials: Social[] = [
  { label: 'LinkedIn', url: 'https://www.linkedin.com/in/imawadh', icon: 'linkedin' },
  { label: 'GitHub', url: 'https://github.com/imawadh', icon: 'github' },
  { label: 'X', url: 'https://x.com/im_awadh_', icon: 'x' },
  { label: 'Instagram', url: 'https://www.instagram.com/im_awadh_/', icon: 'instagram' },
  { label: 'Email', url: 'mailto:awadhkishorsingh241@gmail.com', icon: 'mail' },
];

export const hero = {
  eyebrow: 'Available for freelance and paid internships · Remote',
  h1: 'I build production web apps, end to end.',
  sub: "Full-stack engineer (Next.js, Node.js, AWS). I've shipped booking systems, CRM pipelines and 1,200+ page migrations for startups in India, Japan and Singapore.",
  primaryCta: { label: 'Start a project', href: '/contact?type=freelance' },
  secondaryCta: { label: 'Hiring an intern?', href: '/contact?type=internship' },
  tertiaryLink: { label: 'Résumé (PDF)', href: profile.resumeUrl },
} as const;

/** Proof strip under the hero: internships first, then freelance clients. */
export const proofGroups: { label: string; names: { name: string; country?: string }[] }[] = [
  {
    label: 'Interned for',
    names: [{ name: "Cadabam's Group" }, { name: 'IAVerse' }, { name: 'Kaika AI', country: 'Japan' }],
  },
  {
    label: 'Shipped for',
    names: [{ name: 'EVAA Enterprises', country: 'Singapore' }, { name: 'Axiora Learning' }, { name: 'SRS Classes' }],
  },
];

/** Only these stats. Every one is verifiable (REDESIGN.md 2.3). */
export const stats: { value: string; label: string }[] = [
  { value: '1,200+', label: 'pages migrated from WordPress to Next.js' },
  { value: '3', label: 'countries shipped to (India, Japan, Singapore)' },
  { value: '1,500+', label: 'daily users on SRS Classes app' },
  { value: '2,100+', label: 'GitHub commits' },
  { value: '1,000+', label: 'DSA problems solved (LeetCode, Codeforces)' },
];

/** About copy. Every claim here is in REDESIGN.md section 2. */
export const about = {
  short:
    "I'm Awadh, a full-stack engineer in Bengaluru. I take products from database to deploy: Next.js and React on the front, Node.js or NestJS behind, PostgreSQL or MongoDB underneath, shipped on AWS or Vercel.",
  ai: "I also bring applied ML. At Kaika AI I trained the scikit-learn model that generates employee alignment scores, the core of their platform, and I work with LLM integrations.",
  study:
    "I'm studying for a BS in Data Science & Applications at IIT Madras (CGPA 8.33), and I'm learning Android and iOS, with my first app in development.",
  long: [
    "I'm a full-stack engineer based in Bengaluru, working remote across time zones. Over the last two years I've shipped production web apps for startups and growing companies in India, Japan and Singapore.",
    "Most recently, at Cadabam's Group, I moved Webflow, WordPress and Lovable sites to Next.js on AWS Amplify, sent every lead into one CRM with source tracking, and built OTP-verified doctor booking. Before that, at IAVerse, I migrated a 1,200+ page WordPress ecosystem to Next.js with zero data loss.",
    'I also run GetSEODone (getseodone.in), where I handle SEO, AEO and GEO work.',
    "I care about the parts clients feel: pages that load fast, rankings that survive a migration, analytics that answer real questions, and handovers a team can maintain.",
  ],
};
