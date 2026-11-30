import Link from "next/link";
import SitePage from "./SitePage";

const details = {
  website: {
    title: "Business Website Development",
    headline: "A business website that makes the next step clear.",
    intro: "Build a static, dynamic or e-commerce website around your customers, content and business goals.",
    delivery: ["Discovery and agreed page plan", "Responsive design and development", "Contact, booking or enquiry flows as scoped", "Basic on-page SEO and analytics setup where agreed", "Pre-launch checks and handover"],
    features: "Static pages, CMS/dynamic content, product catalogues, contact forms, maps, WhatsApp links and payment gateway setup can be included according to the approved scope.",
    timeline: "Static: 2–3 weeks. Dynamic: 3–6 weeks. E-commerce: 4–8 weeks.",
    price: "From ₹25,000 static · ₹60,000 dynamic · ₹90,000 e-commerce.",
    faqs: [["Will I be able to update the website?", "A CMS can be included when editable content is part of the agreed scope. We’ll explain the editing workflow during handover."], ["Are hosting and domain included?", "Only if listed in the proposal. Account ownership and renewal costs will be clear before launch."], ["Do you guarantee search rankings?", "No. We can include defined technical and on-page SEO tasks, but rankings depend on many factors outside a website build."]],
  },
  app: {
    title: "Flutter Mobile App Development",
    headline: "Flutter apps built around one useful user journey.",
    intro: "Plan and build Android and iOS app experiences for customers, members or internal teams, starting with a focused scope.",
    delivery: ["User discovery and MVP feature definition", "Screen flows and interface design", "App development for the agreed platform approach", "Backend and API integrations as scoped", "Testing and release preparation"],
    features: "Login, profiles, notifications, bookings, orders, dashboards and selected payment or API integrations can be considered based on product requirements.",
    timeline: "Typical first release: 8–16 weeks, depending on app scope, integrations and review cycles.",
    price: "Focused app MVP from ₹1,50,000. Final estimate depends on scope and platform requirements.",
    faqs: [["Will the app support Android and iOS?", "We’ll recommend a cross-platform or platform-specific approach after reviewing the requirements."], ["Are app-store fees included?", "App-store accounts and third-party fees are separate unless the proposal explicitly includes them."], ["Can we launch an MVP first?", "Yes. We can prioritise a core user journey and plan additional features as later milestones."]],
  },
  software: {
    title: "Custom Software",
    headline: "Software that fits your workflow, not the other way around.",
    intro: "Build a portal, dashboard or internal tool around the processes your team needs to run.",
    delivery: ["Workflow discovery and requirements document", "User role and permission mapping", "Interface and module planning", "Development in agreed milestones", "Testing, deployment planning and handover"],
    features: "Role-based access, dashboards, reports, data workflows, notifications and selected third-party integrations can be scoped for your business.",
    timeline: "Initial release typically 6–14 weeks. Larger multi-module systems may be delivered in phases.",
    price: "Focused custom software MVP from ₹1,00,000.",
    faqs: [["How do you define the project scope?", "We map users, workflows, inputs, outputs and integrations before preparing a written scope."], ["Can software connect to our existing tools?", "Integration feasibility depends on the available APIs, access and vendor requirements; we assess it during discovery."], ["Who owns the delivered software?", "Code, design-file and account ownership are stated in the project agreement before kickoff."]],
  },
  webapp: {
    title: "Web Application Development",
    headline: "Web applications that make complex work feel clear.",
    intro: "Build secure, responsive portals, dashboards and SaaS applications around your users and business workflows.",
    delivery: ["Product and workflow discovery", "User roles, permissions and feature scope", "Responsive interface and application development", "API and third-party integrations as scoped", "Testing, deployment planning and handover"],
    features: "Role-based dashboards, account management, reporting, workflow automation, notifications and integrations can be scoped to your product requirements.",
    timeline: "A focused first release typically takes 6–14 weeks, depending on feature scope and integrations.",
    price: "Estimate provided after requirements and milestones are agreed.",
    faqs: [["Can you build a customer or partner portal?", "Yes. We can scope authenticated portals around the users, permissions and workflows you need."], ["Can the application connect to other software?", "We assess integrations based on API availability, access and vendor requirements."], ["Can we launch in phases?", "Yes. We can prioritise a useful first release and plan additional modules as later milestones."]],
  },
  saas: {
    title: "SaaS Development",
    headline: "Turn your product idea into a SaaS customers can use.",
    intro: "Plan and build subscription software with a clear first release, dependable foundations and a roadmap for growth.",
    delivery: ["Product discovery and MVP definition", "User roles, onboarding and subscription requirements", "Product interface and software architecture", "Application, API and data development", "Testing, deployment and product handover"],
    features: "Accounts, team workspaces, permissions, subscription billing, admin tools, analytics and integrations can be scoped to your SaaS business model.",
    timeline: "An MVP often takes 8–16 weeks; the estimate depends on product workflows, billing and integration scope.",
    price: "Project estimate prepared after product discovery and MVP scope.",
    faqs: [["Can you help define a SaaS MVP?", "We can map the target users and core workflows, then prioritise a first release with you."], ["Can you implement subscription billing?", "Billing integrations can be included after reviewing provider options, markets and subscription rules."], ["Will the architecture support future features?", "We plan the system around the agreed needs and sensible growth paths without overbuilding the first release."]],
  },
  uiux: {
    title: "UI/UX Design",
    headline: "Make your digital product easier to understand and use.",
    intro: "Create clear user flows and modern interfaces for websites, mobile apps and business software.",
    delivery: ["Goals, users and requirements review", "Information architecture and user flows", "Wireframes and interaction patterns", "Visual interface design and prototype", "Developer handoff and design review"],
    features: "Website and app design systems, responsive layouts, clickable prototypes, usability improvements and conversion-focused page flows can be scoped to your needs.",
    timeline: "A focused design phase typically takes 2–5 weeks, depending on the number of screens and review cycles.",
    price: "Design estimate provided after reviewing the product and screen scope.",
    faqs: [["Can you redesign an existing product?", "Yes. We can review the current experience, identify friction and scope a focused redesign."], ["Do you provide clickable prototypes?", "Interactive prototypes can be included to review user flows before implementation."], ["Can you also build the design?", "Yes. Design can be paired with website, app or software development through the same project scope."]],
  },
  backend: {
    title: "REST API Integration",
    headline: "Connect your app to services your business already uses.",
    intro: "Review and integrate available REST APIs within an agreed mobile app, website or software project scope.",
    delivery: ["Review API documentation, access and requirements", "Confirm data, authentication and error-handling needs", "Plan the integration around the product workflow", "Implement the agreed integration", "Test against the available API and document handover"],
    features: "Integration work depends on usable API documentation, access credentials, vendor limits and the behavior of the existing service.",
    timeline: "Timing depends on API access, vendor requirements, data and authentication flows; milestones are agreed after review.",
    price: "Estimate provided after reviewing the API documentation, access and integration scope.",
    faqs: [["Can you connect to an existing service?", "We review its API documentation, access requirements and constraints before confirming feasibility."], ["What do you need to estimate the work?", "Useful inputs include API documentation, a test environment, credentials shared securely and the required user workflow."], ["Can an API integration be added to an app or website?", "Yes, when the available API and access allow the integration and it is included in the agreed project scope."]],
  },
  support: {
    title: "Maintenance & Support",
    headline: "Keep your website or software moving after launch.",
    intro: "Choose ongoing support for agreed updates, routine checks, fixes and planned improvements.",
    delivery: ["Support onboarding and access review", "Agreed routine updates and checks", "Bug-fix allowance based on the selected plan", "Support channel and response window", "Monthly work summary"],
    features: "Content updates, dependency updates, uptime checks and small improvements may be included according to plan. New features and emergency work are scoped separately.",
    timeline: "Monthly retainer after onboarding. Response windows and included effort are defined in writing.",
    price: "From ₹4,999/month. Plan limits and exclusions apply.",
    faqs: [["Is a support plan mandatory?", "No, unless your project agreement specifies otherwise. Support plans are optional."], ["What response time is included?", "The response window depends on the chosen plan and is stated in the support agreement."], ["Are new features included?", "Large feature work is estimated separately. Small improvements may fit within a plan allowance if agreed."]],
  },
};

