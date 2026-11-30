import Link from "next/link";
import SitePage from "../components/SitePage";
import ContactForm from "../components/ContactForm";

export const metadata = {
  title: "Contact Bytrova | Discuss Your App or Website Project",
  description:
    "Contact Bytrova about a Flutter app, business website, custom software, REST API integration or maintenance project.",
  alternates: { canonical: "/contact" },
};

const nextSteps = [
  ["01", "Enquiry", "Share your idea, project type and any requirements you already know."],
  ["02", "Discussion", "We’ll ask questions about your users, goals, constraints and priorities."],
  ["03", "Proposal", "If the work is a fit, we’ll outline scope, assumptions, milestones, pricing and payment schedule in writing."],
  ["04", "Development", "Work begins after the proposal and project terms are agreed. Progress is reviewed at milestones."],
];

export default function ContactPage() {
  return (
    <SitePage>
      <main id="main">
        <section className="contact-page-section">
          <div className="container contact-page-layout">
            <div className="contact-intro">
              <p className="eyebrow"><span className="eyebrow-mark" /> Start a project</p>
              <h1>Let’s discuss <em>what you want to build.</em></h1>
              <p>Tell us about your app, website or business workflow. You can use the form or contact Bytrova directly.</p>
              <div className="contact-primary-actions">
                <a className="button button-whatsapp" href="https://wa.me/919310996758" target="_blank" rel="noopener noreferrer">Chat on WhatsApp <span aria-hidden="true">-&gt;</span></a>
                <a className="contact-email-link" href="mailto:bytrova1@gmail.com">Email Bytrova: bytrova1@gmail.com</a>
              </div>
              <div className="contact-details">
                <div><span>Phone</span><a href="tel:+919310996758">+91 9310996758</a></div>
                <div><span>Location</span><p>New Delhi, India</p></div>
              </div>
              <p className="response-promise">We aim to reply within one business day. No project begins until scope and terms are agreed.</p>
            </div>
            <div id="inquiry-form" className="contact-form-panel">
              <h2>Tell us about your project</h2>
              <p className="form-context">A few details help us prepare for the first conversation.</p>
              <ContactForm />
            </div>
          </div>
        </section>

        <section className="contact-followup">
          <div className="container">
            <p className="eyebrow">What happens after you contact us?</p>
            <h2>A straightforward path to <em>a project decision.</em></h2>
            <div className="contact-followup-grid">
              {nextSteps.map(([number, title, text]) => <article key={number}><span>{number}</span><h3>{title}</h3><p>{text}</p></article>)}
            </div>
          </div>
        </section>

        <section className="page-cta">
          <div className="container page-cta-inner">
            <div><p className="eyebrow">Not ready with every detail?</p><h2>Start with the <em>problem you want to solve.</em></h2></div>
            <Link className="button button-dark" href="/services">Explore services <span aria-hidden="true">-&gt;</span></Link>
          </div>
        </section>
      </main>
    </SitePage>
  );
}
