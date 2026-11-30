/**
 * Skills, grouped. Source of truth: REDESIGN.md section 2.7.
 * Docker confirmed by Awadh on 30 Nov 2026.
 */

/** Shown as the hero set. */
export const topSkills = ['Next.js', 'TypeScript', 'Node.js', 'AWS', 'PostgreSQL'];

export const skillGroups: { title: string; items: string[] }[] = [
  { title: 'Frontend', items: ['Next.js', 'React', 'TypeScript', 'Tailwind CSS', 'Framer Motion'] },
  { title: 'Backend', items: ['Node.js', 'Express', 'NestJS', 'REST APIs', 'Socket.io', 'Django', 'Flask'] },
  { title: 'Data', items: ['PostgreSQL', 'MongoDB', 'MySQL', 'Prisma', 'Mongoose'] },
  {
    title: 'Cloud and DevOps',
    items: ['AWS (Amplify, EC2, CloudFront)', 'Vercel', 'Render', 'GitHub Actions', 'Docker'],
  },
  {
    title: 'Analytics and SEO',
    items: ['GA4', 'GTM', 'Meta Conversions API', 'Mixpanel', 'PostHog', 'Sentry', 'Technical SEO', 'GEO/AEO'],
  },
  { title: 'AI/ML', items: ['Python', 'scikit-learn', 'LLM integrations'] },
  { title: 'Languages', items: ['TypeScript', 'JavaScript', 'Python', 'C++', 'Java', 'SQL'] },
];

export const currentlyLearning = 'Android and iOS (first app in development)';
