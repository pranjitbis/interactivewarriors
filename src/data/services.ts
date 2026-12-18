export interface SubService {
  title: string;
  description: string;
}

export interface ServiceFAQ {
  question: string;
  answer: string;
}

export interface ServiceItem {
  slug: string;
  title: string;
  shortTitle: string;
  category: "Interactive" | "Engineering" | "Creative" | "Intelligence";
  icon: string;
  tagline: string;
  summary: string;
  heroDescription: string;
  accentStat: string;
  accentStatLabel: string;
  image: string;
  subServices: SubService[];
  techStack: string[];
  deliverables: string[];
  processHighlights: { step: string; title: string; detail: string }[];
  faqs: ServiceFAQ[];
}

export const SERVICES: ServiceItem[] = [
  {
    slug: "game-development",
    title: "Game Development",
    shortTitle: "Game Dev",
    category: "Interactive",
    icon: "Gamepad2",
    tagline: "High-FPS 2D, 3D & Multiplayer Worlds Built in Unity & Unreal",
    summary:
      "End-to-end mobile, PC, web, and cross-platform game production — from mechanics prototyping and 3D art pipelines to multiplayer LiveOps.",
    heroDescription:
      "We engineer captivating, performance-tuned games across Unity and Unreal Engine. Whether you are launching a viral hyper-casual mobile title, a stylized multiplayer arena, or an interactive brand experience, our designers, programmers, and 3D artists build games players return to.",
    accentStat: "100%",
    accentStatLabel: "Delivery Rate on Shipped Titles",
    image: "/images/portfolio-game.jpg",
    subServices: [
      {
        title: "2D & 3D Game Development",
        description:
          "Full-cycle gameplay systems, physics, AI behaviors, and frame-locked rendering for stylized 2D and high-fidelity 3D titles.",
      },
      {
        title: "Mobile Game Development (iOS & Android)",
        description:
          "Hyper-casual, mid-core, and arcade titles optimized for battery efficiency, low-memory devices, and smooth touch controls.",
      },
      {
        title: "PC, Web & Cross-Platform Games",
        description:
          "Unified codebases targeting Steam, WebGL browsers, and mobile storefronts with synchronized progression.",
      },
      {
        title: "Multiplayer & Online Infrastructure",
        description:
          "Real-time matchmaking, Photon/Mirror networking, leaderboards, cloud saves, and anti-cheat validation.",
      },
      {
        title: "Game Design & Rapid Prototyping",
        description:
          "Core loop architecture, economy balancing, playable vertical slices, and investor-ready GDD documentation.",
      },
      {
        title: "Game Art, Animation & Asset Creation",
        description:
          "Rigged 3D characters, modular environments, custom shaders, VFX particles, and responsive in-game HUDs.",
      },
      {
        title: "Monetization & LiveOps",
        description:
          "Ethical IAP funnels, ad mediation, seasonal battle passes, analytics telemetry, and retention tuning.",
      },
      {
        title: "QA Testing, Optimization & Maintenance",
        description:
          "Frame-time profiling, draw-call batching, automated compatibility sweeps, and long-term patch management.",
      },
    ],
    techStack: [
      "Unity 3D",
      "Unreal Engine 5",
      "C#",
      "C++",
      "WebGL",
      "Photon Fusion",
      "Blender",
      "Substance 3D",
      "PlayFab",
      "Firebase",
    ],
    deliverables: [
      "Game Design Document & Technical Architecture",
      "Playable Prototype & Vertical Slice",
      "Production Source Code & Asset Repository",
      "Store-Ready Builds (App Store, Play Store, Steam, WebGL)",
      "Telemetry Dashboard & Post-Launch Support SLA",
    ],
    processHighlights: [
      {
        step: "01",
        title: "Core Loop & Prototype",
        detail: "Validate feel, controls, and fun factor within the first 2 weeks.",
      },
      {
        step: "02",
        title: "Vertical Slice & Art Direction",
        detail: "Lock visual shaders, lighting, UI HUD, and level pacing.",
      },
      {
        step: "03",
        title: "Full Production & Multiplayer",
        detail: "Build complete content chapters, soundscape, and backend sync.",
      },
      {
        step: "04",
        title: "Soft Launch & LiveOps",
        detail: "Optimize retention metrics and push global store release.",
      },
    ],
    faqs: [
      {
        question: "Do you build games in both Unity and Unreal Engine?",
        answer:
          "Yes. We recommend Unity for mobile, WebGL, and agile cross-platform titles, and Unreal Engine 5 when photorealistic lighting, architectural fidelity, or high-end PC/console visuals are required.",
      },
      {
        question: "Can Interactive Warriors handle both game art and coding?",
        answer:
          "Absolutely. Our in-house team covers game design, 2D/3D concept art, rigging, animations, UI/HUD, C#/C++ engineering, and backend multiplayer services.",
      },
      {
        question: "How long does a playable prototype take?",
        answer:
          "A focused playable prototype verifying core mechanics typically takes 2 to 4 weeks depending on art fidelity and multiplayer complexity.",
      },
    ],
  },
  {
    slug: "ar-vr-development",
    title: "AR / VR & Metaverse Development",
    shortTitle: "AR / VR",
    category: "Interactive",
    icon: "Glasses",
    tagline: "Spatial Computing, Photorealistic VR Walkthroughs & WebAR",
    summary:
      "Immersive virtual walkthroughs, industrial training simulations, and interactive AR product visualizations for Meta Quest, VisionOS, and mobile.",
    heroDescription:
      "Transform physical spaces, enterprise training, and product showcases into unforgettable spatial experiences. We engineer ultra-smooth 90Hz VR environments, real-time architectural walkthroughs, and frictionless WebAR experiences that work directly in mobile browsers.",
    accentStat: "95%",
    accentStatLabel: "Spatial Precision & Client Satisfaction",
    image: "/images/portfolio-vr.jpg",
    subServices: [
      {
        title: "VR Walkthroughs & 3D Virtual Tours",
        description:
          "Photorealistic real estate, hospitality, and interior architectural walkthroughs with real-time material and lighting switchers.",
      },
      {
        title: "VR Applications & Interactive Experiences",
        description:
          "Custom standalone and tethered VR applications for exhibitions, experiential marketing, and virtual showrooms.",
      },
      {
        title: "VR Simulation & Industrial Training",
        description:
          "Safe, measurable hands-on safety drills, equipment operation modules, and multi-user enterprise training scenarios.",
      },
      {
        title: "AR Mobile App Development",
        description:
          "ARKit and ARCore native applications featuring plane detection, occlusion, spatial anchors, and interactive overlays.",
      },
      {
        title: "WebAR & Marker-Based Experiences",
        description:
          "Zero-install browser-based AR campaigns triggered by QR codes, packaging, or print media for instant consumer reach.",
      },
      {
        title: "AR Product Visualization & Virtual Try-On",
        description:
          "True-to-scale 3D furniture, retail, and luxury product placement directly inside the buyer's physical room.",
      },
    ],
    techStack: [
      "Meta Quest SDK",
      "OpenXR",
      "Unity XR",
      "Unreal Engine 5",
      "ARKit",
      "ARCore",
      "8th Wall / WebXR",
      "Three.js",
      "Blender",
      "Spatial Audio",
    ],
    deliverables: [
      "Spatial UX Storyboard & Comfort Ergonomics Spec",
      "Optimized PBR 3D Environments & Lightmaps",
      "Standalone Headset APK / PCVR Build / WebAR Link",
      "Multi-User Sync & Guided Presentation Controls",
      "Hardware Deployment Guide & On-Site Calibration Support",
    ],
    processHighlights: [
      {
        step: "01",
        title: "Spatial Blueprinting",
        detail: "Define headset targets, scale accuracy, and locomotion comfort.",
      },
      {
        step: "02",
        title: "3D Environment & Shader Craft",
        detail: "Convert CAD/BIM or concept scenes into real-time PBR assets.",
      },
      {
        step: "03",
        title: "Interaction Engineering",
        detail: "Build natural hand-tracking, physics grabs, and UI panels.",
      },
      {
        step: "04",
        title: "90Hz Optimization & Rollout",
        detail: "Profile frame timing to guarantee zero motion sickness.",
      },
    ],
    faqs: [
      {
        question: "Which VR headsets do you support?",
        answer:
          "We develop for Meta Quest 2/3/Pro, HTC Vive, Pico, Apple Vision Pro, and high-end PCVR setups via OpenXR.",
      },
      {
        question: "Can you convert our architectural CAD or Revit models into VR?",
        answer:
          "Yes. We ingest AutoCAD, SketchUp, Revit, or 3ds Max models, retopologize them for real-time rendering, and elevate them with physically accurate materials and lighting.",
      },
      {
        question: "Do users need to download an app for AR experiences?",
        answer:
          "Not necessarily — with WebAR, customers can scan a QR code and launch interactive 3D overlays directly inside Safari or Chrome.",
      },
    ],
  },
  {
    slug: "web-development",
    title: "Web Development",
    shortTitle: "Web Dev",
    category: "Engineering",
    icon: "Globe",
    tagline: "Fast, Conversion-Engineered Next.js Websites, SaaS & Commerce",
    summary:
      "Bespoke web applications, interactive brand flagships, SaaS dashboards, and scalable e-commerce storefronts engineered for speed and SEO.",
    heroDescription:
      "Your website is your highest-leverage growth engine. We craft resilient, Core-Web-Vitals-optimized web platforms using Next.js, React, and modern cloud architectures—blending cinematic motion design with clean, maintainable TypeScript codebases.",
    accentStat: "99+",
    accentStatLabel: "Target Lighthouse Performance Score",
    image: "/images/portfolio-web.jpg",
    subServices: [
      {
        title: "Custom Website Design & Engineering",
        description:
          "Flagship brand websites with responsive fluid grids, Framer Motion choreography, and technical SEO baked in.",
      },
      {
        title: "Web Applications & SaaS Portals",
        description:
          "Role-based dashboards, analytics suites, client portals, and real-time collaborative tools built with React and Next.js.",
      },
      {
        title: "E-Commerce & Digital Storefronts",
        description:
          "High-converting custom stores with cart ergonomics, Razorpay/Stripe checkout flows, inventory sync, and instant digital delivery.",
      },
      {
        title: "Interactive 3D & WebGL Experiences",
        description:
          "Browser-native 3D product configurators and immersive storytelling powered by Three.js and React Three Fiber.",
      },
      {
        title: "API Architecture & Headless CMS",
        description:
          "Scalable REST/GraphQL backends, PostgreSQL/Prisma data layers, and flexible headless editorial workflows.",
      },
      {
        title: "Performance, SEO & Accessibility Audits",
        description:
          "WCAG AA compliance, semantic schema markup, bundle optimization, and cloud edge caching.",
      },
    ],
    techStack: [
      "Next.js",
      "React 19",
      "TypeScript",
      "Tailwind CSS",
      "Framer Motion",
      "Node.js",
      "PostgreSQL",
      "Three.js",
      "Stripe / Razorpay",
      "Vercel / AWS",
    ],
    deliverables: [
      "Figma Design System & Responsive Component Specs",
      "Production Next.js / TypeScript Repository",
      "SEO Metadata, Sitemap & Structured Schema",
      "Payment, CMS & Analytics Integrations",
      "CI/CD Deployment Pipeline & Documentation",
    ],
    processHighlights: [
      {
        step: "01",
        title: "Information Architecture",
        detail: "Map user journeys, conversion funnels, and SEO hierarchy.",
      },
      {
        step: "02",
        title: "Design Tokens & Prototyping",
        detail: "Build responsive visual systems and interactive motion previews.",
      },
      {
        step: "03",
        title: "Full-Stack Implementation",
        detail: "Write clean typed components, APIs, and database schemas.",
      },
      {
        step: "04",
        title: "Edge Launch & Telemetry",
        detail: "Verify cross-browser QA, accessibility, and production speed.",
      },
    ],
    faqs: [
      {
        question: "Why do you recommend Next.js for modern business websites?",
        answer:
          "Next.js delivers server-side rendering for instant SEO indexing, lightning-fast page transitions, image optimization, and full-stack API capabilities in one clean codebase.",
      },
      {
        question: "Can you integrate Indian and international payment gateways?",
        answer:
          "Yes, we regularly integrate Razorpay, Cashfree, Stripe, and PayPal with webhook verification and automated invoice generation.",
      },
    ],
  },
  {
    slug: "mobile-app-development",
    title: "Mobile App Development",
    shortTitle: "Mobile Apps",
    category: "Engineering",
    icon: "Smartphone",
    tagline: "Native-Grade iOS & Android Applications Built to Scale",
    summary:
      "Intuitive, rock-solid consumer and enterprise mobile apps crafted with Flutter, React Native, Swift, and Kotlin.",
    heroDescription:
      "We design and ship mobile applications that feel effortless in the hand. From zero-to-one startup MVPs to high-traffic consumer platforms, our engineering team delivers smooth 60fps gestures, offline resilience, real-time sync, and clean App Store compliance.",
    accentStat: "100%",
    accentStatLabel: "Production App Store Approval Rate",
    image: "/images/portfolio-app.jpg",
    subServices: [
      {
        title: "Custom Android & iOS Applications",
        description:
          "Tailored mobile experiences engineered for native hardware features including biometrics, camera, GPS, and push notifications.",
      },
      {
        title: "Cross-Platform Development (Flutter & React Native)",
        description:
          "Single-codebase velocity delivering consistent, high-frame-rate experiences across both iOS and Android.",
      },
      {
        title: "Consumer Commerce & Booking Apps",
        description:
          "Seamless product discovery, one-tap payments, real-time order tracking, and loyalty engagement systems.",
      },
      {
        title: "Real-Time Social, Chat & Media Apps",
        description:
          "Low-latency WebSocket messaging, media compression pipelines, live feeds, and scalable cloud notifications.",
      },
      {
        title: "Backend APIs & Cloud Sync",
        description:
          "Offline-first local caching paired with secure Node.js, Firebase, or Supabase cloud backends.",
      },
      {
        title: "App Maintenance, Scaling & Store Optimization",
        description:
          "Crashlytics monitoring, OS version upgrades, battery profiling, and Play Store / App Store submission management.",
      },
    ],
    techStack: [
      "Flutter",
      "React Native",
      "Swift",
      "Kotlin",
      "TypeScript",
      "Firebase",
      "Node.js",
      "GraphQL / REST",
      "Stripe / Razorpay",
      "Fastlane CI",
    ],
    deliverables: [
      "Interactive Mobile UX Prototype (iOS & Android)",
      "Clean Modular Mobile Source Code",
      "Secure Cloud Backend & Admin Panel",
      "Signed Production Builds (AAB & IPA)",
      "Crash Monitoring & Post-Launch Support",
    ],
    processHighlights: [
      {
        step: "01",
        title: "Product Discovery & Flows",
        detail: "Define user stories, screen flows, and MVP scope.",
      },
      {
        step: "02",
        title: "Thumb-Zone UI Design",
        detail: "Craft ergonomic mobile interfaces with 44px+ touch targets.",
      },
      {
        step: "03",
        title: "Iterative Sprint Builds",
        detail: "Weekly TestFlight / APK builds so you test on real devices.",
      },
      {
        step: "04",
        title: "Store Launch & Growth",
        detail: "Manage store review, analytics events, and rapid updates.",
      },
    ],
    faqs: [
      {
        question: "Should we choose Flutter, React Native, or Native?",
        answer:
          "For most startups and brands, Flutter or React Native cuts development cost and timeline by 40% while maintaining native-grade feel. We choose Swift/Kotlin when deep OS-specific or AR hardware integration is central.",
      },
      {
        question: "Do you handle Play Store and Apple App Store publishing?",
        answer:
          "Yes, we manage signing certificates, privacy disclosures, store screenshots, beta testing tracks, and review resolution.",
      },
    ],
  },
  {
    slug: "ui-ux-design",
    title: "UI / UX & 2D / 3D Art Design",
    shortTitle: "UI/UX & Art",
    category: "Creative",
    icon: "Palette",
    tagline: "Design Systems, Product Interfaces & Bespoke Digital Artwork",
    summary:
      "Research-backed UI/UX design systems, high-converting web/mobile interfaces, and bespoke 2D/3D characters, environments, and brand art.",
    heroDescription:
      "Great technology deserves unmistakable visual character. Our design team fuses systematic UX architecture with fine digital artistry—building token-driven Figma design systems, intuitive dashboards, game HUDs, and collector-grade 2D/3D artwork.",
    accentStat: "90%",
    accentStatLabel: "Design-to-Engineering Precision",
    image: "/images/product-uiux-kit.jpg",
    subServices: [
      {
        title: "UI / UX Product Design",
        description:
          "User research, information architecture, wireframes, high-fidelity Figma screens, and interactive prototypes for web and mobile.",
      },
      {
        title: "Design Systems & Token Architecture",
        description:
          "Scalable component libraries with color/type tokens, dark & light modes, accessibility standards, and developer handoff specs.",
      },
      {
        title: "Game UI, HUD & Menu Systems",
        description:
          "Diegetic and tactical game interfaces, inventory layouts, progression screens, and crisp iconography for Unity/Unreal.",
      },
      {
        title: "2D Concept Art & Digital Illustration",
        description:
          "Character concepts, cyberpunk environments, key promotional art, and editorial digital illustrations.",
      },
      {
        title: "3D Modeling, Sculpting & Texturing",
        description:
          "Game-ready and cinematic 3D characters, props, vehicles, and PBR textures authored in Blender, ZBrush, and Substance.",
      },
      {
        title: "Brand Identity & Visual Guidelines",
        description:
          "Logos, typography hierarchies, social kits, pitch decks, and cohesive brand books.",
      },
    ],
    techStack: [
      "Figma",
      "Framer",
      "Blender",
      "ZBrush",
      "Substance 3D Painter",
      "Adobe Photoshop",
      "Illustrator",
      "After Effects",
      "Procreate",
      "Design Tokens",
    ],
    deliverables: [
      "UX Audit, Wireframes & User Journey Maps",
      "Interactive Clickable Figma Prototype",
      "Tokenized Design System & Component Kit",
      "High-Res 2D/3D Source Files (FIG, PSD, BLEND, FBX)",
      "Developer Handoff & Accessibility Spec",
    ],
    processHighlights: [
      {
        step: "01",
        title: "UX Discovery & Moodboards",
        detail: "Align user goals, competitive gaps, and visual direction.",
      },
      {
        step: "02",
        title: "Wireframes & Flow Validation",
        detail: "Lock navigation ergonomics before visual styling.",
      },
      {
        step: "03",
        title: "High-Craft UI & Art Direction",
        detail: "Design pixel-accurate screens, motion cues, and bespoke artwork.",
      },
      {
        step: "04",
        title: "System Packaging & Handoff",
        detail: "Deliver organized libraries ready for zero-friction engineering.",
      },
    ],
    faqs: [
      {
        question: "Do you sell ready-made UI/UX kits and digital artworks as well?",
        answer:
          "Yes! Visit our Products page to purchase commercial-licensed Figma UI/UX design systems, tactical game HUDs, and limited digital art editions crafted by our studio.",
      },
      {
        question: "Will we receive full editable Figma and 3D source files?",
        answer:
          "Yes, upon project completion you receive complete ownership of all Figma libraries, layered artwork, and 3D source files.",
      },
    ],
  },
  {
    slug: "ai-ml-development",
    title: "AI & ML Development",
    shortTitle: "AI / ML",
    category: "Intelligence",
    icon: "BrainCircuit",
    tagline: "Custom AI Agents, Computer Vision & Intelligent Automation",
    summary:
      "Practical AI solutions engineered for real business ROI — from autonomous workflow agents and RAG knowledge systems to computer vision.",
    heroDescription:
      "Move beyond AI hype into measurable operational leverage. We architect private LLM workflows, autonomous customer & operations agents, computer vision pipelines, and predictive ML models integrated cleanly into your existing software stack.",
    accentStat: "10x",
    accentStatLabel: "Workflow Speedup with Custom AI Agents",
    image: "/images/portfolio-web.jpg",
    subServices: [
      {
        title: "Custom AI & Machine Learning Solutions",
        description:
          "Tailored recommendation engines, demand forecasting, anomaly detection, and domain-tuned models.",
      },
      {
        title: "Intelligent Automation & AI Agents",
        description:
          "Multi-step LLM agents, RAG document assistants, support copilots, and automated CRM/operations pipelines.",
      },
      {
        title: "Computer Vision & AI Recognition",
        description:
          "Real-time object detection, OCR document parsing, visual quality inspection, and spatial scene understanding.",
      },
      {
        title: "AI for Games & Interactive Media",
        description:
          "Dynamic NPC behavior systems, procedural content generation, and adaptive difficulty engines.",
      },
      {
        title: "Data Pipelines & Model Deployment",
        description:
          "Vector databases, latency-optimized API inference, evaluation harnesses, and cost monitoring.",
      },
    ],
    techStack: [
      "Python",
      "PyTorch",
      "OpenAI / Gemini APIs",
      "LangGraph",
      "OpenCV",
      "FastAPI",
      "Pinecone / pgvector",
      "Docker",
      "ONNX",
      "AWS / GCP",
    ],
    deliverables: [
      "AI Feasibility & ROI Assessment",
      "Evaluation Dataset & Accuracy Benchmarks",
      "Production Inference API & Agent Workflows",
      "Monitoring Dashboard & Guardrail Controls",
      "Team Training & Model Maintenance Guide",
    ],
    processHighlights: [
      {
        step: "01",
        title: "Use-Case & Data Audit",
        detail: "Identify high-ROI automation targets and validate data quality.",
      },
      {
        step: "02",
        title: "Rapid Proof of Concept",
        detail: "Benchmark accuracy, latency, and cost on real samples.",
      },
      {
        step: "03",
        title: "Guardrailed Production Build",
        detail: "Add human-in-the-loop fallbacks, caching, and API security.",
      },
      {
        step: "04",
        title: "Continuous Evaluation",
        detail: "Track drift, response quality, and operational savings.",
      },
    ],
    faqs: [
      {
        question: "Can our company data stay private and secure?",
        answer:
          "Yes. We deploy strict access controls, zero-data-retention enterprise APIs, or fully self-hosted open-weight models inside your VPC.",
      },
      {
        question: "Can you integrate AI features into our existing web or mobile app?",
        answer:
          "Absolutely. We expose clean REST/WebSocket AI microservices that plug directly into your current frontend and database.",
      },
    ],
  },
  {
    slug: "video-animation",
    title: "Video & 3D Animation",
    shortTitle: "Video & 3D",
    category: "Creative",
    icon: "Film",
    tagline: "Game Trailers, 3D Product Cinematics & High-Impact Motion",
    summary:
      "Cinematic 3D visualization, game & app launch trailers, explainer animations, and story-driven motion graphics.",
    heroDescription:
      "Capture attention in the first three seconds. Our motion directors and 3D animators produce studio-grade game trailers, photorealistic product reveals, SaaS explainer videos, and high-retention social campaigns tailored for maximum visual punch.",
    accentStat: "4K",
    accentStatLabel: "60fps Studio-Grade Cinematic Output",
    image: "/images/product-abstract-art.jpg",
    subServices: [
      {
        title: "Game, App & Product Launch Trailers",
        description:
          "High-energy capture, cinematic camera choreography, motion typography, and custom sound design for launch day.",
      },
      {
        title: "3D Visualization & Cinematic Renders",
        description:
          "Photorealistic 3D product reveals, exploded mechanical animations, and architectural flythroughs.",
      },
      {
        title: "Promotional & Explainer Video Production",
        description:
          "Clear, engaging brand and SaaS explainers that simplify complex technology into memorable visual narratives.",
      },
      {
        title: "Motion Graphics & Animated Content",
        description:
          "Kinetic typography, animated UI showcases, logo reveals, and broadcast-ready motion packages.",
      },
      {
        title: "Social Media & Performance Ad Creatives",
        description:
          "Vertical-first Reels, Shorts, and paid acquisition motion assets built to lift click-through rates.",
      },
      {
        title: "Content Strategy, Scripting & Storyboarding",
        description:
          "End-to-end creative direction from hook scripting and animatics to final color grading and mastering.",
      },
    ],
    techStack: [
      "Blender Cycles",
      "Unreal Sequencer",
      "After Effects",
      "Premiere Pro",
      "Cinema 4D",
      "DaVinci Resolve",
      "Houdini VFX",
      "Audition",
    ],
    deliverables: [
      "Creative Script & Visual Storyboard",
      "Animatic & Motion Timing Preview",
      "4K Master Video + Vertical/Square Cutdowns",
      "Sound Effects, Music Licensing & Voiceover Mix",
      "Raw Project & Thumbnail Assets",
    ],
    processHighlights: [
      {
        step: "01",
        title: "Concept & Scripting",
        detail: "Craft a crisp narrative hook and visual pacing structure.",
      },
      {
        step: "02",
        title: "Styleframes & Storyboard",
        detail: "Lock lighting, art direction, and shot composition early.",
      },
      {
        step: "03",
        title: "3D Animation & Compositing",
        detail: "Animate scenes, simulate VFX, and grade every frame.",
      },
      {
        step: "04",
        title: "Sound Design & Multi-Format Export",
        detail: "Deliver cinema-grade masters for web, YouTube, and social.",
      },
    ],
    faqs: [
      {
        question: "Do you create animated 3D characters for videos?",
        answer:
          "Yes — from concept sculpting and rigging to expressive facial/body animation, as praised by our enterprise animation clients.",
      },
      {
        question: "What aspect ratios are included?",
        answer:
          "Every campaign includes 16:9 widescreen masters along with 9:16 vertical and 1:1 square social adaptations on request.",
      },
    ],
  },
  {
    slug: "cyber-security",
    title: "Cyber Security",
    shortTitle: "Cyber Security",
    category: "Engineering",
    icon: "ShieldAlert",
    tagline: "Proactive Application Audits, Hardening & Risk Resilience",
    summary:
      "Comprehensive vulnerability assessments, infrastructure hardening, and security consulting to keep your digital products protected.",
    heroDescription:
      "Security is not an afterthought — it is the foundation of customer trust. We audit web platforms, mobile apps, APIs, and cloud environments to uncover critical vulnerabilities, harden attack surfaces, and establish durable security practices.",
    accentStat: "24/7",
    accentStatLabel: "Defense-in-Depth Architecture Mindset",
    image: "/images/product-game-hud.jpg",
    subServices: [
      {
        title: "Web & Mobile Security Audits",
        description:
          "OWASP Top 10 manual and automated testing covering authentication, injection flaws, access controls, and API endpoints.",
      },
      {
        title: "Infrastructure Hardening & Protection",
        description:
          "Server lockdown, WAF/DDoS configuration, TLS hygiene, secrets management, and least-privilege IAM policies.",
      },
      {
        title: "Secure Code & Architecture Review",
        description:
          "Deep review of authentication flows, payment webhooks, data encryption, and third-party dependency supply chains.",
      },
      {
        title: "Security Awareness & Best Practices Consulting",
        description:
          "Team workshops, incident response playbooks, and pragmatic governance frameworks for growing studios and startups.",
      },
    ],
    techStack: [
      "OWASP ASVS",
      "Burp Suite",
      "Cloudflare WAF",
      "Docker Security",
      "JWT / OAuth2",
      "Zero-Trust IAM",
      "Automated SAST/DAST",
      "Linux Hardening",
    ],
    deliverables: [
      "Prioritized Vulnerability Assessment Report",
      "Step-by-Step Remediation Code Guidance",
      "Hardened Cloud & Server Configuration",
      "Post-Fix Verification Re-Test Certificate",
      "Executive Security Posture Summary",
    ],
    processHighlights: [
      {
        step: "01",
        title: "Threat Modeling & Scoping",
        detail: "Map critical assets, user roles, and external attack surfaces.",
      },
      {
        step: "02",
        title: "Deep Assessment & Testing",
        detail: "Probe APIs, auth boundaries, and cloud configurations.",
      },
      {
        step: "03",
        title: "Hardening & Remediation",
        detail: "Patch vulnerabilities alongside your engineering team.",
      },
      {
        step: "04",
        title: "Verification & Playbook",
        detail: "Re-test fixes and establish ongoing monitoring alerts.",
      },
    ],
    faqs: [
      {
        question: "When should we run a security audit?",
        answer:
          "Ideally right before a major public launch, before integrating payments or enterprise clients, and periodically after major feature releases.",
      },
    ],
  },
  {
    slug: "it-consulting",
    title: "IT Consulting & Digital Strategy",
    shortTitle: "IT Consulting",
    category: "Intelligence",
    icon: "Layers",
    tagline: "Technical Architecture, Product Roadmaps & Digital Transformation",
    summary:
      "Senior technical advisory helping founders and enterprises choose the right stack, rescue complex builds, and scale with confidence.",
    heroDescription:
      "The right architectural decision early saves months of costly rework later. Our studio principals partner directly with founders, CTOs, and enterprise leaders to audit legacy systems, architect scalable cloud ecosystems, and chart clear product delivery roadmaps.",
    accentStat: "360°",
    accentStatLabel: "Strategy-to-Execution Technical Advisory",
    image: "/images/about-vr.jpg",
    subServices: [
      {
        title: "Technology Stack & Architecture Advisory",
        description:
          "Objective evaluation of frameworks, game engines, cloud providers, and databases aligned with your growth horizon.",
      },
      {
        title: "Product Roadmapping & MVP Scoping",
        description:
          "De-risking ambitious product visions into phased, budget-predictable releases with clear KPIs.",
      },
      {
        title: "Legacy Modernization & Performance Rescue",
        description:
          "Auditing slow or brittle systems and crafting zero-downtime migration plans to modern Next.js, cloud, or mobile stacks.",
      },
      {
        title: "Dedicated Studio Pod & Team Augmentation",
        description:
          "Embedding senior engineers, UI/UX architects, and technical artists directly alongside your internal product team.",
      },
    ],
    techStack: [
      "Cloud Architecture",
      "System Design",
      "Agile Delivery",
      "DevOps / CI-CD",
      "Cost Optimization",
      "Technical Due Diligence",
    ],
    deliverables: [
      "Comprehensive Technical Architecture Blueprint",
      "Build-vs-Buy & Cost Projection Matrix",
      "Phased 90-Day / 12-Month Delivery Roadmap",
      "Risk Register & Performance Bottleneck Audit",
    ],
    processHighlights: [
      {
        step: "01",
        title: "Executive Discovery",
        detail: "Audit business goals, constraints, and existing infrastructure.",
      },
      {
        step: "02",
        title: "Architecture & Gap Analysis",
        detail: "Benchmark scalability, security, and operational costs.",
      },
      {
        step: "03",
        title: "Actionable Blueprint",
        detail: "Deliver clear specs, budgets, and milestone plans.",
      },
      {
        step: "04",
        title: "Execution Oversight",
        detail: "Guide engineering teams or transition smoothly into studio delivery.",
      },
    ],
    faqs: [
      {
        question: "Can we engage Interactive Warriors just for architecture and UI planning first?",
        answer:
          "Yes — many clients begin with a 2-week discovery & architecture sprint to lock scope, wireframes, and budget before committing to full development.",
      },
    ],
  },
];

export function getServiceBySlug(slug: string): ServiceItem | undefined {
  return SERVICES.find((s) => s.slug === slug);
}