const serviceContext = {
  website: {
    audience: "Businesses that need a clear, responsive way to explain their offer and help customers enquire, book or buy.",
    problem: "Unclear page structure, difficult mobile journeys or outdated information can make it harder for customers to take the next step.",
    technologies: "Responsive web interfaces; PHP/MySQL or REST API work only where the approved website scope requires it.",
  },
  app: {
    audience: "Startups and businesses with a repeat customer or team workflow that benefits from a dedicated Android and iOS app.",
    problem: "A mobile experience may need to bring key tasks, information and existing services into one focused user journey.",
    technologies: "Flutter and Dart, with Firebase or REST API integrations where they fit the agreed requirements.",
  },
  software: {
    audience: "Teams with a defined process that is not well served by their current tools.",
    problem: "Manual handoffs or disconnected information can make an agreed workflow harder to follow.",
    technologies: "PHP, MySQL and REST APIs where suitable for the confirmed scope.",
  },
  webapp: {
    audience: "Businesses that need browser-based tools for users, teams, customers or partners.",
    problem: "Common work may require a shared view of records, permissions and next actions.",
    technologies: "Selected after reviewing the current codebase, data and integration requirements.",
  },
  saas: {
    audience: "Founders and businesses exploring a subscription software product.",
    problem: "A broad feature list can make it difficult to identify a useful, testable first release.",
    technologies: "Selected during discovery based on product, account, billing and integration requirements.",
  },
  uiux: {
    audience: "Teams planning a new digital product or improving an existing interface.",
    problem: "Unclear information hierarchy and user flows can add friction to important tasks.",
    technologies: "User flows, wireframes, interface designs and prototypes as agreed in the design scope.",
  },
  backend: {
    audience: "Teams connecting an app, website or business system to an existing service or database.",
    problem: "Integration work depends on API availability, access permissions and the systems involved.",
    technologies: "REST APIs, PHP and MySQL where appropriate to the existing system and approved scope.",
  },
  support: {
    audience: "Businesses that need planned fixes, updates or ongoing help for an existing website or software product.",
    problem: "Support needs can be hard to estimate until the current product, access and issue are reviewed.",
    technologies: "The current product stack is assessed before a support scope or maintenance plan is proposed.",
  },
};

