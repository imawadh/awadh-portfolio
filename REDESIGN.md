# awadh.tech Redesign: Master Prompt for Claude Code

> **How to use this file**
> 1. Copy this file into the root of the `awadh-portfolio` repo (next to `CONTEXT.md`) as `REDESIGN.md`.
> 2. Open the repo in Claude Code and send the **Kickoff message** in section 0.
> 3. Work phase by phase (section 9). Review each phase in the browser before saying "next".
>
> Facts below were checked on 30 Nov 2026 against awadh.tech, linkedin.com/in/imawadh and github.com/imawadh. Where those sources disagree, it is marked **CONFIRM** so you can pick the right value before Claude starts.

---

## 0. Kickoff message (paste this into Claude Code)

```
Read REDESIGN.md fully, then read CONTEXT.md, src/data/projects.ts, src/styles/global.css,
tailwind.config.cjs and every file in src/pages and src/layouts.

You are redesigning my existing Astro portfolio (awadh.tech). Do NOT start a new project and
do NOT switch frameworks. Keep Astro + Tailwind + AWS Amplify.

Before writing any code:
1. Summarise what exists today (pages, components, data files, styles) in 10 bullets.
2. List every place where the current content differs from the "Source of truth" in REDESIGN.md.
3. Propose the file-by-file plan for Phase 1 only, and wait for my "go".

Rules: only use facts from REDESIGN.md. Never invent numbers, clients, dates or testimonials.
If something is missing, leave a clearly marked TODO and tell me.
```

---

## 1. Goal of the redesign

The site has two jobs, in this order:

1. **Win freelance clients** (India and abroad): founders and small businesses who need a website, a WordPress to Next.js migration, a booking or CRM system, or an MVP. They should understand in 5 seconds what Awadh builds, see proof, and contact him.
2. **Win paid full-stack internships** (remote first, abroad first, or Bengaluru): founders, CTOs and recruiters who want evidence of shipped production work.

Every section must answer one of: *What does he build? Has he done it for real companies? How do I hire him?*

**Positioning line (use everywhere):**
> Full-Stack Engineer (Next.js, Node.js, AWS). I've shipped production apps for startups in India, Japan and Singapore.

Change the role title from "Full Stack AI Developer" to **"Full-Stack Engineer"** to match LinkedIn. Mention AI/ML as a strength (Kaika AI scoring model, LLMs), not as the title.

---

## 2. Source of truth (all content)

### 2.1 Identity

| Field | Value |
|---|---|
| Name | Awadh Kishor Singh |
| Handle | imawadh (X / Instagram: im_awadh_) |
| Title | Full-Stack Engineer (Next.js, Node.js, AWS) |
| Location | Bengaluru, India · works remote across time zones |
| Email | awadhkishorsingh241@gmail.com (replies within a day) |
| LinkedIn | https://www.linkedin.com/in/imawadh |
| GitHub | https://github.com/imawadh |
| X | https://x.com/im_awadh_ |
| Instagram | https://www.instagram.com/im_awadh_/ |
| Education | BS in Data Science & Applications, IIT Madras. CGPA **CONFIRM: 8.33 (LinkedIn) vs 8.27 (current site)**. End date **CONFIRM: Jun 2028 (site) vs Dec 2027**. |
| School | Intermediate, Central Hindu Boys' School (BHU), Varanasi, Apr 2021 to Jun 2023 |
| Availability | Open to freelance projects and paid full-stack internships (remote or Bengaluru) |

### 2.2 Hero copy

- **Eyebrow:** Available for freelance and paid internships · Remote
- **H1:** I build production web apps, end to end.
- **Sub:** Full-stack engineer (Next.js, Node.js, AWS). I've shipped booking systems, CRM pipelines and 1,200+ page migrations for startups in India, Japan and Singapore.
- **Primary CTA:** Start a project → `/contact?type=freelance`
- **Secondary CTA:** Hiring an intern? → `/contact?type=internship`
- **Tertiary link:** Résumé (PDF)
- **Proof strip under hero:** "Shipped for" Cadabam's Group · IAVerse · Kaika AI (Japan) · EVAA Enterprises (Singapore) · Axiora Learning · SRS Classes

