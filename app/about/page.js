import Link from "next/link";
import SitePage from "../components/SitePage";

export const metadata = {
  title: "About Bytrova | Founder-Led Software Development",
  description:
    "Learn how Bytrova works with startups and businesses to scope and build Flutter apps, websites and custom software.",
  alternates: { canonical: "/about" },
};

const values = [
  ["01", "Useful by design", "Start with a real user need or business workflow."],
  ["02", "Clarity", "Discuss scope, estimates, trade-offs and timelines openly."],
  ["03", "Careful delivery", "Test the agreed work and make handover part of the project."],
  ["04", "Collaboration", "Use client knowledge and feedback to guide project decisions."],
];

export default function AboutPage() {
  return (
    <SitePage>
      <main id="main">
        <section className="page-hero about-hero">
          <div className="container page-hero-inner">
            <p className="eyebrow"><span className="eyebrow-mark" /> About Bytrova</p>
            <h1>Practical software, <em>built with you.</em></h1>
            <p>Bytrova helps startups, entrepreneurs and businesses turn a clear idea or workflow into a useful digital product.</p>
          </div>
        </section>

        <section className="story-section">
          <div className="container story-layout">
            <div><p className="eyebrow">What we do</p><h2>Start with the problem. <em>Build what is needed.</em></h2></div>
            <div className="story-copy">
              <p>Bytrova develops Flutter mobile apps, business websites and custom software. REST API integration and maintenance can be included when they fit the agreed project scope.</p>
              <p>Bytrova exists to make software projects easier to understand and work through. We begin by learning about the people, goals and processes involved, then agree on a practical scope before development.</p>
              <p>Clients communicate directly with Suraj Pal, the founder and developer responsible for their work. Scope, pricing, milestones and the payment schedule are discussed before work begins.</p>
            </div>
          </div>
        </section>

        <section className="founder-about-section">
          <div className="container founder-about-layout">
            <div>
              <p className="eyebrow">Who is behind Bytrova</p>
              <h2>Meet Suraj <em>Pal.</em></h2>
              <p>Founder &amp; Developer</p>
            </div>
            <div className="founder-card founder-about-card">
              <div className="founder-monogram" aria-hidden="true">SP</div>
              <div>
                <h3>Suraj Pal</h3>
                <p>Suraj works with clients from the first project conversation through development and handover. Clients can speak directly with the developer responsible for their project.</p>
                <ul className="founder-skills">
                  {["Flutter & Dart", "Firebase", "REST APIs", "PHP & MySQL", "Git & GitHub"].map((skill) => <li key={skill}>{skill}</li>)}
                </ul>
              </div>
            </div>
          </div>
        </section>

        <section className="mission-section">
          <div className="container mission-grid">
            <article><p className="eyebrow eyebrow-light">Our philosophy</p><h2>Reliable software with <em>a clear purpose.</em></h2><p>Choose an appropriate scope, explain trade-offs and build for the people who will use the product.</p></article>
            <article><p className="eyebrow eyebrow-light">How we work with clients</p><h2>One conversation at <em>every milestone.</em></h2><p>Discuss goals, approve scope, review progress, test the agreed flows and plan the handover together.</p></article>
          </div>
        </section>

        <section className="values-section">
          <div className="container">
            <p className="eyebrow">What guides the work</p>
            <h2>Our <em>principles.</em></h2>
            <div className="values-grid values-grid-about">
              {values.map(([number, title, text]) => <article key={number}><span>{number}</span><h3>{title}</h3><p>{text}</p></article>)}
            </div>
          </div>
        </section>

        <section className="page-cta">
          <div className="container page-cta-inner">
            <div><p className="eyebrow">Start a conversation</p><h2>Talk directly with <em>the developer.</em></h2><p>Share what you want to build and discuss an appropriate next step.</p></div>
            <Link className="button button-dark" href="/contact">Discuss Your Project <span aria-hidden="true">-&gt;</span></Link>
          </div>
        </section>
      </main>
    </SitePage>
  );
}
