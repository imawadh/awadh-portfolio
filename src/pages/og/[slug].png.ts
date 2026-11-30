/**
 * Open Graph images (1200x630), one per page, generated at build time with satori + resvg.
 * Each shows the name, title and page name (REDESIGN.md 4.6).
 */
import type { APIRoute, GetStaticPaths } from 'astro';
import { readFile } from 'node:fs/promises';
import { createRequire } from 'node:module';
import satori from 'satori';
import { Resvg } from '@resvg/resvg-js';
import { profile } from '../../data/profile';
import { projects } from '../../data/projects';

const require = createRequire(import.meta.url);
const font = (p: string) => readFile(require.resolve(p));

const pages: Record<string, { label: string; title: string }> = {
  home: { label: 'Portfolio', title: 'I build production web apps, end to end.' },
  work: { label: 'Work', title: 'Production apps, shipped for real clients.' },
  services: { label: 'Services', title: 'Websites and web apps that ship, and keep working.' },
  experience: { label: 'Experience', title: 'Two years of shipping production work.' },
  about: { label: 'About', title: "Hi, I'm Awadh." },
  contact: { label: 'Contact', title: "Let's build something." },
  ...Object.fromEntries(
    projects.map((p) => [
      `work-${p.slug}`,
      { label: 'Case study', title: p.client === 'Personal project' ? p.name : p.client },
    ]),
  ),
};

export const getStaticPaths: GetStaticPaths = () =>
  Object.entries(pages).map(([slug, page]) => ({ params: { slug }, props: page }));

type Node = { type: string; props: Record<string, unknown> };
const h = (type: string, style: Record<string, unknown>, children?: unknown): Node => ({
  type,
  props: { style, children },
});

export const GET: APIRoute = async ({ props }) => {
  const { label, title } = props as { label: string; title: string };
  const [serif, regular, semibold] = await Promise.all([
    font('@fontsource/instrument-serif/files/instrument-serif-latin-400-normal.woff'),
    font('@fontsource/inter/files/inter-latin-400-normal.woff'),
    font('@fontsource/inter/files/inter-latin-600-normal.woff'),
  ]);

  const tree = h(
    'div',
    {
      width: 1040, // 1200 minus horizontal padding (satori sizes content-box)
      height: 486, // 630 minus vertical padding
      display: 'flex',
      flexDirection: 'column',
      justifyContent: 'space-between',
      padding: '72px 80px',
      backgroundColor: '#0B0D12',
      backgroundImage: 'radial-gradient(circle at 18% 12%, rgba(124,156,255,0.22), rgba(11,13,18,0) 55%)',
      color: '#E8EAF0',
      fontFamily: 'Inter',
    },
    [
      h('div', { display: 'flex', alignItems: 'center', justifyContent: 'space-between' }, [
        h('div', { display: 'flex', fontFamily: 'Instrument Serif', fontSize: 40 }, profile.name),
        h(
          'div',
          {
            display: 'flex',
            padding: '8px 20px',
            border: '1px solid #252A35',
            borderRadius: 999,
            fontSize: 22,
            fontWeight: 600,
            letterSpacing: 2,
            textTransform: 'uppercase',
            color: '#7C9CFF',
          },
          label,
        ),
      ]),
      h(
        'div',
        { display: 'flex', fontFamily: 'Instrument Serif', fontSize: title.length > 34 ? 76 : 96, lineHeight: 1.05, letterSpacing: -1.5, maxWidth: 1000 },
        title,
      ),
      h('div', { display: 'flex', alignItems: 'center', justifyContent: 'space-between', fontSize: 26, color: '#9097A6' }, [
        h('div', { display: 'flex', alignItems: 'center' }, [
          h('div', { width: 14, height: 14, borderRadius: 999, backgroundColor: '#5EEAD4', marginRight: 16 }),
          h('div', { display: 'flex' }, profile.titleLong),
        ]),
        h('div', { display: 'flex' }, 'awadh.tech'),
      ]),
    ],
  );

  const svg = await satori(tree as unknown as Parameters<typeof satori>[0], {
    width: 1200,
    height: 630,
    fonts: [
      { name: 'Instrument Serif', data: serif, weight: 400, style: 'normal' },
      { name: 'Inter', data: regular, weight: 400, style: 'normal' },
      { name: 'Inter', data: semibold, weight: 600, style: 'normal' },
    ],
  });
  const png = new Resvg(svg, { fitTo: { mode: 'width', value: 1200 } }).render().asPng();
  return new Response(new Uint8Array(png), { headers: { 'Content-Type': 'image/png' } });
};
