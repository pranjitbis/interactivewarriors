export type PortfolioCategory = "Web" | "App" | "Game" | "VR";

export interface PortfolioProject {
  slug: string;
  title: string;
  category: PortfolioCategory;
  client: string;
  year: string;
  tagline: string;
  summary: string;
  impactMetric: string;
  impactLabel: string;
  image: string;
  gallery: string[];
  platforms: string[];
  techStack: string[];
  challenge: string;
  solution: string;
  deliverables: string[];
  results: { metric: string; label: string }[];
  relatedServiceSlug: string;
}

export const PORTFOLIO_CATEGORIES: ("All" | PortfolioCategory)[] = [
  "All",
  "Web",
  "App",
  "Game",
  "VR",
];

export const PORTFOLIO_PROJECTS: PortfolioProject[] = [
  {
    slug: "luxora-architectural-vr-walkthrough",
    title: "Luxora Residences — Photorealistic VR Walkthrough",
    category: "VR",
    client: "Luxora Infra & Real Estate",
    year: "2026",
    tagline: "Real-Time 90Hz Interactive Penthouse & Material Configurator",
    summary:
      "A standalone Meta Quest 3 and PCVR architectural walkthrough allowing luxury buyers to explore unbuilt sky villas, swap marble & lighting moods live, and take guided virtual tours.",
    impactMetric: "3.4x",
    impactLabel: "Faster Pre-Launch Villa Bookings",
    image: "/images/portfolio-vr.jpg",
    gallery: [
      "/images/portfolio-vr.jpg",
      "/images/about-vr.jpg",
      "/images/product-abstract-art.jpg",
    ],
    platforms: ["Meta Quest 3", "PCVR", "iPad Presenter Sync"],
    techStack: ["Unreal Engine 5", "OpenXR", "Lumen Lighting", "Blender", "C++"],
    challenge:
      "Prospective international buyers struggled to visualize double-height luxury floorplans from flat brochures, slowing pre-construction sales velocity.",
    solution:
      "We converted CAD/BIM schematics into an optimized 90Hz VR showcase featuring real-time day-to-night sun positioning, interactive finish swaps, and a synchronized tablet control app for sales advisors.",
    deliverables: [
      "Full 4,800 sq. ft. interactive 3D sky-villa environment",
      "Live flooring, wall finish & lighting preset switcher",
      "Multi-user guided tour mode with iPad director app",
      "4K promotional flythrough video rendered directly in-engine",
    ],
    results: [
      { metric: "3.4x", label: "Pre-Launch Conversion Lift" },
      { metric: "90 FPS", label: "Locked Comfort Frame Rate" },
      { metric: "14 min", label: "Average Buyer Immersion Time" },
    ],
    relatedServiceSlug: "ar-vr-development",
  },
  {
    slug: "neon-vanguard-cyber-runner",
    title: "Neon Vanguard — Sci-Fi Cyber Action Game",
    category: "Game",
    client: "Interactive Warriors Original IP",
    year: "2026",
    tagline: "High-Octane 3D Action Runner Built in Unity & Unreal Pipelines",
    summary:
      "A fast-paced nocturnal cyberpunk action game featuring fluid parkour physics, tactical combat abilities, dynamic neon weather shaders, and global seasonal leaderboards.",
    impactMetric: "60 FPS",
    impactLabel: "Locked Performance Across Mid-Tier Devices",
    image: "/images/portfolio-game.jpg",
    gallery: [
      "/images/portfolio-game.jpg",
      "/images/hero-warrior.jpg",
      "/images/product-game-hud.jpg",
    ],
    platforms: ["Android", "iOS", "PC / WebGL"],
    techStack: ["Unity URP", "C#", "Shader Graph", "Blender", "PlayFab", "FMOD Audio"],
    challenge:
      "Delivering console-grade volumetric neon visuals and rain reflections on mainstream mobile GPUs without thermal throttling or bloated download sizes.",
    solution:
      "Our engineering and tech-art teams built custom baked reflection probes, GPU-instanced city modules, and an ultra-responsive diegetic HUD that kept the binary under 140MB.",
    deliverables: [
      "Complete gameplay architecture & procedural track engine",
      "Custom stylized 3D character rigs & combat VFX",
      "Tactical sci-fi HUD, progression & daily mission system",
      "Cloud leaderboards, telemetry & store-ready builds",
    ],
    results: [
      { metric: "60 FPS", label: "Sustained Mobile Performance" },
      { metric: "42%", label: "Day-7 Player Retention" },
      { metric: "138 MB", label: "Optimized Store Footprint" },
    ],
    relatedServiceSlug: "game-development",
  },
  {
    slug: "quantumpulse-saas-analytics-web",
    title: "QuantumPulse — AI Telemetry & FinTech Web Platform",
    category: "Web",
    client: "QuantumPulse Technologies",
    year: "2026",
    tagline: "High-Density Real-Time SaaS Dashboard & Marketing Flagship",
    summary:
      "A blazing-fast Next.js web application and real-time analytics workspace enabling enterprise operators to monitor transactions, AI anomaly alerts, and live revenue flows.",
    impactMetric: "99/100",
    impactLabel: "Lighthouse Performance & SEO Score",
    image: "/images/portfolio-web.jpg",
    gallery: [
      "/images/portfolio-web.jpg",
      "/images/product-uiux-kit.jpg",
      "/images/portfolio-app.jpg",
    ],
    platforms: ["Web (Desktop & Mobile)", "Cloud Edge"],
    techStack: ["Next.js", "TypeScript", "Tailwind CSS", "Framer Motion", "PostgreSQL", "WebSockets"],
    challenge:
      "The client's legacy dashboard suffered from 6-second initial loads, cluttered data tables, and inconsistent mobile usability that hurt enterprise demos.",
    solution:
      "We re-architected both the marketing site and authenticated web portal in Next.js App Router with streaming server components, a custom dark design system, and sub-100ms interactive filters.",
    deliverables: [
      "Tokenized dark-mode UI/UX design system in Figma",
      "Marketing website with Framer Motion micro-interactions",
      "Real-time WebSocket analytics portal & role-based access",
      "Automated CI/CD & WCAG AA accessibility verification",
    ],
    results: [
      { metric: "99/100", label: "Lighthouse Performance" },
      { metric: "64%", label: "Increase in Enterprise Demo Leads" },
      { metric: "0.7s", label: "First Contentful Paint" },
    ],
    relatedServiceSlug: "web-development",
  },
  {
    slug: "velox-prime-mobile-commerce-app",
    title: "Velox Prime — Luxury Gear & Fitness Mobile App",
    category: "App",
    client: "Velox Performance Retail",
    year: "2026",
    tagline: "Cross-Platform iOS & Android Commerce with One-Tap Checkout",
    summary:
      "A sleek dark-mode mobile commerce experience featuring instant visual search, live shipment timelines, loyalty rewards, and seamless UPI/card checkout.",
    impactMetric: "+52%",
    impactLabel: "Mobile Checkout Completion Rate",
    image: "/images/portfolio-app.jpg",
    gallery: [
      "/images/portfolio-app.jpg",
      "/images/product-uiux-kit.jpg",
      "/images/portfolio-web.jpg",
    ],
    platforms: ["iOS", "Android"],
    techStack: ["Flutter", "Dart", "Node.js", "Razorpay", "Firebase", "REST API"],
    challenge:
      "High cart abandonment on mobile web due to slow product galleries, multi-page forms, and lack of real-time delivery visibility.",
    solution:
      "We crafted a thumb-friendly Flutter application with 60fps hero transitions, auto-fill pincode verification, instant coupon application, and push-triggered order tracking.",
    deliverables: [
      "End-to-end mobile UX research & interactive prototype",
      "Cross-platform iOS & Android app built in Flutter",
      "Razorpay & UPI instant checkout integration",
      "Admin analytics & push notification engine",
    ],
    results: [
      { metric: "+52%", label: "Checkout Completion Lift" },
      { metric: "4.8★", label: "Average Store Rating" },
      { metric: "1.9x", label: "Repeat Purchase Velocity" },
    ],
    relatedServiceSlug: "mobile-app-development",
  },
  {
    slug: "aether-industrial-vr-training",
    title: "AetherSim — Industrial Safety & Machinery VR Training",
    category: "VR",
    client: "Aether Manufacturing Group",
    year: "2025",
    tagline: "Hands-On Virtual Safety Drills & Equipment Telemetry Simulation",
    summary:
      "An enterprise VR training suite enabling technicians to practice high-voltage lockouts, assembly workflows, and emergency protocols with real-time scoring and zero physical risk.",
    impactMetric: "70%",
    impactLabel: "Reduction in Onboarding Training Costs",
    image: "/images/about-vr.jpg",
    gallery: [
      "/images/about-vr.jpg",
      "/images/portfolio-vr.jpg",
      "/images/product-game-hud.jpg",
    ],
    platforms: ["Meta Quest Pro", "Pico 4 Enterprise", "Web LMS Portal"],
    techStack: ["Unity XR", "OpenXR", "C#", "Spatial Audio", "Node.js LMS API"],
    challenge:
      "Shutting down live factory machinery to train new engineers cost significant downtime and exposed trainees to hazardous procedures.",
    solution:
      "We engineered physics-accurate digital twins of factory equipment inside Unity XR, complete with voice-guided instructions, mistake detection, and automatic LMS certification syncing.",
    deliverables: [
      "12 interactive safety & maintenance simulation modules",
      "Hand-tracking & controller physics interaction system",
      "Supervisor web dashboard for trainee performance analytics",
      "Multi-language audio voiceover support",
    ],
    results: [
      { metric: "70%", label: "Lower Training Downtime Cost" },
      { metric: "2.6x", label: "Faster Skill Certification" },
      { metric: "0", label: "On-Floor Training Incidents" },
    ],
    relatedServiceSlug: "ar-vr-development",
  },
  {
    slug: "hyper-arcade-collection-15-titles",
    title: "Hyper Arcade Suite — 15+ Casual & Hyper-Casual Mobile Titles",
    category: "Game",
    client: "Global Mobile Publishers",
    year: "2025",
    tagline: "Rapid-Cycle Arcade, Match-3, Physics & Action Game Portfolio",
    summary:
      "A diverse slate of over 15 casual and hyper-casual mobile titles—spanning match-3 gems, precision bottle shooting, stickman obstacle races, and superhero arena brawlers—shipped with tuned monetization.",
    impactMetric: "15+",
    impactLabel: "Published Casual & Arcade Titles",
    image: "/images/product-game-hud.jpg",
    gallery: [
      "/images/product-game-hud.jpg",
      "/images/portfolio-game.jpg",
      "/images/hero-warrior.jpg",
    ],
    platforms: ["Android", "iOS"],
    techStack: ["Unity 3D", "C#", "AdMob / AppLovin", "Firebase Analytics", "Blender"],
    challenge:
      "Mobile publishing partners needed rapid concept-to-CPI-test prototypes with vibrant visual polish and sub-3-week turnaround times.",
    solution:
      "We established a modular Unity framework for input, haptic feedback, juicy VFX, and SDK mediation—allowing rapid iteration from prototype to full content release.",
    deliverables: [
      "15+ full casual & hyper-casual game builds",
      "Custom stylized 2D/3D icons, characters & level packs",
      "Ad mediation, IAP economy & retention analytics",
      "Store creatives & gameplay trailer cuts",
    ],
    results: [
      { metric: "15+", label: "Shipped Mobile Titles" },
      { metric: "<21 Days", label: "Prototype-to-Test Cycle" },
      { metric: "99.4%", label: "Crash-Free Session Rate" },
    ],
    relatedServiceSlug: "game-development",
  },
  {
    slug: "novastudio-interactive-commerce-web",
    title: "NovaStudio — Digital Art & Design System Storefront",
    category: "Web",
    client: "Nova Creative Collective",
    year: "2026",
    tagline: "Headless Creator Marketplace with Instant Digital Licensing",
    summary:
      "An editorial dark-mode e-commerce storefront designed for selling UI/UX kits, 3D shaders, and collector digital prints with multi-tier licensing and instant checkout.",
    impactMetric: "2.8x",
    impactLabel: "Higher Average Order Value via Tiered Licensing",
    image: "/images/product-uiux-kit.jpg",
    gallery: [
      "/images/product-uiux-kit.jpg",
      "/images/product-cyber-art.jpg",
      "/images/portfolio-web.jpg",
    ],
    platforms: ["Web", "Edge CDN"],
    techStack: ["Next.js", "TypeScript", "Tailwind CSS", "Framer Motion", "Stripe", "Cloudflare R2"],
    challenge:
      "Generic storefront templates failed to showcase high-resolution design assets and made commercial license upgrades confusing.",
    solution:
      "We crafted an ultra-crisp dark gallery interface with zoomable previews, transparent Personal vs Commercial license toggles, and frictionless slide-over cart checkout.",
    deliverables: [
      "Custom editorial storefront & license calculator",
      "Zoomable asset gallery & verified buyer reviews",
      "Automated digital file delivery & invoice generation",
      "SEO-optimized product & collection pages",
    ],
    results: [
      { metric: "2.8x", label: "Average Order Value Growth" },
      { metric: "4.2%", label: "Storefront Conversion Rate" },
      { metric: "<1s", label: "Global Page Transition Speed" },
    ],
    relatedServiceSlug: "web-development",
  },
  {
    slug: "pulsefit-ai-coaching-mobile-app",
    title: "PulseFit AI — Smart Workout & Telemetry Mobile App",
    category: "App",
    client: "PulseFit Health Labs",
    year: "2025",
    tagline: "Computer-Vision Form Tracking & Personalized Training Companion",
    summary:
      "A high-contrast dark athletic mobile application combining real-time camera posture feedback, wearable telemetry rings, and adaptive weekly training programs.",
    impactMetric: "88%",
    impactLabel: "30-Day Active Subscriber Engagement",
    image: "/images/product-abstract-art.jpg",
    gallery: [
      "/images/product-abstract-art.jpg",
      "/images/portfolio-app.jpg",
      "/images/about-vr.jpg",
    ],
    platforms: ["iOS", "Android", "Apple Watch / WearOS"],
    techStack: ["React Native", "TypeScript", "MediaPipe AI", "HealthKit", "Node.js"],
    challenge:
      "Home athletes lacked real-time posture correction and struggled with cluttered fitness apps that buried daily workout actions.",
    solution:
      "We paired on-device pose estimation with a bold, distraction-free dark UI featuring oversized workout metrics, haptic rep counts, and crisp progress visualizations.",
    deliverables: [
      "iOS & Android mobile app with on-device pose AI",
      "HealthKit & Google Fit telemetry integration",
      "Subscription paywall & streak gamification engine",
      "Custom exercise animation library",
    ],
    results: [
      { metric: "88%", label: "30-Day Subscriber Engagement" },
      { metric: "4.9★", label: "App Store User Rating" },
      { metric: "<35ms", label: "On-Device Pose Inference" },
    ],
    relatedServiceSlug: "mobile-app-development",
  },
];

export function getPortfolioBySlug(slug: string): PortfolioProject | undefined {
  return PORTFOLIO_PROJECTS.find((p) => p.slug === slug);
}
