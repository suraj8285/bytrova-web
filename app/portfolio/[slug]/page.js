import Link from "next/link";
import { notFound } from "next/navigation";
import SitePage from "../../components/SitePage";
import { portfolioProjects } from "../projects";

export const dynamicParams = false;

export function generateStaticParams() {
  return portfolioProjects.map(({ slug }) => ({ slug }));
}

export async function generateMetadata({ params }) {
  const { slug } = await params;
  const project = portfolioProjects.find((item) => item.slug === slug);
  if (!project) return {};

  return {
    title: `${project.name} — ${project.label} | Bytrova`,
    description: project.description,
    alternates: { canonical: `/portfolio/${project.slug}` },
    openGraph: {
      title: `${project.name} | Bytrova`,
      description: project.description,
    },
  };
}

export default async function CaseStudyPage({ params }) {
  const { slug } = await params;
  const project = portfolioProjects.find((item) => item.slug === slug);
  if (!project) notFound();

  const isLive = project.live === true;

  return (
    <SitePage>
      <main id="main" className="case-study-page">

        {/* ── HERO ── */}
        <section className="page-hero case-study-hero">
          <div className="container page-hero-inner">
            <p className="eyebrow">
              <span className="eyebrow-mark" />
              {project.label}
              {isLive && <span className="cs-live-badge">● Live project</span>}
            </p>
            <h1>{project.name}: <em>{project.headline}</em></h1>
            <p>{project.description}</p>
            <div className="cs-hero-actions">
              {project.storeUrl && (
                <a
                  className="button button-accent"
                  href={project.storeUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                >
                  Get SkillTok on Google Play <span aria-hidden="true">-&gt;</span>
                </a>
              )}
              <Link
                className={project.storeUrl ? "button button-outline" : "button button-accent"}
                href="/contact"
              >
                Build Something Similar <span aria-hidden="true">-&gt;</span>
              </Link>
              <Link className="button button-outline" href="/portfolio">
                All Projects <span aria-hidden="true">-&gt;</span>
              </Link>
            </div>
          </div>
        </section>

        {/* ── TECH STACK BAR ── */}
        <div className="cs-tech-bar">
          <div className="container cs-tech-bar-inner">
            <span>Tech stack:</span>
            {project.technology.split(", ").map((t) => (
              <span className="cs-tech-pill" key={t}>{t}</span>
            ))}
            {isLive && <span className="cs-tech-pill cs-tech-live">● Live</span>}
          </div>
        </div>

        {/* ── VISUAL ── */}
        <section className="case-study-visual-section">
          <div className="container">
            <div className={`case-study-visual concept-mockup ${project.theme}`} role="img" aria-label={`${project.name} illustrative interface preview`}>
              <div className="mockup-top">
                <span>{project.name.toLowerCase()}.app</span>
                <i /><i /><i />
              </div>
              <div className="mockup-screen">
                <small>{project.label.toUpperCase()} {isLive ? "/ LIVE PRODUCT" : "/ PROJECT PREVIEW"}</small>
                <strong>{project.preview}</strong>
                <span /><span />
                <b>{project.action.toUpperCase()} ↗</b>
              </div>
            </div>
            <p className="case-study-caption">Illustrative interface preview — not a production screenshot.</p>
          </div>
        </section>

        {/* ── CONTENT ── */}
        <section className="case-study-content">
          <div className="container">
            <article>
              <p className="eyebrow">01 / The problem</p>
              <h2>What problem does this solve?</h2>
              <p>{project.problem}</p>
            </article>
            <article>
              <p className="eyebrow">02 / Our approach</p>
              <h2>How we approached it.</h2>
              <p>{project.approach}</p>
            </article>
            <article>
              <p className="eyebrow">03 / The solution</p>
              <h2>What was built.</h2>
              <p>{project.solution}</p>
            </article>
            <article>
              <p className="eyebrow">04 / Key features</p>
              <h2>What the product does.</h2>
              <ul>
                {project.features.map((feature) => (
                  <li key={feature}>{feature}</li>
                ))}
              </ul>
            </article>
            <article>
              <p className="eyebrow">05 / Technology</p>
              <h2>Stack chosen for the job.</h2>
              <p>{project.technology}</p>
            </article>
            <article>
              <p className="eyebrow">06 / {isLive ? "Product screens" : "Concept screens"}</p>
              <h2>{isLive ? "What the product covers." : "Areas explored."}</h2>
              <div className="case-study-screens">
                {project.screens.map((screen, index) => (
                  <span key={screen}><b>0{index + 1}</b>{screen}</span>
                ))}
              </div>
              {!isLive && (
                <p className="case-study-caption">These are concept areas, not screenshots of a shipped application.</p>
              )}
            </article>
            <article>
              <p className="eyebrow">07 / Bytrova&apos;s role</p>
              <h2>What we built.</h2>
              <p>{project.contribution}</p>
            </article>
            <article>
              <p className="eyebrow">08 / Outcome</p>
              <h2>{isLive ? "Live and in use." : "Project status."}</h2>
              <p>{project.status}</p>
              <p>{project.outcome}</p>
            </article>
          </div>
        </section>

        {/* ── CTA ── */}
        <section className="page-cta">
          <div className="container page-cta-inner">
            <div>
              <p className="eyebrow">Want something like this?</p>
              <h2>Let&apos;s build your <em>next project.</em></h2>
            </div>
            <Link className="button button-dark" href="/contact">
              Discuss Your Project <span aria-hidden="true">-&gt;</span>
            </Link>
          </div>
        </section>

      </main>
    </SitePage>
  );
}
