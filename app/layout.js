import "./globals.css";
import "./site.css";

export const metadata = {
  metadataBase: new URL("https://www.bytrova.co.in"),
  title: {
    default: "Bytrova | Flutter Apps & Business Websites",
    template: "%s | Bytrova",
  },
  description:
    "Bytrova builds Flutter mobile apps, Android and iOS applications, business websites and custom software for startups and businesses in Delhi and across India.",
  keywords: [
    "software development company",
    "website development company",
    "website development company in Delhi",
    "mobile app development company",
    "Android app development",
    "web application development",
    "custom software development",
    "Flutter app development company",
    "SaaS development company",
    "software development company in Delhi",
    "mobile app development company in Delhi",
  ],
  authors: [{ name: "Bytrova", url: "https://www.bytrova.co.in" }],
  creator: "Bytrova",
  publisher: "Bytrova",
  robots: {
    index: true,
    follow: true,
    googleBot: {
      index: true,
      follow: true,
      "max-video-preview": -1,
      "max-image-preview": "large",
      "max-snippet": -1,
    },
  },
  openGraph: {
    title: "Bytrova | Website, App & Software Development Company",
    description: "Websites, mobile apps, web applications and custom software built around your business.",
    siteName: "Bytrova",
    locale: "en_IN",
    type: "website",
    images: [
      {
        url: "/bytrova.png",
        width: 1200,
        height: 630,
        alt: "Bytrova software development company",
      },
    ],
  },
  twitter: {
    card: "summary_large_image",
    title: "Bytrova | Websites, Apps & Custom Software",
    description: "Software development for startups and businesses in Delhi and across India.",
    images: ["/bytrova.png"],
  },
  icons: {
    icon: "/bytrova.png",
  },
};

const jsonLd = {
  "@context": "https://schema.org",
  "@type": "Organization",
  name: "Bytrova",
  url: "https://www.bytrova.co.in",
  logo: "https://www.bytrova.co.in/bytrova.png",
  image: "https://www.bytrova.co.in/bytrova.png",
  description:
    "Bytrova builds Flutter mobile applications, business websites and custom software for startups, entrepreneurs and businesses.",
  telephone: "+919310996758",
  email: "bytrova1@gmail.com",
  founder: {
    "@type": "Person",
    name: "Suraj Pal",
    jobTitle: "Founder and Developer",
  },
  address: {
    "@type": "PostalAddress",
    addressLocality: "New Delhi",
    addressRegion: "Delhi",
    postalCode: "110059",
    addressCountry: "IN",
  },
  hasOfferCatalog: {
    "@type": "OfferCatalog",
    name: "Digital Product Development Services",
    itemListElement: [
      {
        "@type": "Offer",
        itemOffered: {
          "@type": "Service",
          name: "Flutter Mobile App Development",
        },
      },
      {
        "@type": "Offer",
        itemOffered: {
          "@type": "Service",
          name: "Business Website Development",
        },
      },
      {
        "@type": "Offer",
        itemOffered: {
          "@type": "Service",
          name: "Custom Software Development",
        },
      },
      {
        "@type": "Offer",
        itemOffered: {
          "@type": "Service",
          name: "REST API Integration",
        },
      },
      {
        "@type": "Offer",
        itemOffered: {
          "@type": "Service",
          name: "Application Maintenance and Bug Fixing",
        },
      },
    ],
  },
};

export default function RootLayout({ children }) {
  return (
    <html lang="en-IN">
      <head>
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }}
        />
      </head>
      <body className="app-root">
        {children}
      </body>
    </html>
  );
}

