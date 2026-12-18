import type { Metadata } from "next";
import { STUDIO_INFO } from "@/data/studio";
import { ServiceItem } from "@/data/services";
import { ProductItem } from "@/data/products";
import { PortfolioProject } from "@/data/portfolio";

export const SITE_URL = "https://interactivewarriors.tech";
export const LAST_UPDATED_ISO = "2026-12-18";
export const LAST_UPDATED_LABEL = "December 18, 2026";

export const SERVICE_PRICING_MAP: Record<
  string,
  { range: string; lowPrice: number; highPrice: number; timeline: string }
> = {
  "game-development": {
    range: "₹2,50,000 – ₹15,00,000+",
    lowPrice: 250000,
    highPrice: 1500000,
    timeline: "2–4 weeks (prototype) / 2–5 months (full launch)",
  },
  "ar-vr-development": {
    range: "₹2,00,000 – ₹12,00,000+",
    lowPrice: 200000,
    highPrice: 1200000,
    timeline: "3–8 weeks (VR walkthrough or WebAR)",
  },
  "web-development": {
    range: "₹75,000 – ₹6,00,000+",
    lowPrice: 75000,
    highPrice: 600000,
    timeline: "2–8 weeks (marketing site to full SaaS/store)",
  },
  "mobile-app-development": {
    range: "₹1,50,000 – ₹8,00,000+",
    lowPrice: 150000,
    highPrice: 800000,
    timeline: "4–12 weeks (iOS & Android via Flutter/React Native)",
  },
  "ui-ux-design": {
    range: "₹60,000 – ₹4,00,000+",
    lowPrice: 60000,
    highPrice: 400000,
    timeline: "2–6 weeks (design system, product UI, or 2D/3D art)",
  },
  "ai-ml-development": {
    range: "₹1,50,000 – ₹10,00,000+",
    lowPrice: 150000,
    highPrice: 1000000,
    timeline: "3–8 weeks (AI agent, RAG workflow, or computer vision)",
  },
  "video-animation": {
    range: "₹45,000 – ₹3,00,000+",
    lowPrice: 45000,
    highPrice: 300000,
    timeline: "1–4 weeks (4K game trailer, explainer, or 3D render)",
  },
  "cyber-security": {
    range: "₹50,000 – ₹3,50,000+",
    lowPrice: 50000,
    highPrice: 350000,
    timeline: "1–3 weeks (OWASP audit, hardening & re-test)",
  },
  "it-consulting": {
    range: "₹40,000 – ₹2,50,000+",
    lowPrice: 40000,
    highPrice: 250000,
    timeline: "1–2 weeks (architecture blueprint & roadmap sprint)",
  },
};

export const HOME_FAQS = [
  {
    question: "What does Interactive Warriors Studio Private Limited do?",
    answer:
      "Interactive Warriors Studio Private Limited is a creative technology studio in Gandhinagar, Gujarat, India that designs and builds Unity and Unreal Engine games, 90Hz AR/VR walkthroughs, Next.js web platforms, Flutter and React Native mobile apps, AI automation agents, and commercial UI/UX design kits and 8K digital artwork.",
  },
  {
    question: "How much does custom web, app, game, or VR development cost at Interactive Warriors?",
    answer:
      "Custom web development starts at ₹75,000, UI/UX design and 3D animation sprints start at ₹45,000–₹60,000, cross-platform mobile apps start at ₹1,50,000, and AR/VR walkthroughs or Unity/Unreal game builds start at ₹2,00,000–₹2,50,000 depending on scope. Ready-to-use UI/UX design kits and 8K digital artworks start at ₹1,299.",
  },
  {
    question: "Does Interactive Warriors sell ready-made UI/UX designs and digital artwork?",
    answer:
      "Yes. Our digital storefront at interactivewarriors.tech/products offers instant-download Figma UI/UX design systems, Unity and Unreal tactical Game HUD kits, spatial VR UI kits, and 8K collector digital artworks priced from ₹1,299 to ₹6,499 with both Personal and Commercial Studio licensing.",
  },
  {
    question: "Where is Interactive Warriors Studio located and do they work with global clients?",
    answer:
      "Our studio headquarters is at A507, 5th Floor, The Landmark, Kudasan, Gandhinagar, Gujarat 382419, India. We operate Monday through Saturday (10:00 AM – 7:00 PM IST) and partner with startups, real estate firms, game publishers, and enterprise teams across India and worldwide.",
  },
  {
    question: "How long does it take to launch a prototype or MVP?",
    answer:
      "Focused playable game prototypes, interactive Figma design systems, or VR walkthrough slices take 2 to 4 weeks. Production Next.js web platforms, Flutter mobile apps, and full commercial VR/AR applications typically ship in 6 to 12 weeks with weekly staging builds.",
  },
];

export function buildPageMetadata({
  title,
  description,
  path,
  image = "/images/hero-warrior.jpg",
  keywords = [],
}: {
  title: string;
  description: string;
  path: string;
  image?: string;
  keywords?: string[];
}): Metadata {
  const url = `${SITE_URL}${path}`;
  return {
    title,
    description,
    keywords: [
      "Interactive Warriors Studio",
      "Interactive Warriors",
      "Gandhinagar creative tech studio",
      "VR AR development India",
      "Unity Unreal game development India",
      "UI UX design kits",
      "digital artwork store",
      ...keywords,
    ],
    alternates: {
      canonical: url,
    },
    openGraph: {
      title,
      description,
      url,
      siteName: "Interactive Warriors Studio",
      locale: "en_IN",
      type: "website",
      images: [
        {
          url: `${SITE_URL}${image}`,
          width: 1200,
          height: 675,
          alt: title,
        },
      ],
    },
    twitter: {
      card: "summary_large_image",
      title,
      description,
      images: [`${SITE_URL}${image}`],
    },
  };
}

