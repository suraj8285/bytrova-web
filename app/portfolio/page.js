import Link from "next/link";
import SitePage from "../components/SitePage";
import PortfolioGallery from "../components/PortfolioGallery";

export const metadata = {
  title: "Software Development Portfolio | Bytrova",
  description: "Explore SkillTok, Bytrova's live Flutter app, along with product work and clearly labeled self-initiated website, mobile app and software concepts.",
  alternates: { canonical: "/portfolio" },
};

export default function PortfolioPage() {
  return <SitePage><main id="main"><section className="page-hero portfolio-hero"><div className="container page-hero-inner"><p className="eyebrow"><span className="eyebrow-mark"/> Selected work &amp; concepts</p><h1>Built around real <em>workflows.</em></h1><p>Explore SkillTok, a live learning-focused mobile app, Bytrova products, and self-initiated website and app concepts. Concepts are clearly labeled; no client work or customer outcomes are implied.</p></div></section>
    <PortfolioGallery />
    <section className="page-cta"><div className="container page-cta-inner"><div><p className="eyebrow">Your project could be next</p><h2>What should we build <em>for your workflow?</em></h2></div><Link className="button button-dark" href="/contact">Get a Free Quote <span aria-hidden="true">-&gt;</span></Link></div></section></main></SitePage>;
}