# Bytrova Website Audit

**Audit date:** 2026-11-30  
**Scope:** Public website at `https://www.bytrova.co.in/` and the current repository working tree. This is a static/source audit plus a public-page review; no Lighthouse, device lab, analytics, or production email-delivery test was run.

## Executive summary

The project is a functioning Next.js App Router marketing site with service, portfolio, product, contact, pricing, resource, and legal routes. It already has useful trust safeguards: project concepts are labelled as concepts, pricing is qualified as indicative, and the enquiry form reports success only after the email service responds successfully.

The highest-priority issue is that the public homepage and the local working-tree homepage tell different stories. The public homepage presents general software development; the local source makes SchoolOS the lead offer. Neither currently gives Flutter app development the requested primary position. This divergence should be resolved before release so design, messaging, and SEO work are applied to the version that will actually ship.

## Findings

### Critical — Public site and repository homepage are out of sync

- The public homepage reviewed during this audit leads with general software development and website/app services.
- `app/page.js` in the working tree instead leads with SchoolOS, school workflows, and a SchoolOS demo CTA.
- The repository homepage title also leads with SchoolOS. The local service list puts website development before mobile app development.
- **Impact:** Visitors, search engines, and the codebase do not receive one consistent brand proposition. The current local hierarchy conflicts with Bytrova's requested Flutter-first positioning.

### High — Founder-led credibility is missing and team wording is ambiguous

- `app/about/page.js` describes “a focused team” and lists product, design, engineering, and delivery roles without identifying who is actually behind Bytrova.
- No founder section for Suraj Pal or the supplied technical expertise appears in the reviewed pages.
- **Impact:** A small business can appear to be claiming an undisclosed team structure, while a genuine direct-developer advantage is left unstated.

### High — Portfolio is honest, but does not yet evidence delivered work

- The four case studies in `app/portfolio/projects.js` are self-initiated concepts and explicitly disclaim client results and production launches.
- The case-study “screens” are CSS-generated illustrative mockups, not project screenshots. The portfolio does not document project-specific production contribution or a shipped status.
- **Impact:** The portfolio avoids fabricated proof, but cannot currently demonstrate commissioned work or shipped-product experience. Keep the distinction explicit and do not replace the mockups with claims of real screenshots.

### High — Service hierarchy and scope need to match the business

- The homepage and `/services` currently place Website Development before Mobile App Development. Flutter is mentioned in the service index but is not the primary value proposition.
- The site presents a broad catalogue (SaaS, UI/UX, backend/API, web applications, e-commerce) in addition to the stated core services. Source copy describes possible inclusions as scope-dependent, but delivery capability was not independently verified.
- Existing service detail pages already contain process, deliverables, FAQ, and indicative pricing content; they do not consistently organize it around ideal customer, problem solved, and technologies.
- **Impact:** Prioritization is weak and the breadth risks implying capabilities beyond what has been confirmed.

### High — Enquiry flow is functional but has operational caveats

- The contact route includes email, phone, WhatsApp, and a form for name, email, phone, company, project type, budget, and description.
- Client and server-side validation are present, email content is HTML-escaped, and a success message is shown only when the Resend request succeeds.
- Form delivery depends on `RESEND_API_KEY` and the configured sender being accepted by Resend. Production configuration and an end-to-end delivery were not verified.
- Rate limiting uses an in-memory `Map`; it is process-local and will not provide a shared, durable limit across instances or restarts.
- The contact page does not explain the follow-up stages after submission.

### Medium — About and homepage content omit key decision support

- There is no founder introduction, no prominent Flutter-first explanation, and no “what happens after you contact us?” section.
- The home FAQs and resources are useful, but the homepage is heavily weighted toward SchoolOS rather than the stated agency offer.
- Direct communication, scope clarity, and milestone delivery are present in parts of the site but are not assembled into a clear, visible trust proposition.

### Medium — SEO has a solid base but needs consolidation

- The root layout defines a metadata base, title template, description, Open Graph/Twitter defaults, organization JSON-LD, and contact details.
- Many routes have unique titles/descriptions and canonical metadata; `app/sitemap.ts` and `app/robots.js` provide generated sitemap and robots endpoints.
- The homepage metadata is SchoolOS-oriented. The two service URL families (for example, `/website-development` and `/services/website-development`) render the same service component but declare separate self-canonicals and both appear in the sitemap.
- The site has some internal linking and image alt text; current portfolio visuals are CSS mockups rather than images with meaningful screenshot alt text.
- The requested “PROJECT WORKSPACEE” typo was not found in the reviewed source or fetched public homepage.

### Medium — Static performance and accessibility opportunities

- `app/globals.css` and `app/site.css` total approximately 80 KB before compression. Both import Google Fonts in CSS; the visual system uses external font requests.
- `public/bytrova.png` is about 832 KB and `public/bytrova_logo.png` about 1.4 MB. The header uses Next Image, but large source assets remain relevant to social previews and any raw image usage.
- Responsive breakpoints and a mobile navigation toggle are implemented; the toggle exposes `aria-expanded`, and FAQs use native disclosure elements.
- A `.skip-link` style exists, but the shared page wrapper does not render a skip link. The case-study mockups are illustrative and intentionally not represented as screenshots.
- No real-world Core Web Vitals, mobile-device rendering, browser console, or link-crawl measurements were performed in this phase.

### Security/build note — Framework upgrade is recommended

- The contact handler keeps the Resend key on the server and validates input before sending. No secret value was inspected or exposed during this audit.
- `npm run lint` passed.
- `npm run build` completed on retry and generated the application routes, but Next.js 16.4.2 emitted a known-security-vulnerability upgrade warning. The build output recommends running the Next.js security upgrade before treating the dependency as cleared.

## Architecture and route inventory

The site uses Next.js 16.4.2, React 19, the App Router, shared header/footer/page components, global CSS, and a Next route handler for contact enquiries. The production build generated the home, about, services and service-detail, portfolio and four case-study, contact, pricing, resources, blog, products/SchoolOS, privacy, terms, sitemap, and robots routes.

The site can be improved within the current architecture; a rebuild or framework migration is not indicated by this audit.

## Baseline worktree state

Before any audit/report work, the working tree already had modifications to `app/page.js`, `app/globals.css`, `package.json`, `package-lock.json`, `public/bytrova.png`, and `sitemap.xml`, plus untracked logo assets. These pre-existing changes were preserved and must not be discarded while implementing the next phases.

## Recommended implementation order

1. Reconcile local homepage messaging with the requested brand and Flutter-first service hierarchy.
2. Improve service presentation and preserve clear concept/client distinctions in portfolio pages.
3. Add a founder-led section to the homepage and About page without inventing credentials or using an unprovided photo.
4. Make the contact follow-up path explicit and verify the configured email delivery before relying on it in production.
5. Consolidate SEO URL/canonical choices and reduce avoidable asset/font overhead.
6. Re-run lint/build, then perform browser and responsive checks when a local preview environment is available.