export function buildOrganizationSchema() {
  return {
    "@context": "https://schema.org",
    "@type": ["Organization", "LocalBusiness"],
    "@id": `${SITE_URL}/#organization`,
    name: STUDIO_INFO.legalName,
    alternateName: "Interactive Warriors Studio",
    url: SITE_URL,
    logo: `${SITE_URL}/images/hero-warrior.jpg`,
    image: `${SITE_URL}/images/hero-warrior.jpg`,
    description: STUDIO_INFO.description,
    email: STUDIO_INFO.email,
    telephone: "+91-7874348171",
    priceRange: "₹₹–₹₹₹",
    address: {
      "@type": "PostalAddress",
      streetAddress: "A507, 5th Floor, The Landmark, Kudasan",
      addressLocality: "Gandhinagar",
      addressRegion: "Gujarat",
      postalCode: "382419",
      addressCountry: "IN",
    },
    areaServed: [
      { "@type": "Country", name: "India" },
      { "@type": "Place", name: "Worldwide" },
    ],
    openingHoursSpecification: [
      {
        "@type": "OpeningHoursSpecification",
        dayOfWeek: [
          "Monday",
          "Tuesday",
          "Wednesday",
          "Thursday",
          "Friday",
          "Saturday",
        ],
        opens: "10:00",
        closes: "19:00",
      },
    ],
    contactPoint: {
      "@type": "ContactPoint",
      telephone: "+91-7874348171",
      email: STUDIO_INFO.email,
      contactType: "sales",
      availableLanguage: ["English", "Hindi", "Gujarati"],
    },
    sameAs: STUDIO_INFO.socials.map((s) => s.href),
  };
}

export function buildWebsiteSchema() {
  return {
    "@context": "https://schema.org",
    "@type": "WebSite",
    "@id": `${SITE_URL}/#website`,
    name: "Interactive Warriors Studio",
    url: SITE_URL,
    description: STUDIO_INFO.footerTagline,
    publisher: {
      "@id": `${SITE_URL}/#organization`,
    },
  };
}

export function buildFaqSchema(
  faqs: { question: string; answer: string }[]
) {
  return {
    "@context": "https://schema.org",
    "@type": "FAQPage",
    mainEntity: faqs.map((item) => ({
      "@type": "Question",
      name: item.question,
      acceptedAnswer: {
        "@type": "Answer",
        text: item.answer,
      },
    })),
  };
}

export function buildBreadcrumbSchema(
  items: { name: string; path: string }[]
) {
  return {
    "@context": "https://schema.org",
    "@type": "BreadcrumbList",
    itemListElement: items.map((item, idx) => ({
      "@type": "ListItem",
      position: idx + 1,
      name: item.name,
      item: `${SITE_URL}${item.path}`,
    })),
  };
}

export function buildServiceSchema(service: ServiceItem) {
  const pricing = SERVICE_PRICING_MAP[service.slug];
  return {
    "@context": "https://schema.org",
    "@type": "Service",
    name: `${service.title} — Interactive Warriors Studio`,
    serviceType: service.title,
    description: service.heroDescription,
    url: `${SITE_URL}/services/${service.slug}`,
    image: `${SITE_URL}${service.image}`,
    provider: {
      "@id": `${SITE_URL}/#organization`,
    },
    areaServed: ["Gandhinagar", "Ahmedabad", "India", "Worldwide"],
    ...(pricing
      ? {
          offers: {
            "@type": "AggregateOffer",
            priceCurrency: "INR",
            lowPrice: pricing.lowPrice,
            highPrice: pricing.highPrice,
            availability: "https://schema.org/InStock",
          },
        }
      : {}),
  };
}

export function buildProductSchema(product: ProductItem) {
  return {
    "@context": "https://schema.org",
    "@type": "Product",
    name: product.title,
    description: product.description,
    sku: product.id,
    category: product.category,
    image: product.gallery.map((g) => `${SITE_URL}${g}`),
    url: `${SITE_URL}/products/${product.slug}`,
    brand: {
      "@type": "Brand",
      name: "Interactive Warriors Studio",
    },
    offers: {
      "@type": "AggregateOffer",
      priceCurrency: "INR",
      lowPrice: product.pricePersonal,
      highPrice: product.priceCommercial,
      offerCount: 2,
      availability: "https://schema.org/InStock",
      url: `${SITE_URL}/products/${product.slug}`,
    },
    aggregateRating: {
      "@type": "AggregateRating",
      ratingValue: product.rating,
      reviewCount: product.reviewCount,
      bestRating: 5,
      worstRating: 1,
    },
    review: product.reviews.map((r) => ({
      "@type": "Review",
      author: {
        "@type": "Person",
        name: r.author,
      },
      reviewRating: {
        "@type": "Rating",
        ratingValue: r.rating,
        bestRating: 5,
      },
      reviewBody: r.comment,
    })),
  };
}

export function buildPortfolioSchema(project: PortfolioProject) {
  return {
    "@context": "https://schema.org",
    "@type": "CreativeWork",
    name: project.title,
    description: project.summary,
    url: `${SITE_URL}/portfolio/${project.slug}`,
    image: `${SITE_URL}${project.image}`,
    datePublished: `${project.year}-01-01`,
    dateModified: LAST_UPDATED_ISO,
    genre: `${project.category} Development`,
    keywords: project.techStack.join(", "),
    creator: {
      "@id": `${SITE_URL}/#organization`,
    },
  };
}