### 2.3 Stats (only these, all verifiable)

| Value | Label |
|---|---|
| 1,200+ | pages migrated from WordPress to Next.js |
| 3 | countries shipped to (India, Japan, Singapore) |
| 1,500+ | daily users on SRS Classes app |
| 2,100+ | GitHub commits |
| 1,000+ | DSA problems solved (LeetCode, Codeforces) |

### 2.4 Experience (newest first)

**Software Engineer Intern, Cadabam's Group** · Aug 2026 to Nov 2026 · Bengaluru, hybrid · healthcare
- Migrated Webflow, WordPress and Lovable sites to Next.js on AWS Amplify (thousands of pages), with redirects that kept search rankings.
- Unified lead capture: every site sends leads to one Cadabams CRM API with automatic source tracking (Google Ads, Meta, Organic, Referral), replacing Freshsales and Odoo.
- Built OTP-verified online doctor booking with live fees and slots, linked to the Consult app.
- Built fast campaign landing pages, JSON-LD schema, sitemaps and llms.txt for Google and AI search.
- Set up GTM, GA4, Meta Conversions API and Mixpanel tracking.
- Added GitHub Actions CI, size-tuned Amplify builds and a CloudFront image CDN.
- Built a diagnostics test cart with Crelio booking and a doctor-roster CMS (Postgres, Clerk).
- Stack: Next.js, React, TypeScript, AWS (Amplify, CloudFront), PostgreSQL, Clerk, GitHub Actions, technical SEO, CRM integration.

**Full Stack Engineer Intern, IAVerse** · **CONFIRM: Mar 2026 (LinkedIn) vs Feb 2026 (site)** to Aug 2026 · Remote
- Migrated Cadabams Hospitals' 1,200+ page web ecosystem (cadabamshospitals.com, cadabams.org, mindtalk.in and more) from WordPress to Next.js, rebuilding content architecture, routing and UI with zero data loss.
- Built a doctor-patient booking and management module with REST APIs (NestJS): scheduling, patient records, provider workflows.
- Instrumented Mixpanel and Sentry with step-level error tracking, fixing 5 to 6 recurring production issues.
- Led SEO, GEO and AEO work, raising organic traffic 5 to 6%.
- Stack: Next.js, React, Tailwind CSS, NestJS, Strapi, Mixpanel, Sentry.

**Full Stack AI Engineer, Kaika AI** · Nov 2025 to Feb 2026 · Japan, remote, part-time
- Built the full-stack web app for Kaika AI's workforce alignment platform (Next.js, React, Node.js, Express).
- Trained a scikit-learn model in Python that generates employee alignment scores, the platform's core scoring engine.
- Deployed on AWS Amplify (frontend) and AWS EC2 (backend), including production environment config.

**Full Stack Developer (Freelance), SRS Classes** · Nov 2024 to Dec 2024 · Remote
- Built and shipped a responsive educational web app (Next.js, React) used by 1,500+ daily active users.
- Cut page load time about 30% with SSR, asset compression and SEO work. Owned the whole lifecycle solo.

**Freelance clients (show as a "Freelance" group or as projects):** EVAA Enterprises (Singapore), Axiora Learning, Prsnn.

### 2.5 Projects / case studies (order matters)

Each case study page uses the same template: **Client and context → Problem → What I built → Results → Stack → Links**. Pull existing case-study text from `src/pages/projects/*.astro` and rewrite it into that template.

