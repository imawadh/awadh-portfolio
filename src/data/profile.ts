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
  /** Résumé PDF. REDESIGN.md wants /resume.pdf; the file is still /My-Resume.pdf until Phase 6. */
  resumeUrl: '/My-Resume.pdf',
  /** TODO(Awadh): supply a professional headshot for the About section. */
  headshot: null as string | null,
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

/** "Shipped for" strip under the hero. */
export const shippedFor: { name: string; country?: string }[] = [
  { name: "Cadabam's Group" },
  { name: 'IAVerse' },
  { name: 'Kaika AI', country: 'Japan' },
  { name: 'EVAA Enterprises', country: 'Singapore' },
  { name: 'Axiora Learning' },
  { name: 'SRS Classes' },
];

/** Only these stats. Every one is verifiable (REDESIGN.md 2.3). */
export const stats: { value: string; label: string }[] = [
  { value: '1,200+', label: 'pages migrated from WordPress to Next.js' },
  { value: '3', label: 'countries shipped to (India, Japan, Singapore)' },
  { value: '1,500+', label: 'daily users on SRS Classes app' },
  { value: '2,100+', label: 'GitHub commits' },
  { value: '1,000+', label: 'DSA problems solved (LeetCode, Codeforces)' },
];
