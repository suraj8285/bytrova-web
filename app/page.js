import Link from "next/link";
import SitePage from "./components/SitePage";
import { portfolioProjects } from "./portfolio/projects";

export const metadata = {
  title: "Flutter App Development Company in Delhi | Bytrova",
  description:
    "Bytrova builds Flutter mobile apps, Android and iOS applications, business websites and custom software for startups and businesses in Delhi and across India.",
  alternates: { canonical: "/" },
  openGraph: {
    title: "Flutter Apps & Business Websites That Help You Grow | Bytrova",
    description:
      "From mobile applications to business websites, Bytrova helps startups and businesses turn ideas into reliable digital products.",
    url: "/",
  },
};

const services = [
  {
    number: "01",
    title: "Flutter Mobile App Development",
    text: "Android & iOS apps built with Flutter — from idea to launch with clean architecture and smooth performance.",
    href: "/mobile-app-development",
    tag: "Primary service",
  },
  {
    number: "02",
    title: "Business Website Development",
    text: "Fast, responsive websites that make your business look credible and convert visitors into clients.",
    href: "/website-development",
    tag: "Web",
  },
  {
    number: "03",
    title: "Custom Software",
    text: "Internal tools, dashboards and business workflows built to replace manual processes.",
    href: "/custom-software-development",
    tag: "Software",
  },
  {
    number: "04",
    title: "REST API Integration",
    text: "Connect your app or website to third-party services, payment gateways and data sources.",
    href: "/backend-api-development",
    tag: "Integration",
  },
  {
    number: "05",
    title: "Maintenance & Support",
    text: "Bug fixes, updates and ongoing support for existing Flutter apps and websites.",
    href: "/services/maintenance-support",
    tag: "Ongoing",
  },
];

const technologies = [
  "Flutter", "Dart", "Firebase", "Firestore",
  "REST APIs", "PHP", "MySQL", "Next.js",
  "React", "Git", "GitHub", "Vercel",
];

const processSteps = [
  ["01", "Enquiry & Discovery", "Share your idea. We understand the goal, users, budget and timeline before anything else."],
  ["02", "Scope & Proposal", "We agree every deliverable, assumption, milestone and payment schedule in writing — no surprises."],
  ["03", "Design & Development", "Build in reviewable milestones so you see progress and give feedback throughout."],
  ["04", "Testing & Handover", "Test all agreed flows, prepare launch assets and hand over with clear support options."],
];

const faqs = [
  ["Do you build Flutter apps for both Android and iOS?", "Yes. Flutter supports a single shared codebase for Android and iOS. We confirm platform needs, device features and release requirements before recommending a build approach."],
  ["Can you build a website and a Flutter app together?", "Yes. Many clients need both. We scope each separately or together depending on shared requirements and timelines."],
  ["How much does a Flutter app cost?", "Cost depends on the features, design complexity and integrations in the agreed scope. We discuss requirements first and provide a fixed written proposal before development starts."],
  ["How long does development take?", "A focused MVP typically takes 6–12 weeks depending on complexity. We agree a realistic timeline in the project proposal before work begins."],
  ["Do you work with clients outside Delhi?", "Yes. We work with clients across India and internationally through remote communication, shared milestones and regular updates."],
  ["Do you offer post-launch support?", "Yes. Support is scoped separately after launch — we define what is included, response times and what is excluded so there are no misunderstandings."],
];