1. **Cadabam's Group: healthcare web platform** (NEW, flagship). Migration of thousands of pages, unified CRM lead pipeline, OTP doctor booking, analytics, CI/CD. No public code (client work). **TODO: add 2 to 3 screenshots and live URLs Awadh approves.**
2. **Prescripto: hospital prescription management system.** Multi-portal (patient, doctor, admin). Next.js, React, Express, MongoDB, Mongoose, JWT. Live: https://awadh-patient-app.vercel.app · Code: https://github.com/imawadh/Hospital-Prescripto
3. **EVAA Enterprises (Singapore):** site for an AI research and ventures holding company. Next.js, React, Tailwind, Vercel. Live: https://www.evaa.enterprises
4. **Kaika AI (Japan):** workforce alignment platform with an ML scoring engine. Next.js, Node, Express, Python, scikit-learn, AWS. (NEW case study)
5. **Prsnn:** peer-to-peer companion marketplace with real-time booking and Razorpay payments. Next.js, React, Express, MongoDB, Socket.io, Razorpay. Live: https://www.prsnn.com
6. **Axiora Learning:** site and backend for an academic coaching institute. TypeScript frontend and backend (repos: axiora-learning-frontend, axiora-learning-backend).
7. **SRS Classes:** educational web app, 1,500+ daily users.
8. **Cryptofolio:** crypto portfolio tracker. Next.js 14, Express, MongoDB, JWT, CoinGecko API. Live: https://crytofolio.vercel.app · Code: https://github.com/imawadh/crytofolio

Homepage shows the top 4 as large cards. The rest live on `/work`.

### 2.6 Services (NEW section, for freelance clients)

Match the 5 services on LinkedIn "Providing services". Each card: title, one-line outcome, what's included, "Starting from: contact for a quote".

1. **Business websites** (Next.js, fast, SEO-ready, CMS optional).
2. **WordPress / Webflow → Next.js migrations** without losing rankings (redirect maps, schema, sitemaps).
3. **Booking, CRM and lead systems** (OTP booking, payments with Razorpay, one CRM for all leads, source tracking).
4. **MVPs and full-stack web apps** (Next.js, Node or NestJS, PostgreSQL or MongoDB, on AWS or Vercel).
5. **SEO, analytics and performance** (GA4, GTM, Meta CAPI, Mixpanel, Core Web Vitals, JSON-LD, llms.txt).

Add a 4-step **"How I work"** strip: Call → Scope and fixed quote → Build with weekly demos → Launch and handover.

Do NOT print prices on the site.

### 2.7 Skills (group, keep it short)

- **Frontend:** Next.js, React, TypeScript, Tailwind CSS, Framer Motion
- **Backend:** Node.js, Express, NestJS, REST APIs, Socket.io, Django, Flask
- **Data:** PostgreSQL, MongoDB, MySQL, Prisma, Mongoose
- **Cloud and DevOps:** AWS (Amplify, EC2, CloudFront), Vercel, Render, GitHub Actions, Docker if true (**CONFIRM**)
- **Analytics and SEO:** GA4, GTM, Meta Conversions API, Mixpanel, PostHog, Sentry, technical SEO, GEO/AEO
- **AI/ML:** Python, scikit-learn, LLM integrations
- **Languages:** TypeScript, JavaScript, Python, C++, Java, SQL
- **Currently learning:** Android and iOS (first app in development)

Show the top 5 (Next.js, TypeScript, Node.js, AWS, PostgreSQL) as the hero set; the rest as compact chips.

### 2.8 Credentials

- The Complete Full-Stack Web Development Bootcamp, Dr. Angela Yu (Udemy), Jan 2026
- Python Certification, Intellipaat, Apr 2025
- Mathematics for Data Science & ML Bootcamp, Krish Naik (Udemy), Mar 2025
- Complete Data Analysis Bootcamp, Jan 2025

Keep existing "Verify" links from `src/pages/certifications.astro`.

### 2.9 Testimonials

None are confirmed yet. Add an empty, hidden `testimonials` array in `src/data/` with a TODO. **Never generate fake quotes.** (Ask Cadabams, Kaika AI, EVAA or SRS for one line each and add them later; testimonials convert freelance clients better than anything else on the page.)