export default function ServiceDetailPage({ serviceKey }) {
  const service = details[serviceKey];
  const context = serviceContext[serviceKey];
  return <SitePage><main id="main">
    <section className="page-hero"><div className="container page-hero-inner"><p className="eyebrow"><span className="eyebrow-mark"/> {service.title} / Delhi &amp; India</p><h1>{service.headline}</h1><p>{service.intro}</p><Link className="button button-accent" href="/contact">Get a Free Quote <span aria-hidden="true">-&gt;</span></Link></div></section>
    <section className="service-detail-list"><div className="container service-page-layout">
      <div>
        <p className="eyebrow">{service.title}</p>
        <h2>Who this service is for</h2>
        <p className="service-context-copy">{context.audience}</p>
        <h3 className="service-context-heading">Problems we help address</h3>
        <p className="service-context-copy">{context.problem}</p>
        <h3 className="service-context-heading">What we deliver</h3>
        <ul className="service-deliverables">{service.delivery.map((item) => <li key={item}>{item}</li>)}</ul>
      </div>
      <div className="service-feature-panel">
        <span>TECHNOLOGY &amp; SCOPE</span>
        <p>{context.technologies}</p>
        <div><strong>Possible features</strong><p>{service.features}</p></div>
        <div><strong>Typical timeline</strong><p>{service.timeline}</p></div>
        <div><strong>Indicative starting price</strong><p>{service.price}</p></div>
        <small>Final deliverables, timeline and price are confirmed in a written proposal after requirements are reviewed.</small>
      </div>
    </div></section>
    <section className="process-section"><div className="container"><p className="eyebrow eyebrow-light">How we work</p><h2>From first scope to <em>supported launch.</em></h2><div className="process-grid">{[["01", "Discovery", "Goals, users and requirements."], ["02", "Design", "Flows and screens for review."], ["03", "Development", "Build in agreed milestones."], ["04", "Launch", "Testing, release and handover."], ["05", "Support", "Maintenance and next steps."]].map(([number, title, text]) => <article key={number}><span>{number}</span><h3>{title}</h3><p>{text}</p></article>)}</div></div></section>
    <section className="schoolos-faq"><div className="container faq-layout"><div><p className="eyebrow">{service.title} FAQs</p><h2>Before you <em>get started.</em></h2></div><div className="faq-list">{service.faqs.map(([question, answer]) => <details key={question}><summary>{question}<span aria-hidden="true">+</span></summary><p>{answer}</p></details>)}</div></div></section>
    <section className="page-cta"><div className="container page-cta-inner"><div><p className="eyebrow">Let’s scope your project</p><h2>Tell us what you need. <em>We’ll map the next step.</em></h2></div><Link className="button button-dark" href="/contact">Get a Free Quote <span aria-hidden="true">-&gt;</span></Link></div></section>
  </main></SitePage>;
}