export default function Home() {
  return (
    <SitePage>
      <main id="main" className="bytrova-home">

        {/* ── HERO ── */}
        <section className="home-hero">
          <div className="hero-grid-pattern" aria-hidden="true" />
          <div className="container home-hero-layout">
            <div className="home-hero-copy">
              <p className="eyebrow"><span className="eyebrow-mark" /> Flutter apps &amp; websites — Delhi &amp; India</p>
              <h1>We Build Mobile Apps &amp; Websites That <em>Help Businesses Grow.</em></h1>
              <p className="hero-lede">
                From mobile applications to business websites, Bytrova helps startups and businesses
                transform their ideas into reliable digital products.
              </p>
              <div className="hero-actions">
                <Link className="button button-accent" href="/contact?type=business">
                  Discuss Your Project <span aria-hidden="true">-&gt;</span>
                </Link>
                <Link className="button button-outline" href="/portfolio">
                  Explore Our Work <span aria-hidden="true">-&gt;</span>
                </Link>
              </div>
              <div className="hero-trust">
                <span>✓ Direct developer — no middleman</span><i aria-hidden="true" />
                <span>✓ Fixed scope &amp; pricing</span><i aria-hidden="true" />
                <span>✓ Delhi NCR + remote</span>
              </div>
            </div>
            <div className="hero-product-visual" role="img" aria-label="Illustrative project delivery stages">
              <div className="hero-product-bar"><span>BYTROVA / PROJECT DELIVERY</span><span>ILLUSTRATIVE</span></div>
              <div className="hero-product-body">
                <p className="hero-product-label">A clear path from idea to launch</p>
                <strong>Good software starts with a clear scope.</strong>
                <ol>
                  <li><span>01</span><div><b>Understand the work</b><small>Goals, users and requirements</small></div></li>
                  <li><span>02</span><div><b>Agree the plan</b><small>Scope, milestones and estimate</small></div></li>
                  <li><span>03</span><div><b>Build and review</b><small>Progress shared at each milestone</small></div></li>
                  <li><span>04</span><div><b>Test and hand over</b><small>Launch preparation and next steps</small></div></li>
                </ol>
              </div>
            </div>
          </div>
        </section>

        {/* ── TRUST STRIP ── */}
        <section className="trust-strip" aria-label="Why Bytrova">
          <div className="container trust-strip-inner">
            <strong>Why businesses choose Bytrova</strong>
            <span>Flutter-first — Android &amp; iOS from one codebase</span>
            <span>Fixed scope, written proposal before work starts</span>
            <span>Talk directly to the developer, not a sales team</span>
            <span>Milestone-based delivery with regular updates</span>
          </div>
        </section>

        {/* ── SERVICES ── */}
        <section className="home-section services-home" id="services">
          <div className="container">
            <div className="section-heading-row">
              <div>
                <p className="eyebrow">What we build</p>
                <h2>Services for businesses that need <em>real results.</em></h2>
                <p className="section-intro-copy">From a single Flutter app to a full product launch — we build what your business actually needs.</p>
              </div>
              <Link className="text-link" href="/services">All services <span aria-hidden="true">-&gt;</span></Link>
            </div>
            <div className="service-grid">
              {services.map((service) => (
                <article className={`service-card${service.number === "01" ? " service-card-primary" : ""}`} key={service.number}>
                  <div className="service-card-top"><span>{service.number}</span><span>{service.tag}</span></div>
                  <h3>{service.title}</h3>
                  <p>{service.text}</p>
                  <Link href={service.href}>Explore service <span aria-hidden="true">-&gt;</span></Link>
                </article>
              ))}
            </div>
          </div>
        </section>

        {/* ── FEATURED PROJECT: SKILLTOK ── */}
        <section className="home-section skilltok-feature">
          <div className="container">
            <p className="eyebrow">Featured project</p>
            <div className="featured-project">
              <div className="featured-project-main">
                <p className="project-kicker">Flutter · Learning videos · <span className="live-badge">● LIVE ON GOOGLE PLAY</span></p>
                <h2>SkillTok — Learn, Create &amp; Share</h2>
                <p>
                  A learning-focused social video app for discovering short educational videos,
                  exploring topics matched to your interests, creating content and following creators.
                </p>
                <ul className="project-capabilities">
                  {["Flutter & Dart", "Interest-based discovery", "Short learning videos", "Create & share", "Follow creators", "Live on Google Play"].map((feature) => (
                    <li key={feature}>{feature}</li>
                  ))}
                </ul>
                <div className="featured-project-actions">
                  <a
                    className="button button-accent"
                    href="https://play.google.com/store/apps/details?id=com.skilltok.app"
                    target="_blank"
                    rel="noopener noreferrer"
                  >
                    Get SkillTok on Google Play <span aria-hidden="true">-&gt;</span>
                  </a>
                  <Link className="button button-outline" href="/portfolio/skilltok">
                    View Case Study <span aria-hidden="true">-&gt;</span>
                  </Link>
                </div>
              </div>
              <div className="featured-project-visual skilltok-visual" aria-label="Illustrative SkillTok app preview">
                <div className="app-mockup-frame">
                  <div className="app-mockup-top">
                    <span className="app-status-dot" />
                    <span>SkillTok</span>
                    <span className="app-notch" />
                  </div>
                  <div className="app-mockup-body">
                    <div className="app-search-bar">Search topics and skills</div>
                    <p className="app-section-label">Explore your interests</p>
                    <div className="app-video-card">
                      <div className="app-video-thumb">▶</div>
                      <div><strong>Technology &amp; coding</strong><small>Learn through short videos</small></div>
                    </div>
                    <div className="app-video-card">
                      <div className="app-video-thumb" style={{ background: "#3a5a8a" }}>▶</div>
                      <div><strong>Artificial intelligence</strong><small>Discover useful skills</small></div>
                    </div>
                    <div className="app-video-card">
                      <div className="app-video-thumb" style={{ background: "#2d6a4a" }}>▶</div>
                      <div><strong>English &amp; communication</strong><small>Follow creators you like</small></div>
                    </div>
                    <div className="app-upload-cta">
                      <span aria-hidden="true">+</span>
                      <strong>Create and share what you know</strong>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </section>

        {/* ── MORE PROJECTS ── */}
        <section className="home-section portfolio-preview" id="projects">
          <div className="container">
            <div className="section-heading-row">
              <div>
                <p className="eyebrow">More projects</p>
                <h2>Built to solve <em>real business problems.</em></h2>
              </div>
              <Link className="text-link" href="/portfolio">All projects <span aria-hidden="true">-&gt;</span></Link>
            </div>
            <div className="home-project-grid">
              {portfolioProjects.slice(1).map((project) => (
                <article className={`home-project-card ${project.theme}`} key={project.slug}>
                  <div className="home-project-card-top">
                    <span>{project.type}</span>
                    <span>{project.label}</span>
                  </div>
                  <h3>{project.name}</h3>
                  <p>{project.description}</p>
                  <ul className="home-project-tags">
                    {project.features.slice(0, 3).map(f => <li key={f}>{f}</li>)}
                  </ul>
                  <Link href={`/portfolio/${project.slug}`}>View project <span aria-hidden="true">-&gt;</span></Link>
                </article>
              ))}
            </div>
          </div>
        </section>

        {/* ── WHY BYTROVA ── */}
        <section className="home-section why-home">
          <div className="container">
            <div className="why-intro">
              <p className="eyebrow">Why choose Bytrova</p>
              <h2>A developer you can actually <em>talk to.</em></h2>
              <p>No agencies, no middlemen. Work directly with Suraj Pal — the developer building your product — from the first conversation to handover.</p>
            </div>
            <div className="principle-grid">
              <article><span>01 / DIRECT</span><h3>Talk to the developer, not a sales team</h3><p>Discuss goals, decisions and feedback directly with the person building your product.</p></article>
              <article><span>02 / TRANSPARENT</span><h3>Fixed scope, written before work starts</h3><p>Every deliverable, assumption, milestone and payment is agreed in writing — no surprise bills.</p></article>
              <article><span>03 / MILESTONE-BASED</span><h3>See progress, review and give feedback</h3><p>Regular checkpoints so you stay informed and can course-correct early instead of at launch.</p></article>
              <article><span>04 / PROFESSIONAL</span><h3>Launch-ready code, clean handover</h3><p>Tested flows, documented codebase and all access handed over — ready for your team or next developer.</p></article>
            </div>
          </div>
        </section>

        {/* ── TECHNOLOGIES ── */}
        <section className="home-section technology-home">
          <div className="container technology-layout">
            <div>
              <p className="eyebrow">Tech stack</p>
              <h2>Right tools for <em>your project.</em></h2>
              <p>We pick technologies based on what your product actually needs — not what is trendy. Flutter first for mobile, proven stacks for web and backend.</p>
            </div>
            <ul className="technology-list" aria-label="Bytrova technologies">
              {technologies.map((t) => <li key={t}>{t}</li>)}
            </ul>
          </div>
        </section>

        {/* ── PROCESS ── */}
        <section className="process-section">
          <div className="container">
            <p className="eyebrow eyebrow-light">How we work</p>
            <h2>From first message to <em>live product.</em></h2>
            <div className="process-grid home-process-grid">
              {processSteps.map(([number, title, text]) => (
                <article key={number}><span>{number}</span><h3>{title}</h3><p>{text}</p></article>
              ))}
            </div>
          </div>
        </section>

        {/* ── FOUNDER ── */}
        <section className="home-section founder-home">
          <div className="container founder-home-layout">
            <div>
              <p className="eyebrow">Meet the founder</p>
              <h2>Work directly with <em>the developer.</em></h2>
              <p>Suraj Pal started Bytrova to give businesses a better option than bloated agencies — a skilled developer who communicates clearly, scopes honestly and ships on time.</p>
            </div>
            <div className="founder-card">
              <div className="founder-monogram" aria-hidden="true">SP</div>
              <div>
                <p className="founder-role">Founder &amp; Lead Developer</p>
                <h3>Suraj Pal</h3>
                <p>5+ years building Flutter apps, business websites and custom software. Based in Delhi, working with clients across India. Direct communication, honest pricing, clean code.</p>
                <ul className="founder-skills">
                  {["Flutter & Dart", "Firebase", "REST APIs", "PHP & MySQL", "Next.js & React", "Git & GitHub"].map((s) => <li key={s}>{s}</li>)}
                </ul>
              </div>
            </div>
          </div>
        </section>

        {/* ── SCHOOLOS PRODUCT NOTE ── */}
        <section className="product-note">
          <div className="container product-note-inner">
            <p>Also from Bytrova: <strong>SchoolOS</strong> — a complete school management system for Indian schools.</p>
            <Link href="/products/schoolos">Explore SchoolOS <span aria-hidden="true">-&gt;</span></Link>
          </div>
        </section>

        {/* ── FAQ ── */}
        <section className="home-section faq-home" id="faq">
          <div className="container faq-layout">
            <div><p className="eyebrow">Frequently asked questions</p><h2>Before you <em>get started.</em></h2></div>
            <div className="faq-list">
              {faqs.map(([question, answer]) => (
                <details key={question}><summary>{question}<span aria-hidden="true">+</span></summary><p>{answer}</p></details>
              ))}
            </div>
          </div>
        </section>

        {/* ── FINAL CTA ── */}
        <section className="final-cta">
          <div className="container">
            <p className="eyebrow eyebrow-light">Ready to build?</p>
            <h2>Let&apos;s build something your <em>clients will trust.</em></h2>
            <p className="final-cta-copy">Share your idea — we&apos;ll scope it honestly, propose a price, and start building. No agency overhead, no fluff.</p>
            <div className="final-cta-actions">
              <Link className="button button-accent" href="/contact?type=business">Start Your Project <span aria-hidden="true">-&gt;</span></Link>
              <Link className="button button-light" href="/portfolio">See Our Work <span aria-hidden="true">-&gt;</span></Link>
              <a className="button button-whatsapp" href="https://wa.me/919310996758" target="_blank" rel="noopener noreferrer">WhatsApp Us</a>
            </div>
          </div>
        </section>

      </main>
    </SitePage>
  );
}
