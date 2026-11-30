import Link from "next/link";
import SiteHeader from "./SiteHeader";
import SiteFooter from "./SiteFooter";

export default function SitePage({ children }) {
  return <div className="bytrova-page"><a className="skip-link" href="#main">Skip to content</a><SiteHeader />{children}<SiteFooter /><Link className="mobile-quote-cta" href="/contact#inquiry-form">Discuss Your Project <span aria-hidden="true">-&gt;</span></Link></div>;
}