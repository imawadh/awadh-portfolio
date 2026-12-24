# awadh.tech

Astro 6 + Tailwind portfolio, hosted on AWS Amplify. Do not switch frameworks.

- **Read `REDESIGN.md` before any UI or copy change.** It is the source of truth for content, design and build phases. It overrides `CONTEXT.md` and `PORTFOLIO_REVIEW.md`.
- **Facts rule:** only use facts from `REDESIGN.md` and the data files in `src/data/`. Never invent numbers, clients, dates or testimonials. If something is missing, leave a visible TODO and say so.
- All copy lives in typed files in `src/data/`. Pages hold layout only.
- Work happens on the `redesign` branch, one phase at a time (REDESIGN.md section 9), with a commit per phase.
- Before saying a phase is done: `npm run build` and `npx astro check` must pass.

Confirmed values (30 Nov 2026): CGPA 8.33, graduation Dec 2027, IAVerse start Feb 2026, Docker listed, phone shown on the contact page only (not in JSON-LD).

Theme: dark only (Awadh's decision, 30 Nov 2026). The light theme and toggle from REDESIGN.md 4.1 were removed; do not add them back.

Work categories: only Internship (Cadabam's Group, IAVerse, Kaika AI) and Freelance (SRS Classes, EVAA, Axiora), plus Personal builds. Never say "client work". Internships have no screenshots or public links; do not ask for or promise them.

Prsnn was removed from the site at Awadh's request (24 Dec 2026); do not add it back, even though REDESIGN.md still lists it.
