import Link from "next/link";
import SitePage from "../components/SitePage";

export const metadata = {
  title: "Flutter App & Website Development Services | Bytrova",
  description:
    "Explore Bytrova's Flutter app development, business website development, custom software, REST API integration and maintenance services.",
  alternates: { canonical: "/services" },
};

const services = [
  ["01", "Flutter Mobile App Development", "Android and iOS app development planned around your customers, team and key product workflows.", "/mobile-app-development", "Flutter · Dart · Firebase · REST APIs"],
  ["02", "Business Website Development", "Responsive business websites, landing pages and e-commerce experiences shaped around the approved scope.", "/website-development", "Responsive websites · PHP/MySQL where required"],
  ["03", "Custom Software Development", "Focused tools, portals and dashboards planned around a specific business process.", "/custom-software-development", "Requirements · workflows · PHP/MySQL where suitable"],
  ["04", "REST API Integration", "Connect an app or website to an existing service when API access and technical requirements allow.", "/backend-api-development", "REST APIs · integration review"],
  ["05", "Maintenance & Bug Fixing", "Review an existing product, agree a support scope and plan fixes or ongoing maintenance.", "/services/maintenance-support", "Existing product review · agreed support scope"],
];

const relatedServices = [
  ["Web Application Development", "/web-application-development"],
  ["SaaS Product Development", "/saas-development"],
  ["UI/UX Design", "/ui-ux-design"],
];

export default function ServicesPage() {
  return (
    <SitePage>
      <main id="main">
        <section className="page-hero">
          <div className="container page-hero-inner">
            <p className="eyebrow"><span className="eyebrow-mark" /> Software development services / Delhi &amp; India</p>
            <h1>Build the right digital product for <em>your business.</em></h1>
            <p>Flutter apps are our primary focus, followed by business websites. Every engagement starts with requirements and an agreed scope.</p>
            <Link className="button button-accent" href="/contact">Discuss Your Project <span aria-hidden="true">-&gt;</span></Link>
          </div>
        </section>

        <section className="service-detail-list services-index">
          <div className="container">
            <div className="services-index-grid">
              {services.map(([number, title, description, href, features]) => (
                <article className={`services-index-card${number === "01" ? " services-index-card-primary" : ""}`} key={number}>
                  <span>{number} / SERVICE</span>
                  <h2>{title}</h2>
                  <p>{description}</p>
                  <small>{features}</small>
                  <Link href={href}>Discuss this service <span aria-hidden="true">-&gt;</span></Link>
                </article>
              ))}
            </div>
            <div className="related-services">
              <p>Related project scopes</p>
              {relatedServices.map(([title, href]) => <Link href={href} key={href}>{title} <span aria-hidden="true">-&gt;</span></Link>)}
            </div>
          </div>
        </section>

        <section className="process-section">
          <div className="container">
            <p className="eyebrow eyebrow-light">How we work</p>
            <h2>Agree the plan at <em>every milestone.</em></h2>
            <div className="process-grid home-process-grid">
              {[
                ["01", "Understand", "Talk through the users, goals and current workflow."],
                ["02", "Scope", "Write down deliverables, assumptions, estimate and milestones."],
                ["03", "Build", "Develop the approved work and share progress for review."],
                ["04", "Test & hand over", "Check agreed flows and plan launch and support next steps."],
              ].map(([number, title, text]) => <article key={number}><span>{number}</span><h3>{title}</h3><p>{text}</p></article>)}
            </div>
          </div>
        </section>

        <section className="page-cta">
          <div className="container page-cta-inner">
            <div><p className="eyebrow">Start with a conversation</p><h2>Have a project idea? <em>Let’s define the scope.</em></h2><p>We’ll discuss requirements and next steps before preparing a proposal.</p></div>
            <Link className="button button-dark" href="/contact">Discuss Your Project <span aria-hidden="true">-&gt;</span></Link>
          </div>
        </section>
      </main>
    </SitePage>
  );
}