---

## 3. Information architecture

```
/                 Home (hero, proof strip, stats, featured work, services, experience preview, about, contact CTA)
/work             All projects (filter: Client work / Freelance / Personal)
/work/[slug]      Case study (shared template)
/services         Services, process, FAQ, CTA
/experience       Timeline + education
/about            Story, skills, credentials, currently learning
/contact          Form with type switch (Freelance project / Internship / Other) + email + LinkedIn
/resume.pdf       Downloadable résumé
/404              Friendly 404 with links home
```

Keep 301 redirects from old URLs: `/projects` → `/work`, `/projects/*` → `/work/*`, `/skills` and `/certifications` → `/about#skills` and `/about#credentials` (add to `customHttp.yml` / Amplify redirects or Astro `redirects` config).

Navbar: Work · Services · Experience · About · **Hire me** (button). Sticky, blurs on scroll, collapses to a sheet menu on mobile.

---

## 4. Design system

**Direction:** "Engineering notebook, premium finish." Calm, high-contrast, lots of whitespace, one confident accent, real product screenshots doing the talking. Dark mode first (developer audience) with an equally polished light mode. It should feel like Linear / Vercel / Stripe docs quality, not a template.

### 4.1 Color tokens (CSS variables, used through Tailwind)

| Token | Dark | Light | Use |
|---|---|---|---|
| `--bg` | `#0B0D12` | `#FAFAF7` | page background |
| `--surface` | `#12151C` | `#FFFFFF` | cards |
| `--surface-2` | `#1A1E27` | `#F2F2EC` | hover, inputs |
| `--border` | `#252A35` | `#E4E4DC` | 1px hairlines |
| `--text` | `#E8EAF0` | `#14161C` | body headings |
| `--muted` | `#9097A6` | `#5B6170` | secondary text |
| `--accent` | `#7C9CFF` | `#3355E0` | links, CTAs, focus rings |
| `--accent-2` | `#5EEAD4` | `#0F9F8C` | "available" dot, success, small highlights only |
| `--warn` | `#F5B454` | `#B7791F` | badges like "In progress" |

Rules: one accent per screen region; text contrast at least 4.5:1 (check with a contrast checker); no pure black or pure white; a subtle radial gradient or grid-dot texture behind the hero only.

Theme: respect `prefers-color-scheme`, add a toggle in the navbar, store the choice in `localStorage`, and set the theme in an inline script in `<head>` to avoid a flash.

### 4.2 Typography

- **Display / headings:** `Instrument Serif` (or keep `Young Serif` if you prefer the current feel) for H1/H2 only.
- **UI and body:** `Inter` variable (or `Geist`).
- **Mono:** `JetBrains Mono` for tags, stats labels, dates and code-like details.
- Self-host fonts with `@fontsource` packages, `font-display: swap`, preload only the hero weights.

Scale (fluid with `clamp`):
| Role | Size | Weight / leading |
|---|---|---|
| H1 | clamp(2.5rem, 6vw, 4.5rem) | 400 serif, 1.05, tracking -0.02em |
| H2 | clamp(1.75rem, 3.5vw, 2.75rem) | 400 serif, 1.1 |
| H3 | 1.25rem | 600 sans, 1.3 |
| Body | 1.0625rem | 400, 1.65 |
| Small / meta | 0.875rem | 500 mono, uppercase, tracking 0.06em |

Max line length 68ch for paragraphs.

### 4.3 Layout

