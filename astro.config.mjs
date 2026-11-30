// @ts-check
import { defineConfig } from 'astro/config';
import sitemap from '@astrojs/sitemap';
import mdx from '@astrojs/mdx';

/** Old URLs → new ones (REDESIGN.md section 3). Amplify also serves real 301s; see amplify-redirects.json. */
const oldProjectSlugs = ['prescripto', 'cryptofolio', 'axiora-learning', 'evaa', 'srs-classes', 'prsnn'];

// https://astro.build/config
export default defineConfig({
  site: 'https://www.awadh.tech',
  trailingSlash: 'ignore',
  integrations: [
    mdx(),
    sitemap({
      filter: (page) => !page.includes('/404'),
    }),
  ],
  redirects: {
    '/projects': '/work',
    ...Object.fromEntries(oldProjectSlugs.map((s) => [`/projects/${s}`, `/work/${s}`])),
    '/skills': '/about#skills',
    '/certifications': '/about#credentials',
  },
  image: {
    domains: ['awadh-portfolio-website.s3.ap-south-1.amazonaws.com'],
  },
});
