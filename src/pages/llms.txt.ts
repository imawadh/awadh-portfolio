/**
 * llms.txt: a plain-text summary for AI search engines, built from src/data so it stays in sync.
 */
import type { APIRoute } from 'astro';
import { site, profile, socials, stats } from '../data/profile';
import { jobs, education } from '../data/experience';
import { projects } from '../data/projects';
import { services } from '../data/services';
import { topSkills } from '../data/skills';

export const GET: APIRoute = () => {
  const u = (p: string) => `${site.url}${p}`;
  const body = `# ${profile.name}

> ${profile.positioning} Based in ${profile.location}, working remote across time zones. ${profile.availability}.

## Contact
- Email: ${profile.email} (${profile.emailNote.toLowerCase()})
- Hire me: ${u('/contact?type=freelance')}
- Internships: ${u('/contact?type=internship')}
${socials.filter((s) => s.icon !== 'mail').map((s) => `- ${s.label}: ${s.url}`).join('\n')}

## Services
${services.map((s) => `- [${s.title}](${u(`/services#${s.slug}`)}): ${s.outcome}`).join('\n')}

## Experience
${jobs.map((j) => `- ${j.role}, ${j.company} (${j.start} to ${j.end}, ${j.location}): ${j.highlights[0]}`).join('\n')}

## Case studies
${projects.map((p) => `- [${p.client === 'Personal project' ? p.name : p.client}](${u(`/work/${p.slug}`)}): ${p.outcome} Stack: ${p.stack.join(', ')}.`).join('\n')}

## Numbers
${stats.map((s) => `- ${s.value} ${s.label}`).join('\n')}

## Education
${education.map((e) => `- ${e.degree}, ${e.school} (${e.start} to ${e.end}${e.grade ? `, ${e.grade}` : ''})`).join('\n')}

## Core stack
${topSkills.join(', ')}

## Pages
- [Home](${u('/')})
- [Work](${u('/work')})
- [Services](${u('/services')})
- [Experience](${u('/experience')})
- [About](${u('/about')})
- [Contact](${u('/contact')})
- [Résumé (PDF)](${u(profile.resumeUrl)})
`;
  return new Response(body, { headers: { 'Content-Type': 'text/plain; charset=utf-8' } });
};