- Container max width 1200px, side padding 20px mobile / 32px desktop.
- 12-column grid on desktop, single column under 768px.
- Section spacing: 96px desktop, 64px mobile. Consistent 8px spacing scale.
- Radius: 14px cards, 10px buttons, 999px pills. Borders are 1px `--border`; shadows only on hover and very soft.
- Featured work: bento grid (one 2x wide flagship card for Cadabam's, three standard cards). Each card: screenshot in a browser-frame mock, client + country flag text, one-line outcome, 3 stack chips, "Case study →".
- Experience: vertical timeline with company, role, dates in mono, 2 bullet highlights, "Read more" expands the rest.
- Mobile: sticky bottom "Hire me" pill after the hero scrolls out of view.

### 4.4 Components to build (one file each in `src/components/`)

`Navbar`, `ThemeToggle`, `Hero`, `ProofStrip`, `StatGrid`, `ProjectCard`, `BentoGrid`, `ServiceCard`, `ProcessSteps`, `Timeline`, `SkillChips`, `CredentialCard`, `CTASection`, `ContactForm`, `Footer`, `CaseStudyLayout`, `SEO` (head tags), `Badge`, `Button` (primary / secondary / ghost).

All content comes from typed data files in `src/data/` (`profile.ts`, `experience.ts`, `projects.ts`, `services.ts`, `skills.ts`, `credentials.ts`, `testimonials.ts`). Pages contain layout only, no hard-coded copy. Use Astro content collections (Markdown/MDX) for case studies.

### 4.5 Motion

Subtle and fast. Nothing should delay reading.
- Section reveal: fade + 12px rise, 400ms, `cubic-bezier(0.22, 1, 0.36, 1)`, stagger 60ms, once only (IntersectionObserver, no heavy library).
- Cards: 2px lift + border turns `--accent` at 30% on hover, 200ms.
- Hero: availability dot pulses gently; no typing effects, no particle backgrounds.
- Page transitions: Astro View Transitions, cross-fade 200ms.
- Respect `prefers-reduced-motion`: turn all of the above off.

### 4.6 Imagery

- Real screenshots only, exported as AVIF/WebP via `astro:assets`, with width/height set, lazy below the fold.
- A professional headshot in the About section (TODO: Awadh to supply).
- Open Graph image per page (1200x630) generated at build time with name, title and page name.

---

## 5. Tech stack and constraints

- **Framework:** Astro 6 (existing), TypeScript strict, Tailwind CSS (existing config, rewritten to use the tokens above). Keep `@astrojs/sitemap`. Add `@astrojs/mdx` for case studies.
- **Interactivity:** plain TypeScript islands. Add React or Preact only if a component truly needs it.
- **Contact form:** POST to a serverless endpoint or a form service (Formspree / Web3Forms / an AWS Lambda + SES). Fields: name, email, type (Freelance / Internship / Other), budget range (freelance only: under ₹25K, ₹25K to 75K, ₹75K+, USD), timeline, message. Honeypot field for spam. Pre-select type from `?type=`.
- **Hosting:** AWS Amplify (existing `amplify.yml`). Keep security headers in `customHttp.yml`.
- **Analytics:** Plausible or GA4 (lightweight), with events for: Hire me click, Résumé download, contact form submit, case-study view.
- **Performance budget:** Lighthouse 95+ on all four scores (mobile), LCP under 2.0s, CLS under 0.05, under 100KB JS on the homepage.
- **Accessibility:** WCAG 2.2 AA. Semantic landmarks, skip link, visible focus rings, alt text on every image, keyboard-usable menu and theme toggle.

---

## 6. SEO and AI-search

- Title pattern: `{Page} · Awadh Kishor Singh, Full-Stack Engineer`. Home title: `Awadh Kishor Singh · Full-Stack Engineer (Next.js, Node.js, AWS)`.
- Unique meta description per page (150 to 160 chars). Home: "Full-stack engineer in Bengaluru building Next.js, Node.js and AWS apps. Shipped for startups in India, Japan and Singapore. Open to freelance and internships."
- Canonical URLs on `https://www.awadh.tech`, OG + Twitter cards on every page.
- JSON-LD: `Person` (name, jobTitle, alumniOf IIT Madras, sameAs LinkedIn/GitHub/X, knowsAbout skills), `ProfessionalService` on /services, `CreativeWork` or `SoftwareApplication` on each case study, `BreadcrumbList`.
- `sitemap.xml`, `robots.txt`, and an `llms.txt` summarising who Awadh is, services and links (he already ships this for clients, so it doubles as proof).
- Target phrases naturally in copy: "freelance Next.js developer India", "WordPress to Next.js migration", "full-stack developer Bengaluru", "hire Next.js developer remote".

---

## 7. Acceptance checklist (Claude must verify before saying done)

- [ ] Every fact on the site matches section 2; no invented numbers, clients or quotes.
- [ ] All CONFIRM items resolved or left as visible TODOs listed in the final message.
- [ ] Old URLs redirect (301) to new ones.
- [ ] `npm run build` and `npx astro check` pass with zero errors.
- [ ] Lighthouse mobile 95+ on Home, Work, a case study and Contact (paste the scores).
- [ ] Both themes checked at 375px, 768px and 1440px (screenshots).
- [ ] Contact form works end to end and the type pre-selects from the URL.
- [ ] Résumé PDF link works.
- [ ] Meta tags, OG image and JSON-LD validated (Rich Results Test).

---

## 8. Content still needed from Awadh

1. Pick the CONFIRM values (CGPA, IAVerse start month, graduation date, Docker yes/no).
2. Screenshots and approved public links for Cadabam's and Kaika AI work.
3. A headshot.
4. Updated résumé PDF.
5. One-line testimonials from any client or manager.
6. Contact form destination (which service / email).

---

## 9. Build phases (one at a time, review between each)

1. **Content model:** create `src/data/*` files from section 2 and the CONFIRM list. No visual changes yet.
2. **Design tokens and base:** Tailwind config, global CSS variables, fonts, theme toggle, `Button`, `Badge`, `Navbar`, `Footer`.
3. **Home page:** hero, proof strip, stats, bento featured work, services preview, experience preview, CTA.
4. **Work + case studies:** `/work`, MDX collection, case-study layout, write Cadabam's and Kaika AI pages.
5. **Services, Experience, About, Contact** pages and the contact form.
6. **SEO, redirects, analytics, OG images, llms.txt.**
7. **QA pass:** run the acceptance checklist and report results.

Commit after each phase with a clear message on a `redesign` branch; open a PR at the end. Amplify gives a preview for the branch if branch previews are on.

---

## 10. Tips for getting better results from Claude

1. **Keep this file in the repo** and refer to it ("follow section 4.3") instead of re-explaining. Ask Claude to add a short `CLAUDE.md` that says "Read REDESIGN.md before any UI change" so every new session starts with it.
2. **One phase per message.** Big "do everything" prompts give average results. Small, reviewed steps give great ones.
3. **Ask for a plan first, code second.** "Propose the plan and wait for go" catches wrong assumptions before they cost time.
4. **Show, don't describe.** Paste screenshots of sites you like (or of what looks wrong) and say exactly what to change: "the hero H1 is too big on mobile, cap it at 2.5rem".
5. **Make Claude look at its own work.** Ask it to run the dev server and take screenshots at 375px and 1440px (Claude Code can use Playwright) and fix what it sees before reporting back.
6. **Be specific in feedback.** "Make it pop" gets random changes; "increase card padding to 24px and use the accent border on hover" gets exactly that.
7. **Guard the facts.** Repeat "only use facts from REDESIGN.md, never invent metrics" whenever you ask for copy.
8. **Commit often.** If a step goes wrong, `git restore` / revert is one command, and Claude can compare against the last good commit.
9. **When it gets stuck**, start a fresh session, say "read REDESIGN.md and the last 3 commits, we're on Phase N", and continue. A clean context beats a long confused one.
10. **Finish with a review pass:** "Act as a startup founder looking to hire a freelancer. Review the homepage and list the 5 things that would stop you from contacting me." Then fix those.
